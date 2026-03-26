# TypeScript 类型系统实现 ⭐️⭐️⭐️⭐️⭐️

> 深入理解 TypeScript 类型系统的底层实现机制，掌握类型推断、类型检查和类型兼容性的核心算法。

## 学习目标

通过本节学习，你将能够：

- 理解 TypeScript 类型系统的核心架构
- 掌握类型推断算法的实现原理
- 了解类型检查的详细流程
- 理解类型兼容性判断机制
- 掌握泛型系统的实现细节
- 学会分析和优化类型系统性能

## 类型系统架构

### 1. 类型系统核心组件

```typescript
// 类型系统管理器
class TypeSystemManager {
  private typeChecker: TypeChecker;
  private symbolTable: SymbolTable;
  private typeCache: Map<string, Type> = new Map();
  private inferenceContext: InferenceContext;

  constructor(program: Program) {
    this.typeChecker = program.getTypeChecker();
    this.symbolTable = new SymbolTable();
    this.inferenceContext = new InferenceContext();
  }

  // 获取节点的类型
  getTypeOfNode(node: Node): Type {
    const cacheKey = this.getNodeCacheKey(node);

    if (this.typeCache.has(cacheKey)) {
      return this.typeCache.get(cacheKey)!;
    }

    const type = this.computeTypeOfNode(node);
    this.typeCache.set(cacheKey, type);
    return type;
  }

  // 计算节点类型
  private computeTypeOfNode(node: Node): Type {
    switch (node.kind) {
      case SyntaxKind.StringLiteral:
        return this.createStringLiteralType((node as StringLiteral).text);

      case SyntaxKind.NumericLiteral:
        return this.createNumericLiteralType(+(node as NumericLiteral).text);

      case SyntaxKind.TrueKeyword:
      case SyntaxKind.FalseKeyword:
        return this.createBooleanLiteralType(
          node.kind === SyntaxKind.TrueKeyword
        );

      case SyntaxKind.Identifier:
        return this.getTypeOfIdentifier(node as Identifier);

      case SyntaxKind.BinaryExpression:
        return this.getTypeOfBinaryExpression(node as BinaryExpression);

      case SyntaxKind.CallExpression:
        return this.getTypeOfCallExpression(node as CallExpression);

      case SyntaxKind.PropertyAccessExpression:
        return this.getTypeOfPropertyAccess(node as PropertyAccessExpression);

      default:
        return this.createUnknownType();
    }
  }

  // 创建字符串字面量类型
  private createStringLiteralType(value: string): StringLiteralType {
    return {
      kind: TypeKind.StringLiteral,
      value,
      flags: TypeFlags.StringLiteral,
      symbol: undefined,
    };
  }

  // 创建数字字面量类型
  private createNumericLiteralType(value: number): NumericLiteralType {
    return {
      kind: TypeKind.NumericLiteral,
      value,
      flags: TypeFlags.NumberLiteral,
      symbol: undefined,
    };
  }

  // 创建布尔字面量类型
  private createBooleanLiteralType(value: boolean): BooleanLiteralType {
    return {
      kind: TypeKind.BooleanLiteral,
      value,
      flags: TypeFlags.BooleanLiteral,
      symbol: undefined,
    };
  }

  // 获取标识符类型
  private getTypeOfIdentifier(node: Identifier): Type {
    const symbol = this.symbolTable.getSymbol(node.text);
    if (!symbol) {
      return this.createErrorType(`Cannot find name '${node.text}'`);
    }

    return symbol.type || this.createUnknownType();
  }

  // 获取二元表达式类型
  private getTypeOfBinaryExpression(node: BinaryExpression): Type {
    const leftType = this.getTypeOfNode(node.left);
    const rightType = this.getTypeOfNode(node.right);
    const operator = node.operatorToken.kind;

    return this.getTypeOfBinaryOperation(leftType, rightType, operator);
  }

  // 获取调用表达式类型
  private getTypeOfCallExpression(node: CallExpression): Type {
    const functionType = this.getTypeOfNode(node.expression);
    const argumentTypes = node.arguments.map((arg) => this.getTypeOfNode(arg));

    if (functionType.kind === TypeKind.Function) {
      const funcType = functionType as FunctionType;
      return this.resolveCallSignature(funcType, argumentTypes);
    }

    return this.createErrorType("Expression is not callable");
  }

  // 获取属性访问类型
  private getTypeOfPropertyAccess(node: PropertyAccessExpression): Type {
    const objectType = this.getTypeOfNode(node.expression);
    const propertyName = node.name.text;

    return this.getPropertyType(objectType, propertyName);
  }

  // 获取属性类型
  private getPropertyType(objectType: Type, propertyName: string): Type {
    if (objectType.kind === TypeKind.Object) {
      const objType = objectType as ObjectType;
      const property = objType.properties.find((p) => p.name === propertyName);
      return (
        property?.type ||
        this.createErrorType(`Property '${propertyName}' does not exist`)
      );
    }

    return this.createErrorType("Cannot access property of non-object type");
  }

  // 创建未知类型
  private createUnknownType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  // 创建错误类型
  private createErrorType(message: string): ErrorType {
    return {
      kind: TypeKind.Error,
      flags: TypeFlags.Error,
      symbol: undefined,
      message,
    };
  }

  // 获取节点缓存键
  private getNodeCacheKey(node: Node): string {
    return `${node.kind}-${node.pos}-${node.end}`;
  }
}

// 类型定义
enum TypeKind {
  String = "string",
  Number = "number",
  Boolean = "boolean",
  StringLiteral = "string-literal",
  NumericLiteral = "numeric-literal",
  BooleanLiteral = "boolean-literal",
  Object = "object",
  Function = "function",
  Union = "union",
  Intersection = "intersection",
  Generic = "generic",
  Unknown = "unknown",
  Error = "error",
}

enum TypeFlags {
  String = 1 << 0,
  Number = 1 << 1,
  Boolean = 1 << 2,
  StringLiteral = 1 << 3,
  NumberLiteral = 1 << 4,
  BooleanLiteral = 1 << 5,
  Object = 1 << 6,
  Function = 1 << 7,
  Union = 1 << 8,
  Intersection = 1 << 9,
  Generic = 1 << 10,
  Unknown = 1 << 11,
  Error = 1 << 12,
}

// 基础类型接口
interface Type {
  kind: TypeKind;
  flags: TypeFlags;
  symbol: Symbol | undefined;
}

interface StringLiteralType extends Type {
  kind: TypeKind.StringLiteral;
  value: string;
}

interface NumericLiteralType extends Type {
  kind: TypeKind.NumericLiteral;
  value: number;
}

interface BooleanLiteralType extends Type {
  kind: TypeKind.BooleanLiteral;
  value: boolean;
}

interface ObjectType extends Type {
  kind: TypeKind.Object;
  properties: PropertySignature[];
  callSignatures: CallSignature[];
  constructSignatures: ConstructSignature[];
}

interface FunctionType extends Type {
  kind: TypeKind.Function;
  parameters: Parameter[];
  returnType: Type;
  typeParameters?: TypeParameter[];
}

interface UnionType extends Type {
  kind: TypeKind.Union;
  types: Type[];
}

interface IntersectionType extends Type {
  kind: TypeKind.Intersection;
  types: Type[];
}

interface GenericType extends Type {
  kind: TypeKind.Generic;
  name: string;
  constraint?: Type;
  default?: Type;
}

interface ErrorType extends Type {
  kind: TypeKind.Error;
  message: string;
}

// 属性签名
interface PropertySignature {
  name: string;
  type: Type;
  optional: boolean;
  readonly: boolean;
}

// 调用签名
interface CallSignature {
  parameters: Parameter[];
  returnType: Type;
  typeParameters?: TypeParameter[];
}

// 构造签名
interface ConstructSignature {
  parameters: Parameter[];
  returnType: Type;
  typeParameters?: TypeParameter[];
}

// 参数
interface Parameter {
  name: string;
  type: Type;
  optional: boolean;
  rest: boolean;
}

// 类型参数
interface TypeParameter {
  name: string;
  constraint?: Type;
  default?: Type;
}
```

