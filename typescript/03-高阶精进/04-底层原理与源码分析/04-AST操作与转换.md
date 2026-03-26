# AST 操作与转换 ⭐️⭐️⭐️⭐️⭐️

> 深入理解 TypeScript 抽象语法树(AST)的操作和转换技术，掌握编译器插件开发和代码转换的核心技能。

## 1. AST 基础概念

### 1.1 什么是 AST

抽象语法树(Abstract Syntax Tree, AST)是源代码的树状表示，它抽象了源代码的语法结构，忽略了一些细节如空格、注释等。

```typescript
// AST节点基础接口
interface ASTNode {
  kind: SyntaxKind; // 节点类型
  pos: number; // 开始位置
  end: number; // 结束位置
  flags: NodeFlags; // 节点标志
  parent?: Node; // 父节点
  getSourceFile(): SourceFile; // 获取源文件
  getStart(): number; // 获取开始位置
  getEnd(): number; // 获取结束位置
  getWidth(): number; // 获取宽度
  getText(): string; // 获取文本内容
}

// AST遍历器
class ASTTraverser {
  private sourceFile: SourceFile;
  private typeChecker: TypeChecker;

  constructor(sourceFile: SourceFile, typeChecker: TypeChecker) {
    this.sourceFile = sourceFile;
    this.typeChecker = typeChecker;
  }

  // 深度优先遍历
  traverse(node: Node, visitor: (node: Node) => void): void {
    visitor(node);

    // 遍历子节点
    forEachChild(node, (child) => {
      this.traverse(child, visitor);
    });
  }

  // 广度优先遍历
  traverseBFS(root: Node, visitor: (node: Node) => void): void {
    const queue: Node[] = [root];

    while (queue.length > 0) {
      const node = queue.shift()!;
      visitor(node);

      forEachChild(node, (child) => {
        queue.push(child);
      });
    }
  }

  // 查找特定类型的节点
  findNodes<T extends Node>(root: Node, kind: SyntaxKind): T[] {
    const results: T[] = [];

    this.traverse(root, (node) => {
      if (node.kind === kind) {
        results.push(node as T);
      }
    });

    return results;
  }

  // 查找符合条件的节点
  findNodesByPredicate<T extends Node>(
    root: Node,
    predicate: (node: Node) => node is T
  ): T[] {
    const results: T[] = [];

    this.traverse(root, (node) => {
      if (predicate(node)) {
        results.push(node);
      }
    });

    return results;
  }

  // 获取节点的祖先路径
  getAncestorPath(node: Node): Node[] {
    const path: Node[] = [];
    let current: Node | undefined = node;

    while (current) {
      path.unshift(current);
      current = current.parent;
    }

    return path;
  }

  // 获取节点的兄弟节点
  getSiblings(node: Node): Node[] {
    if (!node.parent) return [];

    const siblings: Node[] = [];
    forEachChild(node.parent, (child) => {
      if (child !== node) {
        siblings.push(child);
      }
    });

    return siblings;
  }

  // 获取节点的下一个兄弟节点
  getNextSibling(node: Node): Node | undefined {
    if (!node.parent) return undefined;

    let found = false;
    let nextSibling: Node | undefined;

    forEachChild(node.parent, (child) => {
      if (found && !nextSibling) {
        nextSibling = child;
      }
      if (child === node) {
        found = true;
      }
    });

    return nextSibling;
  }

  // 获取节点的前一个兄弟节点
  getPreviousSibling(node: Node): Node | undefined {
    if (!node.parent) return undefined;

    let previousSibling: Node | undefined;

    forEachChild(node.parent, (child) => {
      if (child === node) {
        return;
      }
      previousSibling = child;
    });

    return previousSibling;
  }
}
```

## 4. 使用示例

### 4.1 完整的 AST 操作示例

```typescript
// AST操作演示
class ASTOperationDemo {
  private program: Program;
  private typeChecker: TypeChecker;
  private sourceFile: SourceFile;

  constructor(fileName: string, sourceCode: string) {
    // 创建程序
    const compilerHost = createCompilerHost({});
    compilerHost.getSourceFile = (name) => {
      if (name === fileName) {
        return createSourceFile(name, sourceCode, ScriptTarget.Latest);
      }
      return undefined;
    };

    this.program = createProgram([fileName], {}, compilerHost);
    this.typeChecker = this.program.getTypeChecker();
    this.sourceFile = this.program.getSourceFile(fileName)!;
  }

  // 演示AST遍历
  demonstrateTraversal(): void {
    console.log("=== AST遍历演示 ===");

    const traverser = new ASTTraverser(this.sourceFile, this.typeChecker);

    // 查找所有函数声明
    const functions = traverser.findNodes<FunctionDeclaration>(
      this.sourceFile,
      SyntaxKind.FunctionDeclaration
    );

    console.log(`找到 ${functions.length} 个函数声明:`);
    functions.forEach((func) => {
      console.log(`- ${func.name?.text || "匿名函数"}`);
    });

    // 查找所有类声明
    const classes = traverser.findNodes<ClassDeclaration>(
      this.sourceFile,
      SyntaxKind.ClassDeclaration
    );

    console.log(`找到 ${classes.length} 个类声明:`);
    classes.forEach((cls) => {
      console.log(`- ${cls.name?.text || "匿名类"}`);
    });
  }

  // 演示节点分析
  demonstrateNodeAnalysis(): void {
    console.log("\n=== 节点分析演示 ===");

    const analyzer = new ASTNodeAnalyzer(this.typeChecker);

    // 分析第一个函数声明
    const functions = this.findNodesByKind<FunctionDeclaration>(
      SyntaxKind.FunctionDeclaration
    );

    if (functions.length > 0) {
      const analysis = analyzer.analyzeNodeType(functions[0]);
      console.log("函数分析结果:", JSON.stringify(analysis, null, 2));
    }
  }

  // 演示模式匹配
  demonstratePatternMatching(): void {
    console.log("\n=== 模式匹配演示 ===");

    const matcher = new ASTPatternMatcher(this.typeChecker);

    // 匹配console.log调用
    const consoleLogPattern: FunctionCallPattern = {
      function: {
        kind: SyntaxKind.PropertyAccessExpression,
        text: "console.log",
      },
    };

    const callExpressions = this.findNodesByKind<CallExpression>(
      SyntaxKind.CallExpression
    );

    const consoleLogCalls = callExpressions.filter((call) =>
      matcher.matchFunctionCall(call, consoleLogPattern)
    );

    console.log(`找到 ${consoleLogCalls.length} 个console.log调用`);
  }

  // 演示代码转换
  demonstrateTransformation(): void {
    console.log("\n=== 代码转换演示 ===");

    const factory = new TransformerFactory(this.typeChecker);

    // 创建console移除转换器
    const consoleRemovalTransformer = factory.createConsoleRemovalTransformer();

    // 应用转换
    const result = transform(this.sourceFile, [consoleRemovalTransformer]);

    // 打印转换后的代码
    const printer = createPrinter();
    const transformedCode = printer.printFile(result.transformed[0]);

    console.log("转换后的代码:");
    console.log(transformedCode);

    // 清理资源
    result.dispose();
  }

  // 演示代码生成
  demonstrateCodeGeneration(): void {
    console.log("\n=== 代码生成演示 ===");

    const factory = createNodeFactory();
    const generator = new CodeGenerator(factory, this.typeChecker);

    // 生成一个简单的类
    const classConfig: ClassConfig = {
      name: "GeneratedClass",
      modifiers: [factory.createModifier(SyntaxKind.ExportKeyword)],
      properties: [
        {
          name: "name",
          type: factory.createKeywordTypeNode(SyntaxKind.StringKeyword),
          modifiers: [factory.createModifier(SyntaxKind.PrivateKeyword)],
        },
        {
          name: "age",
          type: factory.createKeywordTypeNode(SyntaxKind.NumberKeyword),
          modifiers: [factory.createModifier(SyntaxKind.PrivateKeyword)],
        },
      ],
      constructor: {
        parameters: [
          factory.createParameterDeclaration(
            undefined,
            undefined,
            "name",
            undefined,
            factory.createKeywordTypeNode(SyntaxKind.StringKeyword)
          ),
          factory.createParameterDeclaration(
            undefined,
            undefined,
            "age",
            undefined,
            factory.createKeywordTypeNode(SyntaxKind.NumberKeyword)
          ),
        ],
        statements: [
          factory.createExpressionStatement(
            factory.createBinaryExpression(
              factory.createPropertyAccessExpression(
                factory.createThis(),
                "name"
              ),
              SyntaxKind.EqualsToken,
              factory.createIdentifier("name")
            )
          ),
          factory.createExpressionStatement(
            factory.createBinaryExpression(
              factory.createPropertyAccessExpression(
                factory.createThis(),
                "age"
              ),
              SyntaxKind.EqualsToken,
              factory.createIdentifier("age")
            )
          ),
        ],
      },
      methods: [
        {
          name: "getName",
          modifiers: [factory.createModifier(SyntaxKind.PublicKeyword)],
          parameters: [],
          returnType: factory.createKeywordTypeNode(SyntaxKind.StringKeyword),
          statements: [
            factory.createReturnStatement(
              factory.createPropertyAccessExpression(
                factory.createThis(),
                "name"
              )
            ),
          ],
        },
        {
          name: "getAge",
          modifiers: [factory.createModifier(SyntaxKind.PublicKeyword)],
          parameters: [],
          returnType: factory.createKeywordTypeNode(SyntaxKind.NumberKeyword),
          statements: [
            factory.createReturnStatement(
              factory.createPropertyAccessExpression(
                factory.createThis(),
                "age"
              )
            ),
          ],
        },
      ],
    };

    const generatedClass = generator.generateClass(classConfig);

    // 打印生成的代码
    const printer = createPrinter();
    const generatedCode = printer.printNode(
      EmitHint.Unspecified,
      generatedClass,
      this.sourceFile
    );

    console.log("生成的类代码:");
    console.log(generatedCode);
  }

  // 演示重构工具
  demonstrateRefactoring(): void {
    console.log("\n=== 重构工具演示 ===");

    // 创建语言服务（简化版）
    const languageService = createLanguageService({
      getScriptFileNames: () => [this.sourceFile.fileName],
      getScriptVersion: () => "1",
      getScriptSnapshot: (fileName) => {
        if (fileName === this.sourceFile.fileName) {
          return ScriptSnapshot.fromString(this.sourceFile.getFullText());
        }
        return undefined;
      },
      getCurrentDirectory: () => "",
      getCompilationSettings: () => ({}),
      getDefaultLibFileName: () => "lib.d.ts",
    });

    const refactoringTool = new CodeRefactoringTool(
      this.typeChecker,
      languageService
    );

    // 演示重命名（模拟）
    console.log("重构工具已创建，可以执行各种重构操作");
  }

  // 辅助方法：按类型查找节点
  private findNodesByKind<T extends Node>(kind: SyntaxKind): T[] {
    const results: T[] = [];

    function visit(node: Node) {
      if (node.kind === kind) {
        results.push(node as T);
      }
      forEachChild(node, visit);
    }

    visit(this.sourceFile);
    return results;
  }

  // 运行所有演示
  runAllDemos(): void {
    this.demonstrateTraversal();
    this.demonstrateNodeAnalysis();
    this.demonstratePatternMatching();
    this.demonstrateTransformation();
    this.demonstrateCodeGeneration();
    this.demonstrateRefactoring();
  }
}

// 使用示例
const demoCode = `
class Person {
  private name: string;
  private age: number;
  
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
    console.log('Person created');
  }
  
  getName(): string {
    console.log('Getting name');
    return this.name;
  }
  
  getAge(): number {
    return this.age;
  }
}

