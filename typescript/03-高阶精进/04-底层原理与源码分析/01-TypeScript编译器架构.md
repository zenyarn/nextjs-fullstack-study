# TypeScript 编译器架构 ⭐️⭐️⭐️⭐️⭐️

## 概述

TypeScript 编译器（tsc）是一个复杂而精密的系统，负责将 TypeScript 代码转换为 JavaScript 代码，同时进行类型检查。本节将深入分析 TypeScript 编译器的内部架构，包括词法分析、语法分析、类型检查、代码生成等核心组件。

## 编译器整体架构

### 1. 编译流程概览

```typescript
// 编译器流程模拟器
class TypeScriptCompilerSimulator {
  private sourceFiles = new Map<string, SourceFile>();
  private program: Program | null = null;
  private typeChecker: TypeChecker | null = null;

  // 编译流程的主要阶段
  async compile(
    fileNames: string[],
    options: CompilerOptions
  ): Promise<CompilationResult> {
    console.log("🚀 开始TypeScript编译流程...");

    try {
      // 阶段1: 预处理和配置解析
      const resolvedOptions = await this.resolveCompilerOptions(options);
      console.log("✅ 阶段1: 编译选项解析完成");

      // 阶段2: 源文件解析和AST构建
      const sourceFiles = await this.parseSourceFiles(fileNames);
      console.log(
        "✅ 阶段2: 源文件解析完成，共解析",
        sourceFiles.length,
        "个文件"
      );

      // 阶段3: 程序创建和模块解析
      this.program = await this.createProgram(sourceFiles, resolvedOptions);
      console.log("✅ 阶段3: 程序创建完成");

      // 阶段4: 类型检查
      const diagnostics = await this.performTypeChecking();
      console.log("✅ 阶段4: 类型检查完成，发现", diagnostics.length, "个问题");

      // 阶段5: 代码生成
      const emitResult = await this.emitJavaScript();
      console.log("✅ 阶段5: JavaScript代码生成完成");

      return {
        success:
          diagnostics.filter((d) => d.category === DiagnosticCategory.Error)
            .length === 0,
        diagnostics,
        emitResult,
        compilationTime: Date.now(),
      };
    } catch (error) {
      console.error("❌ 编译过程中发生错误:", error);
      throw error;
    }
  }

  // 解析编译选项
  private async resolveCompilerOptions(
    options: CompilerOptions
  ): Promise<ResolvedCompilerOptions> {
    return {
      ...options,
      // 默认选项
      target: options.target || ScriptTarget.ES2020,
      module: options.module || ModuleKind.CommonJS,
      lib: options.lib || ["lib.es2020.d.ts"],
      strict: options.strict !== false,
      esModuleInterop: options.esModuleInterop !== false,
      skipLibCheck: options.skipLibCheck !== false,
      forceConsistentCasingInFileNames:
        options.forceConsistentCasingInFileNames !== false,

      // 路径解析
      baseUrl: options.baseUrl || process.cwd(),
      paths: options.paths || {},
      rootDir: options.rootDir,
      outDir: options.outDir,

      // 类型检查选项
      noImplicitAny: options.noImplicitAny !== false,
      strictNullChecks: options.strictNullChecks !== false,
      strictFunctionTypes: options.strictFunctionTypes !== false,

      // 代码生成选项
      declaration: options.declaration || false,
      declarationMap: options.declarationMap || false,
      sourceMap: options.sourceMap || false,
      inlineSourceMap: options.inlineSourceMap || false,

      // 解析后的路径
      resolvedPaths: this.resolvePaths(options),
    };
  }

  // 路径解析
  private resolvePaths(options: CompilerOptions): ResolvedPaths {
    const baseUrl = options.baseUrl || process.cwd();
    const paths = options.paths || {};

    const resolvedPaths: ResolvedPaths = {
      baseUrl,
      mappings: new Map(),
    };

    // 解析路径映射
    for (const [pattern, substitutions] of Object.entries(paths)) {
      const resolvedSubstitutions = substitutions.map((sub) =>
        path.resolve(baseUrl, sub)
      );
      resolvedPaths.mappings.set(pattern, resolvedSubstitutions);
    }

    return resolvedPaths;
  }

  // 解析源文件
  private async parseSourceFiles(fileNames: string[]): Promise<SourceFile[]> {
    const sourceFiles: SourceFile[] = [];
    const parser = new TypeScriptParser();

    for (const fileName of fileNames) {
      try {
        const sourceText = await fs.readFile(fileName, "utf-8");
        const sourceFile = parser.parseSourceFile(fileName, sourceText);

        this.sourceFiles.set(fileName, sourceFile);
        sourceFiles.push(sourceFile);

        console.log(`  📄 解析文件: ${fileName} (${sourceText.length} 字符)`);
      } catch (error) {
        console.error(`  ❌ 解析文件失败: ${fileName}`, error);
        throw error;
      }
    }

    return sourceFiles;
  }

  // 创建程序
  private async createProgram(
    sourceFiles: SourceFile[],
    options: ResolvedCompilerOptions
  ): Promise<Program> {
    const program = new TypeScriptProgram(sourceFiles, options);

    // 解析模块依赖
    await program.resolveModuleDependencies();

    // 构建符号表
    await program.buildSymbolTable();

    return program;
  }

  // 执行类型检查
  private async performTypeChecking(): Promise<Diagnostic[]> {
    if (!this.program) {
      throw new Error("程序未创建");
    }

    this.typeChecker = new TypeScriptTypeChecker(this.program);
    const diagnostics: Diagnostic[] = [];

    // 对每个源文件进行类型检查
    for (const sourceFile of this.program.getSourceFiles()) {
      const fileDiagnostics = await this.typeChecker.checkSourceFile(
        sourceFile
      );
      diagnostics.push(...fileDiagnostics);

      console.log(
        `  🔍 类型检查: ${sourceFile.fileName} (${fileDiagnostics.length} 个问题)`
      );
    }

    return diagnostics;
  }

  // 生成JavaScript代码
  private async emitJavaScript(): Promise<EmitResult> {
    if (!this.program || !this.typeChecker) {
      throw new Error("程序或类型检查器未初始化");
    }

    const emitter = new JavaScriptEmitter(this.program, this.typeChecker);
    const emitResult = await emitter.emit();

    console.log(`  📝 代码生成: ${emitResult.outputFiles.length} 个输出文件`);

    return emitResult;
  }
}

// 相关接口定义
interface CompilerOptions {
  target?: ScriptTarget;
  module?: ModuleKind;
  lib?: string[];
  strict?: boolean;
  esModuleInterop?: boolean;
  skipLibCheck?: boolean;
  forceConsistentCasingInFileNames?: boolean;
  baseUrl?: string;
  paths?: Record<string, string[]>;
  rootDir?: string;
  outDir?: string;
  noImplicitAny?: boolean;
  strictNullChecks?: boolean;
  strictFunctionTypes?: boolean;
  declaration?: boolean;
  declarationMap?: boolean;
  sourceMap?: boolean;
  inlineSourceMap?: boolean;
}

interface ResolvedCompilerOptions extends Required<CompilerOptions> {
  resolvedPaths: ResolvedPaths;
}

interface ResolvedPaths {
  baseUrl: string;
  mappings: Map<string, string[]>;
}

interface CompilationResult {
  success: boolean;
  diagnostics: Diagnostic[];
  emitResult: EmitResult;
  compilationTime: number;
}

interface Diagnostic {
  category: DiagnosticCategory;
  code: number;
  messageText: string;
  file?: SourceFile;
  start?: number;
  length?: number;
}

interface EmitResult {
  outputFiles: OutputFile[];
  emitSkipped: boolean;
  diagnostics: Diagnostic[];
}

interface OutputFile {
  name: string;
  text: string;
  writeByteOrderMark: boolean;
}

enum DiagnosticCategory {
  Warning = 0,
  Error = 1,
  Suggestion = 2,
  Message = 3,
}

enum ScriptTarget {
  ES3 = 0,
  ES5 = 1,
  ES2015 = 2,
  ES2016 = 3,
  ES2017 = 4,
  ES2018 = 5,
  ES2019 = 6,
  ES2020 = 7,
  ES2021 = 8,
  ES2022 = 9,
  ESNext = 99,
}

enum ModuleKind {
  None = 0,
  CommonJS = 1,
  AMD = 2,
  UMD = 3,
  System = 4,
  ES2015 = 5,
  ES2020 = 6,
  ES2022 = 7,
  ESNext = 99,
}
```

## 词法分析器（Scanner）

### 1. 词法分析器实现