### 2. 符号表管理

```typescript
// 符号表实现
class SymbolTable {
  private scopes: Scope[] = [];
  private globalScope: Scope;

  constructor() {
    this.globalScope = new Scope(null, ScopeKind.Global);
    this.scopes.push(this.globalScope);
    this.initializeBuiltinTypes();
  }

  // 初始化内置类型
  private initializeBuiltinTypes(): void {
    const builtinTypes = [
      { name: "string", type: this.createPrimitiveType(TypeKind.String) },
      { name: "number", type: this.createPrimitiveType(TypeKind.Number) },
      { name: "boolean", type: this.createPrimitiveType(TypeKind.Boolean) },
      { name: "undefined", type: this.createUndefinedType() },
      { name: "null", type: this.createNullType() },
      { name: "any", type: this.createAnyType() },
      { name: "unknown", type: this.createUnknownType() },
      { name: "never", type: this.createNeverType() },
    ];

    builtinTypes.forEach(({ name, type }) => {
      this.globalScope.addSymbol(name, {
        name,
        kind: SymbolKind.Type,
        flags: SymbolFlags.Type,
        type,
        declarations: [],
      });
    });
  }

  // 创建原始类型
  private createPrimitiveType(kind: TypeKind): Type {
    return {
      kind,
      flags: this.getTypeFlags(kind),
      symbol: undefined,
    };
  }

  // 获取类型标志
  private getTypeFlags(kind: TypeKind): TypeFlags {
    switch (kind) {
      case TypeKind.String:
        return TypeFlags.String;
      case TypeKind.Number:
        return TypeFlags.Number;
      case TypeKind.Boolean:
        return TypeFlags.Boolean;
      default:
        return TypeFlags.Unknown;
    }
  }

  // 进入新作用域
  enterScope(kind: ScopeKind): Scope {
    const parentScope = this.getCurrentScope();
    const newScope = new Scope(parentScope, kind);
    this.scopes.push(newScope);
    return newScope;
  }

  // 退出当前作用域
  exitScope(): Scope | undefined {
    if (this.scopes.length > 1) {
      return this.scopes.pop();
    }
    return undefined;
  }

  // 获取当前作用域
  getCurrentScope(): Scope {
    return this.scopes[this.scopes.length - 1];
  }

  // 添加符号
  addSymbol(name: string, symbol: Symbol): void {
    this.getCurrentScope().addSymbol(name, symbol);
  }

  // 查找符号
  getSymbol(name: string): Symbol | undefined {
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      const symbol = this.scopes[i].getSymbol(name);
      if (symbol) {
        return symbol;
      }
    }
    return undefined;
  }

  // 检查符号是否存在于当前作用域
  hasSymbolInCurrentScope(name: string): boolean {
    return this.getCurrentScope().hasSymbol(name);
  }

  // 获取所有可见符号
  getAllVisibleSymbols(): Map<string, Symbol> {
    const symbols = new Map<string, Symbol>();

    // 从全局作用域开始，逐层添加符号
    for (const scope of this.scopes) {
      for (const [name, symbol] of scope.getSymbols()) {
        if (!symbols.has(name)) {
          symbols.set(name, symbol);
        }
      }
    }

    return symbols;
  }

  // 创建特殊类型
  private createUndefinedType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createNullType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createAnyType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createUnknownType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createNeverType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }
}

// 作用域实现
class Scope {
  private symbols = new Map<string, Symbol>();

  constructor(public parent: Scope | null, public kind: ScopeKind) {}

  // 添加符号
  addSymbol(name: string, symbol: Symbol): void {
    this.symbols.set(name, symbol);
  }

  // 获取符号
  getSymbol(name: string): Symbol | undefined {
    return this.symbols.get(name);
  }

  // 检查符号是否存在
  hasSymbol(name: string): boolean {
    return this.symbols.has(name);
  }

  // 获取所有符号
  getSymbols(): Map<string, Symbol> {
    return new Map(this.symbols);
  }

  // 获取符号数量
  getSymbolCount(): number {
    return this.symbols.size;
  }
}

// 作用域类型
enum ScopeKind {
  Global = "global",
  Module = "module",
  Function = "function",
  Block = "block",
  Class = "class",
  Interface = "interface",
}

// 符号定义
interface Symbol {
  name: string;
  kind: SymbolKind;
  flags: SymbolFlags;
  type?: Type;
  declarations: Declaration[];
  parent?: Symbol;
  exports?: Map<string, Symbol>;
  members?: Map<string, Symbol>;
}

enum SymbolKind {
  Variable = "variable",
  Function = "function",
  Class = "class",
  Interface = "interface",
  Type = "type",
  Property = "property",
  Method = "method",
  Parameter = "parameter",
  TypeParameter = "type-parameter",
}

enum SymbolFlags {
  Variable = 1 << 0,
  Function = 1 << 1,
  Class = 1 << 2,
  Interface = 1 << 3,
  Type = 1 << 4,
  Property = 1 << 5,
  Method = 1 << 6,
  Parameter = 1 << 7,
  TypeParameter = 1 << 8,
}

interface Declaration {
  kind: SyntaxKind;
  name?: Identifier;
  type?: TypeNode;
  pos: number;
  end: number;
}
```

## 类型推断算法

### 1. 类型推断引擎