function createPerson(name: string, age: number): Person {
  console.log('Creating person');
  return new Person(name, age);
}

const person = createPerson('Alice', 30);
console.log(person.getName());
`;

// 运行演示
const demo = new ASTOperationDemo("demo.ts", demoCode);
demo.runAllDemos();
```

### 4.2 自定义转换器示例

```typescript
// 自定义转换器：添加日志装饰器
class LoggingDecoratorTransformer extends ASTTransformer {
  private methodsToLog: Set<string>;

  constructor(
    context: TransformationContext,
    typeChecker: TypeChecker,
    methodsToLog: string[]
  ) {
    super(context, typeChecker);
    this.methodsToLog = new Set(methodsToLog);
  }

  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    if (isMethodDeclaration(node) && isIdentifier(node.name)) {
      if (this.methodsToLog.has(node.name.text)) {
        return this.addLoggingDecorator(node) as any;
      }
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }

  private addLoggingDecorator(method: MethodDeclaration): MethodDeclaration {
    // 创建@Log装饰器
    const logDecorator = this.factory.createDecorator(
      this.factory.createIdentifier("Log")
    );

    const existingDecorators = getDecorators(method) || [];
    const allDecorators = [logDecorator, ...existingDecorators];

    return this.factory.updateMethodDeclaration(
      method,
      allDecorators,
      getModifiers(method),
      method.asteriskToken,
      method.name,
      method.questionToken,
      method.typeParameters,
      method.parameters,
      method.type,
      method.body
    );
  }
}

// 自定义转换器：性能监控
class PerformanceMonitoringTransformer extends ASTTransformer {
  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    if (isFunctionDeclaration(node) || isMethodDeclaration(node)) {
      return this.addPerformanceMonitoring(node) as any;
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }

  private addPerformanceMonitoring<
    T extends FunctionDeclaration | MethodDeclaration
  >(node: T): T {
    if (!node.body) return node;

    const functionName = this.getFunctionName(node);

    // 创建性能监控语句
    const startTime = this.factory.createVariableStatement(
      undefined,
      this.factory.createVariableDeclarationList(
        [
          this.factory.createVariableDeclaration(
            "startTime",
            undefined,
            undefined,
            this.factory.createCallExpression(
              this.factory.createPropertyAccessExpression(
                this.factory.createIdentifier("performance"),
                "now"
              ),
              undefined,
              []
            )
          ),
        ],
        NodeFlags.Const
      )
    );

    const endTime = this.factory.createVariableStatement(
      undefined,
      this.factory.createVariableDeclarationList(
        [
          this.factory.createVariableDeclaration(
            "endTime",
            undefined,
            undefined,
            this.factory.createCallExpression(
              this.factory.createPropertyAccessExpression(
                this.factory.createIdentifier("performance"),
                "now"
              ),
              undefined,
              []
            )
          ),
        ],
        NodeFlags.Const
      )
    );

    const logStatement = this.factory.createExpressionStatement(
      this.factory.createCallExpression(
        this.factory.createPropertyAccessExpression(
          this.factory.createIdentifier("console"),
          "log"
        ),
        undefined,
        [
          this.factory.createTemplateExpression(
            this.factory.createTemplateHead(`${functionName} 执行时间: `),
            [
              this.factory.createTemplateSpan(
                this.factory.createBinaryExpression(
                  this.factory.createIdentifier("endTime"),
                  SyntaxKind.MinusToken,
                  this.factory.createIdentifier("startTime")
                ),
                this.factory.createTemplateTail("ms")
              ),
            ]
          ),
        ]
      )
    );

    // 创建新的函数体
    const newStatements = [
      startTime,
      ...node.body.statements,
      endTime,
      logStatement,
    ];

    const newBody = this.factory.createBlock(newStatements, true);

    if (isFunctionDeclaration(node)) {
      return this.factory.updateFunctionDeclaration(
        node,
        getDecorators(node),
        getModifiers(node),
        node.asteriskToken,
        node.name,
        node.typeParameters,
        node.parameters,
        node.type,
        newBody
      ) as any;
    } else {
      return this.factory.updateMethodDeclaration(
        node,
        getDecorators(node),
        getModifiers(node),
        node.asteriskToken,
        node.name,
        node.questionToken,
        node.typeParameters,
        node.parameters,
        node.type,
        newBody
      ) as any;
    }
  }

  private getFunctionName(
    node: FunctionDeclaration | MethodDeclaration
  ): string {
    if (isFunctionDeclaration(node)) {
      return node.name?.text || "匿名函数";
    } else {
      return node.name.getText();
    }
  }
}
```

## 5. 学习资源

### 5.1 官方文档

