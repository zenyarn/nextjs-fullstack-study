# TypeScript编译流程

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 深入理解TypeScript编译器的整体架构
- 掌握编译流程的各个阶段和核心概念
- 学会分析和调试编译过程
- 理解类型检查的工作机制
- 掌握编译器API的使用方法
- 学会自定义编译器插件和转换器

## 🏗️ 编译器架构概览

### 整体架构图

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Source Code   │───▶│     Scanner     │───▶│     Parser      │
│   (.ts/.tsx)    │    │   (词法分析)     │    │   (语法分析)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                                                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   JavaScript    │◀───│    Emitter      │◀───│       AST       │
│   (.js/.jsx)    │    │   (代码生成)     │    │  (抽象语法树)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                                                        ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Type Errors    │◀───│  Type Checker   │◀───│     Binder     │
│   (类型错误)     │    │   (类型检查)     │      │   (符号绑定)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 核心组件说明

```typescript
/**
 * TypeScript编译器核心组件接口定义
 */
namespace ts {
  /**
   * 编译器主机接口 - 提供文件系统访问能力
   */
  export interface CompilerHost {
    getSourceFile(fileName: string, languageVersion: ScriptTarget): SourceFile | undefined;
    writeFile(fileName: string, data: string): void;
    getCurrentDirectory(): string;
    getDirectories(path: string): string[];
    fileExists(fileName: string): boolean;
    readFile(fileName: string): string | undefined;
    getCanonicalFileName(fileName: string): string;
    useCaseSensitiveFileNames(): boolean;
    getNewLine(): string;
  }
  
  /**
   * 编译器选项接口
   */
  export interface CompilerOptions {
    target?: ScriptTarget;           // 编译目标版本
    module?: ModuleKind;             // 模块系统
    lib?: string[];                  // 包含的库文件
    declaration?: boolean;           // 生成声明文件
    outDir?: string;                 // 输出目录
    rootDir?: string;                // 根目录
    strict?: boolean;                // 严格模式
    esModuleInterop?: boolean;       // ES模块互操作
    skipLibCheck?: boolean;          // 跳过库文件检查
    forceConsistentCasingInFileNames?: boolean; // 强制文件名大小写一致
  }
  
  /**
   * 程序接口 - 编译器的核心抽象
   */
  export interface Program {
    getRootFileNames(): readonly string[];
    getSourceFiles(): readonly SourceFile[];
    getSourceFile(fileName: string): SourceFile | undefined;
    getTypeChecker(): TypeChecker;
    emit(targetSourceFile?: SourceFile): EmitResult;
    getCompilerOptions(): CompilerOptions;
    getCurrentDirectory(): string;
  }
  
  /**
   * 类型检查器接口
   */
  export interface TypeChecker {
    getTypeAtLocation(node: Node): Type;
    getSymbolAtLocation(node: Node): Symbol | undefined;
    getTypeOfSymbolAtLocation(symbol: Symbol, location: Node): Type;
    getSignatureFromDeclaration(declaration: SignatureDeclaration): Signature | undefined;
    getReturnTypeOfSignature(signature: Signature): Type;
    typeToString(type: Type, enclosingDeclaration?: Node): string;
  }
}
```

## 📝 编译流程详解

### 第一阶段：词法分析（Scanning）

词法分析器将源代码转换为Token流：