```typescript
// 类型推断引擎
class TypeInferenceEngine {
  private typeSystem: TypeSystemManager;
  private inferenceStack: InferenceFrame[] = [];

  constructor(typeSystem: TypeSystemManager) {
    this.typeSystem = typeSystem;
  }

  // 推断表达式类型
  inferExpressionType(expression: Expression): Type {
    const frame = this.createInferenceFrame(expression);
    this.inferenceStack.push(frame);

    try {
      const type = this.inferTypeInternal(expression);
      frame.result = type;
      return type;
    } finally {
      this.inferenceStack.pop();
    }
  }

  // 内部类型推断
  private inferTypeInternal(node: Node): Type {
    switch (node.kind) {
      case SyntaxKind.VariableDeclaration:
        return this.inferVariableDeclarationType(node as VariableDeclaration);

      case SyntaxKind.FunctionDeclaration:
        return this.inferFunctionDeclarationType(node as FunctionDeclaration);

      case SyntaxKind.ArrowFunction:
        return this.inferArrowFunctionType(node as ArrowFunction);

      case SyntaxKind.ObjectLiteralExpression:
        return this.inferObjectLiteralType(node as ObjectLiteralExpression);

      case SyntaxKind.ArrayLiteralExpression:
        return this.inferArrayLiteralType(node as ArrayLiteralExpression);

      case SyntaxKind.ConditionalExpression:
        return this.inferConditionalExpressionType(
          node as ConditionalExpression
        );

      case SyntaxKind.TemplateExpression:
        return this.inferTemplateExpressionType(node as TemplateExpression);

      default:
        return this.typeSystem.getTypeOfNode(node);
    }
  }

  // 推断变量声明类型
  private inferVariableDeclarationType(node: VariableDeclaration): Type {
    // 如果有显式类型注解，使用注解类型
    if (node.type) {
      return this.resolveTypeNode(node.type);
    }

    // 如果有初始化器，从初始化器推断类型
    if (node.initializer) {
      const initType = this.inferTypeInternal(node.initializer);

      // 处理字面量类型的拓宽
      return this.widenLiteralType(initType);
    }

    // 默认为any类型
    return this.createAnyType();
  }

  // 推断函数声明类型
  private inferFunctionDeclarationType(
    node: FunctionDeclaration
  ): FunctionType {
    const parameters = node.parameters.map((param) =>
      this.inferParameterType(param)
    );
    const returnType = node.type
      ? this.resolveTypeNode(node.type)
      : this.inferReturnType(node.body);

    return {
      kind: TypeKind.Function,
      flags: TypeFlags.Function,
      symbol: undefined,
      parameters,
      returnType,
      typeParameters: node.typeParameters?.map((tp) =>
        this.inferTypeParameter(tp)
      ),
    };
  }

  // 推断箭头函数类型
  private inferArrowFunctionType(node: ArrowFunction): FunctionType {
    const parameters = node.parameters.map((param) =>
      this.inferParameterType(param)
    );
    const returnType = node.type
      ? this.resolveTypeNode(node.type)
      : this.inferTypeInternal(node.body);

    return {
      kind: TypeKind.Function,
      flags: TypeFlags.Function,
      symbol: undefined,
      parameters,
      returnType,
    };
  }

  // 推断对象字面量类型
  private inferObjectLiteralType(node: ObjectLiteralExpression): ObjectType {
    const properties: PropertySignature[] = [];

    for (const property of node.properties) {
      if (property.kind === SyntaxKind.PropertyAssignment) {
        const propAssignment = property as PropertyAssignment;
        const name = this.getPropertyName(propAssignment.name);
        const type = this.inferTypeInternal(propAssignment.initializer);

        properties.push({
          name,
          type,
          optional: false,
          readonly: false,
        });
      } else if (property.kind === SyntaxKind.ShorthandPropertyAssignment) {
        const shorthand = property as ShorthandPropertyAssignment;
        const name = shorthand.name.text;
        const type = this.typeSystem.getTypeOfNode(shorthand.name);

        properties.push({
          name,
          type,
          optional: false,
          readonly: false,
        });
      }
    }

    return {
      kind: TypeKind.Object,
      flags: TypeFlags.Object,
      symbol: undefined,
      properties,
      callSignatures: [],
      constructSignatures: [],
    };
  }

  // 推断数组字面量类型
  private inferArrayLiteralType(node: ArrayLiteralExpression): Type {
    if (node.elements.length === 0) {
      // 空数组，推断为never[]
      return this.createArrayType(this.createNeverType());
    }

    // 推断所有元素的类型
    const elementTypes = node.elements.map((element) =>
      this.inferTypeInternal(element)
    );

    // 创建联合类型
    const elementType = this.createUnionType(elementTypes);
    return this.createArrayType(elementType);
  }

  // 推断条件表达式类型
  private inferConditionalExpressionType(node: ConditionalExpression): Type {
    const whenTrueType = this.inferTypeInternal(node.whenTrue);
    const whenFalseType = this.inferTypeInternal(node.whenFalse);

    // 返回两个分支类型的联合
    return this.createUnionType([whenTrueType, whenFalseType]);
  }

  // 推断模板表达式类型
  private inferTemplateExpressionType(node: TemplateExpression): Type {
    // 模板表达式总是返回string类型
    return this.createStringType();
  }

  // 推断参数类型
  private inferParameterType(param: ParameterDeclaration): Parameter {
    const type = param.type
      ? this.resolveTypeNode(param.type)
      : this.createAnyType();

    return {
      name: param.name.getText(),
      type,
      optional: !!param.questionToken,
      rest: !!param.dotDotDotToken,
    };
  }

  // 推断返回类型
  private inferReturnType(body: Block | Expression): Type {
    if (body.kind === SyntaxKind.Block) {
      return this.inferBlockReturnType(body as Block);
    } else {
      return this.inferTypeInternal(body);
    }
  }

  // 推断块语句返回类型
  private inferBlockReturnType(block: Block): Type {
    const returnTypes: Type[] = [];

    // 查找所有return语句
    this.visitReturnStatements(block, (returnStmt) => {
      if (returnStmt.expression) {
        returnTypes.push(this.inferTypeInternal(returnStmt.expression));
      } else {
        returnTypes.push(this.createUndefinedType());
      }
    });

    if (returnTypes.length === 0) {
      return this.createVoidType();
    }

    return this.createUnionType(returnTypes);
  }

  // 访问return语句
  private visitReturnStatements(
    node: Node,
    callback: (stmt: ReturnStatement) => void
  ): void {
    if (node.kind === SyntaxKind.ReturnStatement) {
      callback(node as ReturnStatement);
    }

    // 递归访问子节点
    node.forEachChild?.((child) => {
      this.visitReturnStatements(child, callback);
    });
  }

  // 拓宽字面量类型
  private widenLiteralType(type: Type): Type {
    switch (type.kind) {
      case TypeKind.StringLiteral:
        return this.createStringType();
      case TypeKind.NumericLiteral:
        return this.createNumberType();
      case TypeKind.BooleanLiteral:
        return this.createBooleanType();
      default:
        return type;
    }
  }

  // 辅助方法
  private createInferenceFrame(node: Node): InferenceFrame {
    return {
      node,
      constraints: new Map(),
      result: undefined,
    };
  }

  private getPropertyName(name: PropertyName): string {
    if (name.kind === SyntaxKind.Identifier) {
      return (name as Identifier).text;
    } else if (name.kind === SyntaxKind.StringLiteral) {
      return (name as StringLiteral).text;
    } else if (name.kind === SyntaxKind.NumericLiteral) {
      return (name as NumericLiteral).text;
    }
    return "unknown";
  }

  private resolveTypeNode(typeNode: TypeNode): Type {
    // 简化实现，实际需要完整的类型解析
    return this.createAnyType();
  }

  private inferTypeParameter(
    typeParam: TypeParameterDeclaration
  ): TypeParameter {
    return {
      name: typeParam.name.text,
      constraint: typeParam.constraint
        ? this.resolveTypeNode(typeParam.constraint)
        : undefined,
      default: typeParam.default
        ? this.resolveTypeNode(typeParam.default)
        : undefined,
    };
  }

  // 类型创建方法
  private createAnyType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createStringType(): Type {
    return {
      kind: TypeKind.String,
      flags: TypeFlags.String,
      symbol: undefined,
    };
  }

  private createNumberType(): Type {
    return {
      kind: TypeKind.Number,
      flags: TypeFlags.Number,
      symbol: undefined,
    };
  }

  private createBooleanType(): Type {
    return {
      kind: TypeKind.Boolean,
      flags: TypeFlags.Boolean,
      symbol: undefined,
    };
  }

  private createVoidType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createUndefinedType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createNeverType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createArrayType(elementType: Type): Type {
    return {
      kind: TypeKind.Object,
      flags: TypeFlags.Object,
      symbol: undefined,
      properties: [],
      callSignatures: [],
      constructSignatures: [],
    };
  }

  private createUnionType(types: Type[]): Type {
    if (types.length === 1) {
      return types[0];
    }

    return {
      kind: TypeKind.Union,
      flags: TypeFlags.Union,
      symbol: undefined,
      types,
    } as UnionType;
  }
}

// 推断框架
interface InferenceFrame {
  node: Node;
  constraints: Map<string, Type>;
  result: Type | undefined;
}

// 推断上下文
class InferenceContext {
  private typeVariables = new Map<string, Type>();
  private constraints = new Map<string, Type[]>();

  // 添加类型变量
  addTypeVariable(name: string, constraint?: Type): void {
    this.typeVariables.set(name, constraint || this.createUnknownType());
  }

  // 添加约束
  addConstraint(typeVar: string, constraint: Type): void {
    if (!this.constraints.has(typeVar)) {
      this.constraints.set(typeVar, []);
    }
    this.constraints.get(typeVar)!.push(constraint);
  }

  // 解析类型变量
  resolveTypeVariable(name: string): Type {
    const constraints = this.constraints.get(name);
    if (constraints && constraints.length > 0) {
      // 简化实现：返回第一个约束
      return constraints[0];
    }

    return this.typeVariables.get(name) || this.createUnknownType();
  }

  private createUnknownType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }
}
```

