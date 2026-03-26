# AST操作与转换

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 深入理解AST（抽象语法树）的结构和特性
- 掌握AST的遍历、查询和修改技术
- 学会创建自定义AST转换器
- 理解代码重构和优化的底层原理
- 掌握AST在代码分析工具中的应用
- 学会构建代码生成和模板引擎

## 🌳 AST基础概念

### AST节点类型体系

```typescript
/**
 * TypeScript AST节点类型层次结构
 */
namespace ASTNodeTypes {
  /**
   * 基础节点接口
   */
  interface BaseNode {
    kind: ts.SyntaxKind;
    flags: ts.NodeFlags;
    parent?: ts.Node;
    pos: number;
    end: number;
  }
  
  /**
   * 声明节点类型
   */
  interface DeclarationNodes {
    // 变量声明
    VariableDeclaration: {
      name: ts.BindingName;
      type?: ts.TypeNode;
      initializer?: ts.Expression;
    };
    
    // 函数声明
    FunctionDeclaration: {
      name?: ts.Identifier;
      typeParameters?: ts.TypeParameterDeclaration[];
      parameters: ts.ParameterDeclaration[];
      type?: ts.TypeNode;
      body?: ts.Block;
      modifiers?: ts.Modifier[];
    };
    
    // 类声明
    ClassDeclaration: {
      name?: ts.Identifier;
      typeParameters?: ts.TypeParameterDeclaration[];
      heritageClauses?: ts.HeritageClause[];
      members: ts.ClassElement[];
      modifiers?: ts.Modifier[];
    };
    
    // 接口声明
    InterfaceDeclaration: {
      name: ts.Identifier;
      typeParameters?: ts.TypeParameterDeclaration[];
      heritageClauses?: ts.HeritageClause[];
      members: ts.TypeElement[];
      modifiers?: ts.Modifier[];
    };
    
    // 类型别名声明
    TypeAliasDeclaration: {
      name: ts.Identifier;
      typeParameters?: ts.TypeParameterDeclaration[];
      type: ts.TypeNode;
      modifiers?: ts.Modifier[];
    };
  }
  
  /**
   * 表达式节点类型
   */
  interface ExpressionNodes {
    // 二元表达式
    BinaryExpression: {
      left: ts.Expression;
      operator: ts.BinaryOperator;
      right: ts.Expression;
    };
    
    // 调用表达式
    CallExpression: {
      expression: ts.LeftHandSideExpression;
      typeArguments?: ts.TypeNode[];
      arguments: ts.Expression[];
    };
    
    // 属性访问表达式
    PropertyAccessExpression: {
      expression: ts.LeftHandSideExpression;
      name: ts.Identifier;
    };
    
    // 元素访问表达式
    ElementAccessExpression: {
      expression: ts.LeftHandSideExpression;
      argumentExpression?: ts.Expression;
    };
    
    // 条件表达式
    ConditionalExpression: {
      condition: ts.Expression;
      whenTrue: ts.Expression;
      whenFalse: ts.Expression;
    };
  }
  
  /**
   * 语句节点类型
   */
  interface StatementNodes {
    // if语句
    IfStatement: {
      expression: ts.Expression;
      thenStatement: ts.Statement;
      elseStatement?: ts.Statement;
    };
    
    // for语句
    ForStatement: {
      initializer?: ts.VariableDeclarationList | ts.Expression;
      condition?: ts.Expression;
      incrementor?: ts.Expression;
      statement: ts.Statement;
    };
    
    // while语句
    WhileStatement: {
      expression: ts.Expression;
      statement: ts.Statement;
    };
    
    // return语句
    ReturnStatement: {
      expression?: ts.Expression;
    };
    
    // 表达式语句
    ExpressionStatement: {
      expression: ts.Expression;
    };
  }
}
```

### AST节点工厂