```typescript
// TypeScript词法分析器
class TypeScriptScanner {
  private text: string;
  private pos: number = 0;
  private end: number;
  private startPos: number = 0;
  private tokenPos: number = 0;
  private token: SyntaxKind = SyntaxKind.Unknown;
  private tokenValue: string = "";

  constructor(text: string) {
    this.text = text;
    this.end = text.length;
  }

  // 扫描下一个token
  scan(): SyntaxKind {
    this.startPos = this.pos;
    this.tokenPos = this.pos;
    this.tokenValue = "";

    if (this.pos >= this.end) {
      return (this.token = SyntaxKind.EndOfFileToken);
    }

    const ch = this.text.charCodeAt(this.pos);

    // 跳过空白字符
    if (this.isWhiteSpaceLike(ch)) {
      this.pos++;
      while (
        this.pos < this.end &&
        this.isWhiteSpaceLike(this.text.charCodeAt(this.pos))
      ) {
        this.pos++;
      }
      return this.scan(); // 递归扫描下一个非空白token
    }

    // 处理换行符
    if (this.isLineBreak(ch)) {
      this.pos++;
      return (this.token = SyntaxKind.NewLineTrivia);
    }

    // 处理注释
    if (ch === CharacterCodes.slash) {
      if (this.pos + 1 < this.end) {
        const nextCh = this.text.charCodeAt(this.pos + 1);
        if (nextCh === CharacterCodes.slash) {
          return this.scanSingleLineComment();
        }
        if (nextCh === CharacterCodes.asterisk) {
          return this.scanMultiLineComment();
        }
      }
    }

    // 处理字符串字面量
    if (
      ch === CharacterCodes.doubleQuote ||
      ch === CharacterCodes.singleQuote
    ) {
      return this.scanStringLiteral(ch);
    }

    // 处理模板字符串
    if (ch === CharacterCodes.backtick) {
      return this.scanTemplateString();
    }

    // 处理数字字面量
    if (this.isDigit(ch)) {
      return this.scanNumericLiteral();
    }

    // 处理标识符和关键字
    if (this.isIdentifierStart(ch)) {
      return this.scanIdentifierOrKeyword();
    }

    // 处理操作符和标点符号
    return this.scanPunctuationOrOperator(ch);
  }

  // 扫描单行注释
  private scanSingleLineComment(): SyntaxKind {
    this.pos += 2; // 跳过 '//'

    while (
      this.pos < this.end &&
      !this.isLineBreak(this.text.charCodeAt(this.pos))
    ) {
      this.pos++;
    }

    this.tokenValue = this.text.substring(this.tokenPos, this.pos);
    return (this.token = SyntaxKind.SingleLineCommentTrivia);
  }

  // 扫描多行注释
  private scanMultiLineComment(): SyntaxKind {
    this.pos += 2; // 跳过 '/*'

    while (this.pos < this.end - 1) {
      if (
        this.text.charCodeAt(this.pos) === CharacterCodes.asterisk &&
        this.text.charCodeAt(this.pos + 1) === CharacterCodes.slash
      ) {
        this.pos += 2;
        break;
      }
      this.pos++;
    }

    this.tokenValue = this.text.substring(this.tokenPos, this.pos);
    return (this.token = SyntaxKind.MultiLineCommentTrivia);
  }

  // 扫描字符串字面量
  private scanStringLiteral(quote: number): SyntaxKind {
    this.pos++; // 跳过开始引号

    let result = "";
    while (this.pos < this.end) {
      const ch = this.text.charCodeAt(this.pos);

      if (ch === quote) {
        this.pos++; // 跳过结束引号
        break;
      }

      if (ch === CharacterCodes.backslash) {
        // 处理转义字符
        this.pos++;
        if (this.pos < this.end) {
          const escapedChar = this.text.charCodeAt(this.pos);
          result += this.getEscapedCharacter(escapedChar);
          this.pos++;
        }
      } else {
        result += String.fromCharCode(ch);
        this.pos++;
      }
    }

    this.tokenValue = result;
    return (this.token = SyntaxKind.StringLiteral);
  }

  // 扫描模板字符串
  private scanTemplateString(): SyntaxKind {
    this.pos++; // 跳过开始的 '`'

    let result = "";
    while (this.pos < this.end) {
      const ch = this.text.charCodeAt(this.pos);

      if (ch === CharacterCodes.backtick) {
        this.pos++; // 跳过结束的 '`'
        this.tokenValue = result;
        return (this.token = SyntaxKind.NoSubstitutionTemplateLiteral);
      }

      if (
        ch === CharacterCodes.dollar &&
        this.pos + 1 < this.end &&
        this.text.charCodeAt(this.pos + 1) === CharacterCodes.openBrace
      ) {
        // 遇到 ${ 表示模板表达式开始
        this.tokenValue = result;
        return (this.token = SyntaxKind.TemplateHead);
      }

      if (ch === CharacterCodes.backslash) {
        // 处理转义字符
        this.pos++;
        if (this.pos < this.end) {
          const escapedChar = this.text.charCodeAt(this.pos);
          result += this.getEscapedCharacter(escapedChar);
          this.pos++;
        }
      } else {
        result += String.fromCharCode(ch);
        this.pos++;
      }
    }

    this.tokenValue = result;
    return (this.token = SyntaxKind.NoSubstitutionTemplateLiteral);
  }

  // 扫描数字字面量
  private scanNumericLiteral(): SyntaxKind {
    let result = "";

    // 处理十六进制数字
    if (
      this.text.charCodeAt(this.pos) === CharacterCodes._0 &&
      this.pos + 1 < this.end &&
      (this.text.charCodeAt(this.pos + 1) === CharacterCodes.x ||
        this.text.charCodeAt(this.pos + 1) === CharacterCodes.X)
    ) {
      return this.scanHexadecimalLiteral();
    }

    // 处理二进制数字
    if (
      this.text.charCodeAt(this.pos) === CharacterCodes._0 &&
      this.pos + 1 < this.end &&
      (this.text.charCodeAt(this.pos + 1) === CharacterCodes.b ||
        this.text.charCodeAt(this.pos + 1) === CharacterCodes.B)
    ) {
      return this.scanBinaryLiteral();
    }

    // 处理八进制数字
    if (
      this.text.charCodeAt(this.pos) === CharacterCodes._0 &&
      this.pos + 1 < this.end &&
      (this.text.charCodeAt(this.pos + 1) === CharacterCodes.o ||
        this.text.charCodeAt(this.pos + 1) === CharacterCodes.O)
    ) {
      return this.scanOctalLiteral();
    }

    // 处理十进制数字
    while (
      this.pos < this.end &&
      this.isDigit(this.text.charCodeAt(this.pos))
    ) {
      result += this.text.charAt(this.pos);
      this.pos++;
    }

    // 处理小数点
    if (
      this.pos < this.end &&
      this.text.charCodeAt(this.pos) === CharacterCodes.dot
    ) {
      result += ".";
      this.pos++;

      while (
        this.pos < this.end &&
        this.isDigit(this.text.charCodeAt(this.pos))
      ) {
        result += this.text.charAt(this.pos);
        this.pos++;
      }
    }

    // 处理科学计数法
    if (
      this.pos < this.end &&
      (this.text.charCodeAt(this.pos) === CharacterCodes.e ||
        this.text.charCodeAt(this.pos) === CharacterCodes.E)
    ) {
      result += this.text.charAt(this.pos);
      this.pos++;

      if (
        this.pos < this.end &&
        (this.text.charCodeAt(this.pos) === CharacterCodes.plus ||
          this.text.charCodeAt(this.pos) === CharacterCodes.minus)
      ) {
        result += this.text.charAt(this.pos);
        this.pos++;
      }

      while (
        this.pos < this.end &&
        this.isDigit(this.text.charCodeAt(this.pos))
      ) {
        result += this.text.charAt(this.pos);
        this.pos++;
      }
    }

    this.tokenValue = result;
    return (this.token = SyntaxKind.NumericLiteral);
  }

  // 扫描标识符或关键字
  private scanIdentifierOrKeyword(): SyntaxKind {
    let result = "";

    while (
      this.pos < this.end &&
      this.isIdentifierPart(this.text.charCodeAt(this.pos))
    ) {
      result += this.text.charAt(this.pos);
      this.pos++;
    }

    this.tokenValue = result;

    // 检查是否为关键字
    const keywordKind = this.getKeywordKind(result);
    if (keywordKind !== SyntaxKind.Unknown) {
      return (this.token = keywordKind);
    }

    return (this.token = SyntaxKind.Identifier);
  }

  // 扫描标点符号和操作符
  private scanPunctuationOrOperator(ch: number): SyntaxKind {
    this.pos++;

    switch (ch) {
      case CharacterCodes.openBrace:
        return (this.token = SyntaxKind.OpenBraceToken);
      case CharacterCodes.closeBrace:
        return (this.token = SyntaxKind.CloseBraceToken);
      case CharacterCodes.openParen:
        return (this.token = SyntaxKind.OpenParenToken);
      case CharacterCodes.closeParen:
        return (this.token = SyntaxKind.CloseParenToken);
      case CharacterCodes.openBracket:
        return (this.token = SyntaxKind.OpenBracketToken);
      case CharacterCodes.closeBracket:
        return (this.token = SyntaxKind.CloseBracketToken);
      case CharacterCodes.semicolon:
        return (this.token = SyntaxKind.SemicolonToken);
      case CharacterCodes.comma:
        return (this.token = SyntaxKind.CommaToken);
      case CharacterCodes.dot:
        // 检查是否为扩展操作符 ...
        if (
          this.pos < this.end - 1 &&
          this.text.charCodeAt(this.pos) === CharacterCodes.dot &&
          this.text.charCodeAt(this.pos + 1) === CharacterCodes.dot
        ) {
          this.pos += 2;
          return (this.token = SyntaxKind.DotDotDotToken);
        }
        return (this.token = SyntaxKind.DotToken);
      case CharacterCodes.colon:
        return (this.token = SyntaxKind.ColonToken);
      case CharacterCodes.question:
        // 检查可选链操作符 ?.
        if (
          this.pos < this.end &&
          this.text.charCodeAt(this.pos) === CharacterCodes.dot
        ) {
          this.pos++;
          return (this.token = SyntaxKind.QuestionDotToken);
        }
        return (this.token = SyntaxKind.QuestionToken);
      case CharacterCodes.equals:
        // 检查 == 和 ===
        if (
          this.pos < this.end &&
          this.text.charCodeAt(this.pos) === CharacterCodes.equals
        ) {
          this.pos++;
          if (
            this.pos < this.end &&
            this.text.charCodeAt(this.pos) === CharacterCodes.equals
          ) {
            this.pos++;
            return (this.token = SyntaxKind.EqualsEqualsEqualsToken);
          }
          return (this.token = SyntaxKind.EqualsEqualsToken);
        }
        // 检查箭头函数 =>
        if (
          this.pos < this.end &&
          this.text.charCodeAt(this.pos) === CharacterCodes.greaterThan
        ) {
          this.pos++;
          return (this.token = SyntaxKind.EqualsGreaterThanToken);
        }
        return (this.token = SyntaxKind.EqualsToken);
      case CharacterCodes.plus:
        // 检查 ++ 和 +=
        if (this.pos < this.end) {
          const nextCh = this.text.charCodeAt(this.pos);
          if (nextCh === CharacterCodes.plus) {
            this.pos++;
            return (this.token = SyntaxKind.PlusPlusToken);
          }
          if (nextCh === CharacterCodes.equals) {
            this.pos++;
            return (this.token = SyntaxKind.PlusEqualsToken);
          }
        }
        return (this.token = SyntaxKind.PlusToken);
      case CharacterCodes.minus:
        // 检查 -- 和 -=
        if (this.pos < this.end) {
          const nextCh = this.text.charCodeAt(this.pos);
          if (nextCh === CharacterCodes.minus) {
            this.pos++;
            return (this.token = SyntaxKind.MinusMinusToken);
          }
          if (nextCh === CharacterCodes.equals) {
            this.pos++;
            return (this.token = SyntaxKind.MinusEqualsToken);
          }
        }
        return (this.token = SyntaxKind.MinusToken);
      default:
        return (this.token = SyntaxKind.Unknown);
    }
  }

  // 辅助方法
  private isWhiteSpaceLike(ch: number): boolean {
    return (
      ch === CharacterCodes.space ||
      ch === CharacterCodes.tab ||
      ch === CharacterCodes.verticalTab ||
      ch === CharacterCodes.formFeed ||
      ch === CharacterCodes.nonBreakingSpace
    );
  }

  private isLineBreak(ch: number): boolean {
    return (
      ch === CharacterCodes.lineFeed ||
      ch === CharacterCodes.carriageReturn ||
      ch === CharacterCodes.lineSeparator ||
      ch === CharacterCodes.paragraphSeparator
    );
  }

  private isDigit(ch: number): boolean {
    return ch >= CharacterCodes._0 && ch <= CharacterCodes._9;
  }

  private isIdentifierStart(ch: number): boolean {
    return (
      (ch >= CharacterCodes.A && ch <= CharacterCodes.Z) ||
      (ch >= CharacterCodes.a && ch <= CharacterCodes.z) ||
      ch === CharacterCodes._ ||
      ch === CharacterCodes.$
    );
  }

  private isIdentifierPart(ch: number): boolean {
    return this.isIdentifierStart(ch) || this.isDigit(ch);
  }

  private getEscapedCharacter(ch: number): string {
    switch (ch) {
      case CharacterCodes.n:
        return "\n";
      case CharacterCodes.r:
        return "\r";
      case CharacterCodes.t:
        return "\t";
      case CharacterCodes.b:
        return "\b";
      case CharacterCodes.f:
        return "\f";
      case CharacterCodes.v:
        return "\v";
      case CharacterCodes._0:
        return "\0";
      case CharacterCodes.backslash:
        return "\\";
      case CharacterCodes.singleQuote:
        return "'";
      case CharacterCodes.doubleQuote:
        return '"';
      default:
        return String.fromCharCode(ch);
    }
  }

  private getKeywordKind(text: string): SyntaxKind {
    const keywords: Record<string, SyntaxKind> = {
      abstract: SyntaxKind.AbstractKeyword,
      any: SyntaxKind.AnyKeyword,
      as: SyntaxKind.AsKeyword,
      asserts: SyntaxKind.AssertsKeyword,
      async: SyntaxKind.AsyncKeyword,
      await: SyntaxKind.AwaitKeyword,
      boolean: SyntaxKind.BooleanKeyword,
      break: SyntaxKind.BreakKeyword,
      case: SyntaxKind.CaseKeyword,
      catch: SyntaxKind.CatchKeyword,
      class: SyntaxKind.ClassKeyword,
      const: SyntaxKind.ConstKeyword,
      constructor: SyntaxKind.ConstructorKeyword,
      continue: SyntaxKind.ContinueKeyword,
      debugger: SyntaxKind.DebuggerKeyword,
      declare: SyntaxKind.DeclareKeyword,
      default: SyntaxKind.DefaultKeyword,
      delete: SyntaxKind.DeleteKeyword,
      do: SyntaxKind.DoKeyword,
      else: SyntaxKind.ElseKeyword,
      enum: SyntaxKind.EnumKeyword,
      export: SyntaxKind.ExportKeyword,
      extends: SyntaxKind.ExtendsKeyword,
      false: SyntaxKind.FalseKeyword,
      finally: SyntaxKind.FinallyKeyword,
      for: SyntaxKind.ForKeyword,
      from: SyntaxKind.FromKeyword,
      function: SyntaxKind.FunctionKeyword,
      get: SyntaxKind.GetKeyword,
      if: SyntaxKind.IfKeyword,
      implements: SyntaxKind.ImplementsKeyword,
      import: SyntaxKind.ImportKeyword,
      in: SyntaxKind.InKeyword,
      infer: SyntaxKind.InferKeyword,
      instanceof: SyntaxKind.InstanceOfKeyword,
      interface: SyntaxKind.InterfaceKeyword,
      is: SyntaxKind.IsKeyword,
      keyof: SyntaxKind.KeyOfKeyword,
      let: SyntaxKind.LetKeyword,
      module: SyntaxKind.ModuleKeyword,
      namespace: SyntaxKind.NamespaceKeyword,
      never: SyntaxKind.NeverKeyword,
      new: SyntaxKind.NewKeyword,
      null: SyntaxKind.NullKeyword,
      number: SyntaxKind.NumberKeyword,
      object: SyntaxKind.ObjectKeyword,
      of: SyntaxKind.OfKeyword,
      package: SyntaxKind.PackageKeyword,
      private: SyntaxKind.PrivateKeyword,
      protected: SyntaxKind.ProtectedKeyword,
      public: SyntaxKind.PublicKeyword,
      readonly: SyntaxKind.ReadonlyKeyword,
      require: SyntaxKind.RequireKeyword,
      return: SyntaxKind.ReturnKeyword,
      set: SyntaxKind.SetKeyword,
      static: SyntaxKind.StaticKeyword,
      string: SyntaxKind.StringKeyword,
      super: SyntaxKind.SuperKeyword,
      switch: SyntaxKind.SwitchKeyword,
      symbol: SyntaxKind.SymbolKeyword,
      this: SyntaxKind.ThisKeyword,
      throw: SyntaxKind.ThrowKeyword,
      true: SyntaxKind.TrueKeyword,
      try: SyntaxKind.TryKeyword,
      type: SyntaxKind.TypeKeyword,
      typeof: SyntaxKind.TypeOfKeyword,
      undefined: SyntaxKind.UndefinedKeyword,
      unique: SyntaxKind.UniqueKeyword,
      unknown: SyntaxKind.UnknownKeyword,
      var: SyntaxKind.VarKeyword,
      void: SyntaxKind.VoidKeyword,
      while: SyntaxKind.WhileKeyword,
      with: SyntaxKind.WithKeyword,
      yield: SyntaxKind.YieldKeyword,
    };

    return keywords[text] || SyntaxKind.Unknown;
  }

  // 获取当前token信息
  getToken(): SyntaxKind {
    return this.token;
  }

  getTokenValue(): string {
    return this.tokenValue;
  }

  getTokenPos(): number {
    return this.tokenPos;
  }

  getStartPos(): number {
    return this.startPos;
  }

  getTextPos(): number {
    return this.pos;
  }
}

// 字符代码常量
enum CharacterCodes {
  nullCharacter = 0,
  maxAsciiCharacter = 0x7f,
  lineFeed = 0x0a, // \n
  carriageReturn = 0x0d, // \r
  lineSeparator = 0x2028,
  paragraphSeparator = 0x2029,
  nextLine = 0x0085,

  // Unicode 3.0 space characters
  space = 0x0020, // " "
  nonBreakingSpace = 0x00a0, //
  enQuad = 0x2000,
  emQuad = 0x2001,
  enSpace = 0x2002,
  emSpace = 0x2003,
  threePerEmSpace = 0x2004,
  fourPerEmSpace = 0x2005,
  sixPerEmSpace = 0x2006,
  figureSpace = 0x2007,
  punctuationSpace = 0x2008,
  thinSpace = 0x2009,
  hairSpace = 0x200a,
  zeroWidthSpace = 0x200b,
  narrowNoBreakSpace = 0x202f,
  ideographicSpace = 0x3000,
  mathematicalSpace = 0x205f,
  ogham = 0x1680,