### 2. 类型兼容性检查

```typescript
// 类型兼容性检查器
class TypeCompatibilityChecker {
  private typeSystem: TypeSystemManager;
  private comparisonStack: TypeComparison[] = [];

  constructor(typeSystem: TypeSystemManager) {
    this.typeSystem = typeSystem;
  }

  // 检查类型兼容性
  isAssignableTo(source: Type, target: Type): boolean {
    // 防止无限递归
    const comparison = { source, target };
    if (this.isInComparisonStack(comparison)) {
      return true; // 假设兼容，避免无限递归
    }

    this.comparisonStack.push(comparison);

    try {
      return this.isAssignableToInternal(source, target);
    } finally {
      this.comparisonStack.pop();
    }
  }

  // 内部兼容性检查
  private isAssignableToInternal(source: Type, target: Type): boolean {
    // 相同类型
    if (source === target) {
      return true;
    }

    // any类型兼容所有类型
    if (this.isAnyType(source) || this.isAnyType(target)) {
      return true;
    }

    // unknown类型只能赋值给unknown和any
    if (this.isUnknownType(source)) {
      return this.isUnknownType(target) || this.isAnyType(target);
    }

    // never类型可以赋值给任何类型
    if (this.isNeverType(source)) {
      return true;
    }

    // 基础类型检查
    if (this.isPrimitiveType(source) && this.isPrimitiveType(target)) {
      return this.arePrimitiveTypesCompatible(source, target);
    }

    // 字面量类型检查
    if (this.isLiteralType(source) && this.isPrimitiveType(target)) {
      return this.isLiteralAssignableToPrimitive(source, target);
    }

    // 联合类型检查
    if (source.kind === TypeKind.Union) {
      return this.isUnionAssignableTo(source as UnionType, target);
    }

    if (target.kind === TypeKind.Union) {
      return this.isAssignableToUnion(source, target as UnionType);
    }

    // 交集类型检查
    if (source.kind === TypeKind.Intersection) {
      return this.isIntersectionAssignableTo(
        source as IntersectionType,
        target
      );
    }

    if (target.kind === TypeKind.Intersection) {
      return this.isAssignableToIntersection(
        source,
        target as IntersectionType
      );
    }

    // 对象类型检查
    if (source.kind === TypeKind.Object && target.kind === TypeKind.Object) {
      return this.areObjectTypesCompatible(
        source as ObjectType,
        target as ObjectType
      );
    }

    // 函数类型检查
    if (
      source.kind === TypeKind.Function &&
      target.kind === TypeKind.Function
    ) {
      return this.areFunctionTypesCompatible(
        source as FunctionType,
        target as FunctionType
      );
    }

    return false;
  }

  // 检查联合类型赋值
  private isUnionAssignableTo(source: UnionType, target: Type): boolean {
    // 联合类型的每个成员都必须能赋值给目标类型
    return source.types.every((type) => this.isAssignableTo(type, target));
  }

  // 检查赋值给联合类型
  private isAssignableToUnion(source: Type, target: UnionType): boolean {
    // 源类型必须能赋值给联合类型的至少一个成员
    return target.types.some((type) => this.isAssignableTo(source, type));
  }

  // 检查交集类型赋值
  private isIntersectionAssignableTo(
    source: IntersectionType,
    target: Type
  ): boolean {
    // 交集类型必须满足所有成员类型的约束
    return source.types.some((type) => this.isAssignableTo(type, target));
  }

  // 检查赋值给交集类型
  private isAssignableToIntersection(
    source: Type,
    target: IntersectionType
  ): boolean {
    // 源类型必须能赋值给交集类型的所有成员
    return target.types.every((type) => this.isAssignableTo(source, type));
  }

  // 检查对象类型兼容性
  private areObjectTypesCompatible(
    source: ObjectType,
    target: ObjectType
  ): boolean {
    // 检查目标类型的所有属性在源类型中都存在且兼容
    for (const targetProp of target.properties) {
      const sourceProp = source.properties.find(
        (p) => p.name === targetProp.name
      );

      if (!sourceProp) {
        // 如果目标属性是可选的，可以缺失
        if (!targetProp.optional) {
          return false;
        }
      } else {
        // 检查属性类型兼容性
        if (!this.isAssignableTo(sourceProp.type, targetProp.type)) {
          return false;
        }

        // 检查只读属性
        if (targetProp.readonly && !sourceProp.readonly) {
          return false;
        }
      }
    }

    // 检查调用签名
    for (const targetSig of target.callSignatures) {
      const compatibleSig = source.callSignatures.find((sig) =>
        this.areCallSignaturesCompatible(sig, targetSig)
      );
      if (!compatibleSig) {
        return false;
      }
    }

    return true;
  }

  // 检查函数类型兼容性
  private areFunctionTypesCompatible(
    source: FunctionType,
    target: FunctionType
  ): boolean {
    // 检查参数兼容性（逆变）
    if (source.parameters.length < target.parameters.length) {
      // 源函数参数不能少于目标函数的必需参数
      const requiredTargetParams = target.parameters.filter((p) => !p.optional);
      if (source.parameters.length < requiredTargetParams.length) {
        return false;
      }
    }

    // 检查每个参数的类型兼容性（逆变）
    for (
      let i = 0;
      i < Math.min(source.parameters.length, target.parameters.length);
      i++
    ) {
      const sourceParam = source.parameters[i];
      const targetParam = target.parameters[i];

      // 参数类型是逆变的
      if (!this.isAssignableTo(targetParam.type, sourceParam.type)) {
        return false;
      }
    }

    // 检查返回类型兼容性（协变）
    return this.isAssignableTo(source.returnType, target.returnType);
  }

  // 检查调用签名兼容性
  private areCallSignaturesCompatible(
    source: CallSignature,
    target: CallSignature
  ): boolean {
    // 简化实现，实际需要更复杂的逻辑
    return source.parameters.length >= target.parameters.length;
  }

  // 检查基础类型兼容性
  private arePrimitiveTypesCompatible(source: Type, target: Type): boolean {
    return source.kind === target.kind;
  }

  // 检查字面量类型到基础类型的兼容性
  private isLiteralAssignableToPrimitive(source: Type, target: Type): boolean {
    switch (source.kind) {
      case TypeKind.StringLiteral:
        return target.kind === TypeKind.String;
      case TypeKind.NumericLiteral:
        return target.kind === TypeKind.Number;
      case TypeKind.BooleanLiteral:
        return target.kind === TypeKind.Boolean;
      default:
        return false;
    }
  }

  // 类型检查辅助方法
  private isInComparisonStack(comparison: TypeComparison): boolean {
    return this.comparisonStack.some(
      (c) => c.source === comparison.source && c.target === comparison.target
    );
  }

  private isAnyType(type: Type): boolean {
    // 简化实现
    return false;
  }

  private isUnknownType(type: Type): boolean {
    return type.kind === TypeKind.Unknown;
  }

  private isNeverType(type: Type): boolean {
    // 简化实现
    return false;
  }

  private isPrimitiveType(type: Type): boolean {
    return (
      type.kind === TypeKind.String ||
      type.kind === TypeKind.Number ||
      type.kind === TypeKind.Boolean
    );
  }

  private isLiteralType(type: Type): boolean {
    return (
      type.kind === TypeKind.StringLiteral ||
      type.kind === TypeKind.NumericLiteral ||
      type.kind === TypeKind.BooleanLiteral
    );
  }
}

// 类型比较
interface TypeComparison {
  source: Type;
  target: Type;
}
```