```typescript
/**
 * 词法分析示例
 */
function demonstrateScanning() {
  const sourceCode = `
    function greet(name: string): string {
      return "Hello, " + name;
    }
  `;
  
  // 创建源文件
  const sourceFile = ts.createSourceFile(
    'example.ts',
    sourceCode,
    ts.ScriptTarget.ES2020,
    true
  );
  
  // 遍历所有Token
  function visitTokens(node: ts.Node) {
    // 获取Token信息
    const tokenInfo = {
      kind: ts.SyntaxKind[node.kind],
      text: node.getText(sourceFile),
      start: node.getStart(sourceFile),
      end: node.getEnd(),
      width: node.getWidth(sourceFile)
    };
    
    console.log('Token:', tokenInfo);
    
    // 递归访问子节点
    ts.forEachChild(node, visitTokens);
  }
  
  visitTokens(sourceFile);
}

/**
 * Token类型枚举示例
 */
const tokenExamples = {
  // 关键字
  keywords: [
    ts.SyntaxKind.FunctionKeyword,    // function
    ts.SyntaxKind.ConstKeyword,       // const
    ts.SyntaxKind.LetKeyword,         // let
    ts.SyntaxKind.VarKeyword,         // var
    ts.SyntaxKind.IfKeyword,          // if
    ts.SyntaxKind.ElseKeyword,        // else
    ts.SyntaxKind.ReturnKeyword       // return
  ],
  
  // 标识符和字面量
  literals: [
    ts.SyntaxKind.Identifier,         // 变量名
    ts.SyntaxKind.StringLiteral,      // 字符串字面量
    ts.SyntaxKind.NumericLiteral,     // 数字字面量
    ts.SyntaxKind.TrueKeyword,        // true
    ts.SyntaxKind.FalseKeyword        // false
  ],
  
  // 操作符
  operators: [
    ts.SyntaxKind.PlusToken,          // +
    ts.SyntaxKind.MinusToken,         // -
    ts.SyntaxKind.AsteriskToken,      // *
    ts.SyntaxKind.SlashToken,         // /
    ts.SyntaxKind.EqualsToken,        // =
    ts.SyntaxKind.EqualsEqualsToken   // ==
  ],
  
  // 分隔符
  punctuation: [
    ts.SyntaxKind.OpenParenToken,     // (
    ts.SyntaxKind.CloseParenToken,    // )
    ts.SyntaxKind.OpenBraceToken,     // {
    ts.SyntaxKind.CloseBraceToken,    // }
    ts.SyntaxKind.SemicolonToken,     // ;
    ts.SyntaxKind.CommaToken          // ,
  ]
};
```

### 第二阶段：语法分析（Parsing）

语法分析器将Token流转换为抽象语法树（AST）：

```typescript
/**
 * AST节点类型示例
 */
interface ASTNodeExamples {
  // 声明节点
  declarations: {
    FunctionDeclaration: ts.FunctionDeclaration;
    VariableDeclaration: ts.VariableDeclaration;
    ClassDeclaration: ts.ClassDeclaration;
    InterfaceDeclaration: ts.InterfaceDeclaration;
    TypeAliasDeclaration: ts.TypeAliasDeclaration;
  };
  
  // 表达式节点
  expressions: {
    BinaryExpression: ts.BinaryExpression;
    CallExpression: ts.CallExpression;
    PropertyAccessExpression: ts.PropertyAccessExpression;
    ElementAccessExpression: ts.ElementAccessExpression;
    ConditionalExpression: ts.ConditionalExpression;
  };
  
  // 语句节点
  statements: {
    IfStatement: ts.IfStatement;
    ForStatement: ts.ForStatement;
    WhileStatement: ts.WhileStatement;
    ReturnStatement: ts.ReturnStatement;
    ExpressionStatement: ts.ExpressionStatement;
  };
  
  // 类型节点
  types: {
    TypeReference: ts.TypeReferenceNode;
    UnionType: ts.UnionTypeNode;
    IntersectionType: ts.IntersectionTypeNode;
    FunctionType: ts.FunctionTypeNode;
    MappedType: ts.MappedTypeNode;
  };
}

/**
 * AST遍历和分析工具
 */
class ASTAnalyzer {
  private sourceFile: ts.SourceFile;
  
  constructor(sourceCode: string, fileName: string = 'temp.ts') {
    this.sourceFile = ts.createSourceFile(
      fileName,
      sourceCode,
      ts.ScriptTarget.ES2020,
      true
    );
  }
  
  /**
   * 分析函数声明
   */
  analyzeFunctionDeclarations(): Array<{
    name: string;
    parameters: Array<{ name: string; type: string }>;
    returnType: string;
    isAsync: boolean;
    isExported: boolean;
  }> {
    const functions: any[] = [];
    
    const visit = (node: ts.Node) => {
      if (ts.isFunctionDeclaration(node)) {
        const functionInfo = {
          name: node.name?.getText(this.sourceFile) || 'anonymous',
          parameters: node.parameters.map(param => ({
            name: param.name.getText(this.sourceFile),
            type: param.type?.getText(this.sourceFile) || 'any'
          })),
          returnType: node.type?.getText(this.sourceFile) || 'void',
          isAsync: !!(node.modifiers?.some(mod => mod.kind === ts.SyntaxKind.AsyncKeyword)),
          isExported: !!(node.modifiers?.some(mod => mod.kind === ts.SyntaxKind.ExportKeyword))
        };
        
        functions.push(functionInfo);
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(this.sourceFile);
    return functions;
  }
  
  /**
   * 分析类声明
   */
  analyzeClassDeclarations(): Array<{
    name: string;
    extends: string | null;
    implements: string[];
    properties: Array<{ name: string; type: string; isPrivate: boolean }>;
    methods: Array<{ name: string; isPrivate: boolean; isStatic: boolean }>;
  }> {
    const classes: any[] = [];
    
    const visit = (node: ts.Node) => {
      if (ts.isClassDeclaration(node)) {
        const classInfo = {
          name: node.name?.getText(this.sourceFile) || 'anonymous',
          extends: node.heritageClauses?.find(clause => 
            clause.token === ts.SyntaxKind.ExtendsKeyword
          )?.types[0]?.getText(this.sourceFile) || null,
          implements: node.heritageClauses?.find(clause => 
            clause.token === ts.SyntaxKind.ImplementsKeyword
          )?.types.map(type => type.getText(this.sourceFile)) || [],
          properties: [] as any[],
          methods: [] as any[]
        };
        
        // 分析类成员
        node.members.forEach(member => {
          if (ts.isPropertyDeclaration(member)) {
            classInfo.properties.push({
              name: member.name?.getText(this.sourceFile) || 'unknown',
              type: member.type?.getText(this.sourceFile) || 'any',
              isPrivate: !!(member.modifiers?.some(mod => 
                mod.kind === ts.SyntaxKind.PrivateKeyword
              ))
            });
          } else if (ts.isMethodDeclaration(member)) {
            classInfo.methods.push({
              name: member.name?.getText(this.sourceFile) || 'unknown',
              isPrivate: !!(member.modifiers?.some(mod => 
                mod.kind === ts.SyntaxKind.PrivateKeyword
              )),
              isStatic: !!(member.modifiers?.some(mod => 
                mod.kind === ts.SyntaxKind.StaticKeyword
              ))
            });
          }
        });
        
        classes.push(classInfo);
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(this.sourceFile);
    return classes;
  }
  
  /**
   * 获取AST的JSON表示
   */
  getASTAsJSON(): any {
    const astToJSON = (node: ts.Node): any => {
      const result: any = {
        kind: ts.SyntaxKind[node.kind],
        text: node.getText(this.sourceFile),
        start: node.getStart(this.sourceFile),
        end: node.getEnd(),
        children: []
      };
      
      ts.forEachChild(node, child => {
        result.children.push(astToJSON(child));
      });
      
      return result;
    };
    
    return astToJSON(this.sourceFile);
  }
}

// 使用示例
const analyzer = new ASTAnalyzer(`
  export class Calculator {
    private value: number = 0;
    
    public add(x: number): Calculator {
      this.value += x;
      return this;
    }
    
    public getValue(): number {
      return this.value;
    }
  }
  
  export async function processData(data: string[]): Promise<number> {
    return data.length;
  }