```typescript
/**
 * AST节点创建工厂
 */
class ASTNodeFactory {
  private factory: ts.NodeFactory;
  
  constructor() {
    this.factory = ts.factory;
  }
  
  /**
   * 创建变量声明
   */
  createVariableDeclaration(
    name: string,
    type?: ts.TypeNode,
    initializer?: ts.Expression
  ): ts.VariableDeclaration {
    return this.factory.createVariableDeclaration(
      this.factory.createIdentifier(name),
      undefined,
      type,
      initializer
    );
  }
  
  /**
   * 创建函数声明
   */
  createFunctionDeclaration(
    name: string,
    parameters: Array<{ name: string; type?: ts.TypeNode }>,
    returnType?: ts.TypeNode,
    body?: ts.Statement[],
    modifiers?: ts.Modifier[]
  ): ts.FunctionDeclaration {
    const parameterDeclarations = parameters.map(param =>
      this.factory.createParameterDeclaration(
        undefined,
        undefined,
        this.factory.createIdentifier(param.name),
        undefined,
        param.type
      )
    );
    
    const functionBody = body
      ? this.factory.createBlock(body, true)
      : undefined;
    
    return this.factory.createFunctionDeclaration(
      modifiers,
      undefined,
      this.factory.createIdentifier(name),
      undefined,
      parameterDeclarations,
      returnType,
      functionBody
    );
  }
  
  /**
   * 创建类声明
   */
  createClassDeclaration(
    name: string,
    members: ts.ClassElement[],
    heritage?: { extends?: string; implements?: string[] },
    modifiers?: ts.Modifier[]
  ): ts.ClassDeclaration {
    const heritageClauses: ts.HeritageClause[] = [];
    
    if (heritage?.extends) {
      heritageClauses.push(
        this.factory.createHeritageClause(
          ts.SyntaxKind.ExtendsKeyword,
          [this.factory.createExpressionWithTypeArguments(
            this.factory.createIdentifier(heritage.extends),
            undefined
          )]
        )
      );
    }
    
    if (heritage?.implements) {
      heritageClauses.push(
        this.factory.createHeritageClause(
          ts.SyntaxKind.ImplementsKeyword,
          heritage.implements.map(impl =>
            this.factory.createExpressionWithTypeArguments(
              this.factory.createIdentifier(impl),
              undefined
            )
          )
        )
      );
    }
    
    return this.factory.createClassDeclaration(
      modifiers,
      this.factory.createIdentifier(name),
      undefined,
      heritageClauses.length > 0 ? heritageClauses : undefined,
      members
    );
  }
  
  /**
   * 创建方法声明
   */
  createMethodDeclaration(
    name: string,
    parameters: Array<{ name: string; type?: ts.TypeNode }>,
    returnType?: ts.TypeNode,
    body?: ts.Statement[],
    modifiers?: ts.Modifier[]
  ): ts.MethodDeclaration {
    const parameterDeclarations = parameters.map(param =>
      this.factory.createParameterDeclaration(
        undefined,
        undefined,
        this.factory.createIdentifier(param.name),
        undefined,
        param.type
      )
    );
    
    const methodBody = body
      ? this.factory.createBlock(body, true)
      : undefined;
    
    return this.factory.createMethodDeclaration(
      modifiers,
      undefined,
      this.factory.createIdentifier(name),
      undefined,
      undefined,
      parameterDeclarations,
      returnType,
      methodBody
    );
  }
  
  /**
   * 创建属性声明
   */
  createPropertyDeclaration(
    name: string,
    type?: ts.TypeNode,
    initializer?: ts.Expression,
    modifiers?: ts.Modifier[]
  ): ts.PropertyDeclaration {
    return this.factory.createPropertyDeclaration(
      modifiers,
      this.factory.createIdentifier(name),
      undefined,
      type,
      initializer
    );
  }
  
  /**
   * 创建接口声明
   */
  createInterfaceDeclaration(
    name: string,
    members: ts.TypeElement[],
    heritage?: string[],
    modifiers?: ts.Modifier[]
  ): ts.InterfaceDeclaration {
    const heritageClauses = heritage && heritage.length > 0
      ? [this.factory.createHeritageClause(
          ts.SyntaxKind.ExtendsKeyword,
          heritage.map(h =>
            this.factory.createExpressionWithTypeArguments(
              this.factory.createIdentifier(h),
              undefined
            )
          )
        )]
      : undefined;
    
    return this.factory.createInterfaceDeclaration(
      modifiers,
      this.factory.createIdentifier(name),
      undefined,
      heritageClauses,
      members
    );
  }
  
  /**
   * 创建类型别名声明
   */
  createTypeAliasDeclaration(
    name: string,
    type: ts.TypeNode,
    modifiers?: ts.Modifier[]
  ): ts.TypeAliasDeclaration {
    return this.factory.createTypeAliasDeclaration(
      modifiers,
      this.factory.createIdentifier(name),
      undefined,
      type
    );
  }
}

// 使用示例
const nodeFactory = new ASTNodeFactory();

// 创建一个简单的类
const userClass = nodeFactory.createClassDeclaration(
  'User',
  [
    nodeFactory.createPropertyDeclaration(
      'name',
      ts.factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
      undefined,
      [ts.factory.createModifier(ts.SyntaxKind.PublicKeyword)]
    ),
    nodeFactory.createMethodDeclaration(
      'getName',
      [],
      ts.factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
      [
        ts.factory.createReturnStatement(
          ts.factory.createPropertyAccessExpression(
            ts.factory.createThis(),
            ts.factory.createIdentifier('name')
          )
        )
      ],
      [ts.factory.createModifier(ts.SyntaxKind.PublicKeyword)]
    )
  ],
  undefined,
  [ts.factory.createModifier(ts.SyntaxKind.ExportKeyword)]
);
```