## 泛型系统实现

### 1. 泛型类型管理

```typescript
// 泛型系统管理器
class GenericTypeManager {
  private typeSystem: TypeSystemManager;
  private instantiationCache = new Map<string, Type>();
  private constraintSolver: ConstraintSolver;

  constructor(typeSystem: TypeSystemManager) {
    this.typeSystem = typeSystem;
    this.constraintSolver = new ConstraintSolver(this);
  }

  // 实例化泛型类型
  instantiateGenericType(
    genericType: GenericType,
    typeArguments: Type[]
  ): Type {
    const cacheKey = this.getInstantiationCacheKey(genericType, typeArguments);

    if (this.instantiationCache.has(cacheKey)) {
      return this.instantiationCache.get(cacheKey)!;
    }

    const instantiated = this.performInstantiation(genericType, typeArguments);
    this.instantiationCache.set(cacheKey, instantiated);

    return instantiated;
  }

  // 执行泛型实例化
  private performInstantiation(
    genericType: GenericType,
    typeArguments: Type[]
  ): Type {
    // 创建类型参数映射
    const typeParameterMap = new Map<string, Type>();

    // 假设genericType有typeParameters属性
    const typeParameters = this.getTypeParameters(genericType);

    for (let i = 0; i < typeParameters.length; i++) {
      const typeParam = typeParameters[i];
      const typeArg =
        typeArguments[i] || typeParam.default || this.createUnknownType();

      // 检查约束
      if (
        typeParam.constraint &&
        !this.satisfiesConstraint(typeArg, typeParam.constraint)
      ) {
        throw new Error(
          `Type argument '${this.typeToString(
            typeArg
          )}' does not satisfy constraint '${this.typeToString(
            typeParam.constraint
          )}'`
        );
      }

      typeParameterMap.set(typeParam.name, typeArg);
    }

    // 替换类型参数
    return this.substituteTypeParameters(genericType, typeParameterMap);
  }

  // 替换类型参数
  private substituteTypeParameters(
    type: Type,
    substitutions: Map<string, Type>
  ): Type {
    switch (type.kind) {
      case TypeKind.Generic:
        const genericType = type as GenericType;
        return substitutions.get(genericType.name) || type;

      case TypeKind.Object:
        return this.substituteInObjectType(type as ObjectType, substitutions);

      case TypeKind.Function:
        return this.substituteInFunctionType(
          type as FunctionType,
          substitutions
        );

      case TypeKind.Union:
        return this.substituteInUnionType(type as UnionType, substitutions);

      case TypeKind.Intersection:
        return this.substituteInIntersectionType(
          type as IntersectionType,
          substitutions
        );

      default:
        return type;
    }
  }

  // 在对象类型中替换
  private substituteInObjectType(
    objectType: ObjectType,
    substitutions: Map<string, Type>
  ): ObjectType {
    const newProperties = objectType.properties.map((prop) => ({
      ...prop,
      type: this.substituteTypeParameters(prop.type, substitutions),
    }));

    const newCallSignatures = objectType.callSignatures.map((sig) => ({
      ...sig,
      parameters: sig.parameters.map((param) => ({
        ...param,
        type: this.substituteTypeParameters(param.type, substitutions),
      })),
      returnType: this.substituteTypeParameters(sig.returnType, substitutions),
    }));

    return {
      ...objectType,
      properties: newProperties,
      callSignatures: newCallSignatures,
    };
  }

  // 在函数类型中替换
  private substituteInFunctionType(
    functionType: FunctionType,
    substitutions: Map<string, Type>
  ): FunctionType {
    const newParameters = functionType.parameters.map((param) => ({
      ...param,
      type: this.substituteTypeParameters(param.type, substitutions),
    }));

    const newReturnType = this.substituteTypeParameters(
      functionType.returnType,
      substitutions
    );

    return {
      ...functionType,
      parameters: newParameters,
      returnType: newReturnType,
    };
  }

  // 在联合类型中替换
  private substituteInUnionType(
    unionType: UnionType,
    substitutions: Map<string, Type>
  ): UnionType {
    const newTypes = unionType.types.map((type) =>
      this.substituteTypeParameters(type, substitutions)
    );

    return {
      ...unionType,
      types: newTypes,
    };
  }

  // 在交集类型中替换
  private substituteInIntersectionType(
    intersectionType: IntersectionType,
    substitutions: Map<string, Type>
  ): IntersectionType {
    const newTypes = intersectionType.types.map((type) =>
      this.substituteTypeParameters(type, substitutions)
    );

    return {
      ...intersectionType,
      types: newTypes,
    };
  }

  // 推断泛型类型参数
  inferTypeArguments(
    genericType: GenericType,
    argumentTypes: Type[],
    parameterTypes: Type[]
  ): Type[] {
    const typeParameters = this.getTypeParameters(genericType);
    const inferences = new Map<string, Type[]>();

    // 初始化推断结果
    for (const typeParam of typeParameters) {
      inferences.set(typeParam.name, []);
    }

    // 从参数类型推断
    for (
      let i = 0;
      i < Math.min(argumentTypes.length, parameterTypes.length);
      i++
    ) {
      this.inferFromTypes(argumentTypes[i], parameterTypes[i], inferences);
    }

    // 解析推断结果
    const result: Type[] = [];
    for (const typeParam of typeParameters) {
      const candidates = inferences.get(typeParam.name) || [];

      if (candidates.length === 0) {
        // 使用默认类型或约束
        result.push(
          typeParam.default || typeParam.constraint || this.createUnknownType()
        );
      } else if (candidates.length === 1) {
        result.push(candidates[0]);
      } else {
        // 多个候选类型，创建联合类型
        result.push(this.createUnionType(candidates));
      }
    }

    return result;
  }

  // 从类型推断
  private inferFromTypes(
    source: Type,
    target: Type,
    inferences: Map<string, Type[]>
  ): void {
    if (target.kind === TypeKind.Generic) {
      const genericTarget = target as GenericType;
      const existing = inferences.get(genericTarget.name) || [];
      existing.push(source);
      inferences.set(genericTarget.name, existing);
      return;
    }

    // 递归推断复合类型
    if (source.kind === target.kind) {
      switch (source.kind) {
        case TypeKind.Object:
          this.inferFromObjectTypes(
            source as ObjectType,
            target as ObjectType,
            inferences
          );
          break;
        case TypeKind.Function:
          this.inferFromFunctionTypes(
            source as FunctionType,
            target as FunctionType,
            inferences
          );
          break;
        case TypeKind.Union:
          this.inferFromUnionTypes(
            source as UnionType,
            target as UnionType,
            inferences
          );
          break;
      }
    }
  }

  // 从对象类型推断
  private inferFromObjectTypes(
    source: ObjectType,
    target: ObjectType,
    inferences: Map<string, Type[]>
  ): void {
    for (const targetProp of target.properties) {
      const sourceProp = source.properties.find(
        (p) => p.name === targetProp.name
      );
      if (sourceProp) {
        this.inferFromTypes(sourceProp.type, targetProp.type, inferences);
      }
    }
  }

  // 从函数类型推断
  private inferFromFunctionTypes(
    source: FunctionType,
    target: FunctionType,
    inferences: Map<string, Type[]>
  ): void {
    // 从参数推断（逆变）
    for (
      let i = 0;
      i < Math.min(source.parameters.length, target.parameters.length);
      i++
    ) {
      this.inferFromTypes(
        target.parameters[i].type,
        source.parameters[i].type,
        inferences
      );
    }

    // 从返回类型推断（协变）
    this.inferFromTypes(source.returnType, target.returnType, inferences);
  }

  // 从联合类型推断
  private inferFromUnionTypes(
    source: UnionType,
    target: UnionType,
    inferences: Map<string, Type[]>
  ): void {
    // 简化实现：尝试匹配对应的类型
    for (
      let i = 0;
      i < Math.min(source.types.length, target.types.length);
      i++
    ) {
      this.inferFromTypes(source.types[i], target.types[i], inferences);
    }
  }

  // 检查约束满足
  private satisfiesConstraint(type: Type, constraint: Type): boolean {
    return this.constraintSolver.satisfiesConstraint(type, constraint);
  }

  // 辅助方法
  private getInstantiationCacheKey(
    genericType: GenericType,
    typeArguments: Type[]
  ): string {
    const typeArgStrings = typeArguments.map((t) => this.typeToString(t));
    return `${genericType.name}<${typeArgStrings.join(", ")}>`;
  }

  private getTypeParameters(genericType: GenericType): TypeParameter[] {
    // 简化实现，实际需要从符号或声明中获取
    return [];
  }

  private typeToString(type: Type): string {
    // 简化实现
    return type.kind;
  }

  private createUnknownType(): Type {
    return {
      kind: TypeKind.Unknown,
      flags: TypeFlags.Unknown,
      symbol: undefined,
    };
  }

  private createUnionType(types: Type[]): UnionType {
    return {
      kind: TypeKind.Union,
      flags: TypeFlags.Union,
      symbol: undefined,
      types,
    };
  }
}