`);

console.log('Functions:', analyzer.analyzeFunctionDeclarations());
console.log('Classes:', analyzer.analyzeClassDeclarations());
```

### 第三阶段：符号绑定（Binding）

符号绑定阶段建立标识符与其声明之间的关联：

```typescript
/**
 * 符号绑定分析器
 */
class SymbolBindingAnalyzer {
  private program: ts.Program;
  private typeChecker: ts.TypeChecker;
  
  constructor(fileNames: string[], options: ts.CompilerOptions) {
    this.program = ts.createProgram(fileNames, options);
    this.typeChecker = this.program.getTypeChecker();
  }
  
  /**
   * 分析符号绑定
   */
  analyzeSymbolBinding(sourceFile: ts.SourceFile) {
    const symbols: Array<{
      name: string;
      kind: string;
      type: string;
      location: { line: number; column: number };
      declarations: Array<{ file: string; line: number; column: number }>;
    }> = [];
    
    const visit = (node: ts.Node) => {
      // 获取节点的符号信息
      const symbol = this.typeChecker.getSymbolAtLocation(node);
      
      if (symbol && ts.isIdentifier(node)) {
        const type = this.typeChecker.getTypeAtLocation(node);
        const position = sourceFile.getLineAndCharacterOfPosition(node.getStart());
        
        const symbolInfo = {
          name: symbol.getName(),
          kind: ts.SymbolFlags[symbol.flags] || 'Unknown',
          type: this.typeChecker.typeToString(type),
          location: {
            line: position.line + 1,
            column: position.character + 1
          },
          declarations: symbol.declarations?.map(decl => {
            const declFile = decl.getSourceFile();
            const declPos = declFile.getLineAndCharacterOfPosition(decl.getStart());
            return {
              file: declFile.fileName,
              line: declPos.line + 1,
              column: declPos.character + 1
            };
          }) || []
        };
        
        symbols.push(symbolInfo);
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(sourceFile);
    return symbols;
  }
  
  /**
   * 分析作用域链
   */
  analyzeScopeChain(sourceFile: ts.SourceFile) {
    const scopes: Array<{
      kind: string;
      range: { start: number; end: number };
      symbols: string[];
      parent?: number;
    }> = [];
    
    let scopeId = 0;
    const scopeStack: number[] = [];
    
    const visit = (node: ts.Node) => {
      let createsScope = false;
      let scopeKind = '';
      
      // 判断节点是否创建新作用域
      if (ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node) || ts.isArrowFunction(node)) {
        createsScope = true;
        scopeKind = 'Function';
      } else if (ts.isClassDeclaration(node)) {
        createsScope = true;
        scopeKind = 'Class';
      } else if (ts.isBlock(node)) {
        createsScope = true;
        scopeKind = 'Block';
      } else if (ts.isModuleDeclaration(node)) {
        createsScope = true;
        scopeKind = 'Module';
      }
      
      let currentScopeId = scopeId;
      
      if (createsScope) {
        const parentScopeId = scopeStack[scopeStack.length - 1];
        
        scopes.push({
          kind: scopeKind,
          range: {
            start: node.getStart(),
            end: node.getEnd()
          },
          symbols: [],
          parent: parentScopeId
        });
        
        scopeStack.push(currentScopeId);
        scopeId++;
      }
      
      // 收集当前作用域中的符号
      if (ts.isVariableDeclaration(node) || ts.isParameter(node) || ts.isFunctionDeclaration(node)) {
        const currentScope = scopes[scopeStack[scopeStack.length - 1]];
        if (currentScope && node.name && ts.isIdentifier(node.name)) {
          currentScope.symbols.push(node.name.getText());
        }
      }
      
      ts.forEachChild(node, visit);
      
      if (createsScope) {
        scopeStack.pop();
      }
    };
    
    // 创建全局作用域
    scopes.push({
      kind: 'Global',
      range: { start: 0, end: sourceFile.getEnd() },
      symbols: []
    });
    scopeStack.push(0);
    scopeId = 1;
    
    visit(sourceFile);
    return scopes;
  }
}
```