## 🔍 AST遍历技术

### 深度优先遍历

```typescript
/**
 * AST深度优先遍历器
 */
class ASTTraverser {
  /**
   * 深度优先遍历（前序）
   */
  traversePreOrder<T>(
    node: ts.Node,
    visitor: (node: ts.Node, depth: number) => T | void,
    depth: number = 0
  ): T[] {
    const results: T[] = [];
    
    // 访问当前节点
    const result = visitor(node, depth);
    if (result !== undefined) {
      results.push(result);
    }
    
    // 递归访问子节点
    ts.forEachChild(node, child => {
      const childResults = this.traversePreOrder(child, visitor, depth + 1);
      results.push(...childResults);
    });
    
    return results;
  }
  
  /**
   * 深度优先遍历（后序）
   */
  traversePostOrder<T>(
    node: ts.Node,
    visitor: (node: ts.Node, depth: number) => T | void,
    depth: number = 0
  ): T[] {
    const results: T[] = [];
    
    // 先递归访问子节点
    ts.forEachChild(node, child => {
      const childResults = this.traversePostOrder(child, visitor, depth + 1);
      results.push(...childResults);
    });
    
    // 再访问当前节点
    const result = visitor(node, depth);
    if (result !== undefined) {
      results.push(result);
    }
    
    return results;
  }
  
  /**
   * 广度优先遍历
   */
  traverseBreadthFirst<T>(
    node: ts.Node,
    visitor: (node: ts.Node, depth: number) => T | void
  ): T[] {
    const results: T[] = [];
    const queue: Array<{ node: ts.Node; depth: number }> = [{ node, depth: 0 }];
    
    while (queue.length > 0) {
      const { node: currentNode, depth } = queue.shift()!;
      
      // 访问当前节点
      const result = visitor(currentNode, depth);
      if (result !== undefined) {
        results.push(result);
      }
      
      // 将子节点加入队列
      ts.forEachChild(currentNode, child => {
        queue.push({ node: child, depth: depth + 1 });
      });
    }
    
    return results;
  }
  
  /**
   * 条件遍历 - 只遍历满足条件的节点
   */
  traverseConditional<T>(
    node: ts.Node,
    condition: (node: ts.Node) => boolean,
    visitor: (node: ts.Node, depth: number) => T | void,
    depth: number = 0
  ): T[] {
    const results: T[] = [];
    
    if (condition(node)) {
      const result = visitor(node, depth);
      if (result !== undefined) {
        results.push(result);
      }
      
      // 只有满足条件的节点才继续遍历子节点
      ts.forEachChild(node, child => {
        const childResults = this.traverseConditional(child, condition, visitor, depth + 1);
        results.push(...childResults);
      });
    }
    
    return results;
  }
  
  /**
   * 路径遍历 - 记录从根节点到当前节点的路径
   */
  traverseWithPath<T>(
    node: ts.Node,
    visitor: (node: ts.Node, path: ts.Node[]) => T | void,
    path: ts.Node[] = []
  ): T[] {
    const results: T[] = [];
    const currentPath = [...path, node];
    
    // 访问当前节点
    const result = visitor(node, currentPath);
    if (result !== undefined) {
      results.push(result);
    }
    
    // 递归访问子节点
    ts.forEachChild(node, child => {
      const childResults = this.traverseWithPath(child, visitor, currentPath);
      results.push(...childResults);
    });
    
    return results;
  }
}

// 使用示例
const traverser = new ASTTraverser();

// 示例：查找所有函数声明
function findFunctionDeclarations(sourceFile: ts.SourceFile) {
  return traverser.traversePreOrder(sourceFile, (node) => {
    if (ts.isFunctionDeclaration(node)) {
      return {
        name: node.name?.getText() || 'anonymous',
        parameters: node.parameters.length,
        hasReturnType: !!node.type,
        isExported: !!(node.modifiers?.some(mod => mod.kind === ts.SyntaxKind.ExportKeyword))
      };
    }
  });
}

// 示例：查找所有变量声明及其路径
function findVariableDeclarationsWithPath(sourceFile: ts.SourceFile) {
  return traverser.traverseWithPath(sourceFile, (node, path) => {
    if (ts.isVariableDeclaration(node)) {
      return {
        name: node.name.getText(),
        hasInitializer: !!node.initializer,
        hasType: !!node.type,
        scope: path.map(p => ts.SyntaxKind[p.kind]).join(' -> ')
      };
    }
  });
}
```