- [TypeScript Compiler API](https://github.com/Microsoft/TypeScript/wiki/Using-the-Compiler-API)
- [TypeScript AST Viewer](https://ts-ast-viewer.com/)
- [TypeScript Transformer Handbook](https://github.com/madou/typescript-transformer-handbook)

### 5.2 相关工具

- **ts-morph**: TypeScript 编译器 API 的高级封装
- **ts-node**: 直接运行 TypeScript 代码
- **ttypescript**: 支持自定义转换器的 TypeScript 编译器
- **babel**: JavaScript 转换器，支持 TypeScript

### 5.3 开源项目

- **ESLint TypeScript**: TypeScript 的 ESLint 规则
- **Prettier**: 代码格式化工具
- **TypeDoc**: TypeScript 文档生成器
- **ts-jest**: Jest 的 TypeScript 支持

### 5.4 学习建议

1. **从简单开始**: 先学会基本的 AST 遍历和节点操作
2. **实践为主**: 通过实际项目加深理解
3. **阅读源码**: 研究优秀工具的实现方式
4. **社区参与**: 参与开源项目，贡献代码


**下一节**: [TypeScript 编译器插件开发](./05-编译器插件开发.md)

**相关章节**:

- [TypeScript 编译器架构](./01-TypeScript编译器架构.md)
- [TypeScript 类型系统实现](./02-TypeScript类型系统实现.md)
- [语言服务架构分析](./03-语言服务架构分析.md)

### 3.2 AST 模式匹配

```typescript
// AST模式匹配器
class ASTPatternMatcher {
  private typeChecker: TypeChecker;

  constructor(typeChecker: TypeChecker) {
    this.typeChecker = typeChecker;
  }

  // 匹配函数调用模式
  matchFunctionCall(
    node: Node,
    pattern: FunctionCallPattern
  ): FunctionCallMatch | null {
    if (!isCallExpression(node)) return null;

    // 匹配函数名
    if (!this.matchExpression(node.expression, pattern.function)) {
      return null;
    }

    // 匹配参数
    if (pattern.arguments) {
      if (node.arguments.length !== pattern.arguments.length) {
        return null;
      }

      for (let i = 0; i < pattern.arguments.length; i++) {
        if (!this.matchExpression(node.arguments[i], pattern.arguments[i])) {
          return null;
        }
      }
    }

    return {
      node,
      function: node.expression,
      arguments: Array.from(node.arguments),
      typeArguments: node.typeArguments
        ? Array.from(node.typeArguments)
        : undefined,
    };
  }

  // 匹配类声明模式
  matchClassDeclaration(
    node: Node,
    pattern: ClassDeclarationPattern
  ): ClassDeclarationMatch | null {
    if (!isClassDeclaration(node)) return null;

    // 匹配类名
    if (pattern.name && node.name) {
      if (!this.matchIdentifier(node.name, pattern.name)) {
        return null;
      }
    }

    // 匹配修饰符
    if (pattern.modifiers) {
      const modifiers = getModifiers(node);
      if (!this.matchModifiers(modifiers, pattern.modifiers)) {
        return null;
      }
    }

    // 匹配继承
    if (pattern.extends) {
      const extendsClause = node.heritageClauses?.find(
        (clause) => clause.token === SyntaxKind.ExtendsKeyword
      );
      if (
        !extendsClause ||
        !this.matchHeritageClause(extendsClause, pattern.extends)
      ) {
        return null;
      }
    }

    // 匹配实现
    if (pattern.implements) {
      const implementsClause = node.heritageClauses?.find(
        (clause) => clause.token === SyntaxKind.ImplementsKeyword
      );
      if (
        !implementsClause ||
        !this.matchHeritageClause(implementsClause, pattern.implements)
      ) {
        return null;
      }
    }

    return {
      node,
      name: node.name,
      modifiers: getModifiers(node),
      members: Array.from(node.members),
      typeParameters: node.typeParameters
        ? Array.from(node.typeParameters)
        : undefined,
      heritageClauses: node.heritageClauses
        ? Array.from(node.heritageClauses)
        : undefined,
    };
  }

  // 匹配方法声明模式
  matchMethodDeclaration(
    node: Node,
    pattern: MethodDeclarationPattern
  ): MethodDeclarationMatch | null {
    if (!isMethodDeclaration(node)) return null;

    // 匹配方法名
    if (pattern.name && !this.matchPropertyName(node.name, pattern.name)) {
      return null;
    }

    // 匹配修饰符
    if (pattern.modifiers) {
      const modifiers = getModifiers(node);
      if (!this.matchModifiers(modifiers, pattern.modifiers)) {
        return null;
      }
    }

    // 匹配参数
    if (pattern.parameters) {
      if (!this.matchParameters(node.parameters, pattern.parameters)) {
        return null;
      }
    }

    // 匹配返回类型
    if (pattern.returnType && node.type) {
      if (!this.matchTypeNode(node.type, pattern.returnType)) {
        return null;
      }
    }

    return {
      node,
      name: node.name,
      modifiers: getModifiers(node),
      parameters: Array.from(node.parameters),
      returnType: node.type,
      body: node.body,
      typeParameters: node.typeParameters
        ? Array.from(node.typeParameters)
        : undefined,
    };
  }

  // 匹配属性访问模式
  matchPropertyAccess(
    node: Node,
    pattern: PropertyAccessPattern
  ): PropertyAccessMatch | null {
    if (!isPropertyAccessExpression(node)) return null;

    // 匹配对象表达式
    if (
      pattern.object &&
      !this.matchExpression(node.expression, pattern.object)
    ) {
      return null;
    }

    // 匹配属性名
    if (
      pattern.property &&
      !this.matchIdentifier(node.name, pattern.property)
    ) {
      return null;
    }

    return {
      node,
      object: node.expression,
      property: node.name,
    };
  }

  // 匹配变量声明模式
  matchVariableDeclaration(
    node: Node,
    pattern: VariableDeclarationPattern
  ): VariableDeclarationMatch | null {
    if (!isVariableDeclaration(node)) return null;

    // 匹配变量名
    if (pattern.name && !this.matchBindingName(node.name, pattern.name)) {
      return null;
    }

    // 匹配类型
    if (pattern.type && node.type) {
      if (!this.matchTypeNode(node.type, pattern.type)) {
        return null;
      }
    }

    // 匹配初始化器
    if (pattern.initializer && node.initializer) {
      if (!this.matchExpression(node.initializer, pattern.initializer)) {
        return null;
      }
    }

    return {
      node,
      name: node.name,
      type: node.type,
      initializer: node.initializer,
    };
  }

  // 辅助方法：匹配表达式
  private matchExpression(
    node: Expression,
    pattern: ExpressionPattern
  ): boolean {
    if (pattern.kind && node.kind !== pattern.kind) {
      return false;
    }

    if (pattern.text && node.getText() !== pattern.text) {
      return false;
    }

    if (pattern.type) {
      const nodeType = this.typeChecker.getTypeAtLocation(node);
      const typeString = this.typeChecker.typeToString(nodeType);
      if (typeString !== pattern.type) {
        return false;
      }
    }

    return true;
  }

  // 辅助方法：匹配标识符
  private matchIdentifier(
    node: Identifier,
    pattern: IdentifierPattern
  ): boolean {
    if (pattern.text && node.text !== pattern.text) {
      return false;
    }

    if (pattern.regex && !pattern.regex.test(node.text)) {
      return false;
    }

    return true;
  }

  // 辅助方法：匹配修饰符
  private matchModifiers(
    modifiers: readonly Modifier[] | undefined,
    pattern: ModifierPattern[]
  ): boolean {
    if (!modifiers && pattern.length > 0) return false;
    if (!modifiers) return true;

    for (const patternModifier of pattern) {
      const found = modifiers.some((modifier) => {
        if (patternModifier.kind && modifier.kind !== patternModifier.kind) {
          return false;
        }
        return true;
      });

      if (!found) return false;
    }

    return true;
  }

  // 辅助方法：匹配继承子句
  private matchHeritageClause(
    clause: HeritageClause,
    pattern: HeritageClausePattern
  ): boolean {
    if (pattern.token && clause.token !== pattern.token) {
      return false;
    }

    if (pattern.types) {
      if (clause.types.length !== pattern.types.length) {
        return false;
      }

      for (let i = 0; i < pattern.types.length; i++) {
        if (
          !this.matchExpressionWithTypeArguments(
            clause.types[i],
            pattern.types[i]
          )
        ) {
          return false;
        }
      }
    }

    return true;
  }

  // 辅助方法：匹配带类型参数的表达式
  private matchExpressionWithTypeArguments(
    node: ExpressionWithTypeArguments,
    pattern: ExpressionWithTypeArgumentsPattern
  ): boolean {
    if (!this.matchExpression(node.expression, pattern.expression)) {
      return false;
    }

    if (pattern.typeArguments && node.typeArguments) {
      if (node.typeArguments.length !== pattern.typeArguments.length) {
        return false;
      }

      for (let i = 0; i < pattern.typeArguments.length; i++) {
        if (
          !this.matchTypeNode(node.typeArguments[i], pattern.typeArguments[i])
        ) {
          return false;
        }
      }
    }

    return true;
  }

  // 辅助方法：匹配属性名
  private matchPropertyName(
    node: PropertyName,
    pattern: PropertyNamePattern
  ): boolean {
    if (isIdentifier(node) && pattern.identifier) {
      return this.matchIdentifier(node, pattern.identifier);
    }

    if (isStringLiteral(node) && pattern.stringLiteral) {
      return node.text === pattern.stringLiteral;
    }

    if (isNumericLiteral(node) && pattern.numericLiteral) {
      return node.text === pattern.numericLiteral;
    }

    return false;
  }

  // 辅助方法：匹配参数
  private matchParameters(
    parameters: NodeArray<ParameterDeclaration>,
    pattern: ParameterPattern[]
  ): boolean {
    if (parameters.length !== pattern.length) {
      return false;
    }

    for (let i = 0; i < parameters.length; i++) {
      if (!this.matchParameter(parameters[i], pattern[i])) {
        return false;
      }
    }

    return true;
  }

  // 辅助方法：匹配单个参数
  private matchParameter(
    node: ParameterDeclaration,
    pattern: ParameterPattern
  ): boolean {
    if (pattern.name && !this.matchBindingName(node.name, pattern.name)) {
      return false;
    }

    if (pattern.type && node.type) {
      if (!this.matchTypeNode(node.type, pattern.type)) {
        return false;
      }
    }

    if (pattern.optional !== undefined) {
      const isOptional = !!node.questionToken;
      if (isOptional !== pattern.optional) {
        return false;
      }
    }

    return true;
  }

  // 辅助方法：匹配绑定名
  private matchBindingName(
    node: BindingName,
    pattern: BindingNamePattern
  ): boolean {
    if (isIdentifier(node) && pattern.identifier) {
      return this.matchIdentifier(node, pattern.identifier);
    }

    // 可以扩展支持解构模式
    return false;
  }

  // 辅助方法：匹配类型节点
  private matchTypeNode(node: TypeNode, pattern: TypeNodePattern): boolean {
    if (pattern.kind && node.kind !== pattern.kind) {
      return false;
    }

    if (pattern.text && node.getText() !== pattern.text) {
      return false;
    }

    return true;
  }
}

// 模式接口定义
interface FunctionCallPattern {
  function: ExpressionPattern;
  arguments?: ExpressionPattern[];
  typeArguments?: TypeNodePattern[];
}

interface ClassDeclarationPattern {
  name?: IdentifierPattern;
  modifiers?: ModifierPattern[];
  extends?: HeritageClausePattern;
  implements?: HeritageClausePattern;
  typeParameters?: TypeParameterPattern[];
}

interface MethodDeclarationPattern {
  name?: PropertyNamePattern;
  modifiers?: ModifierPattern[];
  parameters?: ParameterPattern[];
  returnType?: TypeNodePattern;
  typeParameters?: TypeParameterPattern[];
}

interface PropertyAccessPattern {
  object?: ExpressionPattern;
  property?: IdentifierPattern;
}

interface VariableDeclarationPattern {
  name?: BindingNamePattern;
  type?: TypeNodePattern;
  initializer?: ExpressionPattern;
}

interface ExpressionPattern {
  kind?: SyntaxKind;
  text?: string;
  type?: string;
}

interface IdentifierPattern {
  text?: string;
  regex?: RegExp;
}

interface ModifierPattern {
  kind?: SyntaxKind;
}

interface HeritageClausePattern {
  token?: SyntaxKind;
  types?: ExpressionWithTypeArgumentsPattern[];
}

interface ExpressionWithTypeArgumentsPattern {
  expression: ExpressionPattern;
  typeArguments?: TypeNodePattern[];
}

interface PropertyNamePattern {
  identifier?: IdentifierPattern;
  stringLiteral?: string;
  numericLiteral?: string;
}

interface ParameterPattern {
  name?: BindingNamePattern;
  type?: TypeNodePattern;
  optional?: boolean;
}

interface BindingNamePattern {
  identifier?: IdentifierPattern;
}

interface TypeNodePattern {
  kind?: SyntaxKind;
  text?: string;
}

interface TypeParameterPattern {
  name?: IdentifierPattern;
  constraint?: TypeNodePattern;
  default?: TypeNodePattern;
}

// 匹配结果接口
interface FunctionCallMatch {
  node: CallExpression;
  function: Expression;
  arguments: Expression[];
  typeArguments?: TypeNode[];
}

interface ClassDeclarationMatch {
  node: ClassDeclaration;
  name?: Identifier;
  modifiers?: readonly Modifier[];
  members: ClassElement[];
  typeParameters?: TypeParameterDeclaration[];
  heritageClauses?: HeritageClause[];
}

interface MethodDeclarationMatch {
  node: MethodDeclaration;
  name: PropertyName;
  modifiers?: readonly Modifier[];
  parameters: ParameterDeclaration[];
  returnType?: TypeNode;
  body?: Block;
  typeParameters?: TypeParameterDeclaration[];
}

interface PropertyAccessMatch {
  node: PropertyAccessExpression;
  object: Expression;
  property: Identifier;
}

interface VariableDeclarationMatch {
  node: VariableDeclaration;
  name: BindingName;
  type?: TypeNode;
  initializer?: Expression;
}
```

### 3.3 代码重构工具

```typescript
// 代码重构工具
class CodeRefactoringTool {
  private typeChecker: TypeChecker;
  private languageService: LanguageService;
  private patternMatcher: ASTPatternMatcher;

  constructor(typeChecker: TypeChecker, languageService: LanguageService) {
    this.typeChecker = typeChecker;
    this.languageService = languageService;
    this.patternMatcher = new ASTPatternMatcher(typeChecker);
  }

  // 提取方法重构
  extractMethod(
    sourceFile: SourceFile,
    start: number,
    end: number,
    methodName: string
  ): RefactoringResult {
    const selectedNodes = this.getNodesInRange(sourceFile, start, end);
    if (selectedNodes.length === 0) {
      return { success: false, error: "没有选中有效的代码块" };
    }

    // 分析选中代码的依赖
    const analysis = this.analyzeCodeBlock(selectedNodes);

    // 创建新方法
    const methodDeclaration = this.createExtractedMethod(
      methodName,
      analysis.parameters,
      analysis.returnType,
      selectedNodes
    );

    // 创建方法调用
    const methodCall = this.createMethodCall(methodName, analysis.arguments);

    // 应用重构
    const changes = this.applyExtractMethodRefactoring(
      sourceFile,
      selectedNodes,
      methodDeclaration,
      methodCall
    );

    return {
      success: true,
      changes,
      description: `提取方法 ${methodName}`,
    };
  }

  // 内联方法重构
  inlineMethod(
    sourceFile: SourceFile,
    methodDeclaration: MethodDeclaration
  ): RefactoringResult {
    // 查找所有方法调用
    const methodCalls = this.findMethodCalls(sourceFile, methodDeclaration);

    if (methodCalls.length === 0) {
      return { success: false, error: "没有找到方法调用" };
    }

    // 检查是否可以内联
    const canInline = this.canInlineMethod(methodDeclaration);
    if (!canInline.success) {
      return { success: false, error: canInline.reason };
    }

    // 应用内联重构
    const changes = this.applyInlineMethodRefactoring(
      sourceFile,
      methodDeclaration,
      methodCalls
    );

    return {
      success: true,
      changes,
      description: `内联方法 ${methodDeclaration.name?.getText()}`,
    };
  }

  // 重命名符号重构
  renameSymbol(
    sourceFile: SourceFile,
    position: number,
    newName: string
  ): RefactoringResult {
    // 获取符号信息
    const symbol = this.languageService.getSymbolAtLocation(
      sourceFile.fileName,
      position
    );
    if (!symbol) {
      return { success: false, error: "没有找到符号" };
    }

    // 查找所有引用
    const references = this.languageService.findReferences(
      sourceFile.fileName,
      position
    );

    if (!references) {
      return { success: false, error: "没有找到引用" };
    }

    // 应用重命名重构
    const changes = this.applyRenameRefactoring(references, newName);

    return {
      success: true,
      changes,
      description: `重命名符号为 ${newName}`,
    };
  }

  // 提取变量重构
  extractVariable(
    sourceFile: SourceFile,
    start: number,
    end: number,
    variableName: string
  ): RefactoringResult {
    const selectedNode = this.getExpressionInRange(sourceFile, start, end);
    if (!selectedNode) {
      return { success: false, error: "没有选中有效的表达式" };
    }

    // 分析表达式类型
    const expressionType = this.typeChecker.getTypeAtLocation(selectedNode);
    const typeString = this.typeChecker.typeToString(expressionType);

    // 创建变量声明
    const variableDeclaration = this.createVariableDeclaration(
      variableName,
      typeString,
      selectedNode
    );

    // 创建变量引用
    const variableReference = this.createVariableReference(variableName);

    // 应用重构
    const changes = this.applyExtractVariableRefactoring(
      sourceFile,
      selectedNode,
      variableDeclaration,
      variableReference
    );

    return {
      success: true,
      changes,
      description: `提取变量 ${variableName}`,
    };
  }

  // 内联变量重构
  inlineVariable(
    sourceFile: SourceFile,
    variableDeclaration: VariableDeclaration
  ): RefactoringResult {
    if (!variableDeclaration.initializer) {
      return { success: false, error: "变量没有初始化器" };
    }

    // 查找所有变量引用
    const references = this.findVariableReferences(
      sourceFile,
      variableDeclaration
    );

    // 检查是否可以内联
    const canInline = this.canInlineVariable(variableDeclaration, references);
    if (!canInline.success) {
      return { success: false, error: canInline.reason };
    }

    // 应用内联重构
    const changes = this.applyInlineVariableRefactoring(
      sourceFile,
      variableDeclaration,
      references
    );

    return {
      success: true,
      changes,
      description: `内联变量 ${variableDeclaration.name.getText()}`,
    };
  }

  // 移动成员重构
  moveMember(
    sourceFile: SourceFile,
    member: ClassElement,
    targetClass: ClassDeclaration
  ): RefactoringResult {
    // 检查是否可以移动
    const canMove = this.canMoveMember(member, targetClass);
    if (!canMove.success) {
      return { success: false, error: canMove.reason };
    }

    // 分析成员依赖
    const dependencies = this.analyzeMemberDependencies(member);

    // 应用移动重构
    const changes = this.applyMoveMemberRefactoring(
      sourceFile,
      member,
      targetClass,
      dependencies
    );

    return {
      success: true,
      changes,
      description: `移动成员到 ${targetClass.name?.getText()}`,
    };
  }

  // 辅助方法：获取范围内的节点
  private getNodesInRange(
    sourceFile: SourceFile,
    start: number,
    end: number
  ): Node[] {
    const nodes: Node[] = [];

    function visit(node: Node) {
      if (node.getStart() >= start && node.getEnd() <= end) {
        nodes.push(node);
      } else if (node.getStart() < end && node.getEnd() > start) {
        forEachChild(node, visit);
      }
    }

    visit(sourceFile);
    return nodes;
  }

  // 辅助方法：获取范围内的表达式
  private getExpressionInRange(
    sourceFile: SourceFile,
    start: number,
    end: number
  ): Expression | null {
    let result: Expression | null = null;

    function visit(node: Node) {
      if (
        isExpression(node) &&
        node.getStart() >= start &&
        node.getEnd() <= end
      ) {
        if (
          !result ||
          node.getEnd() - node.getStart() < result.getEnd() - result.getStart()
        ) {
          result = node;
        }
      }
      forEachChild(node, visit);
    }

    visit(sourceFile);
    return result;
  }

  // 辅助方法：分析代码块
  private analyzeCodeBlock(nodes: Node[]): CodeBlockAnalysis {
    const usedVariables = new Set<string>();
    const declaredVariables = new Set<string>();
    let hasReturn = false;

    // 分析变量使用和声明
    for (const node of nodes) {
      this.analyzeVariableUsage(node, usedVariables, declaredVariables);
      if (this.hasReturnStatement(node)) {
        hasReturn = true;
      }
    }

    // 计算参数（外部变量）
    const parameters: string[] = [];
    for (const variable of usedVariables) {
      if (!declaredVariables.has(variable)) {
        parameters.push(variable);
      }
    }

    // 确定返回类型
    const returnType = hasReturn ? "any" : "void";

    return {
      parameters,
      arguments: parameters,
      returnType,
      hasReturn,
    };
  }

  // 辅助方法：分析变量使用
  private analyzeVariableUsage(
    node: Node,
    used: Set<string>,
    declared: Set<string>
  ): void {
    if (isIdentifier(node)) {
      used.add(node.text);
    } else if (isVariableDeclaration(node) && isIdentifier(node.name)) {
      declared.add(node.name.text);
    }

    forEachChild(node, (child) =>
      this.analyzeVariableUsage(child, used, declared)
    );
  }

  // 辅助方法：检查是否有返回语句
  private hasReturnStatement(node: Node): boolean {
    if (isReturnStatement(node)) {
      return true;
    }

    let hasReturn = false;
    forEachChild(node, (child) => {
      if (this.hasReturnStatement(child)) {
        hasReturn = true;
      }
    });

    return hasReturn;
  }

  // 辅助方法：创建提取的方法
  private createExtractedMethod(
    name: string,
    parameters: string[],
    returnType: string,
    statements: Node[]
  ): MethodDeclaration {
    const factory = createNodeFactory();

    // 创建参数
    const params = parameters.map((param) =>
      factory.createParameterDeclaration(
        undefined,
        undefined,
        param,
        undefined,
        factory.createKeywordTypeNode(SyntaxKind.AnyKeyword)
      )
    );

    // 创建方法体
    const body = factory.createBlock(
      statements.map((stmt) => stmt as Statement),
      true
    );

    // 创建返回类型
    const returnTypeNode =
      returnType === "void"
        ? factory.createKeywordTypeNode(SyntaxKind.VoidKeyword)
        : factory.createKeywordTypeNode(SyntaxKind.AnyKeyword);

    return factory.createMethodDeclaration(
      undefined,
      [factory.createModifier(SyntaxKind.PrivateKeyword)],
      undefined,
      name,
      undefined,
      undefined,
      params,
      returnTypeNode,
      body
    );
  }

  // 辅助方法：创建方法调用
  private createMethodCall(name: string, args: string[]): CallExpression {
    const factory = createNodeFactory();

    const arguments_ = args.map((arg) => factory.createIdentifier(arg));

    return factory.createCallExpression(
      factory.createPropertyAccessExpression(factory.createThis(), name),
      undefined,
      arguments_
    );
  }

  // 其他辅助方法...
  private applyExtractMethodRefactoring(
    sourceFile: SourceFile,
    selectedNodes: Node[],
    methodDeclaration: MethodDeclaration,
    methodCall: CallExpression
  ): FileTextChanges[] {
    // 实现提取方法的文本更改
    return [];
  }

  private findMethodCalls(
    sourceFile: SourceFile,
    method: MethodDeclaration
  ): CallExpression[] {
    // 实现查找方法调用
    return [];
  }

  private canInlineMethod(method: MethodDeclaration): {
    success: boolean;
    reason?: string;
  } {
    // 实现内联检查逻辑
    return { success: true };
  }

  private applyInlineMethodRefactoring(
    sourceFile: SourceFile,
    method: MethodDeclaration,
    calls: CallExpression[]
  ): FileTextChanges[] {
    // 实现内联方法的文本更改
    return [];
  }

  private applyRenameRefactoring(
    references: ReferencedSymbol[],
    newName: string
  ): FileTextChanges[] {
    // 实现重命名的文本更改
    return [];
  }

  private createVariableDeclaration(
    name: string,
    type: string,
    initializer: Expression
  ): VariableStatement {
    const factory = createNodeFactory();

    const declaration = factory.createVariableDeclaration(
      name,
      undefined,
      factory.createKeywordTypeNode(SyntaxKind.AnyKeyword),
      initializer
    );

    const declarationList = factory.createVariableDeclarationList(
      [declaration],
      NodeFlags.Const
    );

    return factory.createVariableStatement(undefined, declarationList);
  }

  private createVariableReference(name: string): Identifier {
    const factory = createNodeFactory();
    return factory.createIdentifier(name);
  }

  private applyExtractVariableRefactoring(
    sourceFile: SourceFile,
    expression: Expression,
    declaration: VariableStatement,
    reference: Identifier
  ): FileTextChanges[] {
    // 实现提取变量的文本更改
    return [];
  }

  private findVariableReferences(
    sourceFile: SourceFile,
    declaration: VariableDeclaration
  ): Identifier[] {
    // 实现查找变量引用
    return [];
  }

  private canInlineVariable(
    declaration: VariableDeclaration,
    references: Identifier[]
  ): { success: boolean; reason?: string } {
    // 实现内联变量检查逻辑
    return { success: true };
  }

  private applyInlineVariableRefactoring(
    sourceFile: SourceFile,
    declaration: VariableDeclaration,
    references: Identifier[]
  ): FileTextChanges[] {
    // 实现内联变量的文本更改
    return [];
  }

  private canMoveMember(
    member: ClassElement,
    targetClass: ClassDeclaration
  ): { success: boolean; reason?: string } {
    // 实现移动成员检查逻辑
    return { success: true };
  }

  private analyzeMemberDependencies(member: ClassElement): MemberDependencies {
    // 实现成员依赖分析
    return {
      usedMembers: [],
      usedTypes: [],
    };
  }

  private applyMoveMemberRefactoring(
    sourceFile: SourceFile,
    member: ClassElement,
    targetClass: ClassDeclaration,
    dependencies: MemberDependencies
  ): FileTextChanges[] {
    // 实现移动成员的文本更改
    return [];
  }
}

// 辅助接口
interface RefactoringResult {
  success: boolean;
  changes?: FileTextChanges[];
  error?: string;
  description?: string;
}

interface CodeBlockAnalysis {
  parameters: string[];
  arguments: string[];
  returnType: string;
  hasReturn: boolean;
}

interface MemberDependencies {
  usedMembers: string[];
  usedTypes: string[];
}
```

### 1.2 AST 节点类型分析

```typescript
// AST节点分析器
class ASTNodeAnalyzer {
  private typeChecker: TypeChecker;

  constructor(typeChecker: TypeChecker) {
    this.typeChecker = typeChecker;
  }

  // 分析节点类型
  analyzeNodeType(node: Node): NodeAnalysis {
    const analysis: NodeAnalysis = {
      kind: SyntaxKind[node.kind],
      kindNumber: node.kind,
      text: node.getText(),
      start: node.getStart(),
      end: node.getEnd(),
      width: node.getWidth(),
      fullStart: node.getFullStart(),
      leadingTriviaWidth: node.getLeadingTriviaWidth(),
      hasChildren: this.hasChildren(node),
      childCount: this.getChildCount(node),
      flags: this.analyzeNodeFlags(node.flags),
      modifiers: this.getModifiers(node),
      type: this.getNodeType(node),
      symbol: this.getSymbolInfo(node),
    };

    return analysis;
  }

  // 检查节点是否有子节点
  private hasChildren(node: Node): boolean {
    let hasChildren = false;
    forEachChild(node, () => {
      hasChildren = true;
    });
    return hasChildren;
  }

  // 获取子节点数量
  private getChildCount(node: Node): number {
    let count = 0;
    forEachChild(node, () => {
      count++;
    });
    return count;
  }

  // 分析节点标志
  private analyzeNodeFlags(flags: NodeFlags): string[] {
    const flagNames: string[] = [];

    if (flags & NodeFlags.None) flagNames.push("None");
    if (flags & NodeFlags.Let) flagNames.push("Let");
    if (flags & NodeFlags.Const) flagNames.push("Const");
    if (flags & NodeFlags.NestedNamespace) flagNames.push("NestedNamespace");
    if (flags & NodeFlags.Synthesized) flagNames.push("Synthesized");
    if (flags & NodeFlags.Namespace) flagNames.push("Namespace");
    if (flags & NodeFlags.OptionalChain) flagNames.push("OptionalChain");
    if (flags & NodeFlags.ExportContext) flagNames.push("ExportContext");
    if (flags & NodeFlags.ContainsThis) flagNames.push("ContainsThis");
    if (flags & NodeFlags.HasImplicitReturn)
      flagNames.push("HasImplicitReturn");
    if (flags & NodeFlags.HasExplicitReturn)
      flagNames.push("HasExplicitReturn");
    if (flags & NodeFlags.GlobalAugmentation)
      flagNames.push("GlobalAugmentation");
    if (flags & NodeFlags.HasAsyncFunctions)
      flagNames.push("HasAsyncFunctions");
    if (flags & NodeFlags.DisallowInContext)
      flagNames.push("DisallowInContext");
    if (flags & NodeFlags.YieldContext) flagNames.push("YieldContext");
    if (flags & NodeFlags.DecoratorContext) flagNames.push("DecoratorContext");
    if (flags & NodeFlags.AwaitContext) flagNames.push("AwaitContext");
    if (flags & NodeFlags.ThisNodeHasError) flagNames.push("ThisNodeHasError");
    if (flags & NodeFlags.JavaScriptFile) flagNames.push("JavaScriptFile");
    if (flags & NodeFlags.ThisNodeOrAnySubNodesHasError)
      flagNames.push("ThisNodeOrAnySubNodesHasError");
    if (flags & NodeFlags.HasAggregatedChildData)
      flagNames.push("HasAggregatedChildData");
    if (flags & NodeFlags.PossiblyContainsDynamicImport)
      flagNames.push("PossiblyContainsDynamicImport");
    if (flags & NodeFlags.PossiblyContainsImportMeta)
      flagNames.push("PossiblyContainsImportMeta");

    return flagNames;
  }

  // 获取修饰符
  private getModifiers(node: Node): string[] {
    const modifiers: string[] = [];

    if (canHaveModifiers(node)) {
      const nodeModifiers = getModifiers(node);
      if (nodeModifiers) {
        for (const modifier of nodeModifiers) {
          modifiers.push(SyntaxKind[modifier.kind]);
        }
      }
    }

    return modifiers;
  }

  // 获取节点类型信息
  private getNodeType(node: Node): TypeInfo | undefined {
    try {
      const type = this.typeChecker.getTypeAtLocation(node);
      if (type) {
        return {
          typeString: this.typeChecker.typeToString(type),
          flags: this.analyzeTypeFlags(type.flags),
          symbol: type.symbol
            ? {
                name: type.symbol.name,
                flags: this.analyzeSymbolFlags(type.symbol.flags),
              }
            : undefined,
        };
      }
    } catch (error) {
      // 某些节点可能没有类型信息
    }

    return undefined;
  }

  // 获取符号信息
  private getSymbolInfo(node: Node): SymbolInfo | undefined {
    try {
      const symbol = this.typeChecker.getSymbolAtLocation(node);
      if (symbol) {
        return {
          name: symbol.name,
          flags: this.analyzeSymbolFlags(symbol.flags),
          declarations: symbol.declarations?.length || 0,
          valueDeclaration: !!symbol.valueDeclaration,
        };
      }
    } catch (error) {
      // 某些节点可能没有符号信息
    }

    return undefined;
  }

  // 分析类型标志
  private analyzeTypeFlags(flags: TypeFlags): string[] {
    const flagNames: string[] = [];

    if (flags & TypeFlags.Any) flagNames.push("Any");
    if (flags & TypeFlags.Unknown) flagNames.push("Unknown");
    if (flags & TypeFlags.String) flagNames.push("String");
    if (flags & TypeFlags.Number) flagNames.push("Number");
    if (flags & TypeFlags.Boolean) flagNames.push("Boolean");
    if (flags & TypeFlags.Enum) flagNames.push("Enum");
    if (flags & TypeFlags.BigInt) flagNames.push("BigInt");
    if (flags & TypeFlags.StringLiteral) flagNames.push("StringLiteral");
    if (flags & TypeFlags.NumberLiteral) flagNames.push("NumberLiteral");
    if (flags & TypeFlags.BooleanLiteral) flagNames.push("BooleanLiteral");
    if (flags & TypeFlags.EnumLiteral) flagNames.push("EnumLiteral");
    if (flags & TypeFlags.BigIntLiteral) flagNames.push("BigIntLiteral");
    if (flags & TypeFlags.ESSymbol) flagNames.push("ESSymbol");
    if (flags & TypeFlags.UniqueESSymbol) flagNames.push("UniqueESSymbol");
    if (flags & TypeFlags.Void) flagNames.push("Void");
    if (flags & TypeFlags.Undefined) flagNames.push("Undefined");
    if (flags & TypeFlags.Null) flagNames.push("Null");
    if (flags & TypeFlags.Never) flagNames.push("Never");
    if (flags & TypeFlags.TypeParameter) flagNames.push("TypeParameter");
    if (flags & TypeFlags.Object) flagNames.push("Object");
    if (flags & TypeFlags.Union) flagNames.push("Union");
    if (flags & TypeFlags.Intersection) flagNames.push("Intersection");
    if (flags & TypeFlags.Index) flagNames.push("Index");
    if (flags & TypeFlags.IndexedAccess) flagNames.push("IndexedAccess");
    if (flags & TypeFlags.Conditional) flagNames.push("Conditional");
    if (flags & TypeFlags.Substitution) flagNames.push("Substitution");
    if (flags & TypeFlags.NonPrimitive) flagNames.push("NonPrimitive");

    return flagNames;
  }

  // 分析符号标志
  private analyzeSymbolFlags(flags: SymbolFlags): string[] {
    const flagNames: string[] = [];

    if (flags & SymbolFlags.None) flagNames.push("None");
    if (flags & SymbolFlags.FunctionScopedVariable)
      flagNames.push("FunctionScopedVariable");
    if (flags & SymbolFlags.BlockScopedVariable)
      flagNames.push("BlockScopedVariable");
    if (flags & SymbolFlags.Property) flagNames.push("Property");
    if (flags & SymbolFlags.EnumMember) flagNames.push("EnumMember");
    if (flags & SymbolFlags.Function) flagNames.push("Function");
    if (flags & SymbolFlags.Class) flagNames.push("Class");
    if (flags & SymbolFlags.Interface) flagNames.push("Interface");
    if (flags & SymbolFlags.ConstEnum) flagNames.push("ConstEnum");
    if (flags & SymbolFlags.RegularEnum) flagNames.push("RegularEnum");
    if (flags & SymbolFlags.ValueModule) flagNames.push("ValueModule");
    if (flags & SymbolFlags.NamespaceModule) flagNames.push("NamespaceModule");
    if (flags & SymbolFlags.TypeLiteral) flagNames.push("TypeLiteral");
    if (flags & SymbolFlags.ObjectLiteral) flagNames.push("ObjectLiteral");
    if (flags & SymbolFlags.Method) flagNames.push("Method");
    if (flags & SymbolFlags.Constructor) flagNames.push("Constructor");
    if (flags & SymbolFlags.GetAccessor) flagNames.push("GetAccessor");
    if (flags & SymbolFlags.SetAccessor) flagNames.push("SetAccessor");
    if (flags & SymbolFlags.Signature) flagNames.push("Signature");
    if (flags & SymbolFlags.TypeParameter) flagNames.push("TypeParameter");
    if (flags & SymbolFlags.TypeAlias) flagNames.push("TypeAlias");
    if (flags & SymbolFlags.ExportValue) flagNames.push("ExportValue");
    if (flags & SymbolFlags.Alias) flagNames.push("Alias");
    if (flags & SymbolFlags.Prototype) flagNames.push("Prototype");
    if (flags & SymbolFlags.ExportStar) flagNames.push("ExportStar");
    if (flags & SymbolFlags.Optional) flagNames.push("Optional");
    if (flags & SymbolFlags.Transient) flagNames.push("Transient");

    return flagNames;
  }
}

// 节点分析结果接口
interface NodeAnalysis {
  kind: string;
  kindNumber: number;
  text: string;
  start: number;
  end: number;
  width: number;
  fullStart: number;
  leadingTriviaWidth: number;
  hasChildren: boolean;
  childCount: number;
  flags: string[];
  modifiers: string[];
  type?: TypeInfo;
  symbol?: SymbolInfo;
}

interface TypeInfo {
  typeString: string;
  flags: string[];
  symbol?: {
    name: string;
    flags: string[];
  };
}

interface SymbolInfo {
  name: string;
  flags: string[];
  declarations: number;
  valueDeclaration: boolean;
}
```

## 2. AST 转换基础

### 2.1 转换器模式

```typescript
// AST转换器基类
abstract class ASTTransformer {
  protected context: TransformationContext;
  protected typeChecker: TypeChecker;

  constructor(context: TransformationContext, typeChecker: TypeChecker) {
    this.context = context;
    this.typeChecker = typeChecker;
  }

  // 抽象转换方法
  abstract transform(node: SourceFile): SourceFile;

  // 访问节点
  protected visitNode<T extends Node>(node: T): T {
    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }

  // 创建工厂方法
  protected get factory(): NodeFactory {
    return this.context.factory;
  }

  // 获取帮助器
  protected getHelpers(): EmitHelper[] {
    return this.context.getEmitHelperFactory().getUnscopedHelpers();
  }

  // 请求帮助器
  protected requestHelper(helper: EmitHelper): void {
    this.context.requestEmitHelper(helper);
  }
}

// 具体转换器：移除console.log语句
class ConsoleRemovalTransformer extends ASTTransformer {
  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    // 检查是否是console.log调用
    if (this.isConsoleLogCall(node)) {
      // 返回undefined来移除节点
      return undefined as any;
    }

    // 检查是否是表达式语句中的console.log
    if (isExpressionStatement(node) && this.isConsoleLogCall(node.expression)) {
      return undefined as any;
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }

  private isConsoleLogCall(node: Node): boolean {
    if (!isCallExpression(node)) return false;

    if (isPropertyAccessExpression(node.expression)) {
      const { expression, name } = node.expression;
      return (
        isIdentifier(expression) &&
        expression.text === "console" &&
        name.text === "log"
      );
    }

    return false;
  }
}

// 转换器：添加类型断言
class TypeAssertionTransformer extends ASTTransformer {
  private assertionMap: Map<Node, TypeNode>;

  constructor(context: TransformationContext, typeChecker: TypeChecker) {
    super(context, typeChecker);
    this.assertionMap = new Map();
  }

  // 设置断言映射
  setAssertionMap(map: Map<Node, TypeNode>): void {
    this.assertionMap = map;
  }

  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    // 检查是否需要添加类型断言
    const assertionType = this.assertionMap.get(node);
    if (assertionType && isExpression(node)) {
      // 创建类型断言
      const assertion = this.factory.createAsExpression(
        node as Expression,
        assertionType
      );
      return assertion as any;
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }
}

// 转换器：重命名标识符
class IdentifierRenameTransformer extends ASTTransformer {
  private renameMap: Map<string, string>;

  constructor(
    context: TransformationContext,
    typeChecker: TypeChecker,
    renameMap: Map<string, string>
  ) {
    super(context, typeChecker);
    this.renameMap = renameMap;
  }

  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    if (isIdentifier(node)) {
      const newName = this.renameMap.get(node.text);
      if (newName) {
        return this.factory.createIdentifier(newName) as any;
      }
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }
}

// 转换器：添加装饰器
class DecoratorTransformer extends ASTTransformer {
  private decoratorMap: Map<Node, Decorator[]>;

  constructor(
    context: TransformationContext,
    typeChecker: TypeChecker,
    decoratorMap: Map<Node, Decorator[]>
  ) {
    super(context, typeChecker);
    this.decoratorMap = decoratorMap;
  }

  transform(sourceFile: SourceFile): SourceFile {
    return this.visitNode(sourceFile);
  }

  protected visitNode<T extends Node>(node: T): T {
    // 检查是否需要添加装饰器
    const decorators = this.decoratorMap.get(node);
    if (
      decorators &&
      (isClassDeclaration(node) ||
        isMethodDeclaration(node) ||
        isPropertyDeclaration(node))
    ) {
      // 添加装饰器
      const existingDecorators = getDecorators(node) || [];
      const allDecorators = [...decorators, ...existingDecorators];

      if (isClassDeclaration(node)) {
        return this.factory.updateClassDeclaration(
          node,
          allDecorators,
          getModifiers(node),
          node.name,
          node.typeParameters,
          node.heritageClauses,
          node.members
        ) as any;
      } else if (isMethodDeclaration(node)) {
        return this.factory.updateMethodDeclaration(
          node,
          allDecorators,
          getModifiers(node),
          node.asteriskToken,
          node.name,
          node.questionToken,
          node.typeParameters,
          node.parameters,
          node.type,
          node.body
        ) as any;
      } else if (isPropertyDeclaration(node)) {
        return this.factory.updatePropertyDeclaration(
          node,
          allDecorators,
          getModifiers(node),
          node.name,
          node.questionToken,
          node.type,
          node.initializer
        ) as any;
      }
    }

    return visitEachChild(node, (child) => this.visitNode(child), this.context);
  }
}
```

### 2.2 转换器工厂

```typescript
// 转换器工厂
class TransformerFactory {
  private typeChecker: TypeChecker;

  constructor(typeChecker: TypeChecker) {
    this.typeChecker = typeChecker;
  }

  // 创建console移除转换器
  createConsoleRemovalTransformer(): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const transformer = new ConsoleRemovalTransformer(
        context,
        this.typeChecker
      );
      return (sourceFile: SourceFile) => transformer.transform(sourceFile);
    };
  }

  // 创建类型断言转换器
  createTypeAssertionTransformer(
    assertionMap: Map<Node, TypeNode>
  ): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const transformer = new TypeAssertionTransformer(
        context,
        this.typeChecker
      );
      transformer.setAssertionMap(assertionMap);
      return (sourceFile: SourceFile) => transformer.transform(sourceFile);
    };
  }

  // 创建标识符重命名转换器
  createIdentifierRenameTransformer(
    renameMap: Map<string, string>
  ): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const transformer = new IdentifierRenameTransformer(
        context,
        this.typeChecker,
        renameMap
      );
      return (sourceFile: SourceFile) => transformer.transform(sourceFile);
    };
  }

  // 创建装饰器转换器
  createDecoratorTransformer(
    decoratorMap: Map<Node, Decorator[]>
  ): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const transformer = new DecoratorTransformer(
        context,
        this.typeChecker,
        decoratorMap
      );
      return (sourceFile: SourceFile) => transformer.transform(sourceFile);
    };
  }

  // 创建组合转换器
  createCompositeTransformer(
    transformers: TransformerFactory<SourceFile>[]
  ): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const compiledTransformers = transformers.map((factory) =>
        factory(context)
      );

      return (sourceFile: SourceFile) => {
        let result = sourceFile;
        for (const transformer of compiledTransformers) {
          result = transformer(result);
        }
        return result;
      };
    };
  }

  // 创建条件转换器
  createConditionalTransformer(
    condition: (sourceFile: SourceFile) => boolean,
    transformer: TransformerFactory<SourceFile>
  ): TransformerFactory<SourceFile> {
    return (context: TransformationContext) => {
      const compiledTransformer = transformer(context);

      return (sourceFile: SourceFile) => {
        if (condition(sourceFile)) {
          return compiledTransformer(sourceFile);
        }
        return sourceFile;
      };
    };
  }

  // 创建缓存转换器
  createCachedTransformer(
    transformer: TransformerFactory<SourceFile>
  ): TransformerFactory<SourceFile> {
    const cache = new Map<string, SourceFile>();

    return (context: TransformationContext) => {
      const compiledTransformer = transformer(context);

      return (sourceFile: SourceFile) => {
        const key = sourceFile.fileName + ":" + sourceFile.version;

        if (cache.has(key)) {
          return cache.get(key)!;
        }

        const result = compiledTransformer(sourceFile);
        cache.set(key, result);
        return result;
      };
    };
  }
}
```

## 3. 高级 AST 操作

### 3.1 代码生成器

```typescript
// 代码生成器
class CodeGenerator {
  private factory: NodeFactory;
  private typeChecker: TypeChecker;

  constructor(factory: NodeFactory, typeChecker: TypeChecker) {
    this.factory = factory;
    this.typeChecker = typeChecker;
  }

  // 生成类声明
  generateClass(config: ClassConfig): ClassDeclaration {
    const members: ClassElement[] = [];

    // 生成属性
    for (const prop of config.properties) {
      members.push(this.generateProperty(prop));
    }

    // 生成构造函数
    if (config.constructor) {
      members.push(this.generateConstructor(config.constructor));
    }

    // 生成方法
    for (const method of config.methods) {
      members.push(this.generateMethod(method));
    }

    // 生成getter/setter
    for (const accessor of config.accessors || []) {
      if (accessor.getter) {
        members.push(this.generateGetter(accessor));
      }
      if (accessor.setter) {
        members.push(this.generateSetter(accessor));
      }
    }

    return this.factory.createClassDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      config.typeParameters,
      config.heritageClauses,
      members
    );
  }

  // 生成属性声明
  private generateProperty(config: PropertyConfig): PropertyDeclaration {
    return this.factory.createPropertyDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      config.questionToken,
      config.type,
      config.initializer
    );
  }

  // 生成构造函数
  private generateConstructor(
    config: ConstructorConfig
  ): ConstructorDeclaration {
    const body = this.factory.createBlock(config.statements || [], true);

    return this.factory.createConstructorDeclaration(
      config.decorators,
      config.modifiers,
      config.parameters,
      body
    );
  }

  // 生成方法声明
  private generateMethod(config: MethodConfig): MethodDeclaration {
    const body = config.statements
      ? this.factory.createBlock(config.statements, true)
      : undefined;

    return this.factory.createMethodDeclaration(
      config.decorators,
      config.modifiers,
      config.asteriskToken,
      config.name,
      config.questionToken,
      config.typeParameters,
      config.parameters,
      config.returnType,
      body
    );
  }

  // 生成getter
  private generateGetter(config: AccessorConfig): GetAccessorDeclaration {
    const body = this.factory.createBlock(config.getter!.statements, true);

    return this.factory.createGetAccessorDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      [],
      config.type,
      body
    );
  }

  // 生成setter
  private generateSetter(config: AccessorConfig): SetAccessorDeclaration {
    const parameter = this.factory.createParameterDeclaration(
      undefined,
      undefined,
      "value",
      undefined,
      config.type
    );

    const body = this.factory.createBlock(config.setter!.statements, true);

    return this.factory.createSetAccessorDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      [parameter],
      body
    );
  }

  // 生成接口声明
  generateInterface(config: InterfaceConfig): InterfaceDeclaration {
    const members: TypeElement[] = [];

    // 生成属性签名
    for (const prop of config.properties) {
      members.push(this.generatePropertySignature(prop));
    }

    // 生成方法签名
    for (const method of config.methods) {
      members.push(this.generateMethodSignature(method));
    }

    return this.factory.createInterfaceDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      config.typeParameters,
      config.heritageClauses,
      members
    );
  }

  // 生成属性签名
  private generatePropertySignature(
    config: PropertySignatureConfig
  ): PropertySignature {
    return this.factory.createPropertySignature(
      config.modifiers,
      config.name,
      config.questionToken,
      config.type
    );
  }

  // 生成方法签名
  private generateMethodSignature(
    config: MethodSignatureConfig
  ): MethodSignature {
    return this.factory.createMethodSignature(
      config.modifiers,
      config.name,
      config.questionToken,
      config.typeParameters,
      config.parameters,
      config.returnType
    );
  }

  // 生成函数声明
  generateFunction(config: FunctionConfig): FunctionDeclaration {
    const body = config.statements
      ? this.factory.createBlock(config.statements, true)
      : undefined;

    return this.factory.createFunctionDeclaration(
      config.decorators,
      config.modifiers,
      config.asteriskToken,
      config.name,
      config.typeParameters,
      config.parameters,
      config.returnType,
      body
    );
  }

  // 生成变量声明
  generateVariable(config: VariableConfig): VariableStatement {
    const declaration = this.factory.createVariableDeclaration(
      config.name,
      config.exclamationToken,
      config.type,
      config.initializer
    );

    const declarationList = this.factory.createVariableDeclarationList(
      [declaration],
      config.flags
    );

    return this.factory.createVariableStatement(
      config.modifiers,
      declarationList
    );
  }

  // 生成枚举声明
  generateEnum(config: EnumConfig): EnumDeclaration {
    const members: EnumMember[] = [];

    for (const member of config.members) {
      members.push(
        this.factory.createEnumMember(member.name, member.initializer)
      );
    }

    return this.factory.createEnumDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      members
    );
  }

  // 生成类型别名
  generateTypeAlias(config: TypeAliasConfig): TypeAliasDeclaration {
    return this.factory.createTypeAliasDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      config.typeParameters,
      config.type
    );
  }

  // 生成模块声明
  generateModule(config: ModuleConfig): ModuleDeclaration {
    const body = config.statements
      ? this.factory.createModuleBlock(config.statements)
      : undefined;

    return this.factory.createModuleDeclaration(
      config.decorators,
      config.modifiers,
      config.name,
      body,
      config.flags
    );
  }
}

// 配置接口
interface ClassConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | Identifier;
  typeParameters?: readonly TypeParameterDeclaration[];
  heritageClauses?: readonly HeritageClause[];
  properties: PropertyConfig[];
  constructor?: ConstructorConfig;
  methods: MethodConfig[];
  accessors?: AccessorConfig[];
}

interface PropertyConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | PropertyName;
  questionToken?: QuestionToken;
  type?: TypeNode;
  initializer?: Expression;
}

interface ConstructorConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  parameters: readonly ParameterDeclaration[];
  statements?: readonly Statement[];
}

interface MethodConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  asteriskToken?: AsteriskToken;
  name: string | PropertyName;
  questionToken?: QuestionToken;
  typeParameters?: readonly TypeParameterDeclaration[];
  parameters: readonly ParameterDeclaration[];
  returnType?: TypeNode;
  statements?: readonly Statement[];
}

interface AccessorConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | PropertyName;
  type?: TypeNode;
  getter?: {
    statements: readonly Statement[];
  };
  setter?: {
    statements: readonly Statement[];
  };
}

interface InterfaceConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | Identifier;
  typeParameters?: readonly TypeParameterDeclaration[];
  heritageClauses?: readonly HeritageClause[];
  properties: PropertySignatureConfig[];
  methods: MethodSignatureConfig[];
}

interface PropertySignatureConfig {
  modifiers?: readonly Modifier[];
  name: string | PropertyName;
  questionToken?: QuestionToken;
  type?: TypeNode;
}

interface MethodSignatureConfig {
  modifiers?: readonly Modifier[];
  name: string | PropertyName;
  questionToken?: QuestionToken;
  typeParameters?: readonly TypeParameterDeclaration[];
  parameters: readonly ParameterDeclaration[];
  returnType?: TypeNode;
}

interface FunctionConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  asteriskToken?: AsteriskToken;
  name?: string | Identifier;
  typeParameters?: readonly TypeParameterDeclaration[];
  parameters: readonly ParameterDeclaration[];
  returnType?: TypeNode;
  statements?: readonly Statement[];
}

interface VariableConfig {
  modifiers?: readonly Modifier[];
  name: string | BindingName;
  exclamationToken?: ExclamationToken;
  type?: TypeNode;
  initializer?: Expression;
  flags?: NodeFlags;
}

interface EnumConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | Identifier;
  members: {
    name: string | PropertyName;
    initializer?: Expression;
  }[];
}

interface TypeAliasConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | Identifier;
  typeParameters?: readonly TypeParameterDeclaration[];
  type: TypeNode;
}

interface ModuleConfig {
  decorators?: readonly Decorator[];
  modifiers?: readonly Modifier[];
  name: string | ModuleName;
  statements?: readonly Statement[];
  flags?: NodeFlags;
}
```