// 约束求解器
class ConstraintSolver {
  private genericManager: GenericTypeManager;

  constructor(genericManager: GenericTypeManager) {
    this.genericManager = genericManager;
  }

  // 检查约束满足
  satisfiesConstraint(type: Type, constraint: Type): boolean {
    // 简化实现，实际需要复杂的约束求解算法
    return this.isAssignableTo(type, constraint);
  }

  // 解析条件类型
  resolveConditionalType(
    checkType: Type,
    extendsType: Type,
    trueType: Type,
    falseType: Type
  ): Type {
    if (this.isAssignableTo(checkType, extendsType)) {
      return trueType;
    } else {
      return falseType;
    }
  }

  // 解析映射类型
  resolveMappedType(
    sourceType: Type,
    keyTransform: (key: string) => string,
    valueTransform: (value: Type) => Type
  ): Type {
    if (sourceType.kind === TypeKind.Object) {
      const objType = sourceType as ObjectType;
      const newProperties = objType.properties.map((prop) => ({
        name: keyTransform(prop.name),
        type: valueTransform(prop.type),
        optional: prop.optional,
        readonly: prop.readonly,
      }));

      return {
        kind: TypeKind.Object,
        flags: TypeFlags.Object,
        symbol: undefined,
        properties: newProperties,
        callSignatures: [],
        constructSignatures: [],
      };
    }

    return sourceType;
  }

  private isAssignableTo(source: Type, target: Type): boolean {
    // 简化实现，实际需要完整的兼容性检查
    return source.kind === target.kind;
  }
}
```

## 使用示例

### 1. 类型系统使用示例

```typescript
// 类型系统使用示例
class TypeSystemExample {
  private typeSystem: TypeSystemManager;
  private inferenceEngine: TypeInferenceEngine;
  private compatibilityChecker: TypeCompatibilityChecker;
  private genericManager: GenericTypeManager;

  constructor(program: Program) {
    this.typeSystem = new TypeSystemManager(program);
    this.inferenceEngine = new TypeInferenceEngine(this.typeSystem);
    this.compatibilityChecker = new TypeCompatibilityChecker(this.typeSystem);
    this.genericManager = new GenericTypeManager(this.typeSystem);
  }