### 高级查询技术

```typescript
/**
 * AST查询引擎
 */
class ASTQueryEngine {
  private traverser: ASTTraverser;
  
  constructor() {
    this.traverser = new ASTTraverser();
  }
  
  /**
   * 按节点类型查询
   */
  queryByKind<T extends ts.Node>(
    root: ts.Node,
    kind: ts.SyntaxKind
  ): T[] {
    return this.traverser.traversePreOrder(root, (node) => {
      if (node.kind === kind) {
        return node as T;
      }
    });
  }
  
  /**
   * 按节点类型守卫查询
   */
  queryByTypeGuard<T extends ts.Node>(
    root: ts.Node,
    typeGuard: (node: ts.Node) => node is T
  ): T[] {
    return this.traverser.traversePreOrder(root, (node) => {
      if (typeGuard(node)) {
        return node;
      }
    });
  }
  
  /**
   * 复合条件查询
   */
  queryByConditions(
    root: ts.Node,
    conditions: {
      kind?: ts.SyntaxKind[];
      hasModifier?: ts.SyntaxKind[];
      hasChild?: ts.SyntaxKind[];
      textMatches?: RegExp;
      custom?: (node: ts.Node) => boolean;
    }
  ): ts.Node[] {
    return this.traverser.traversePreOrder(root, (node) => {
      // 检查节点类型
      if (conditions.kind && !conditions.kind.includes(node.kind)) {
        return;
      }
      
      // 检查修饰符
      if (conditions.hasModifier && 'modifiers' in node) {
        const modifiers = (node as any).modifiers as ts.Modifier[] | undefined;
        if (!modifiers || !conditions.hasModifier.some(mod => 
          modifiers.some(m => m.kind === mod)
        )) {
          return;
        }
      }
      
      // 检查子节点
      if (conditions.hasChild) {
        let hasRequiredChild = false;
        ts.forEachChild(node, child => {
          if (conditions.hasChild!.includes(child.kind)) {
            hasRequiredChild = true;
          }
        });
        if (!hasRequiredChild) {
          return;
        }
      }
      
      // 检查文本匹配
      if (conditions.textMatches && !conditions.textMatches.test(node.getText())) {
        return;
      }
      
      // 自定义条件
      if (conditions.custom && !conditions.custom(node)) {
        return;
      }
      
      return node;
    });
  }
  
  /**
   * 查询父子关系
   */
  queryParentChild(
    root: ts.Node,
    parentCondition: (node: ts.Node) => boolean,
    childCondition: (node: ts.Node) => boolean
  ): Array<{ parent: ts.Node; children: ts.Node[] }> {
    const results: Array<{ parent: ts.Node; children: ts.Node[] }> = [];
    
    this.traverser.traversePreOrder(root, (node) => {
      if (parentCondition(node)) {
        const matchingChildren: ts.Node[] = [];
        
        ts.forEachChild(node, child => {
          if (childCondition(child)) {
            matchingChildren.push(child);
          }
        });
        
        if (matchingChildren.length > 0) {
          results.push({ parent: node, children: matchingChildren });
        }
      }
    });
    
    return results;
  }
  
  /**
   * 查询兄弟节点关系
   */
  querySiblings(
    root: ts.Node,
    condition: (node: ts.Node) => boolean
  ): Array<{ siblings: ts.Node[]; parent: ts.Node }> {
    const results: Array<{ siblings: ts.Node[]; parent: ts.Node }> = [];
    
    this.traverser.traversePreOrder(root, (node) => {
      const matchingSiblings: ts.Node[] = [];
      
      ts.forEachChild(node, child => {
        if (condition(child)) {
          matchingSiblings.push(child);
        }
      });
      
      if (matchingSiblings.length > 1) {
        results.push({ siblings: matchingSiblings, parent: node });
      }
    });
    
    return results;
  }
  
  /**
   * 路径查询 - 查找从根到目标节点的路径
   */
  queryPath(
    root: ts.Node,
    target: ts.Node
  ): ts.Node[] | null {
    let foundPath: ts.Node[] | null = null;
    
    this.traverser.traverseWithPath(root, (node, path) => {
      if (node === target) {
        foundPath = path;
      }
    });
    
    return foundPath;
  }
  
  /**
   * 最近公共祖先查询
   */
  queryLowestCommonAncestor(
    root: ts.Node,
    node1: ts.Node,
    node2: ts.Node
  ): ts.Node | null {
    const path1 = this.queryPath(root, node1);
    const path2 = this.queryPath(root, node2);
    
    if (!path1 || !path2) {
      return null;
    }
    
    let lca: ts.Node | null = null;
    const minLength = Math.min(path1.length, path2.length);
    
    for (let i = 0; i < minLength; i++) {
      if (path1[i] === path2[i]) {
        lca = path1[i];
      } else {
        break;
      }
    }
    
    return lca;
  }
}

// 使用示例
const queryEngine = new ASTQueryEngine();

// 查找所有导出的函数声明
function findExportedFunctions(sourceFile: ts.SourceFile) {
  return queryEngine.queryByConditions(sourceFile, {
    kind: [ts.SyntaxKind.FunctionDeclaration],
    hasModifier: [ts.SyntaxKind.ExportKeyword]
  });
}

// 查找所有包含async修饰符的方法
function findAsyncMethods(sourceFile: ts.SourceFile) {
  return queryEngine.queryByConditions(sourceFile, {
    kind: [ts.SyntaxKind.MethodDeclaration],
    hasModifier: [ts.SyntaxKind.AsyncKeyword]
  });
}

// 查找所有类及其方法的关系
function findClassMethods(sourceFile: ts.SourceFile) {
  return queryEngine.queryParentChild(
    sourceFile,
    node => ts.isClassDeclaration(node),
    node => ts.isMethodDeclaration(node)
  );
}
```