  _ = 0x5f,
  $ = 0x24,

  _0 = 0x30,
  _1 = 0x31,
  _2 = 0x32,
  _3 = 0x33,
  _4 = 0x34,
  _5 = 0x35,
  _6 = 0x36,
  _7 = 0x37,
  _8 = 0x38,
  _9 = 0x39,

  a = 0x61,
  b = 0x62,
  c = 0x63,
  d = 0x64,
  e = 0x65,
  f = 0x66,
  g = 0x67,
  h = 0x68,
  i = 0x69,
  j = 0x6a,
  k = 0x6b,
  l = 0x6c,
  m = 0x6d,
  n = 0x6e,
  o = 0x6f,
  p = 0x70,
  q = 0x71,
  r = 0x72,
  s = 0x73,
  t = 0x74,
  u = 0x75,
  v = 0x76,
  w = 0x77,
  x = 0x78,
  y = 0x79,
  z = 0x7a,

  A = 0x41,
  B = 0x42,
  C = 0x43,
  D = 0x44,
  E = 0x45,
  F = 0x46,
  G = 0x47,
  H = 0x48,
  I = 0x49,
  J = 0x4a,
  K = 0x4b,
  L = 0x4c,
  M = 0x4d,
  N = 0x4e,
  O = 0x4f,
  P = 0x50,
  Q = 0x51,
  R = 0x52,
  S = 0x53,
  T = 0x54,
  U = 0x55,
  V = 0x56,
  W = 0x57,
  X = 0x58,
  Y = 0x59,
  Z = 0x5a,

  ampersand = 0x26, // &
  asterisk = 0x2a, // *
  at = 0x40, // @
  backslash = 0x5c, // \\
  backtick = 0x60, // `
  bar = 0x7c, // |
  caret = 0x5e, // ^
  closeBrace = 0x7d, // }
  closeBracket = 0x5d, // ]
  closeParen = 0x29, // )
  colon = 0x3a, // :
  comma = 0x2c, // ,
  dot = 0x2e, // .
  doubleQuote = 0x22, // "
  equals = 0x3d, // =
  exclamation = 0x21, // !
  greaterThan = 0x3e, // >
  hash = 0x23, // #
  lessThan = 0x3c, // <
  minus = 0x2d, // -
  openBrace = 0x7b, // {
  openBracket = 0x5b, // [
  openParen = 0x28, // (
  percent = 0x25, // %
  plus = 0x2b, // +
  question = 0x3f, // ?
  semicolon = 0x3b, // ;
  singleQuote = 0x27, // '
  slash = 0x2f, // /
  tilde = 0x7e, // ~

  backspace = 0x08, // \b
  formFeed = 0x0c, // \f
  byteOrderMark = 0xfeff,
  tab = 0x09, // \t
  verticalTab = 0x0b, // \v
}

// 语法类型枚举
enum SyntaxKind {
  Unknown = 0,
  EndOfFileToken = 1,
  SingleLineCommentTrivia = 2,
  MultiLineCommentTrivia = 3,
  NewLineTrivia = 4,
  WhitespaceTrivia = 5,

  // 字面量
  NumericLiteral = 8,
  BigIntLiteral = 9,
  StringLiteral = 10,
  JsxText = 11,
  JsxTextAllWhiteSpaces = 12,
  RegularExpressionLiteral = 13,
  NoSubstitutionTemplateLiteral = 14,

  // 模板字符串
  TemplateHead = 15,
  TemplateMiddle = 16,
  TemplateTail = 17,

  // 标点符号
  OpenBraceToken = 18,
  CloseBraceToken = 19,
  OpenParenToken = 20,
  CloseParenToken = 21,
  OpenBracketToken = 22,
  CloseBracketToken = 23,
  DotToken = 24,
  DotDotDotToken = 25,
  SemicolonToken = 26,
  CommaToken = 27,
  QuestionDotToken = 28,

  // 操作符
  LessThanToken = 29,
  LessThanSlashToken = 30,
  GreaterThanToken = 31,
  LessThanEqualsToken = 32,
  GreaterThanEqualsToken = 33,
  EqualsEqualsToken = 34,
  ExclamationEqualsToken = 35,
  EqualsEqualsEqualsToken = 36,
  ExclamationEqualsEqualsToken = 37,
  EqualsGreaterThanToken = 38,
  PlusToken = 39,
  MinusToken = 40,
  AsteriskToken = 41,
  AsteriskAsteriskToken = 42,
  SlashToken = 43,
  PercentToken = 44,
  PlusPlusToken = 45,
  MinusMinusToken = 46,
  LessThanLessThanToken = 47,
  GreaterThanGreaterThanToken = 48,
  GreaterThanGreaterThanGreaterThanToken = 49,
  AmpersandToken = 50,
  BarToken = 51,
  CaretToken = 52,
  ExclamationToken = 53,
  TildeToken = 54,
  AmpersandAmpersandToken = 55,
  BarBarToken = 56,
  QuestionToken = 57,
  ColonToken = 58,
  AtToken = 59,
  QuestionQuestionToken = 60,

  // 赋值操作符
  EqualsToken = 62,
  PlusEqualsToken = 63,
  MinusEqualsToken = 64,
  AsteriskEqualsToken = 65,
  AsteriskAsteriskEqualsToken = 66,
  SlashEqualsToken = 67,
  PercentEqualsToken = 68,
  LessThanLessThanEqualsToken = 69,
  GreaterThanGreaterThanEqualsToken = 70,
  GreaterThanGreaterThanGreaterThanEqualsToken = 71,
  AmpersandEqualsToken = 72,
  BarEqualsToken = 73,
  BarBarEqualsToken = 74,
  AmpersandAmpersandEqualsToken = 75,
  QuestionQuestionEqualsToken = 76,
  CaretEqualsToken = 77,

  // 标识符
  Identifier = 78,
  PrivateIdentifier = 79,

  // 关键字
  BreakKeyword = 80,
  CaseKeyword = 81,
  CatchKeyword = 82,
  ClassKeyword = 83,
  ConstKeyword = 84,
  ContinueKeyword = 85,
  DebuggerKeyword = 86,
  DefaultKeyword = 87,
  DeleteKeyword = 88,
  DoKeyword = 89,
  ElseKeyword = 90,
  EnumKeyword = 91,
  ExportKeyword = 92,
  ExtendsKeyword = 93,
  FalseKeyword = 94,
  FinallyKeyword = 95,
  ForKeyword = 96,
  FunctionKeyword = 97,
  IfKeyword = 98,
  ImportKeyword = 99,
  InKeyword = 100,
  InstanceOfKeyword = 101,
  NewKeyword = 102,
  NullKeyword = 103,
  ReturnKeyword = 104,
  SuperKeyword = 105,
  SwitchKeyword = 106,
  ThisKeyword = 107,
  ThrowKeyword = 108,
  TrueKeyword = 109,
  TryKeyword = 110,
  TypeOfKeyword = 111,
  VarKeyword = 112,
  VoidKeyword = 113,
  WhileKeyword = 114,
  WithKeyword = 115,

  // TypeScript关键字
  AbstractKeyword = 125,
  AnyKeyword = 126,
  AsKeyword = 127,
  AssertsKeyword = 128,
  AsyncKeyword = 129,
  AwaitKeyword = 130,
  BooleanKeyword = 131,
  ConstructorKeyword = 132,
  DeclareKeyword = 133,
  GetKeyword = 134,
  InferKeyword = 135,
  InterfaceKeyword = 136,
  IsKeyword = 137,
  KeyOfKeyword = 138,
  LetKeyword = 139,
  ModuleKeyword = 140,
  NamespaceKeyword = 141,
  NeverKeyword = 142,
  NumberKeyword = 143,
  ObjectKeyword = 144,
  PackageKeyword = 145,
  PrivateKeyword = 146,
  ProtectedKeyword = 147,
  PublicKeyword = 148,
  ReadonlyKeyword = 149,
  RequireKeyword = 150,
  GlobalKeyword = 151,
  SetKeyword = 152,
  StaticKeyword = 153,
  StringKeyword = 154,
  SymbolKeyword = 155,
  TypeKeyword = 156,
  UndefinedKeyword = 157,
  UniqueKeyword = 158,
  UnknownKeyword = 159,
  FromKeyword = 160,
  OfKeyword = 161,
  YieldKeyword = 162,
}
```

## 语法分析器（Parser）

### 1. 递归下降解析器

```typescript
// TypeScript语法分析器
class TypeScriptParser {
  private scanner: TypeScriptScanner;
  private sourceFile: SourceFile;
  private syntaxCursor: number = 0;

  constructor() {
    this.scanner = new TypeScriptScanner("");
  }

  // 解析源文件
  parseSourceFile(fileName: string, sourceText: string): SourceFile {
    this.scanner = new TypeScriptScanner(sourceText);
    this.sourceFile = {
      fileName,
      text: sourceText,
      statements: [],
      endOfFileToken: {
        kind: SyntaxKind.EndOfFileToken,
        pos: sourceText.length,
        end: sourceText.length,
      },
    };

    // 开始解析
    this.nextToken();

    while (this.token() !== SyntaxKind.EndOfFileToken) {
      const statement = this.parseStatement();
      if (statement) {
        this.sourceFile.statements.push(statement);
      }
    }

    return this.sourceFile;
  }

  // 解析语句
  private parseStatement(): Statement | undefined {
    switch (this.token()) {
      case SyntaxKind.VarKeyword:
      case SyntaxKind.LetKeyword:
      case SyntaxKind.ConstKeyword:
        return this.parseVariableStatement();

      case SyntaxKind.FunctionKeyword:
        return this.parseFunctionDeclaration();

      case SyntaxKind.ClassKeyword:
        return this.parseClassDeclaration();

      case SyntaxKind.InterfaceKeyword:
        return this.parseInterfaceDeclaration();

      case SyntaxKind.TypeKeyword:
        return this.parseTypeAliasDeclaration();

      case SyntaxKind.EnumKeyword:
        return this.parseEnumDeclaration();

      case SyntaxKind.ImportKeyword:
        return this.parseImportDeclaration();

      case SyntaxKind.ExportKeyword:
        return this.parseExportDeclaration();

      case SyntaxKind.IfKeyword:
        return this.parseIfStatement();

      case SyntaxKind.ForKeyword:
        return this.parseForStatement();

      case SyntaxKind.WhileKeyword:
        return this.parseWhileStatement();

      case SyntaxKind.DoKeyword:
        return this.parseDoStatement();

      case SyntaxKind.SwitchKeyword:
        return this.parseSwitchStatement();

      case SyntaxKind.TryKeyword:
        return this.parseTryStatement();

      case SyntaxKind.ReturnKeyword:
        return this.parseReturnStatement();

      case SyntaxKind.ThrowKeyword:
        return this.parseThrowStatement();

      case SyntaxKind.BreakKeyword:
        return this.parseBreakStatement();

      case SyntaxKind.ContinueKeyword:
        return this.parseContinueStatement();

      case SyntaxKind.OpenBraceToken:
        return this.parseBlock();

      case SyntaxKind.SemicolonToken:
        return this.parseEmptyStatement();

      default:
        return this.parseExpressionStatement();
    }
  }