  // 演示类型推断
  demonstrateTypeInference() {
    console.log("=== 类型推断演示 ===");

    // 模拟变量声明节点
    const variableDeclaration = this.createMockVariableDeclaration(
      "message",
      undefined, // 没有类型注解
      this.createStringLiteral("Hello, World!")
    );

    const inferredType =
      this.inferenceEngine.inferExpressionType(variableDeclaration);
    console.log(`推断类型: ${this.typeToString(inferredType)}`);

    // 演示函数类型推断
    const functionDeclaration = this.createMockFunctionDeclaration(
      "add",
      [
        { name: "a", type: this.createNumberType() },
        { name: "b", type: this.createNumberType() },
      ],
      undefined, // 没有返回类型注解
      this.createBinaryExpression("a", "+", "b")
    );

    const functionType =
      this.inferenceEngine.inferExpressionType(functionDeclaration);
    console.log(`函数类型: ${this.typeToString(functionType)}`);
  }

  // 演示类型兼容性检查
  demonstrateTypeCompatibility() {
    console.log("\n=== 类型兼容性演示 ===");

    const stringType = this.createStringType();
    const numberType = this.createNumberType();
    const stringLiteralType = this.createStringLiteralType("hello");

    console.log(
      `string 兼容 number: ${this.compatibilityChecker.isAssignableTo(
        stringType,
        numberType
      )}`
    );
    console.log(
      `"hello" 兼容 string: ${this.compatibilityChecker.isAssignableTo(
        stringLiteralType,
        stringType
      )}`
    );

    // 对象类型兼容性
    const personType = this.createObjectType([
      { name: "name", type: stringType, optional: false, readonly: false },
      { name: "age", type: numberType, optional: false, readonly: false },
    ]);

    const employeeType = this.createObjectType([
      { name: "name", type: stringType, optional: false, readonly: false },
      { name: "age", type: numberType, optional: false, readonly: false },
      {
        name: "department",
        type: stringType,
        optional: false,
        readonly: false,
      },
    ]);

    console.log(
      `Employee 兼容 Person: ${this.compatibilityChecker.isAssignableTo(
        employeeType,
        personType
      )}`
    );
    console.log(
      `Person 兼容 Employee: ${this.compatibilityChecker.isAssignableTo(
        personType,
        employeeType
      )}`
    );
  }

  // 演示泛型类型
  demonstrateGenericTypes() {
    console.log("\n=== 泛型类型演示 ===");

    // 创建泛型Array<T>类型
    const arrayGenericType = this.createGenericType("Array", [
      { name: "T", constraint: undefined, default: undefined },
    ]);

    // 实例化Array<string>
    const stringArrayType = this.genericManager.instantiateGenericType(
      arrayGenericType,
      [this.createStringType()]
    );

    console.log(`Array<string> 类型: ${this.typeToString(stringArrayType)}`);

    // 演示类型推断
    const numberArrayLiteral = this.createArrayLiteral([
      this.createNumericLiteral(1),
      this.createNumericLiteral(2),
      this.createNumericLiteral(3),
    ]);

    const inferredArrayType =
      this.inferenceEngine.inferExpressionType(numberArrayLiteral);
    console.log(`推断的数组类型: ${this.typeToString(inferredArrayType)}`);
  }

  // 演示高级类型操作
  demonstrateAdvancedTypes() {
    console.log("\n=== 高级类型操作演示 ===");

    const stringType = this.createStringType();
    const numberType = this.createNumberType();
    const booleanType = this.createBooleanType();

    // 联合类型
    const unionType = this.createUnionType([stringType, numberType]);
    console.log(`联合类型: ${this.typeToString(unionType)}`);

    // 交集类型
    const intersectionType = this.createIntersectionType([
      stringType,
      numberType,
    ]);
    console.log(`交集类型: ${this.typeToString(intersectionType)}`);

    // 条件类型
    const conditionalType = this.resolveConditionalType(
      stringType,
      stringType,
      booleanType,
      numberType
    );
    console.log(`条件类型结果: ${this.typeToString(conditionalType)}`);
  }

  // 辅助方法：创建模拟节点
  private createMockVariableDeclaration(
    name: string,
    type: Type | undefined,
    initializer: Expression
  ): VariableDeclaration {
    return {
      kind: SyntaxKind.VariableDeclaration,
      name: { text: name, kind: SyntaxKind.Identifier } as Identifier,
      type: type as any,
      initializer,
      pos: 0,
      end: 0,
    } as VariableDeclaration;
  }

  private createMockFunctionDeclaration(
    name: string,
    parameters: Array<{ name: string; type: Type }>,
    returnType: Type | undefined,
    body: Expression
  ): FunctionDeclaration {
    return {
      kind: SyntaxKind.FunctionDeclaration,
      name: { text: name, kind: SyntaxKind.Identifier } as Identifier,
      parameters: parameters.map((p) => ({
        kind: SyntaxKind.Parameter,
        name: { text: p.name, kind: SyntaxKind.Identifier } as Identifier,
        type: p.type as any,
        pos: 0,
        end: 0,
      })) as ParameterDeclaration[],
      type: returnType as any,
      body: { statements: [{ expression: body }] } as Block,
      pos: 0,
      end: 0,
    } as FunctionDeclaration;
  }

  private createStringLiteral(value: string): StringLiteral {
    return {
      kind: SyntaxKind.StringLiteral,
      text: value,
      pos: 0,
      end: 0,
    } as StringLiteral;
  }

  private createNumericLiteral(value: number): NumericLiteral {
    return {
      kind: SyntaxKind.NumericLiteral,
      text: value.toString(),
      pos: 0,
      end: 0,
    } as NumericLiteral;
  }

  private createBinaryExpression(
    left: string,
    operator: string,
    right: string
  ): BinaryExpression {
    return {
      kind: SyntaxKind.BinaryExpression,
      left: { text: left, kind: SyntaxKind.Identifier } as Identifier,
      operatorToken: { kind: SyntaxKind.PlusToken } as Token,
      right: { text: right, kind: SyntaxKind.Identifier } as Identifier,
      pos: 0,
      end: 0,
    } as BinaryExpression;
  }

  private createArrayLiteral(elements: Expression[]): ArrayLiteralExpression {
    return {
      kind: SyntaxKind.ArrayLiteralExpression,
      elements,
      pos: 0,
      end: 0,
    } as ArrayLiteralExpression;
  }

  // 类型创建辅助方法
  private createStringType(): Type {
    return {
      kind: TypeKind.String,
      flags: TypeFlags.String,
      symbol: undefined,
    };
  }

  private createNumberType(): Type {
    return {
      kind: TypeKind.Number,
      flags: TypeFlags.Number,
      symbol: undefined,
    };
  }

  private createBooleanType(): Type {
    return {
      kind: TypeKind.Boolean,
      flags: TypeFlags.Boolean,
      symbol: undefined,
    };
  }

  private createStringLiteralType(value: string): StringLiteralType {
    return {
      kind: TypeKind.StringLiteral,
      flags: TypeFlags.StringLiteral,
      symbol: undefined,
      value,
    };
  }

  private createObjectType(properties: PropertySignature[]): ObjectType {
    return {
      kind: TypeKind.Object,
      flags: TypeFlags.Object,
      symbol: undefined,
      properties,
      callSignatures: [],
      constructSignatures: [],
    };
  }