## 🔄 AST转换技术

### 基础转换器

```typescript
/**
 * AST转换器基类
 */
abstract class BaseTransformer {
  protected context: ts.TransformationContext;
  
  constructor(context: ts.TransformationContext) {
    this.context = context;
  }
  
  /**
   * 抽象转换方法
   */
  abstract transform(sourceFile: ts.SourceFile): ts.SourceFile;
  
  /**
   * 创建转换器工厂
   */
  static createFactory<T extends BaseTransformer>(
    TransformerClass: new (context: ts.TransformationContext) => T
  ): ts.TransformerFactory<ts.SourceFile> {
    return (context: ts.TransformationContext) => {
      const transformer = new TransformerClass(context);
      return (sourceFile: ts.SourceFile) => transformer.transform(sourceFile);
    };
  }
  
  /**
   * 通用节点访问器
   */
  protected visitNode(node: ts.Node): ts.Node {
    return ts.visitEachChild(node, child => this.visitNode(child), this.context);
  }
  
  /**
   * 条件替换节点
   */
  protected replaceNodeIf(
    node: ts.Node,
    condition: (node: ts.Node) => boolean,
    replacement: (node: ts.Node) => ts.Node
  ): ts.Node {
    if (condition(node)) {
      return replacement(node);
    }
    return ts.visitEachChild(node, child => this.replaceNodeIf(child, condition, replacement), this.context);
  }
  
  /**
   * 插入节点
   */
  protected insertAfterNode(
    parent: ts.Node,
    target: ts.Node,
    newNode: ts.Node
  ): ts.Node {
    if (ts.isSourceFile(parent)) {
      const statements = [...parent.statements];
      const index = statements.indexOf(target as ts.Statement);
      if (index !== -1) {
        statements.splice(index + 1, 0, newNode as ts.Statement);
        return this.context.factory.updateSourceFile(parent, statements);
      }
    }
    return parent;
  }
  
  /**
   * 删除节点
   */
  protected removeNode(parent: ts.Node, target: ts.Node): ts.Node {
    if (ts.isSourceFile(parent)) {
      const statements = parent.statements.filter(stmt => stmt !== target);
      return this.context.factory.updateSourceFile(parent, statements);
    }
    return parent;
  }
}

/**
 * 日志注入转换器 - 为函数添加日志
 */
class LoggingTransformer extends BaseTransformer {
  transform(sourceFile: ts.SourceFile): ts.SourceFile {
    const visit = (node: ts.Node): ts.Node => {
      // 为函数声明添加日志
      if (ts.isFunctionDeclaration(node) && node.body) {
        return this.addLoggingToFunction(node);
      }
      
      // 为方法声明添加日志
      if (ts.isMethodDeclaration(node) && node.body) {
        return this.addLoggingToMethod(node);
      }
      
      return ts.visitEachChild(node, visit, this.context);
    };
    
    return ts.visitNode(sourceFile, visit) as ts.SourceFile;
  }
  
  private addLoggingToFunction(node: ts.FunctionDeclaration): ts.FunctionDeclaration {
    if (!node.body) return node;
    
    const functionName = node.name?.getText() || 'anonymous';
    
    // 创建日志语句
    const logStatement = this.createLogStatement(
      `Entering function: ${functionName}`
    );
    
    // 更新函数体
    const newBody = this.context.factory.updateBlock(
      node.body,
      [logStatement, ...node.body.statements]
    );
    
    return this.context.factory.updateFunctionDeclaration(
      node,
      node.modifiers,
      node.asteriskToken,
      node.name,
      node.typeParameters,
      node.parameters,
      node.type,
      newBody
    );
  }
  
  private addLoggingToMethod(node: ts.MethodDeclaration): ts.MethodDeclaration {
    if (!node.body) return node;
    
    const methodName = node.name.getText();
    
    // 创建日志语句
    const logStatement = this.createLogStatement(
      `Entering method: ${methodName}`
    );
    
    // 更新方法体
    const newBody = this.context.factory.updateBlock(
      node.body,
      [logStatement, ...node.body.statements]
    );
    
    return this.context.factory.updateMethodDeclaration(
      node,
      node.modifiers,
      node.asteriskToken,
      node.name,
      node.questionToken,
      node.typeParameters,
      node.parameters,
      node.type,
      newBody
    );
  }
  
  private createLogStatement(message: string): ts.ExpressionStatement {
    return this.context.factory.createExpressionStatement(
      this.context.factory.createCallExpression(
        this.context.factory.createPropertyAccessExpression(
          this.context.factory.createIdentifier('console'),
          this.context.factory.createIdentifier('log')
        ),
        undefined,
        [this.context.factory.createStringLiteral(message)]
      )
    );
  }
}

/**
 * 类型注解移除转换器
 */
class TypeAnnotationRemover extends BaseTransformer {
  transform(sourceFile: ts.SourceFile): ts.SourceFile {
    const visit = (node: ts.Node): ts.Node => {
      // 移除变量声明的类型注解
      if (ts.isVariableDeclaration(node)) {
        return this.context.factory.updateVariableDeclaration(
          node,
          node.name,
          node.exclamationToken,
          undefined, // 移除类型注解
          node.initializer
        );
      }
      
      // 移除函数参数的类型注解
      if (ts.isParameter(node)) {
        return this.context.factory.updateParameterDeclaration(
          node,
          node.modifiers,
          node.dotDotDotToken,
          node.name,
          node.questionToken,
          undefined, // 移除类型注解
          node.initializer
        );
      }
      
      // 移除函数返回类型注解
      if (ts.isFunctionDeclaration(node)) {
        return this.context.factory.updateFunctionDeclaration(
          node,
          node.modifiers,
          node.asteriskToken,
          node.name,
          node.typeParameters,
          node.parameters,
          undefined, // 移除返回类型注解
          node.body
        );
      }
      
      return ts.visitEachChild(node, visit, this.context);
    };
    
    return ts.visitNode(sourceFile, visit) as ts.SourceFile;
  }
}

/**
 * 代码优化转换器
 */
class OptimizationTransformer extends BaseTransformer {
  transform(sourceFile: ts.SourceFile): ts.SourceFile {
    const visit = (node: ts.Node): ts.Node => {
      // 优化常量表达式
      if (ts.isBinaryExpression(node)) {
        return this.optimizeBinaryExpression(node);
      }
      
      // 移除未使用的变量声明
      if (ts.isVariableStatement(node)) {
        return this.removeUnusedVariables(node);
      }
      
      // 内联简单函数
      if (ts.isCallExpression(node)) {
        return this.inlineSimpleFunction(node);
      }
      
      return ts.visitEachChild(node, visit, this.context);
    };
    
    return ts.visitNode(sourceFile, visit) as ts.SourceFile;
  }
  
  private optimizeBinaryExpression(node: ts.BinaryExpression): ts.Expression {
    // 优化数字常量运算
    if (ts.isNumericLiteral(node.left) && ts.isNumericLiteral(node.right)) {
      const left = parseFloat(node.left.text);
      const right = parseFloat(node.right.text);
      let result: number;
      
      switch (node.operatorToken.kind) {
        case ts.SyntaxKind.PlusToken:
          result = left + right;
          break;
        case ts.SyntaxKind.MinusToken:
          result = left - right;
          break;
        case ts.SyntaxKind.AsteriskToken:
          result = left * right;
          break;
        case ts.SyntaxKind.SlashToken:
          result = left / right;
          break;
        default:
          return node;
      }
      
      return this.context.factory.createNumericLiteral(result.toString());
    }
    
    return node;
  }
  
  private removeUnusedVariables(node: ts.VariableStatement): ts.VariableStatement | undefined {
    // 简化实现：这里应该进行更复杂的使用分析
    const declarations = node.declarationList.declarations.filter(decl => {
      // 保留有初始化器的声明（可能有副作用）
      return !!decl.initializer;
    });
    
    if (declarations.length === 0) {
      return undefined; // 移除整个语句
    }
    
    if (declarations.length !== node.declarationList.declarations.length) {
      const newDeclarationList = this.context.factory.updateVariableDeclarationList(
        node.declarationList,
        declarations
      );
      
      return this.context.factory.updateVariableStatement(
        node,
        node.modifiers,
        newDeclarationList
      );
    }
    
    return node;
  }
  
  private inlineSimpleFunction(node: ts.CallExpression): ts.Expression {
    // 简化实现：内联简单的数学函数
    if (ts.isIdentifier(node.expression)) {
      const functionName = node.expression.text;
      
      if (functionName === 'Math.abs' && node.arguments.length === 1) {
        const arg = node.arguments[0];
        if (ts.isNumericLiteral(arg)) {
          const value = Math.abs(parseFloat(arg.text));
          return this.context.factory.createNumericLiteral(value.toString());
        }
      }
    }
    
    return node;
  }
}
```