### 第四阶段：类型检查（Type Checking）

类型检查是TypeScript编译器的核心功能：

```typescript
/**
 * 类型检查分析器
 */
class TypeCheckingAnalyzer {
  private program: ts.Program;
  private typeChecker: ts.TypeChecker;
  
  constructor(fileNames: string[], options: ts.CompilerOptions) {
    this.program = ts.createProgram(fileNames, options);
    this.typeChecker = this.program.getTypeChecker();
  }
  
  /**
   * 执行类型检查并收集错误
   */
  performTypeChecking(): Array<{
    file: string;
    line: number;
    column: number;
    message: string;
    category: string;
    code: number;
  }> {
    const diagnostics: any[] = [];
    
    // 获取所有诊断信息
    const allDiagnostics = [
      ...this.program.getConfigFileParsingDiagnostics(),
      ...this.program.getSyntacticDiagnostics(),
      ...this.program.getOptionsDiagnostics(),
      ...this.program.getGlobalDiagnostics(),
      ...this.program.getSemanticDiagnostics()
    ];
    
    allDiagnostics.forEach(diagnostic => {
      if (diagnostic.file) {
        const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(
          diagnostic.start!
        );
        
        diagnostics.push({
          file: diagnostic.file.fileName,
          line: line + 1,
          column: character + 1,
          message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
          category: ts.DiagnosticCategory[diagnostic.category],
          code: diagnostic.code
        });
      } else {
        diagnostics.push({
          file: 'global',
          line: 0,
          column: 0,
          message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
          category: ts.DiagnosticCategory[diagnostic.category],
          code: diagnostic.code
        });
      }
    });
    
    return diagnostics;
  }
  
  /**
   * 分析类型推导
   */
  analyzeTypeInference(sourceFile: ts.SourceFile) {
    const typeInferences: Array<{
      expression: string;
      inferredType: string;
      explicitType?: string;
      location: { line: number; column: number };
    }> = [];
    
    const visit = (node: ts.Node) => {
      // 分析变量声明的类型推导
      if (ts.isVariableDeclaration(node)) {
        const type = this.typeChecker.getTypeAtLocation(node);
        const position = sourceFile.getLineAndCharacterOfPosition(node.getStart());
        
        typeInferences.push({
          expression: node.name.getText(),
          inferredType: this.typeChecker.typeToString(type),
          explicitType: node.type?.getText(),
          location: {
            line: position.line + 1,
            column: position.character + 1
          }
        });
      }
      
      // 分析函数返回类型推导
      if (ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node) || ts.isArrowFunction(node)) {
        const signature = this.typeChecker.getSignatureFromDeclaration(node);
        if (signature) {
          const returnType = this.typeChecker.getReturnTypeOfSignature(signature);
          const position = sourceFile.getLineAndCharacterOfPosition(node.getStart());
          
          typeInferences.push({
            expression: `function ${node.name?.getText() || 'anonymous'}`,
            inferredType: this.typeChecker.typeToString(returnType),
            explicitType: node.type?.getText(),
            location: {
              line: position.line + 1,
              column: position.character + 1
            }
          });
        }
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(sourceFile);
    return typeInferences;
  }
  
  /**
   * 分析类型兼容性
   */
  analyzeTypeCompatibility(sourceFile: ts.SourceFile) {
    const compatibilityChecks: Array<{
      source: string;
      target: string;
      compatible: boolean;
      reason?: string;
    }> = [];
    
    const visit = (node: ts.Node) => {
      // 分析赋值表达式的类型兼容性
      if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
        const leftType = this.typeChecker.getTypeAtLocation(node.left);
        const rightType = this.typeChecker.getTypeAtLocation(node.right);
        
        // 检查类型兼容性
        const isCompatible = this.typeChecker.isTypeAssignableTo(rightType, leftType);
        
        compatibilityChecks.push({
          source: this.typeChecker.typeToString(rightType),
          target: this.typeChecker.typeToString(leftType),
          compatible: isCompatible,
          reason: isCompatible ? undefined : 'Type mismatch'
        });
      }
      
      ts.forEachChild(node, visit);
    };
    
    visit(sourceFile);
    return compatibilityChecks;
  }
}
```