  // 解析变量声明语句
  private parseVariableStatement(): VariableStatement {
    const declarationList = this.parseVariableDeclarationList();
    this.parseSemicolon();

    return {
      kind: SyntaxKind.VariableStatement,
      declarationList,
      pos: declarationList.pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析变量声明列表
  private parseVariableDeclarationList(): VariableDeclarationList {
    const pos = this.getNodePos();
    const flags = this.parseVariableDeclarationListFlags();

    const declarations: VariableDeclaration[] = [];

    do {
      declarations.push(this.parseVariableDeclaration());
    } while (this.parseOptional(SyntaxKind.CommaToken));

    return {
      kind: SyntaxKind.VariableDeclarationList,
      flags,
      declarations,
      pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析变量声明
  private parseVariableDeclaration(): VariableDeclaration {
    const pos = this.getNodePos();
    const name = this.parseBindingName();
    const type = this.parseOptionalTypeAnnotation();
    const initializer = this.parseInitializer();

    return {
      kind: SyntaxKind.VariableDeclaration,
      name,
      type,
      initializer,
      pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析函数声明
  private parseFunctionDeclaration(): FunctionDeclaration {
    const pos = this.getNodePos();

    this.parseExpected(SyntaxKind.FunctionKeyword);

    const asteriskToken = this.parseOptionalToken(SyntaxKind.AsteriskToken);
    const name = this.parseOptionalIdentifier();
    const typeParameters = this.parseOptionalTypeParameters();
    const parameters = this.parseParameters();
    const type = this.parseOptionalTypeAnnotation();
    const body = this.parseFunctionBody();

    return {
      kind: SyntaxKind.FunctionDeclaration,
      asteriskToken,
      name,
      typeParameters,
      parameters,
      type,
      body,
      pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析类声明
  private parseClassDeclaration(): ClassDeclaration {
    const pos = this.getNodePos();

    this.parseExpected(SyntaxKind.ClassKeyword);

    const name = this.parseOptionalIdentifier();
    const typeParameters = this.parseOptionalTypeParameters();
    const heritageClauses = this.parseHeritageClauses();

    const members: ClassElement[] = [];

    this.parseExpected(SyntaxKind.OpenBraceToken);

    while (
      !this.isAtToken(SyntaxKind.CloseBraceToken) &&
      !this.isAtEndOfFile()
    ) {
      const member = this.parseClassElement();
      if (member) {
        members.push(member);
      }
    }

    this.parseExpected(SyntaxKind.CloseBraceToken);

    return {
      kind: SyntaxKind.ClassDeclaration,
      name,
      typeParameters,
      heritageClauses,
      members,
      pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析接口声明
  private parseInterfaceDeclaration(): InterfaceDeclaration {
    const pos = this.getNodePos();

    this.parseExpected(SyntaxKind.InterfaceKeyword);

    const name = this.parseIdentifier();
    const typeParameters = this.parseOptionalTypeParameters();
    const heritageClauses = this.parseHeritageClauses();

    const members: TypeElement[] = [];

    this.parseExpected(SyntaxKind.OpenBraceToken);

    while (
      !this.isAtToken(SyntaxKind.CloseBraceToken) &&
      !this.isAtEndOfFile()
    ) {
      const member = this.parseTypeElement();
      if (member) {
        members.push(member);
      }
    }

    this.parseExpected(SyntaxKind.CloseBraceToken);

    return {
      kind: SyntaxKind.InterfaceDeclaration,
      name,
      typeParameters,
      heritageClauses,
      members,
      pos,
      end: this.getNodeEnd(),
    };
  }

  // 解析表达式
  private parseExpression(): Expression {
    return this.parseAssignmentExpressionOrHigher();
  }

  // 解析赋值表达式
  private parseAssignmentExpressionOrHigher(): Expression {
    const pos = this.getNodePos();
    let expr = this.parseConditionalExpressionRest(
      this.parseBinaryExpressionOrHigher(0)
    );

    if (this.isAssignmentOperator()) {
      const operatorToken = this.parseTokenNode<AssignmentOperatorToken>();
      const right = this.parseAssignmentExpressionOrHigher();

      return {
        kind: SyntaxKind.BinaryExpression,
        left: expr,
        operatorToken,
        right,
        pos,
        end: this.getNodeEnd(),
      } as BinaryExpression;
    }

    return expr;
  }

  // 解析二元表达式
  private parseBinaryExpressionOrHigher(minPrecedence: number): Expression {
    let expr = this.parseUnaryExpressionOrHigher();

    while (true) {
      const precedence = this.getBinaryOperatorPrecedence();
      if (precedence <= minPrecedence) {
        break;
      }

      const operatorToken = this.parseTokenNode<BinaryOperatorToken>();
      const right = this.parseBinaryExpressionOrHigher(precedence);

      expr = {
        kind: SyntaxKind.BinaryExpression,
        left: expr,
        operatorToken,
        right,
        pos: expr.pos,
        end: this.getNodeEnd(),
      } as BinaryExpression;
    }

    return expr;
  }

  // 解析一元表达式
  private parseUnaryExpressionOrHigher(): Expression {
    if (this.isUnaryExpression()) {
      const pos = this.getNodePos();
      const operator = this.parseTokenNode<PrefixUnaryOperator>();
      const operand = this.parseUnaryExpressionOrHigher();

      return {
        kind: SyntaxKind.PrefixUnaryExpression,
        operator,
        operand,
        pos,
        end: this.getNodeEnd(),
      } as PrefixUnaryExpression;
    }

    return this.parsePostfixExpressionOrHigher();
  }

  // 解析后缀表达式
  private parsePostfixExpressionOrHigher(): Expression {
    let expr = this.parseLeftHandSideExpressionOrHigher();

    while (true) {
      if (
        this.token() === SyntaxKind.PlusPlusToken ||
        this.token() === SyntaxKind.MinusMinusToken
      ) {
        const pos = expr.pos;
        const operator = this.parseTokenNode<PostfixUnaryOperator>();

        expr = {
          kind: SyntaxKind.PostfixUnaryExpression,
          operand: expr,
          operator,
          pos,
          end: this.getNodeEnd(),
        } as PostfixUnaryExpression;
      } else {
        break;
      }
    }

    return expr;
  }

  // 解析左侧表达式
  private parseLeftHandSideExpressionOrHigher(): Expression {
    let expr = this.parsePrimaryExpression();

    while (true) {
      switch (this.token()) {
        case SyntaxKind.DotToken:
        case SyntaxKind.QuestionDotToken:
          expr = this.parseMemberExpressionRest(expr);
          break;
        case SyntaxKind.OpenBracketToken:
          expr = this.parseElementAccessExpressionRest(expr);
          break;
        case SyntaxKind.OpenParenToken:
          expr = this.parseCallExpressionRest(expr);
          break;
        default:
          return expr;
      }
    }
  }

  // 解析主表达式
  private parsePrimaryExpression(): Expression {
    switch (this.token()) {
      case SyntaxKind.ThisKeyword:
      case SyntaxKind.SuperKeyword:
      case SyntaxKind.NullKeyword:
      case SyntaxKind.TrueKeyword:
      case SyntaxKind.FalseKeyword:
        return this.parseTokenNode<PrimaryExpression>();

      case SyntaxKind.NumericLiteral:
      case SyntaxKind.BigIntLiteral:
      case SyntaxKind.StringLiteral:
      case SyntaxKind.NoSubstitutionTemplateLiteral:
        return this.parseLiteralNode();

      case SyntaxKind.TemplateHead:
        return this.parseTemplateExpression();

      case SyntaxKind.OpenParenToken:
        return this.parseParenthesizedExpression();

      case SyntaxKind.OpenBracketToken:
        return this.parseArrayLiteralExpression();

      case SyntaxKind.OpenBraceToken:
        return this.parseObjectLiteralExpression();

      case SyntaxKind.AsyncKeyword:
        return this.parseAsyncArrowFunction();

      case SyntaxKind.FunctionKeyword:
        return this.parseFunctionExpression();

      case SyntaxKind.ClassKeyword:
        return this.parseClassExpression();

      case SyntaxKind.NewKeyword:
        return this.parseNewExpression();

      case SyntaxKind.SlashToken:
      case SyntaxKind.SlashEqualsToken:
        return this.parseRegularExpressionLiteral();

      case SyntaxKind.Identifier:
      default:
        return this.parseIdentifier();
    }
  }

  // 辅助方法
  private nextToken(): SyntaxKind {
    return this.scanner.scan();
  }

  private token(): SyntaxKind {
    return this.scanner.getToken();
  }

  private parseExpected(kind: SyntaxKind): boolean {
    if (this.token() === kind) {
      this.nextToken();
      return true;
    }

    this.parseErrorAtCurrentToken(`Expected ${SyntaxKind[kind]}`);
    return false;
  }

  private parseOptional(kind: SyntaxKind): boolean {
    if (this.token() === kind) {
      this.nextToken();
      return true;
    }
    return false;
  }

  private isAtToken(kind: SyntaxKind): boolean {
    return this.token() === kind;
  }

  private isAtEndOfFile(): boolean {
    return this.token() === SyntaxKind.EndOfFileToken;
  }

  private getNodePos(): number {
    return this.scanner.getStartPos();
  }

  private getNodeEnd(): number {
    return this.scanner.getTextPos();
  }

  private parseErrorAtCurrentToken(message: string): void {
    console.error(`Parse error at position ${this.getNodePos()}: ${message}`);
  }
}

// AST节点接口定义
interface Node {
  kind: SyntaxKind;
  pos: number;
  end: number;
  parent?: Node;
}

interface SourceFile extends Node {
  fileName: string;
  text: string;
  statements: Statement[];
  endOfFileToken: Token<SyntaxKind.EndOfFileToken>;
}

interface Statement extends Node {}

interface Expression extends Node {}

interface Declaration extends Statement {
  name?: Identifier;
}

interface VariableStatement extends Statement {
  kind: SyntaxKind.VariableStatement;
  declarationList: VariableDeclarationList;
}

interface VariableDeclarationList extends Node {
  kind: SyntaxKind.VariableDeclarationList;
  flags: NodeFlags;
  declarations: VariableDeclaration[];
}

interface VariableDeclaration extends Declaration {
  kind: SyntaxKind.VariableDeclaration;
  name: BindingName;
  type?: TypeNode;
  initializer?: Expression;
}

interface FunctionDeclaration extends Declaration {
  kind: SyntaxKind.FunctionDeclaration;
  asteriskToken?: AsteriskToken;
  name?: Identifier;
  typeParameters?: TypeParameterDeclaration[];
  parameters: ParameterDeclaration[];
  type?: TypeNode;
  body?: Block;
}

interface ClassDeclaration extends Declaration {
  kind: SyntaxKind.ClassDeclaration;
  name?: Identifier;
  typeParameters?: TypeParameterDeclaration[];
  heritageClauses?: HeritageClause[];
  members: ClassElement[];
}

interface InterfaceDeclaration extends Declaration {
  kind: SyntaxKind.InterfaceDeclaration;
  name: Identifier;
  typeParameters?: TypeParameterDeclaration[];
  heritageClauses?: HeritageClause[];
  members: TypeElement[];
}

interface BinaryExpression extends Expression {
  kind: SyntaxKind.BinaryExpression;
  left: Expression;
  operatorToken: BinaryOperatorToken;
  right: Expression;
}

interface PrefixUnaryExpression extends Expression {
  kind: SyntaxKind.PrefixUnaryExpression;
  operator: PrefixUnaryOperator;
  operand: Expression;
}

interface PostfixUnaryExpression extends Expression {
  kind: SyntaxKind.PostfixUnaryExpression;
  operand: Expression;
  operator: PostfixUnaryOperator;
}

// Token类型
interface Token<TKind extends SyntaxKind> extends Node {
  kind: TKind;
}

type AsteriskToken = Token<SyntaxKind.AsteriskToken>;
type Identifier = Token<SyntaxKind.Identifier> & { text: string };
type BinaryOperatorToken = Token<SyntaxKind>;
type AssignmentOperatorToken = Token<SyntaxKind>;
type PrefixUnaryOperator = Token<SyntaxKind>;
type PostfixUnaryOperator = Token<SyntaxKind>;

// 其他类型
type BindingName = Identifier;
type TypeNode = Node;
type ParameterDeclaration = Node;
type TypeParameterDeclaration = Node;
type HeritageClause = Node;
type ClassElement = Node;
type TypeElement = Node;
type Block = Node;
type PrimaryExpression = Expression;

enum NodeFlags {
  None = 0,
  Let = 1 << 0,
  Const = 1 << 1,
  Using = 1 << 2,
  AwaitUsing = 1 << 3,
  Export = 1 << 4,
  Ambient = 1 << 5,
  Public = 1 << 6,
  Private = 1 << 7,
  Protected = 1 << 8,
  Static = 1 << 9,
  Readonly = 1 << 10,
  Abstract = 1 << 11,
  Async = 1 << 12,
  Default = 1 << 13,
  Const = 1 << 14,
  HasImplicitReturn = 1 << 15,
  HasExplicitReturn = 1 << 16,
  GlobalAugmentation = 1 << 17,
  HasAsyncFunctions = 1 << 18,
  DisallowInContext = 1 << 19,
  YieldContext = 1 << 20,
  DecoratorContext = 1 << 21,
  AwaitContext = 1 << 22,
  ThisNodeHasError = 1 << 23,
  JavaScriptFile = 1 << 24,
  ThisNodeOrAnySubNodesHasError = 1 << 25,
  HasAggregatedChildData = 1 << 26,
  PossiblyContainsDynamicImport = 1 << 27,
  PossiblyContainsImportMeta = 1 << 28,
  JSDoc = 1 << 29,
  Deprecated = 1 << 30,
}
```

## 类型检查器（Type Checker）

### 1. 类型检查器实现

```typescript
// TypeScript类型检查器
class TypeScriptTypeChecker {
  private program: Program;
  private symbolTable = new Map<string, Symbol>();
  private typeTable = new Map<Symbol, Type>();
  private diagnostics: Diagnostic[] = [];

  constructor(program: Program) {
    this.program = program;
    this.initializeBuiltinTypes();
  }

  // 检查源文件
  async checkSourceFile(sourceFile: SourceFile): Promise<Diagnostic[]> {
    const fileDiagnostics: Diagnostic[] = [];

    try {
      // 构建符号表
      this.buildSymbolTable(sourceFile);

      // 检查每个语句
      for (const statement of sourceFile.statements) {
        const statementDiagnostics = this.checkStatement(statement);
        fileDiagnostics.push(...statementDiagnostics);
      }

      // 检查类型兼容性
      const compatibilityDiagnostics = this.checkTypeCompatibility(sourceFile);
      fileDiagnostics.push(...compatibilityDiagnostics);
    } catch (error) {
      fileDiagnostics.push({
        category: DiagnosticCategory.Error,
        code: 1001,
        messageText: `Type checking failed: ${error.message}`,
        file: sourceFile,
        start: 0,
        length: 0,
      });
    }

    return fileDiagnostics;
  }

  // 构建符号表
  private buildSymbolTable(node: Node): void {
    switch (node.kind) {
      case SyntaxKind.VariableDeclaration:
        this.addVariableSymbol(node as VariableDeclaration);
        break;

      case SyntaxKind.FunctionDeclaration:
        this.addFunctionSymbol(node as FunctionDeclaration);
        break;

      case SyntaxKind.ClassDeclaration:
        this.addClassSymbol(node as ClassDeclaration);
        break;

      case SyntaxKind.InterfaceDeclaration:
        this.addInterfaceSymbol(node as InterfaceDeclaration);
        break;
    }

    // 递归处理子节点
    this.forEachChild(node, (child) => this.buildSymbolTable(child));
  }

  // 添加变量符号
  private addVariableSymbol(declaration: VariableDeclaration): void {
    const name = this.getIdentifierText(declaration.name as Identifier);
    const symbol: Symbol = {
      name,
      kind: SymbolKind.Variable,
      declarations: [declaration],
      flags: SymbolFlags.Variable,
    };

    this.symbolTable.set(name, symbol);

    // 推断类型
    const type = this.inferType(declaration);
    this.typeTable.set(symbol, type);
  }

  // 添加函数符号
  private addFunctionSymbol(declaration: FunctionDeclaration): void {
    const name = declaration.name
      ? this.getIdentifierText(declaration.name)
      : "__anonymous";
    const symbol: Symbol = {
      name,
      kind: SymbolKind.Function,
      declarations: [declaration],
      flags: SymbolFlags.Function,
    };

    this.symbolTable.set(name, symbol);

    // 构建函数类型
    const type = this.createFunctionType(declaration);
    this.typeTable.set(symbol, type);
  }

  // 添加类符号
  private addClassSymbol(declaration: ClassDeclaration): void {
    const name = declaration.name
      ? this.getIdentifierText(declaration.name)
      : "__anonymous";
    const symbol: Symbol = {
      name,
      kind: SymbolKind.Class,
      declarations: [declaration],
      flags: SymbolFlags.Class,
      members: new Map(),
    };

    this.symbolTable.set(name, symbol);

    // 构建类类型
    const type = this.createClassType(declaration, symbol);
    this.typeTable.set(symbol, type);
  }

  // 添加接口符号
  private addInterfaceSymbol(declaration: InterfaceDeclaration): void {
    const name = this.getIdentifierText(declaration.name);
    const symbol: Symbol = {
      name,
      kind: SymbolKind.Interface,
      declarations: [declaration],
      flags: SymbolFlags.Interface,
      members: new Map(),
    };

    this.symbolTable.set(name, symbol);

    // 构建接口类型
    const type = this.createInterfaceType(declaration, symbol);
    this.typeTable.set(symbol, type);
  }

  // 类型推断
  private inferType(node: Node): Type {
    switch (node.kind) {
      case SyntaxKind.NumericLiteral:
        return this.getBuiltinType("number");

      case SyntaxKind.StringLiteral:
        return this.getBuiltinType("string");

      case SyntaxKind.TrueKeyword:
      case SyntaxKind.FalseKeyword:
        return this.getBuiltinType("boolean");

      case SyntaxKind.NullKeyword:
        return this.getBuiltinType("null");

      case SyntaxKind.UndefinedKeyword:
        return this.getBuiltinType("undefined");

      case SyntaxKind.VariableDeclaration:
        return this.inferVariableType(node as VariableDeclaration);

      case SyntaxKind.BinaryExpression:
        return this.inferBinaryExpressionType(node as BinaryExpression);

      case SyntaxKind.CallExpression:
        return this.inferCallExpressionType(node as any);

      default:
        return this.getBuiltinType("any");
    }
  }

  // 推断变量类型
  private inferVariableType(declaration: VariableDeclaration): Type {
    // 如果有显式类型注解，使用注解类型
    if (declaration.type) {
      return this.getTypeFromTypeNode(declaration.type);
    }

    // 如果有初始化器，从初始化器推断类型
    if (declaration.initializer) {
      return this.inferType(declaration.initializer);
    }

    // 默认为any类型
    return this.getBuiltinType("any");
  }

  // 推断二元表达式类型
  private inferBinaryExpressionType(expression: BinaryExpression): Type {
    const leftType = this.inferType(expression.left);
    const rightType = this.inferType(expression.right);
    const operator = expression.operatorToken.kind;

    switch (operator) {
      case SyntaxKind.PlusToken:
        // 字符串连接或数字加法
        if (this.isStringType(leftType) || this.isStringType(rightType)) {
          return this.getBuiltinType("string");
        }
        if (this.isNumberType(leftType) && this.isNumberType(rightType)) {
          return this.getBuiltinType("number");
        }
        return this.getBuiltinType("any");

      case SyntaxKind.MinusToken:
      case SyntaxKind.AsteriskToken:
      case SyntaxKind.SlashToken:
      case SyntaxKind.PercentToken:
        return this.getBuiltinType("number");

      case SyntaxKind.EqualsEqualsToken:
      case SyntaxKind.ExclamationEqualsToken:
      case SyntaxKind.EqualsEqualsEqualsToken:
      case SyntaxKind.ExclamationEqualsEqualsToken:
      case SyntaxKind.LessThanToken:
      case SyntaxKind.LessThanEqualsToken:
      case SyntaxKind.GreaterThanToken:
      case SyntaxKind.GreaterThanEqualsToken:
        return this.getBuiltinType("boolean");

      case SyntaxKind.AmpersandAmpersandToken:
      case SyntaxKind.BarBarToken:
        // 逻辑运算符返回操作数类型的联合
        return this.createUnionType([leftType, rightType]);

      default:
        return this.getBuiltinType("any");
    }
  }

  // 检查语句
  private checkStatement(statement: Statement): Diagnostic[] {
    const diagnostics: Diagnostic[] = [];

    switch (statement.kind) {
      case SyntaxKind.VariableStatement:
        diagnostics.push(
          ...this.checkVariableStatement(statement as VariableStatement)
        );
        break;

      case SyntaxKind.FunctionDeclaration:
        diagnostics.push(
          ...this.checkFunctionDeclaration(statement as FunctionDeclaration)
        );
        break;

      case SyntaxKind.ClassDeclaration:
        diagnostics.push(
          ...this.checkClassDeclaration(statement as ClassDeclaration)
        );
        break;

      case SyntaxKind.InterfaceDeclaration:
        diagnostics.push(
          ...this.checkInterfaceDeclaration(statement as InterfaceDeclaration)
        );
        break;

      case SyntaxKind.ExpressionStatement:
        diagnostics.push(...this.checkExpressionStatement(statement as any));
        break;
    }

    return diagnostics;
  }

  // 检查变量语句
  private checkVariableStatement(statement: VariableStatement): Diagnostic[] {
    const diagnostics: Diagnostic[] = [];

    for (const declaration of statement.declarationList.declarations) {
      // 检查重复声明
      const name = this.getIdentifierText(declaration.name as Identifier);
      if (this.symbolTable.has(name)) {
        const existingSymbol = this.symbolTable.get(name)!;
        if (existingSymbol.declarations.length > 1) {
          diagnostics.push({
            category: DiagnosticCategory.Error,
            code: 2300,
            messageText: `Duplicate identifier '${name}'.`,
            file: statement.parent as SourceFile,
            start: declaration.pos,
            length: declaration.end - declaration.pos,
          });
        }
      }

      // 检查类型兼容性
      if (declaration.type && declaration.initializer) {
        const declaredType = this.getTypeFromTypeNode(declaration.type);
        const initializerType = this.inferType(declaration.initializer);

        if (!this.isTypeAssignableTo(initializerType, declaredType)) {
          diagnostics.push({
            category: DiagnosticCategory.Error,
            code: 2322,
            messageText: `Type '${this.typeToString(
              initializerType
            )}' is not assignable to type '${this.typeToString(
              declaredType
            )}'.`,
            file: statement.parent as SourceFile,
            start: declaration.initializer.pos,
            length: declaration.initializer.end - declaration.initializer.pos,
          });
        }
      }
    }

    return diagnostics;
  }

  // 类型兼容性检查
  private isTypeAssignableTo(source: Type, target: Type): boolean {
    // 相同类型
    if (source === target) {
      return true;
    }

    // any类型兼容所有类型
    if (source.flags & TypeFlags.Any || target.flags & TypeFlags.Any) {
      return true;
    }

    // 字面量类型兼容其基础类型
    if (
      source.flags & TypeFlags.StringLiteral &&
      target.flags & TypeFlags.String
    ) {
      return true;
    }
    if (
      source.flags & TypeFlags.NumberLiteral &&
      target.flags & TypeFlags.Number
    ) {
      return true;
    }
    if (
      source.flags & TypeFlags.BooleanLiteral &&
      target.flags & TypeFlags.Boolean
    ) {
      return true;
    }

    // 联合类型兼容性
    if (target.flags & TypeFlags.Union) {
      const unionTarget = target as UnionType;
      return unionTarget.types.some((t) => this.isTypeAssignableTo(source, t));
    }

    if (source.flags & TypeFlags.Union) {
      const unionSource = source as UnionType;
      return unionSource.types.every((t) => this.isTypeAssignableTo(t, target));
    }

    // 对象类型兼容性（结构化类型）
    if (source.flags & TypeFlags.Object && target.flags & TypeFlags.Object) {
      return this.isObjectTypeAssignableTo(
        source as ObjectType,
        target as ObjectType
      );
    }

    return false;
  }

  // 对象类型兼容性检查
  private isObjectTypeAssignableTo(
    source: ObjectType,
    target: ObjectType
  ): boolean {
    // 检查目标类型的所有属性是否在源类型中存在且兼容
    for (const [propName, targetProp] of target.properties) {
      const sourceProp = source.properties.get(propName);

      if (!sourceProp) {
        // 如果目标属性是可选的，则可以缺失
        if (targetProp.flags & SymbolFlags.Optional) {
          continue;
        }
        return false;
      }

      const sourceType = this.getTypeOfSymbol(sourceProp);
      const targetType = this.getTypeOfSymbol(targetProp);

      if (!this.isTypeAssignableTo(sourceType, targetType)) {
        return false;
      }
    }

    return true;
  }

  // 辅助方法
  private initializeBuiltinTypes(): void {
    const builtinTypes = [
      "any",
      "unknown",
      "object",
      "void",
      "undefined",
      "null",
      "never",
      "string",
      "number",
      "boolean",
      "symbol",
      "bigint",
    ];

    for (const typeName of builtinTypes) {
      const symbol: Symbol = {
        name: typeName,
        kind: SymbolKind.Type,
        declarations: [],
        flags: SymbolFlags.Type,
      };

      const type: Type = {
        symbol,
        flags: this.getBuiltinTypeFlags(typeName),
      };

      this.symbolTable.set(typeName, symbol);
      this.typeTable.set(symbol, type);
    }
  }

  private getBuiltinTypeFlags(typeName: string): TypeFlags {
    switch (typeName) {
      case "any":
        return TypeFlags.Any;
      case "unknown":
        return TypeFlags.Unknown;
      case "string":
        return TypeFlags.String;
      case "number":
        return TypeFlags.Number;
      case "boolean":
        return TypeFlags.Boolean;
      case "symbol":
        return TypeFlags.ESSymbol;
      case "bigint":
        return TypeFlags.BigInt;
      case "object":
        return TypeFlags.Object;
      case "void":
        return TypeFlags.Void;
      case "undefined":
        return TypeFlags.Undefined;
      case "null":
        return TypeFlags.Null;
      case "never":
        return TypeFlags.Never;
      default:
        return TypeFlags.Any;
    }
  }

  private getBuiltinType(typeName: string): Type {
    const symbol = this.symbolTable.get(typeName);
    if (!symbol) {
      throw new Error(`Builtin type '${typeName}' not found`);
    }
    return this.typeTable.get(symbol)!;
  }

  private isStringType(type: Type): boolean {
    return !!(type.flags & (TypeFlags.String | TypeFlags.StringLiteral));
  }

  private isNumberType(type: Type): boolean {
    return !!(type.flags & (TypeFlags.Number | TypeFlags.NumberLiteral));
  }

  private typeToString(type: Type): string {
    if (type.flags & TypeFlags.String) return "string";
    if (type.flags & TypeFlags.Number) return "number";
    if (type.flags & TypeFlags.Boolean) return "boolean";
    if (type.flags & TypeFlags.Any) return "any";
    if (type.flags & TypeFlags.Void) return "void";
    if (type.flags & TypeFlags.Undefined) return "undefined";
    if (type.flags & TypeFlags.Null) return "null";
    if (type.flags & TypeFlags.Never) return "never";
    if (type.flags & TypeFlags.Union) {
      const unionType = type as UnionType;
      return unionType.types.map((t) => this.typeToString(t)).join(" | ");
    }
    return "unknown";
  }

  private getIdentifierText(identifier: Identifier): string {
    return identifier.text || "";
  }

  private forEachChild(node: Node, callback: (child: Node) => void): void {
    // 简化实现，实际需要根据节点类型遍历所有子节点
    // 这里只是示例
  }
}

// 类型系统相关接口
interface Symbol {
  name: string;
  kind: SymbolKind;
  declarations: Declaration[];
  flags: SymbolFlags;
  members?: Map<string, Symbol>;
  exports?: Map<string, Symbol>;
  valueDeclaration?: Declaration;
  type?: Type;
}

interface Type {
  flags: TypeFlags;
  symbol?: Symbol;
  aliasSymbol?: Symbol;
  aliasTypeArguments?: Type[];
}

interface UnionType extends Type {
  types: Type[];
}

interface ObjectType extends Type {
  properties: Map<string, Symbol>;
  callSignatures?: Signature[];
  constructSignatures?: Signature[];
}

interface Signature {
  parameters: Symbol[];
  returnType: Type;
  typeParameters?: TypeParameter[];
}

interface TypeParameter extends Type {
  constraint?: Type;
  default?: Type;
}

enum SymbolKind {
  Variable = 1,
  Function = 2,
  Class = 3,
  Interface = 4,
  Type = 5,
  Property = 6,
  Method = 7,
  Constructor = 8,
  Parameter = 9,
  TypeParameter = 10,
}

enum SymbolFlags {
  None = 0,
  Variable = 1 << 0,
  Function = 1 << 1,
  Class = 1 << 2,
  Interface = 1 << 3,
  Type = 1 << 4,
  Property = 1 << 5,
  Method = 1 << 6,
  Constructor = 1 << 7,
  Parameter = 1 << 8,
  TypeParameter = 1 << 9,
  Optional = 1 << 10,
  Export = 1 << 11,
  Import = 1 << 12,
}

enum TypeFlags {
  Any = 1 << 0,
  Unknown = 1 << 1,
  String = 1 << 2,
  Number = 1 << 3,
  Boolean = 1 << 4,
  Enum = 1 << 5,
  BigInt = 1 << 6,
  StringLiteral = 1 << 7,
  NumberLiteral = 1 << 8,
  BooleanLiteral = 1 << 9,
  EnumLiteral = 1 << 10,
  BigIntLiteral = 1 << 11,
  ESSymbol = 1 << 12,
  UniqueESSymbol = 1 << 13,
  Void = 1 << 14,
  Undefined = 1 << 15,
  Null = 1 << 16,
  Never = 1 << 17,
  TypeParameter = 1 << 18,
  Object = 1 << 19,
  Union = 1 << 20,
  Intersection = 1 << 21,
  Index = 1 << 22,
  IndexedAccess = 1 << 23,
  Conditional = 1 << 24,
  Substitution = 1 << 25,
  NonPrimitive = 1 << 26,
}
```

## 程序管理器（Program Manager）

### 1. 程序管理器实现

```typescript
// TypeScript程序管理器
class TypeScriptProgramManager {
  private host: CompilerHost;
  private options: CompilerOptions;
  private rootFileNames: string[];
  private sourceFiles = new Map<string, SourceFile>();
  private typeChecker: TypeScriptTypeChecker;
  private emitter: TypeScriptEmitter;

  constructor(
    rootFileNames: string[],
    options: CompilerOptions,
    host?: CompilerHost
  ) {
    this.rootFileNames = rootFileNames;
    this.options = options;
    this.host = host || this.createDefaultHost();
    this.typeChecker = new TypeScriptTypeChecker(this as any);
    this.emitter = new TypeScriptEmitter(this as any, options);
  }

  // 创建程序
  static createProgram(
    rootFileNames: string[],
    options: CompilerOptions,
    host?: CompilerHost
  ): TypeScriptProgramManager {
    return new TypeScriptProgramManager(rootFileNames, options, host);
  }

  // 获取源文件
  getSourceFile(fileName: string): SourceFile | undefined {
    if (this.sourceFiles.has(fileName)) {
      return this.sourceFiles.get(fileName);
    }

    const sourceText = this.host.readFile(fileName);
    if (!sourceText) {
      return undefined;
    }

    const scanner = new TypeScriptScanner(sourceText);
    const parser = new TypeScriptParser(scanner);
    const sourceFile = parser.parseSourceFile(fileName);

    this.sourceFiles.set(fileName, sourceFile);
    return sourceFile;
  }

  // 获取所有源文件
  getSourceFiles(): SourceFile[] {
    const sourceFiles: SourceFile[] = [];

    // 处理根文件
    for (const fileName of this.rootFileNames) {
      const sourceFile = this.getSourceFile(fileName);
      if (sourceFile) {
        sourceFiles.push(sourceFile);
      }
    }

    // 处理依赖文件
    const processedFiles = new Set<string>();
    const filesToProcess = [...this.rootFileNames];

    while (filesToProcess.length > 0) {
      const fileName = filesToProcess.shift()!;

      if (processedFiles.has(fileName)) {
        continue;
      }

      processedFiles.add(fileName);
      const sourceFile = this.getSourceFile(fileName);

      if (sourceFile) {
        // 查找导入的文件
        const imports = this.getImportedFiles(sourceFile);
        for (const importFile of imports) {
          if (!processedFiles.has(importFile)) {
            filesToProcess.push(importFile);
          }
        }
      }
    }

    return Array.from(this.sourceFiles.values());
  }

  // 获取类型检查器
  getTypeChecker(): TypeScriptTypeChecker {
    return this.typeChecker;
  }

  // 获取编译选项
  getCompilerOptions(): CompilerOptions {
    return this.options;
  }

  // 获取诊断信息
  async getSemanticDiagnostics(sourceFile?: SourceFile): Promise<Diagnostic[]> {
    const diagnostics: Diagnostic[] = [];

    if (sourceFile) {
      const fileDiagnostics = await this.typeChecker.checkSourceFile(
        sourceFile
      );
      diagnostics.push(...fileDiagnostics);
    } else {
      const sourceFiles = this.getSourceFiles();
      for (const file of sourceFiles) {
        const fileDiagnostics = await this.typeChecker.checkSourceFile(file);
        diagnostics.push(...fileDiagnostics);
      }
    }

    return diagnostics;
  }

  // 获取语法诊断信息
  getSyntacticDiagnostics(sourceFile?: SourceFile): Diagnostic[] {
    const diagnostics: Diagnostic[] = [];

    if (sourceFile) {
      diagnostics.push(...this.getSyntaxDiagnosticsForFile(sourceFile));
    } else {
      const sourceFiles = this.getSourceFiles();
      for (const file of sourceFiles) {
        diagnostics.push(...this.getSyntaxDiagnosticsForFile(file));
      }
    }

    return diagnostics;
  }

  // 发射JavaScript代码
  async emit(targetSourceFile?: SourceFile): Promise<EmitResult> {
    const emitResult: EmitResult = {
      emitSkipped: false,
      diagnostics: [],
      emittedFiles: [],
    };

    try {
      // 获取语义诊断
      const semanticDiagnostics = await this.getSemanticDiagnostics(
        targetSourceFile
      );
      emitResult.diagnostics.push(...semanticDiagnostics);

      // 如果有错误且配置为不发射，则跳过发射
      if (
        this.options.noEmitOnError &&
        semanticDiagnostics.some((d) => d.category === DiagnosticCategory.Error)
      ) {
        emitResult.emitSkipped = true;
        return emitResult;
      }

      // 发射文件
      const sourceFiles = targetSourceFile
        ? [targetSourceFile]
        : this.getSourceFiles();

      for (const sourceFile of sourceFiles) {
        const emitOutput = await this.emitter.emitSourceFile(sourceFile);

        if (emitOutput.outputFiles) {
          for (const outputFile of emitOutput.outputFiles) {
            // 写入文件
            this.host.writeFile(outputFile.name, outputFile.text);
            emitResult.emittedFiles!.push(outputFile.name);
          }
        }

        emitResult.diagnostics.push(...emitOutput.diagnostics);
      }
    } catch (error) {
      emitResult.diagnostics.push({
        category: DiagnosticCategory.Error,
        code: 5001,
        messageText: `Emit failed: ${error.message}`,
        file: undefined,
        start: undefined,
        length: undefined,
      });
      emitResult.emitSkipped = true;
    }

    return emitResult;
  }

  // 获取导入的文件
  private getImportedFiles(sourceFile: SourceFile): string[] {
    const imports: string[] = [];

    // 简化实现，实际需要解析import语句和require调用
    for (const statement of sourceFile.statements) {
      if (statement.kind === SyntaxKind.ImportDeclaration) {
        const importDecl = statement as any;
        if (importDecl.moduleSpecifier && importDecl.moduleSpecifier.text) {
          const modulePath = this.resolveModuleName(
            importDecl.moduleSpecifier.text,
            sourceFile.fileName
          );
          if (modulePath) {
            imports.push(modulePath);
          }
        }
      }
    }

    return imports;
  }

  // 解析模块名称
  private resolveModuleName(
    moduleName: string,
    containingFile: string
  ): string | undefined {
    // 简化的模块解析逻辑
    if (moduleName.startsWith("./") || moduleName.startsWith("../")) {
      // 相对路径
      const path = require("path");
      const resolved = path.resolve(path.dirname(containingFile), moduleName);

      // 尝试不同的扩展名
      const extensions = [".ts", ".tsx", ".js", ".jsx", ".d.ts"];
      for (const ext of extensions) {
        const fullPath = resolved + ext;
        if (this.host.fileExists(fullPath)) {
          return fullPath;
        }
      }

      // 尝试index文件
      for (const ext of extensions) {
        const indexPath = path.join(resolved, "index" + ext);
        if (this.host.fileExists(indexPath)) {
          return indexPath;
        }
      }
    }

    return undefined;
  }

  // 获取文件的语法诊断
  private getSyntaxDiagnosticsForFile(sourceFile: SourceFile): Diagnostic[] {
    const diagnostics: Diagnostic[] = [];

    // 检查语法错误
    this.visitNode(sourceFile, (node) => {
      if (node.flags & NodeFlags.ThisNodeHasError) {
        diagnostics.push({
          category: DiagnosticCategory.Error,
          code: 1002,
          messageText: "Syntax error",
          file: sourceFile,
          start: node.pos,
          length: node.end - node.pos,
        });
      }
    });

    return diagnostics;
  }

  // 访问节点
  private visitNode(node: Node, callback: (node: Node) => void): void {
    callback(node);

    // 递归访问子节点
    this.forEachChild(node, (child) => this.visitNode(child, callback));
  }

  // 遍历子节点
  private forEachChild(node: Node, callback: (child: Node) => void): void {
    // 简化实现，实际需要根据节点类型遍历所有子节点
  }

  // 创建默认主机
  private createDefaultHost(): CompilerHost {
    const fs = require("fs");
    const path = require("path");

    return {
      readFile: (fileName: string) => {
        try {
          return fs.readFileSync(fileName, "utf8");
        } catch {
          return undefined;
        }
      },

      writeFile: (fileName: string, data: string) => {
        const dir = path.dirname(fileName);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(fileName, data, "utf8");
      },

      fileExists: (fileName: string) => {
        return fs.existsSync(fileName);
      },

      directoryExists: (directoryName: string) => {
        return (
          fs.existsSync(directoryName) &&
          fs.statSync(directoryName).isDirectory()
        );
      },

      getCurrentDirectory: () => {
        return process.cwd();
      },

      getCanonicalFileName: (fileName: string) => {
        return fileName.toLowerCase();
      },

      useCaseSensitiveFileNames: () => {
        return process.platform !== "win32";
      },

      getNewLine: () => {
        return "\n";
      },
    };
  }
}

// 编译器主机接口
interface CompilerHost {
  readFile(fileName: string): string | undefined;
  writeFile(fileName: string, data: string): void;
  fileExists(fileName: string): boolean;
  directoryExists(directoryName: string): boolean;
  getCurrentDirectory(): string;
  getCanonicalFileName(fileName: string): string;
  useCaseSensitiveFileNames(): boolean;
  getNewLine(): string;
}

// 编译选项接口
interface CompilerOptions {
  target?: ScriptTarget;
  module?: ModuleKind;
  outDir?: string;
  rootDir?: string;
  strict?: boolean;
  noEmitOnError?: boolean;
  declaration?: boolean;
  sourceMap?: boolean;
  removeComments?: boolean;
  noImplicitAny?: boolean;
  noImplicitReturns?: boolean;
  noImplicitThis?: boolean;
  strictNullChecks?: boolean;
  strictFunctionTypes?: boolean;
  strictBindCallApply?: boolean;
  strictPropertyInitialization?: boolean;
  noImplicitOverride?: boolean;
  exactOptionalPropertyTypes?: boolean;
  useUnknownInCatchVariables?: boolean;
}

// 发射结果接口
interface EmitResult {
  emitSkipped: boolean;
  diagnostics: Diagnostic[];
  emittedFiles?: string[];
}

// 输出文件接口
interface OutputFile {
  name: string;
  text: string;
  writeByteOrderMark: boolean;
}

// 发射输出接口
interface EmitOutput {
  outputFiles: OutputFile[];
  diagnostics: Diagnostic[];
}

// 脚本目标枚举
enum ScriptTarget {
  ES3 = 0,
  ES5 = 1,
  ES2015 = 2,
  ES2016 = 3,
  ES2017 = 4,
  ES2018 = 5,
  ES2019 = 6,
  ES2020 = 7,
  ES2021 = 8,
  ES2022 = 9,
  ESNext = 99,
}

// 模块类型枚举
enum ModuleKind {
  None = 0,
  CommonJS = 1,
  AMD = 2,
  UMD = 3,
  System = 4,
  ES2015 = 5,
  ES2020 = 6,
  ES2022 = 7,
  ESNext = 99,
  Node16 = 100,
  NodeNext = 199,
}
```

## JavaScript 生成器（Emitter）

### 1. JavaScript 生成器实现

```typescript
// TypeScript JavaScript生成器
class TypeScriptEmitter {
  private program: TypeScriptProgramManager;
  private options: CompilerOptions;
  private currentSourceFile: SourceFile | undefined;
  private currentIndentation = 0;
  private output: string[] = [];

  constructor(program: TypeScriptProgramManager, options: CompilerOptions) {
    this.program = program;
    this.options = options;
  }

  // 发射源文件
  async emitSourceFile(sourceFile: SourceFile): Promise<EmitOutput> {
    this.currentSourceFile = sourceFile;
    this.output = [];
    this.currentIndentation = 0;

    const diagnostics: Diagnostic[] = [];

    try {
      // 生成文件头注释
      if (!this.options.removeComments) {
        this.emitFileHeader();
      }

      // 发射所有语句
      for (const statement of sourceFile.statements) {
        this.emitStatement(statement);
        this.writeLine();
      }

      // 生成输出文件
      const outputFileName = this.getOutputFileName(sourceFile.fileName);
      const outputText = this.output.join("");

      const outputFiles: OutputFile[] = [
        {
          name: outputFileName,
          text: outputText,
          writeByteOrderMark: false,
        },
      ];

      // 生成声明文件
      if (this.options.declaration) {
        const declarationFile = this.generateDeclarationFile(sourceFile);
        if (declarationFile) {
          outputFiles.push(declarationFile);
        }
      }

      // 生成源映射文件
      if (this.options.sourceMap) {
        const sourceMapFile = this.generateSourceMapFile(
          sourceFile,
          outputText
        );
        if (sourceMapFile) {
          outputFiles.push(sourceMapFile);
        }
      }

      return {
        outputFiles,
        diagnostics,
      };
    } catch (error) {
      diagnostics.push({
        category: DiagnosticCategory.Error,
        code: 5002,
        messageText: `Emit failed for ${sourceFile.fileName}: ${error.message}`,
        file: sourceFile,
        start: 0,
        length: 0,
      });

      return {
        outputFiles: [],
        diagnostics,
      };
    }
  }

  // 发射语句
  private emitStatement(statement: Statement): void {
    switch (statement.kind) {
      case SyntaxKind.VariableStatement:
        this.emitVariableStatement(statement as VariableStatement);
        break;

      case SyntaxKind.FunctionDeclaration:
        this.emitFunctionDeclaration(statement as FunctionDeclaration);
        break;

      case SyntaxKind.ClassDeclaration:
        this.emitClassDeclaration(statement as ClassDeclaration);
        break;

      case SyntaxKind.InterfaceDeclaration:
        // 接口在JavaScript中不发射
        break;

      case SyntaxKind.TypeAliasDeclaration:
        // 类型别名在JavaScript中不发射
        break;

      case SyntaxKind.ImportDeclaration:
        this.emitImportDeclaration(statement as any);
        break;

      case SyntaxKind.ExportDeclaration:
        this.emitExportDeclaration(statement as any);
        break;

      case SyntaxKind.ExpressionStatement:
        this.emitExpressionStatement(statement as any);
        break;

      default:
        this.write(
          `/* Unsupported statement kind: ${SyntaxKind[statement.kind]} */`
        );
    }
  }

  // 发射变量语句
  private emitVariableStatement(statement: VariableStatement): void {
    const declarationList = statement.declarationList;
    const isConst = declarationList.flags & NodeFlags.Const;
    const isLet = declarationList.flags & NodeFlags.Let;

    if (this.options.target! >= ScriptTarget.ES2015) {
      this.write(isConst ? "const " : isLet ? "let " : "var ");
    } else {
      this.write("var ");
    }

    for (let i = 0; i < declarationList.declarations.length; i++) {
      if (i > 0) {
        this.write(", ");
      }
      this.emitVariableDeclaration(declarationList.declarations[i]);
    }

    this.write(";");
  }

  // 发射变量声明
  private emitVariableDeclaration(declaration: VariableDeclaration): void {
    this.emitIdentifier(declaration.name as Identifier);

    if (declaration.initializer) {
      this.write(" = ");
      this.emitExpression(declaration.initializer);
    }
  }

  // 发射函数声明
  private emitFunctionDeclaration(declaration: FunctionDeclaration): void {
    // 发射异步修饰符
    if (declaration.modifiers) {
      for (const modifier of declaration.modifiers) {
        if (modifier.kind === SyntaxKind.AsyncKeyword) {
          this.write("async ");
        }
      }
    }

    this.write("function ");

    if (declaration.name) {
      this.emitIdentifier(declaration.name);
    }

    // 发射类型参数（在JavaScript中忽略）

    // 发射参数列表
    this.write("(");
    if (declaration.parameters) {
      for (let i = 0; i < declaration.parameters.length; i++) {
        if (i > 0) {
          this.write(", ");
        }
        this.emitParameter(declaration.parameters[i]);
      }
    }
    this.write(")");

    // 发射函数体
    if (declaration.body) {
      this.write(" ");
      this.emitBlock(declaration.body);
    } else {
      this.write(";");
    }
  }

  // 发射参数
  private emitParameter(parameter: any): void {
    // 发射剩余参数
    if (parameter.dotDotDotToken) {
      this.write("...");
    }

    this.emitIdentifier(parameter.name);

    // 发射默认值
    if (parameter.initializer) {
      this.write(" = ");
      this.emitExpression(parameter.initializer);
    }
  }

  // 发射类声明
  private emitClassDeclaration(declaration: ClassDeclaration): void {
    this.write("class ");

    if (declaration.name) {
      this.emitIdentifier(declaration.name);
    }

    // 发射继承子句
    if (declaration.heritageClauses) {
      for (const clause of declaration.heritageClauses) {
        if (clause.token === SyntaxKind.ExtendsKeyword) {
          this.write(" extends ");
          if (clause.types && clause.types.length > 0) {
            this.emitExpression(clause.types[0].expression as any);
          }
        }
      }
    }

    this.write(" {");
    this.writeLine();
    this.increaseIndentation();

    // 发射类成员
    if (declaration.members) {
      for (const member of declaration.members) {
        this.emitClassMember(member);
        this.writeLine();
      }
    }

    this.decreaseIndentation();
    this.writeIndentation();
    this.write("}");
  }

  // 发射类成员
  private emitClassMember(member: any): void {
    this.writeIndentation();

    switch (member.kind) {
      case SyntaxKind.PropertyDeclaration:
        this.emitPropertyDeclaration(member);
        break;

      case SyntaxKind.MethodDeclaration:
        this.emitMethodDeclaration(member);
        break;

      case SyntaxKind.Constructor:
        this.emitConstructorDeclaration(member);
        break;

      case SyntaxKind.GetAccessor:
        this.emitGetAccessorDeclaration(member);
        break;

      case SyntaxKind.SetAccessor:
        this.emitSetAccessorDeclaration(member);
        break;
    }
  }

  // 发射属性声明
  private emitPropertyDeclaration(declaration: any): void {
    // 发射静态修饰符
    if (declaration.modifiers) {
      for (const modifier of declaration.modifiers) {
        if (modifier.kind === SyntaxKind.StaticKeyword) {
          this.write("static ");
        }
      }
    }

    this.emitIdentifier(declaration.name);

    if (declaration.initializer) {
      this.write(" = ");
      this.emitExpression(declaration.initializer);
    }

    this.write(";");
  }

  // 发射方法声明
  private emitMethodDeclaration(declaration: any): void {
    // 发射修饰符
    if (declaration.modifiers) {
      for (const modifier of declaration.modifiers) {
        if (modifier.kind === SyntaxKind.StaticKeyword) {
          this.write("static ");
        } else if (modifier.kind === SyntaxKind.AsyncKeyword) {
          this.write("async ");
        }
      }
    }

    this.emitIdentifier(declaration.name);

    // 发射参数列表
    this.write("(");
    if (declaration.parameters) {
      for (let i = 0; i < declaration.parameters.length; i++) {
        if (i > 0) {
          this.write(", ");
        }
        this.emitParameter(declaration.parameters[i]);
      }
    }
    this.write(")");

    // 发射方法体
    if (declaration.body) {
      this.write(" ");
      this.emitBlock(declaration.body);
    }
  }

  // 发射表达式
  private emitExpression(expression: Expression): void {
    switch (expression.kind) {
      case SyntaxKind.Identifier:
        this.emitIdentifier(expression as Identifier);
        break;

      case SyntaxKind.NumericLiteral:
        this.write((expression as any).text);
        break;

      case SyntaxKind.StringLiteral:
        this.write(`"${(expression as any).text}"`);
        break;

      case SyntaxKind.TrueKeyword:
        this.write("true");
        break;

      case SyntaxKind.FalseKeyword:
        this.write("false");
        break;

      case SyntaxKind.NullKeyword:
        this.write("null");
        break;

      case SyntaxKind.UndefinedKeyword:
        this.write("undefined");
        break;

      case SyntaxKind.BinaryExpression:
        this.emitBinaryExpression(expression as BinaryExpression);
        break;

      case SyntaxKind.CallExpression:
        this.emitCallExpression(expression as any);
        break;

      case SyntaxKind.PropertyAccessExpression:
        this.emitPropertyAccessExpression(expression as any);
        break;

      case SyntaxKind.ArrayLiteralExpression:
        this.emitArrayLiteralExpression(expression as any);
        break;

      case SyntaxKind.ObjectLiteralExpression:
        this.emitObjectLiteralExpression(expression as any);
        break;

      default:
        this.write(
          `/* Unsupported expression kind: ${SyntaxKind[expression.kind]} */`
        );
    }
  }

  // 发射二元表达式
  private emitBinaryExpression(expression: BinaryExpression): void {
    this.emitExpression(expression.left);
    this.write(` ${this.getOperatorText(expression.operatorToken.kind)} `);
    this.emitExpression(expression.right);
  }

  // 发射调用表达式
  private emitCallExpression(expression: any): void {
    this.emitExpression(expression.expression);
    this.write("(");

    if (expression.arguments) {
      for (let i = 0; i < expression.arguments.length; i++) {
        if (i > 0) {
          this.write(", ");
        }
        this.emitExpression(expression.arguments[i]);
      }
    }

    this.write(")");
  }

  // 发射块语句
  private emitBlock(block: any): void {
    this.write("{");
    this.writeLine();
    this.increaseIndentation();

    if (block.statements) {
      for (const statement of block.statements) {
        this.writeIndentation();
        this.emitStatement(statement);
        this.writeLine();
      }
    }

    this.decreaseIndentation();
    this.writeIndentation();
    this.write("}");
  }

  // 发射标识符
  private emitIdentifier(identifier: Identifier): void {
    this.write(identifier.text || "");
  }

  // 获取操作符文本
  private getOperatorText(kind: SyntaxKind): string {
    switch (kind) {
      case SyntaxKind.PlusToken:
        return "+";
      case SyntaxKind.MinusToken:
        return "-";
      case SyntaxKind.AsteriskToken:
        return "*";
      case SyntaxKind.SlashToken:
        return "/";
      case SyntaxKind.PercentToken:
        return "%";
      case SyntaxKind.EqualsEqualsToken:
        return "==";
      case SyntaxKind.ExclamationEqualsToken:
        return "!=";
      case SyntaxKind.EqualsEqualsEqualsToken:
        return "===";
      case SyntaxKind.ExclamationEqualsEqualsToken:
        return "!==";
      case SyntaxKind.LessThanToken:
        return "<";
      case SyntaxKind.LessThanEqualsToken:
        return "<=";
      case SyntaxKind.GreaterThanToken:
        return ">";
      case SyntaxKind.GreaterThanEqualsToken:
        return ">=";
      case SyntaxKind.AmpersandAmpersandToken:
        return "&&";
      case SyntaxKind.BarBarToken:
        return "||";
      case SyntaxKind.EqualsToken:
        return "=";
      default:
        return "???";
    }
  }

  // 获取输出文件名
  private getOutputFileName(sourceFileName: string): string {
    const path = require("path");
    const parsed = path.parse(sourceFileName);

    let outputDir = this.options.outDir || path.dirname(sourceFileName);
    let outputName = parsed.name + ".js";

    return path.join(outputDir, outputName);
  }

  // 生成声明文件
  private generateDeclarationFile(
    sourceFile: SourceFile
  ): OutputFile | undefined {
    // 简化实现，实际需要生成完整的.d.ts文件
    const path = require("path");
    const parsed = path.parse(sourceFile.fileName);

    let outputDir = this.options.outDir || path.dirname(sourceFile.fileName);
    let declarationName = parsed.name + ".d.ts";
    let declarationPath = path.join(outputDir, declarationName);

    // 生成基本的声明内容
    const declarationContent = this.generateDeclarationContent(sourceFile);

    return {
      name: declarationPath,
      text: declarationContent,
      writeByteOrderMark: false,
    };
  }

  // 生成声明内容
  private generateDeclarationContent(sourceFile: SourceFile): string {
    const declarations: string[] = [];

    for (const statement of sourceFile.statements) {
      const declaration = this.generateStatementDeclaration(statement);
      if (declaration) {
        declarations.push(declaration);
      }
    }

    return declarations.join("\n");
  }

  // 生成语句声明
  private generateStatementDeclaration(
    statement: Statement
  ): string | undefined {
    switch (statement.kind) {
      case SyntaxKind.FunctionDeclaration:
        return this.generateFunctionDeclaration(
          statement as FunctionDeclaration
        );

      case SyntaxKind.ClassDeclaration:
        return this.generateClassDeclaration(statement as ClassDeclaration);

      case SyntaxKind.InterfaceDeclaration:
        return this.generateInterfaceDeclaration(
          statement as InterfaceDeclaration
        );

      case SyntaxKind.TypeAliasDeclaration:
        return this.generateTypeAliasDeclaration(statement as any);

      default:
        return undefined;
    }
  }

  // 生成源映射文件
  private generateSourceMapFile(
    sourceFile: SourceFile,
    outputText: string
  ): OutputFile | undefined {
    // 简化实现，实际需要生成完整的source map
    const path = require("path");
    const parsed = path.parse(sourceFile.fileName);

    let outputDir = this.options.outDir || path.dirname(sourceFile.fileName);
    let sourceMapName = parsed.name + ".js.map";
    let sourceMapPath = path.join(outputDir, sourceMapName);

    const sourceMap = {
      version: 3,
      file: parsed.name + ".js",
      sourceRoot: "",
      sources: [path.relative(outputDir, sourceFile.fileName)],
      names: [],
      mappings: "", // 简化实现，实际需要生成完整的mappings
    };

    return {
      name: sourceMapPath,
      text: JSON.stringify(sourceMap, null, 2),
      writeByteOrderMark: false,
    };
  }

  // 写入方法
  private write(text: string): void {
    this.output.push(text);
  }

  private writeLine(text?: string): void {
    if (text) {
      this.output.push(text);
    }
    this.output.push("\n");
  }

  private writeIndentation(): void {
    this.output.push("  ".repeat(this.currentIndentation));
  }

  private increaseIndentation(): void {
    this.currentIndentation++;
  }

  private decreaseIndentation(): void {
    this.currentIndentation = Math.max(0, this.currentIndentation - 1);
  }

  private emitFileHeader(): void {
    this.writeLine("// Generated by TypeScript compiler");
    this.writeLine();
  }
}
```

## 使用示例

### 1. 完整编译流程示例

```typescript
// 编译器使用示例
class TypeScriptCompilerExample {
  async demonstrateCompilation() {
    // 1. 设置编译选项
    const compilerOptions: CompilerOptions = {
      target: ScriptTarget.ES2020,
      module: ModuleKind.CommonJS,
      outDir: "./dist",
      rootDir: "./src",
      strict: true,
      declaration: true,
      sourceMap: true,
      removeComments: false,
      noEmitOnError: true,
    };

    // 2. 指定源文件
    const rootFileNames = [
      "./src/index.ts",
      "./src/utils.ts",
      "./src/types.ts",
    ];

    // 3. 创建程序
    const program = TypeScriptProgramManager.createProgram(
      rootFileNames,
      compilerOptions
    );

    console.log("=== TypeScript编译流程演示 ===");

    // 4. 获取所有源文件
    const sourceFiles = program.getSourceFiles();
    console.log(`\n发现 ${sourceFiles.length} 个源文件:`);
    sourceFiles.forEach((file) => {
      console.log(`  - ${file.fileName}`);
    });

    // 5. 进行语法检查
    console.log("\n=== 语法检查 ===");
    const syntacticDiagnostics = program.getSyntacticDiagnostics();
    if (syntacticDiagnostics.length > 0) {
      console.log("发现语法错误:");
      syntacticDiagnostics.forEach((diagnostic) => {
        console.log(
          `  ${diagnostic.file?.fileName}: ${diagnostic.messageText}`
        );
      });
    } else {
      console.log("语法检查通过 ✓");
    }

    // 6. 进行语义检查
    console.log("\n=== 语义检查 ===");
    const semanticDiagnostics = await program.getSemanticDiagnostics();
    if (semanticDiagnostics.length > 0) {
      console.log("发现类型错误:");
      semanticDiagnostics.forEach((diagnostic) => {
        console.log(
          `  ${diagnostic.file?.fileName}: ${diagnostic.messageText}`
        );
      });
    } else {
      console.log("类型检查通过 ✓");
    }

    // 7. 发射JavaScript代码
    console.log("\n=== 代码生成 ===");
    const emitResult = await program.emit();

    if (emitResult.emitSkipped) {
      console.log("代码生成被跳过，存在编译错误");
    } else {
      console.log("代码生成成功 ✓");
      console.log("生成的文件:");
      emitResult.emittedFiles?.forEach((file) => {
        console.log(`  - ${file}`);
      });
    }

    // 8. 显示所有诊断信息
    const allDiagnostics = [
      ...syntacticDiagnostics,
      ...semanticDiagnostics,
      ...emitResult.diagnostics,
    ];

    if (allDiagnostics.length > 0) {
      console.log("\n=== 诊断摘要 ===");
      const errors = allDiagnostics.filter(
        (d) => d.category === DiagnosticCategory.Error
      );
      const warnings = allDiagnostics.filter(
        (d) => d.category === DiagnosticCategory.Warning
      );

      console.log(`错误: ${errors.length}`);
      console.log(`警告: ${warnings.length}`);
    }
  }

  // 演示词法分析
  demonstrateLexicalAnalysis() {
    console.log("\n=== 词法分析演示 ===");

    const sourceCode = `
      interface User {
        name: string;
        age: number;
      }
      
      const user: User = {
        name: "Alice",
        age: 30
      };
      
      function greet(user: User): string {
        return \`Hello, \${user.name}!\`;
      }
    `;

    const scanner = new TypeScriptScanner(sourceCode);
    const tokens: Token[] = [];

    let token = scanner.scan();
    while (token.kind !== SyntaxKind.EndOfFileToken) {
      tokens.push(token);
      token = scanner.scan();
    }

    console.log("扫描到的Token:");
    tokens.forEach((token, index) => {
      const kindName = SyntaxKind[token.kind];
      const text = token.text || "<no text>";
      console.log(`  ${index + 1}. ${kindName}: "${text}"`);
    });
  }

  // 演示语法分析
  demonstrateSyntaxAnalysis() {
    console.log("\n=== 语法分析演示 ===");

    const sourceCode = `
      function add(a: number, b: number): number {
        return a + b;
      }
    `;

    const scanner = new TypeScriptScanner(sourceCode);
    const parser = new TypeScriptParser(scanner);
    const sourceFile = parser.parseSourceFile("demo.ts");

    console.log("解析结果:");
    console.log(`文件名: ${sourceFile.fileName}`);
    console.log(`语句数量: ${sourceFile.statements.length}`);

    sourceFile.statements.forEach((statement, index) => {
      const kindName = SyntaxKind[statement.kind];
      console.log(`  语句 ${index + 1}: ${kindName}`);

      if (statement.kind === SyntaxKind.FunctionDeclaration) {
        const funcDecl = statement as FunctionDeclaration;
        console.log(`    函数名: ${funcDecl.name?.text || "<anonymous>"}`);
        console.log(`    参数数量: ${funcDecl.parameters?.length || 0}`);
      }
    });
  }

  // 演示类型检查
  async demonstrateTypeChecking() {
    console.log("\n=== 类型检查演示 ===");

    const sourceCode = `
      let message: string = "Hello";
      let count: number = 42;
      let isActive: boolean = true;
      
      // 类型错误示例
      let wrongAssignment: string = 123; // 错误：数字不能赋值给字符串
      
      function multiply(x: number, y: number): number {
        return x * y;
      }
      
      // 类型错误示例
      let result = multiply("5", "10"); // 错误：字符串不能作为数字参数
    `;

    const scanner = new TypeScriptScanner(sourceCode);
    const parser = new TypeScriptParser(scanner);
    const sourceFile = parser.parseSourceFile("type-demo.ts");

    const program = TypeScriptProgramManager.createProgram(["type-demo.ts"], {
      strict: true,
    });

    const typeChecker = program.getTypeChecker();
    const diagnostics = await typeChecker.checkSourceFile(sourceFile);

    console.log("类型检查结果:");
    if (diagnostics.length === 0) {
      console.log("  没有发现类型错误 ✓");
    } else {
      diagnostics.forEach((diagnostic, index) => {
        const category = DiagnosticCategory[diagnostic.category];
        console.log(`  ${index + 1}. [${category}] ${diagnostic.messageText}`);
      });
    }
  }

  // 演示代码生成
  async demonstrateCodeGeneration() {
    console.log("\n=== 代码生成演示 ===");

    const sourceCode = `
      class Calculator {
        private history: number[] = [];
        
        add(a: number, b: number): number {
          const result = a + b;
          this.history.push(result);
          return result;
        }
        
        getHistory(): number[] {
          return [...this.history];
        }
      }
      
      const calc = new Calculator();
      console.log(calc.add(5, 3));
    `;

    const scanner = new TypeScriptScanner(sourceCode);
    const parser = new TypeScriptParser(scanner);
    const sourceFile = parser.parseSourceFile("calculator.ts");

    const program = TypeScriptProgramManager.createProgram(["calculator.ts"], {
      target: ScriptTarget.ES2020,
      module: ModuleKind.CommonJS,
    });

    const emitResult = await program.emit(sourceFile);

    console.log("生成的JavaScript代码:");
    if (emitResult.outputFiles && emitResult.outputFiles.length > 0) {
      console.log(emitResult.outputFiles[0].text);
    }
  }
}

// 运行示例
async function runCompilerDemo() {
  const demo = new TypeScriptCompilerExample();

  await demo.demonstrateCompilation();
  demo.demonstrateLexicalAnalysis();
  demo.demonstrateSyntaxAnalysis();
  await demo.demonstrateTypeChecking();
  await demo.demonstrateCodeGeneration();
}

// runCompilerDemo();
```

### 2. 自定义编译器扩展

```typescript
// 自定义编译器扩展示例
class CustomTypeScriptCompiler extends TypeScriptProgramManager {
  private customTransformers: TransformerFactory[] = [];
  private customDiagnostics: Diagnostic[] = [];

  // 添加自定义转换器
  addTransformer(transformer: TransformerFactory): void {
    this.customTransformers.push(transformer);
  }

  // 添加自定义诊断
  addCustomDiagnostic(diagnostic: Diagnostic): void {
    this.customDiagnostics.push(diagnostic);
  }

  // 重写发射方法以应用自定义转换
  async emit(targetSourceFile?: SourceFile): Promise<EmitResult> {
    const result = await super.emit(targetSourceFile);

    // 应用自定义转换器
    if (this.customTransformers.length > 0) {
      console.log(`应用 ${this.customTransformers.length} 个自定义转换器`);
      // 这里可以实现自定义转换逻辑
    }

    // 添加自定义诊断
    result.diagnostics.push(...this.customDiagnostics);

    return result;
  }

  // 自定义语法检查
  async performCustomChecks(sourceFile: SourceFile): Promise<Diagnostic[]> {
    const diagnostics: Diagnostic[] = [];

    // 示例：检查是否使用了console.log
    this.visitNodeRecursively(sourceFile, (node) => {
      if (this.isConsoleLogCall(node)) {
        diagnostics.push({
          category: DiagnosticCategory.Warning,
          code: 9001,
          messageText: "Avoid using console.log in production code",
          file: sourceFile,
          start: node.pos,
          length: node.end - node.pos,
        });
      }
    });

    return diagnostics;
  }

  private isConsoleLogCall(node: Node): boolean {
    // 简化的检查逻辑
    return node.kind === SyntaxKind.CallExpression;
  }

  private visitNodeRecursively(
    node: Node,
    callback: (node: Node) => void
  ): void {
    callback(node);
    // 递归访问子节点的逻辑
  }
}

// 转换器工厂接口
interface TransformerFactory {
  (context: TransformationContext): Transformer;
}

interface Transformer {
  (sourceFile: SourceFile): SourceFile;
}

interface TransformationContext {
  getCompilerOptions(): CompilerOptions;
  startLexicalEnvironment(): void;
  endLexicalEnvironment(): void;
}
```

## 性能优化技巧

### 1. 编译性能监控

```typescript
// 编译性能监控器
class CompilerPerformanceMonitor {
  private startTime: number = 0;
  private phases: Map<string, number> = new Map();

  startPhase(phaseName: string): void {
    this.startTime = performance.now();
    console.log(`开始 ${phaseName} 阶段...`);
  }

  endPhase(phaseName: string): void {
    const duration = performance.now() - this.startTime;
    this.phases.set(phaseName, duration);
    console.log(`${phaseName} 阶段完成，耗时: ${duration.toFixed(2)}ms`);
  }

  getReport(): string {
    let report = "\n=== 编译性能报告 ===\n";
    let totalTime = 0;

    for (const [phase, duration] of this.phases) {
      report += `${phase}: ${duration.toFixed(2)}ms\n`;
      totalTime += duration;
    }

    report += `总计: ${totalTime.toFixed(2)}ms`;
    return report;
  }
}

// 使用性能监控的编译器
class PerformanceAwareCompiler extends TypeScriptProgramManager {
  private monitor = new CompilerPerformanceMonitor();

  async emit(targetSourceFile?: SourceFile): Promise<EmitResult> {
    this.monitor.startPhase("词法分析");
    // 词法分析逻辑
    this.monitor.endPhase("词法分析");

    this.monitor.startPhase("语法分析");
    // 语法分析逻辑
    this.monitor.endPhase("语法分析");

    this.monitor.startPhase("类型检查");
    const result = await super.emit(targetSourceFile);
    this.monitor.endPhase("类型检查");

    this.monitor.startPhase("代码生成");
    // 代码生成逻辑
    this.monitor.endPhase("代码生成");

    console.log(this.monitor.getReport());
    return result;
  }
}
```

### 2. 增量编译优化

```typescript
// 增量编译管理器
class IncrementalCompilationManager {
  private fileVersions = new Map<string, number>();
  private compilationCache = new Map<string, CompilationResult>();

  // 检查文件是否需要重新编译
  needsRecompilation(fileName: string, currentVersion: number): boolean {
    const lastVersion = this.fileVersions.get(fileName);
    return lastVersion === undefined || lastVersion < currentVersion;
  }

  // 缓存编译结果
  cacheResult(
    fileName: string,
    version: number,
    result: CompilationResult
  ): void {
    this.fileVersions.set(fileName, version);
    this.compilationCache.set(fileName, result);
  }

  // 获取缓存的编译结果
  getCachedResult(fileName: string): CompilationResult | undefined {
    return this.compilationCache.get(fileName);
  }

  // 清理过期缓存
  cleanupCache(): void {
    // 实现缓存清理逻辑
    console.log("清理编译缓存...");
  }
}

interface CompilationResult {
  diagnostics: Diagnostic[];
  outputFiles: OutputFile[];
  dependencies: string[];
}
```

## 学习资源

### 官方资源

- [TypeScript 编译器 API 文档](https://github.com/Microsoft/TypeScript/wiki/Using-the-Compiler-API)
- [TypeScript 编译器源码](https://github.com/microsoft/TypeScript)
- [TypeScript 语言规范](https://github.com/microsoft/TypeScript/blob/main/doc/spec-ARCHIVED.md)

### 深入学习

- [编译原理基础](https://en.wikipedia.org/wiki/Compiler)
- [抽象语法树(AST)详解](https://en.wikipedia.org/wiki/Abstract_syntax_tree)
- [类型系统理论](https://en.wikipedia.org/wiki/Type_system)
- [静态分析技术](https://en.wikipedia.org/wiki/Static_program_analysis)

### 相关工具

- [ts-morph](https://ts-morph.com/) - TypeScript 编译器 API 的高级封装
- [typescript-eslint](https://typescript-eslint.io/) - TypeScript 的 ESLint 支持
- [ts-node](https://typestrong.org/ts-node/) - 直接运行 TypeScript 代码
- [ttypescript](https://github.com/cevek/ttypescript) - 支持自定义转换器的 TypeScript

## 学习检查清单

### 基础理解 ✅

- [ ] 理解编译器的基本架构和工作流程
- [ ] 掌握词法分析的原理和实现
- [ ] 理解语法分析和 AST 构建过程
- [ ] 了解类型检查的基本机制
- [ ] 掌握代码生成的基本原理

### 深入掌握 ✅

- [ ] 能够阅读和理解 TypeScript 编译器源码
- [ ] 理解符号表和类型系统的实现
- [ ] 掌握诊断信息的生成和处理
- [ ] 了解增量编译和性能优化技术
- [ ] 能够扩展和定制编译器功能

### 实践应用 ✅

- [ ] 实现简化版的 TypeScript 编译器
- [ ] 开发自定义的代码转换器
- [ ] 构建类型检查工具
- [ ] 创建编译器性能分析工具
- [ ] 集成编译器到构建系统中

### 高级技能 ✅

- [ ] 理解编译器优化技术
- [ ] 掌握语言服务的实现原理
- [ ] 了解跨平台编译技术
- [ ] 能够贡献 TypeScript 编译器项目
- [ ] 设计和实现新的语言特性


**下一节**: [TypeScript 类型系统实现](./02-TypeScript类型系统实现.md)

**相关章节**:

- [编译性能优化](../03-性能优化与工程化/01-编译性能优化.md)
- [构建工具集成](../03-性能优化与工程化/03-构建工具集成.md)
- [代码质量与规范](../03-性能优化与工程化/04-代码质量与规范.md)