### 高级转换模式

```typescript
/**
 * 装饰器转换器 - 将装饰器转换为函数调用
 */
class DecoratorTransformer extends BaseTransformer {
  transform(sourceFile: ts.SourceFile): ts.SourceFile {
    const visit = (node: ts.Node): ts.Node => {
      if (ts.isClassDeclaration(node) && node.modifiers) {
        return this.transformClassDecorators(node);
      }
      
      if (ts.isMethodDeclaration(node) && node.modifiers) {
        return this.transformMethodDecorators(node);
      }
      
      return ts.visitEachChild(node, visit, this.context);
    };
    
    return ts.visitNode(sourceFile, visit) as ts.SourceFile;
  }
  
  private transformClassDecorators(node: ts.ClassDeclaration): ts.ClassDeclaration {
    const decorators = node.modifiers?.filter(ts.isDecorator) || [];
    const otherModifiers = node.modifiers?.filter(mod => !ts.isDecorator(mod)) || [];
    
    if (decorators.length === 0) {
      return node;
    }
    
    // 移除装饰器修饰符
    const newClass = this.context.factory.updateClassDeclaration(
      node,
      otherModifiers.length > 0 ? otherModifiers : undefined,
      node.name,
      node.typeParameters,
      node.heritageClauses,
      node.members
    );
    
    // 创建装饰器调用
    let decoratedClass: ts.Expression = node.name || this.context.factory.createIdentifier('_class');
    
    for (const decorator of decorators.reverse()) {
      decoratedClass = this.context.factory.createCallExpression(
        decorator.expression,
        undefined,
        [decoratedClass]
      );
    }
    
    return newClass;
  }
  
  private transformMethodDecorators(node: ts.MethodDeclaration): ts.MethodDeclaration {
    const decorators = node.modifiers?.filter(ts.isDecorator) || [];
    const otherModifiers = node.modifiers?.filter(mod => !ts.isDecorator(mod)) || [];
    
    if (decorators.length === 0) {
      return node;
    }
    
    // 移除装饰器修饰符
    return this.context.factory.updateMethodDeclaration(
      node,
      otherModifiers.length > 0 ? otherModifiers : undefined,
      node.asteriskToken,
      node.name,
      node.questionToken,
      node.typeParameters,
      node.parameters,
      node.type,
      node.body
    );
  }
}

/**
 * 模块转换器 - ES模块到CommonJS
 */
class ModuleTransformer extends BaseTransformer {
  private imports: Map<string, string[]> = new Map();
  private exports: Set<string> = new Set();
  
  transform(sourceFile: ts.SourceFile): ts.SourceFile {
    // 第一遍：收集导入导出信息
    this.collectImportsExports(sourceFile);
    
    // 第二遍：转换语句
    const visit = (node: ts.Node): ts.Node => {
      if (ts.isImportDeclaration(node)) {
        return this.transformImportDeclaration(node);
      }
      
      if (ts.isExportDeclaration(node)) {
        return this.transformExportDeclaration(node);
      }
      
      if (ts.isExportAssignment(node)) {
        return this.transformExportAssignment(node);
      }
      
      return ts.visitEachChild(node, visit, this.context);
    };
    
    const transformedFile = ts.visitNode(sourceFile, visit) as ts.SourceFile;
    
    // 添加require语句到文件顶部
    const requireStatements = this.generateRequireStatements();
    const newStatements = [...requireStatements, ...transformedFile.statements];
    
    return this.context.factory.updateSourceFile(transformedFile, newStatements);
  }
  
  private collectImportsExports(sourceFile: ts.SourceFile): void {
    const visit = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
        const moduleName = node.moduleSpecifier.text;
        const importedNames: string[] = [];
        
        if (node.importClause) {
          if (node.importClause.name) {
            importedNames.push(node.importClause.name.text);
          }
          
          if (node.importClause.namedBindings) {
            if (ts.isNamespaceImport(node.importClause.namedBindings)) {
              importedNames.push(node.importClause.namedBindings.name.text);
            } else if (ts.isNamedImports(node.importClause.namedBindings)) {
              for (const element of node.importClause.namedBindings.elements) {
                importedNames.push(element.name.text);
              }
            }
          }
        }
        
        this.imports.set(moduleName, importedNames);
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(sourceFile);
  }
  
  private transformImportDeclaration(node: ts.ImportDeclaration): ts.Statement[] {
    if (!node.moduleSpecifier || !ts.isStringLiteral(node.moduleSpecifier)) {
      return [node];
    }
    
    const moduleName = node.moduleSpecifier.text;
    const statements: ts.Statement[] = [];
    
    // 创建require调用
    const requireCall = this.context.factory.createCallExpression(
      this.context.factory.createIdentifier('require'),
      undefined,
      [this.context.factory.createStringLiteral(moduleName)]
    );
    
    if (node.importClause) {
      // 默认导入
      if (node.importClause.name) {
        const varDecl = this.context.factory.createVariableDeclaration(
          node.importClause.name,
          undefined,
          undefined,
          requireCall
        );
        
        statements.push(
          this.context.factory.createVariableStatement(
            undefined,
            this.context.factory.createVariableDeclarationList([varDecl], ts.NodeFlags.Const)
          )
        );
      }
      
      // 命名导入
      if (node.importClause.namedBindings) {
        if (ts.isNamedImports(node.importClause.namedBindings)) {
          for (const element of node.importClause.namedBindings.elements) {
            const propertyAccess = this.context.factory.createPropertyAccessExpression(
              requireCall,
              element.propertyName || element.name
            );
            
            const varDecl = this.context.factory.createVariableDeclaration(
              element.name,
              undefined,
              undefined,
              propertyAccess
            );
            
            statements.push(
              this.context.factory.createVariableStatement(
                undefined,
                this.context.factory.createVariableDeclarationList([varDecl], ts.NodeFlags.Const)
              )
            );
          }
        }
      }
    }
    
    return statements;
  }
  
  private transformExportDeclaration(node: ts.ExportDeclaration): ts.Statement {
    // 简化实现
    return node;
  }
  
  private transformExportAssignment(node: ts.ExportAssignment): ts.Statement {
    // module.exports = expression
    return this.context.factory.createExpressionStatement(
      this.context.factory.createBinaryExpression(
        this.context.factory.createPropertyAccessExpression(
          this.context.factory.createIdentifier('module'),
          this.context.factory.createIdentifier('exports')
        ),
        this.context.factory.createToken(ts.SyntaxKind.EqualsToken),
        node.expression
      )
    );
  }
  
  private generateRequireStatements(): ts.Statement[] {
    // 这里可以生成额外的require语句
    return [];
  }
}
```

## 🔗 相关资源

- [TypeScript AST Viewer](https://ts-ast-viewer.com/)
- [TypeScript Transformer Handbook](https://github.com/madou/typescript-transformer-handbook)
- [AST Explorer](https://astexplorer.net/)
- [TypeScript Compiler API Documentation](https://github.com/Microsoft/TypeScript/wiki/Using-the-Compiler-API)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 理解AST的结构和节点类型
- [ ] 掌握AST的创建和工厂模式
- [ ] 能够实现各种遍历算法
- [ ] 掌握高级查询和搜索技术
- [ ] 能够创建自定义转换器
- [ ] 理解代码优化的AST技术
- [ ] 掌握模块系统转换
- [ ] 能够处理装饰器和元数据
- [ ] 理解AST在工具开发中的应用
- [ ] 能够调试和优化AST操作性能


**下一节：** [03-类型系统内部机制.md](./03-类型系统内部机制.md)