### 第五阶段：代码生成（Emit）

代码生成阶段将AST转换为目标JavaScript代码：

```typescript
/**
 * 代码生成分析器
 */
class EmitAnalyzer {
  private program: ts.Program;
  
  constructor(fileNames: string[], options: ts.CompilerOptions) {
    this.program = ts.createProgram(fileNames, options);
  }
  
  /**
   * 执行代码生成
   */
  performEmit(): {
    success: boolean;
    diagnostics: any[];
    emittedFiles: Array<{ fileName: string; content: string }>;
  } {
    const emittedFiles: Array<{ fileName: string; content: string }> = [];
    
    // 自定义写文件函数
    const writeFile: ts.WriteFileCallback = (fileName, data) => {
      emittedFiles.push({ fileName, content: data });
    };
    
    // 执行代码生成
    const emitResult = this.program.emit(undefined, writeFile);
    
    return {
      success: !emitResult.emitSkipped,
      diagnostics: emitResult.diagnostics.map(diagnostic => ({
        message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
        category: ts.DiagnosticCategory[diagnostic.category],
        code: diagnostic.code
      })),
      emittedFiles
    };
  }
  
  /**
   * 分析代码转换
   */
  analyzeTransformations(sourceFile: ts.SourceFile): {
    original: string;
    transformed: string;
    transformations: Array<{
      type: string;
      description: string;
      before: string;
      after: string;
    }>;
  } {
    const transformations: any[] = [];
    
    // 创建自定义转换器
    const transformer: ts.TransformerFactory<ts.SourceFile> = (context) => {
      return (sourceFile) => {
        const visit = (node: ts.Node): ts.Node => {
          // 记录转换前的代码
          const originalText = node.getText(sourceFile);
          
          // 执行转换
          let transformedNode = ts.visitEachChild(node, visit, context);
          
          // 检查是否发生了转换
          if (transformedNode !== node) {
            transformations.push({
              type: ts.SyntaxKind[node.kind],
              description: `Transformed ${ts.SyntaxKind[node.kind]}`,
              before: originalText,
              after: transformedNode.getText ? transformedNode.getText() : 'N/A'
            });
          }
          
          return transformedNode;
        };
        
        return ts.visitNode(sourceFile, visit);
      };
    };
    
    // 应用转换器
    const result = ts.transform(sourceFile, [transformer]);
    const transformedSourceFile = result.transformed[0];
    
    // 生成代码
    const printer = ts.createPrinter();
    const originalCode = printer.printFile(sourceFile);
    const transformedCode = printer.printFile(transformedSourceFile);
    
    result.dispose();
    
    return {
      original: originalCode,
      transformed: transformedCode,
      transformations
    };
  }
}
```