  private createGenericType(
    name: string,
    typeParameters: TypeParameter[]
  ): GenericType {
    return {
      kind: TypeKind.Generic,
      flags: TypeFlags.Generic,
      symbol: undefined,
      name,
      constraint: undefined,
    };
  }

  private createUnionType(types: Type[]): UnionType {
    return {
      kind: TypeKind.Union,
      flags: TypeFlags.Union,
      symbol: undefined,
      types,
    };
  }

  private createIntersectionType(types: Type[]): IntersectionType {
    return {
      kind: TypeKind.Intersection,
      flags: TypeFlags.Intersection,
      symbol: undefined,
      types,
    };
  }

  private resolveConditionalType(
    checkType: Type,
    extendsType: Type,
    trueType: Type,
    falseType: Type
  ): Type {
    const solver = new ConstraintSolver(this.genericManager);
    return solver.resolveConditionalType(
      checkType,
      extendsType,
      trueType,
      falseType
    );
  }

  private typeToString(type: Type): string {
    switch (type.kind) {
      case TypeKind.String:
        return "string";
      case TypeKind.Number:
        return "number";
      case TypeKind.Boolean:
        return "boolean";
      case TypeKind.StringLiteral:
        return `"${(type as StringLiteralType).value}"`;
      case TypeKind.NumericLiteral:
        return (type as NumericLiteralType).value.toString();
      case TypeKind.BooleanLiteral:
        return (type as BooleanLiteralType).value.toString();
      case TypeKind.Union:
        return (type as UnionType).types
          .map((t) => this.typeToString(t))
          .join(" | ");
      case TypeKind.Intersection:
        return (type as IntersectionType).types
          .map((t) => this.typeToString(t))
          .join(" & ");
      case TypeKind.Object:
        const objType = type as ObjectType;
        const props = objType.properties
          .map((p) => `${p.name}: ${this.typeToString(p.type)}`)
          .join(", ");
        return `{ ${props} }`;
      case TypeKind.Function:
        const funcType = type as FunctionType;
        const params = funcType.parameters
          .map((p) => `${p.name}: ${this.typeToString(p.type)}`)
          .join(", ");
        return `(${params}) => ${this.typeToString(funcType.returnType)}`;
      default:
        return type.kind;
    }
  }
}

// 运行示例
async function runTypeSystemDemo() {
  // 创建模拟程序
  const program = {} as Program; // 简化实现
  const demo = new TypeSystemExample(program);

  demo.demonstrateTypeInference();
  demo.demonstrateTypeCompatibility();
  demo.demonstrateGenericTypes();
  demo.demonstrateAdvancedTypes();
}

// runTypeSystemDemo();
```

### 2. 性能优化示例

```typescript
// 类型系统性能优化器
class TypeSystemPerformanceOptimizer {
  private typeCache = new Map<string, Type>();
  private compatibilityCache = new Map<string, boolean>();
  private inferenceCache = new Map<string, Type>();

  // 缓存类型计算结果
  getCachedType(key: string, computer: () => Type): Type {
    if (this.typeCache.has(key)) {
      return this.typeCache.get(key)!;
    }

    const type = computer();
    this.typeCache.set(key, type);
    return type;
  }

  // 缓存兼容性检查结果
  getCachedCompatibility(
    source: Type,
    target: Type,
    checker: () => boolean
  ): boolean {
    const key = `${this.getTypeId(source)}->${this.getTypeId(target)}`;

    if (this.compatibilityCache.has(key)) {
      return this.compatibilityCache.get(key)!;
    }

    const result = checker();
    this.compatibilityCache.set(key, result);
    return result;
  }

  // 缓存推断结果
  getCachedInference(node: Node, inferrer: () => Type): Type {
    const key = this.getNodeId(node);

    if (this.inferenceCache.has(key)) {
      return this.inferenceCache.get(key)!;
    }

    const type = inferrer();
    this.inferenceCache.set(key, type);
    return type;
  }

  // 清理缓存
  clearCaches(): void {
    this.typeCache.clear();
    this.compatibilityCache.clear();
    this.inferenceCache.clear();
  }

  // 获取缓存统计
  getCacheStats(): CacheStats {
    return {
      typeCache: this.typeCache.size,
      compatibilityCache: this.compatibilityCache.size,
      inferenceCache: this.inferenceCache.size,
    };
  }

  private getTypeId(type: Type): string {
    // 简化实现，实际需要更复杂的ID生成
    return `${type.kind}-${type.flags}`;
  }

  private getNodeId(node: Node): string {
    return `${node.kind}-${node.pos}-${node.end}`;
  }
}

interface CacheStats {
  typeCache: number;
  compatibilityCache: number;
  inferenceCache: number;
}
```

## 学习资源

### 官方资源

- [TypeScript 类型系统深入](https://www.typescriptlang.org/docs/handbook/2/types.html)
- [TypeScript 编译器 API](https://github.com/Microsoft/TypeScript/wiki/Using-the-Compiler-API)
- [TypeScript 设计目标](https://github.com/Microsoft/TypeScript/wiki/TypeScript-Design-Goals)

### 学术资源

- [类型系统理论](https://en.wikipedia.org/wiki/Type_system)
- [Hindley-Milner 类型系统](https://en.wikipedia.org/wiki/Hindley%E2%80%93Milner_type_system)
- [结构化类型系统](https://en.wikipedia.org/wiki/Structural_type_system)
- [类型推断算法](https://en.wikipedia.org/wiki/Type_inference)

### 相关工具

- [TypeScript AST Viewer](https://ts-ast-viewer.com/)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [ts-morph](https://ts-morph.com/)
- [typescript-json-schema](https://github.com/YousefED/typescript-json-schema)

## 学习检查清单

### 基础理解 ✅

- [ ] 理解类型系统的基本架构
- [ ] 掌握符号表的管理机制
- [ ] 了解类型推断的基本原理
- [ ] 理解类型兼容性检查规则
- [ ] 掌握基础类型的实现

### 深入掌握 ✅

- [ ] 理解泛型系统的实现细节
- [ ] 掌握约束求解算法
- [ ] 了解高级类型的处理机制
- [ ] 理解类型缓存和性能优化
- [ ] 掌握错误诊断的生成

### 实践应用 ✅

- [ ] 实现基础类型检查器
- [ ] 构建类型推断引擎
- [ ] 开发兼容性检查工具
- [ ] 创建泛型处理系统
- [ ] 优化类型系统性能

### 高级技能 ✅

- [ ] 设计新的类型系统特性
- [ ] 实现复杂的类型算法
- [ ] 优化大型项目的类型性能
- [ ] 贡献 TypeScript 类型系统
- [ ] 研究类型系统理论


**下一节**: [语言服务架构分析](./03-语言服务架构分析.md)

**相关章节**:

- [TypeScript 编译器架构](./01-TypeScript编译器架构.md)
- [高级类型模式](../02-类型系统设计模式/01-高级类型模式.md)
- [类型级编程实战](../02-类型系统设计模式/05-类型级编程实战.md)