## 🔧 编译器API实战

### 创建自定义编译器

```typescript
/**
 * 自定义TypeScript编译器
 */
class CustomTypeScriptCompiler {
  private options: ts.CompilerOptions;
  private host: ts.CompilerHost;
  
  constructor(options: ts.CompilerOptions = {}) {
    this.options = {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      ...options
    };
    
    this.host = this.createCompilerHost();
  }
  
  /**
   * 创建编译器主机
   */
  private createCompilerHost(): ts.CompilerHost {
    const host = ts.createCompilerHost(this.options);
    
    // 自定义文件读取逻辑
    const originalGetSourceFile = host.getSourceFile;
    host.getSourceFile = (fileName, languageVersion, onError, shouldCreateNewSourceFile) => {
      console.log(`Reading file: ${fileName}`);
      return originalGetSourceFile.call(host, fileName, languageVersion, onError, shouldCreateNewSourceFile);
    };
    
    // 自定义文件写入逻辑
    const originalWriteFile = host.writeFile;
    host.writeFile = (fileName, data, writeByteOrderMark, onError, sourceFiles) => {
      console.log(`Writing file: ${fileName}`);
      return originalWriteFile.call(host, fileName, data, writeByteOrderMark, onError, sourceFiles);
    };
    
    return host;
  }
  
  /**
   * 编译文件
   */
  compile(fileNames: string[]): {
    success: boolean;
    diagnostics: ts.Diagnostic[];
    program: ts.Program;
  } {
    console.log('Starting compilation...');
    
    // 创建程序
    const program = ts.createProgram(fileNames, this.options, this.host);
    
    // 执行类型检查
    const diagnostics = ts.getPreEmitDiagnostics(program);
    
    // 生成代码
    const emitResult = program.emit();
    
    // 合并诊断信息
    const allDiagnostics = diagnostics.concat(emitResult.diagnostics);
    
    console.log(`Compilation ${emitResult.emitSkipped ? 'failed' : 'succeeded'}`);
    
    return {
      success: !emitResult.emitSkipped && allDiagnostics.length === 0,
      diagnostics: allDiagnostics,
      program
    };
  }
  
  /**
   * 监视模式编译
   */
  watch(fileNames: string[], callback?: (diagnostic: ts.Diagnostic) => void): ts.WatchOfConfigFile<ts.EmitAndSemanticDiagnosticsBuilderProgram> {
    const createProgram = ts.createSemanticDiagnosticsBuilderProgram;
    
    const host = ts.createWatchCompilerHost(
      fileNames,
      this.options,
      ts.sys,
      createProgram,
      (diagnostic) => {
        console.log('Diagnostic:', ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
        callback?.(diagnostic);
      },
      (diagnostic) => {
        console.log('Watch status:', ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
      }
    );
    
    return ts.createWatchProgram(host);
  }
}

// 使用示例
const compiler = new CustomTypeScriptCompiler({
  target: ts.ScriptTarget.ES2020,
  module: ts.ModuleKind.ESNext,
  strict: true,
  declaration: true,
  outDir: './dist'
});

// 编译文件
const result = compiler.compile(['./src/index.ts']);

if (result.success) {
  console.log('Compilation successful!');
} else {
  console.log('Compilation failed:');
  result.diagnostics.forEach(diagnostic => {
    console.log(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
  });
}
```

## 🔗 相关资源

- [TypeScript Compiler API](https://github.com/Microsoft/TypeScript/wiki/Using-the-Compiler-API)
- [TypeScript AST Viewer](https://ts-ast-viewer.com/)
- [TypeScript Transformer Handbook](https://github.com/madou/typescript-transformer-handbook)
- [TypeScript Deep Dive - Compiler](https://basarat.gitbook.io/typescript/overview)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 理解TypeScript编译器的整体架构
- [ ] 掌握编译流程的各个阶段
- [ ] 能够分析和调试编译过程
- [ ] 理解词法分析和语法分析的原理
- [ ] 掌握符号绑定和作用域分析
- [ ] 理解类型检查的工作机制
- [ ] 掌握代码生成和转换技术
- [ ] 能够使用编译器API开发工具
- [ ] 能够创建自定义编译器和转换器
- [ ] 理解编译器性能优化技巧


**下一节：** [02-AST操作与转换.md](./02-AST操作与转换.md)