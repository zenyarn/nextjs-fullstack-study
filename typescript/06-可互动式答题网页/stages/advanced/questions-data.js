/**
 * 高阶精进 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: 2025/8/19 11:57:07
 * 题目数量: 50
 */

window.ADVANCED_QUESTIONS_DATA = {
  "stage": "advanced",
  "title": "高级应用",
  "description": "TypeScript 高级应用与实战开发",
  "totalQuestions": 50,
  "questions": [
    {
      "id": 1,
      "title": "项目配置优化",
      "description": "以下哪个 tsconfig.json 配置可以启用最严格的类型检查？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "\"strict\": true"
        },
        {
          "id": "B",
          "text": "\"noImplicitAny\": true"
        },
        {
          "id": "C",
          "text": "\"strictNullChecks\": true"
        },
        {
          "id": "D",
          "text": "\"noImplicitReturns\": true"
        }
      ],
      "correctAnswer": "A",
      "explanation": "strict: true 会启用所有严格类型检查选项，包括 noImplicitAny、strictNullChecks 等。",
      "category": "项目配置",
      "difficulty": "高级",
      "hint": "strict 是一个总开关。"
    },
    {
      "id": 2,
      "title": "模块解析策略",
      "description": "TypeScript 的模块解析策略有哪些？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "Classic 和 Node"
        },
        {
          "id": "B",
          "text": "CommonJS 和 ES6"
        },
        {
          "id": "C",
          "text": "AMD 和 UMD"
        },
        {
          "id": "D",
          "text": "SystemJS 和 ES2020"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持两种模块解析策略：Classic（经典）和 Node（Node.js 风格）。",
      "category": "模块系统",
      "difficulty": "高级",
      "hint": "这是 TypeScript 编译器的解析策略。"
    },
    {
      "id": 3,
      "title": "声明文件编写",
      "description": "如何为第三方 JavaScript 库编写声明文件？",
      "code": "declare module 'my-library' {\n  export function doSomething(param: string): number;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 declare module 语法"
        },
        {
          "id": "B",
          "text": "使用 export default 语法"
        },
        {
          "id": "C",
          "text": "使用 import/export 语法"
        },
        {
          "id": "D",
          "text": "使用 namespace 语法"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用 declare module 可以为第三方库声明类型定义，让 TypeScript 能够理解库的 API。",
      "category": "声明文件",
      "difficulty": "高级",
      "hint": "declare 关键字用于声明类型。"
    },
    {
      "id": 4,
      "title": "全局类型扩展",
      "description": "如何扩展全局的 Window 接口？",
      "code": "declare global {\n  interface Window {\n    myCustomProperty: string;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 declare global 语法"
        },
        {
          "id": "B",
          "text": "直接修改 lib.dom.d.ts"
        },
        {
          "id": "C",
          "text": "使用 namespace Window"
        },
        {
          "id": "D",
          "text": "使用 module Window"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用 declare global 可以在模块中扩展全局类型，如 Window、Document 等。",
      "category": "全局类型",
      "difficulty": "高级",
      "hint": "全局类型扩展需要特殊语法。"
    },
    {
      "id": 5,
      "title": "条件类型应用",
      "description": "以下条件类型实现了什么功能？",
      "code": "type NonNullable<T> = T extends null | undefined ? never : T;",
      "options": [
        {
          "id": "A",
          "text": "移除类型中的 null 和 undefined"
        },
        {
          "id": "B",
          "text": "检查类型是否为 null"
        },
        {
          "id": "C",
          "text": "添加 null 检查"
        },
        {
          "id": "D",
          "text": "转换为可选类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "NonNullable 工具类型移除类型 T 中的 null 和 undefined，返回非空类型。",
      "category": "工具类型",
      "difficulty": "高级",
      "hint": "条件类型可以过滤类型。"
    },
    {
      "id": 6,
      "title": "映射类型高级应用",
      "description": "以下映射类型的作用是什么？",
      "code": "type Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]\n};",
      "options": [
        {
          "id": "A",
          "text": "为对象的每个属性生成对应的 getter 方法"
        },
        {
          "id": "B",
          "text": "获取对象的所有属性名"
        },
        {
          "id": "C",
          "text": "创建对象的副本"
        },
        {
          "id": "D",
          "text": "检查对象的属性类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个映射类型使用模板字面量类型和 key remapping 为对象的每个属性生成对应的 getter 方法。",
      "category": "映射类型",
      "difficulty": "高级",
      "hint": "注意 as 子句和模板字面量的使用。"
    },
    {
      "id": 7,
      "title": "装饰器应用",
      "description": "以下装饰器的作用是什么？",
      "code": "function Log(target: any, propertyName: string, descriptor: PropertyDescriptor) {\n  const method = descriptor.value;\n  descriptor.value = function(...args: any[]) {\n    console.log(`Calling ${propertyName} with`, args);\n    return method.apply(this, args);\n  };\n}",
      "options": [
        {
          "id": "A",
          "text": "记录方法调用的日志"
        },
        {
          "id": "B",
          "text": "验证方法参数"
        },
        {
          "id": "C",
          "text": "缓存方法结果"
        },
        {
          "id": "D",
          "text": "异步化方法调用"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个方法装饰器在原方法执行前记录调用日志，包括方法名和参数。",
      "category": "装饰器",
      "difficulty": "高级",
      "hint": "装饰器可以包装原有功能。"
    },
    {
      "id": 8,
      "title": "元数据反射",
      "description": "reflect-metadata 库的主要用途是什么？",
      "code": "import 'reflect-metadata';\n\nReflect.defineMetadata('custom', 'value', target, propertyKey);",
      "options": [
        {
          "id": "A",
          "text": "在运行时存储和获取类型元数据"
        },
        {
          "id": "B",
          "text": "提供类型检查功能"
        },
        {
          "id": "C",
          "text": "实现代码混淆"
        },
        {
          "id": "D",
          "text": "优化编译性能"
        }
      ],
      "correctAnswer": "A",
      "explanation": "reflect-metadata 允许在运行时存储和获取关于类、方法、属性的元数据信息。",
      "category": "元编程",
      "difficulty": "高级",
      "hint": "元数据是关于数据的数据。"
    },
    {
      "id": 9,
      "title": "依赖注入实现",
      "description": "TypeScript 中如何实现简单的依赖注入？",
      "code": "@Injectable()\nclass UserService {\n  constructor(@Inject('UserRepository') private repo: UserRepository) {}\n}",
      "options": [
        {
          "id": "A",
          "text": "使用装饰器和元数据反射"
        },
        {
          "id": "B",
          "text": "使用工厂函数"
        },
        {
          "id": "C",
          "text": "使用单例模式"
        },
        {
          "id": "D",
          "text": "使用模块导入"
        }
      ],
      "correctAnswer": "A",
      "explanation": "依赖注入通常通过装饰器标记依赖关系，结合元数据反射在运行时解析和注入依赖。",
      "category": "设计模式",
      "difficulty": "高级",
      "hint": "DI 需要运行时信息。"
    },
    {
      "id": 10,
      "title": "类型守卫高级应用",
      "description": "以下类型守卫的作用是什么？",
      "code": "function isPromise<T>(obj: any): obj is Promise<T> {\n  return obj && typeof obj.then === 'function';\n}",
      "options": [
        {
          "id": "A",
          "text": "检查对象是否为 Promise 类型"
        },
        {
          "id": "B",
          "text": "创建 Promise 对象"
        },
        {
          "id": "C",
          "text": "等待 Promise 完成"
        },
        {
          "id": "D",
          "text": "取消 Promise 执行"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个类型守卫通过检查 then 方法的存在来判断对象是否为 Promise，并提供类型缩窄。",
      "category": "类型守卫",
      "difficulty": "高级",
      "hint": "类型守卫提供运行时类型检查。"
    },
    {
      "id": 11,
      "title": "模块增强",
      "description": "如何增强现有模块的类型定义？",
      "code": "declare module 'express' {\n  interface Request {\n    user?: User;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 declare module 语法"
        },
        {
          "id": "B",
          "text": "直接修改源码"
        },
        {
          "id": "C",
          "text": "创建新的模块"
        },
        {
          "id": "D",
          "text": "使用继承"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用 declare module 可以增强现有模块的类型定义，为其添加新的属性或方法。",
      "category": "模块增强",
      "difficulty": "高级",
      "hint": "模块增强不修改原始代码。"
    },
    {
      "id": 12,
      "title": "高阶组件类型",
      "description": "React 中如何为高阶组件定义类型？",
      "code": "function withLoading<P extends object>(Component: React.ComponentType<P>) {\n  return (props: P & { loading: boolean }) => {\n    // HOC logic\n  };\n}",
      "options": [
        {
          "id": "A",
          "text": "使用泛型约束和交叉类型"
        },
        {
          "id": "B",
          "text": "使用 any 类型"
        },
        {
          "id": "C",
          "text": "使用联合类型"
        },
        {
          "id": "D",
          "text": "使用接口继承"
        }
      ],
      "correctAnswer": "A",
      "explanation": "HOC 类型定义使用泛型约束确保组件 props 类型，并通过交叉类型添加额外属性。",
      "category": "React 类型",
      "difficulty": "高级",
      "hint": "HOC 需要保持原组件的类型信息。"
    },
    {
      "id": 13,
      "title": "异步类型处理",
      "description": "如何正确处理异步函数的返回类型？",
      "code": "async function fetchData(): Promise<User[]> {\n  const response = await fetch('/api/users');\n  return response.json();\n}",
      "options": [
        {
          "id": "A",
          "text": "明确指定 Promise 的泛型类型"
        },
        {
          "id": "B",
          "text": "使用 any 类型"
        },
        {
          "id": "C",
          "text": "不指定返回类型"
        },
        {
          "id": "D",
          "text": "使用 unknown 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "异步函数应该明确指定 Promise 的泛型类型，确保调用者知道异步操作的结果类型。",
      "category": "异步编程",
      "difficulty": "高级",
      "hint": "异步函数总是返回 Promise。"
    },
    {
      "id": 14,
      "title": "错误处理类型",
      "description": "TypeScript 中如何优雅地处理错误类型？",
      "code": "type Result<T, E = Error> = { success: true; data: T } | { success: false; error: E };",
      "options": [
        {
          "id": "A",
          "text": "使用 Result 类型模式"
        },
        {
          "id": "B",
          "text": "使用 try-catch"
        },
        {
          "id": "C",
          "text": "使用 Promise.catch"
        },
        {
          "id": "D",
          "text": "忽略错误"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Result 类型模式通过联合类型明确表示操作的成功或失败状态，提供类型安全的错误处理。",
      "category": "错误处理",
      "difficulty": "高级",
      "hint": "函数式编程中的错误处理模式。"
    },
    {
      "id": 15,
      "title": "性能优化",
      "description": "TypeScript 编译性能优化的方法有哪些？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "使用项目引用、增量编译、跳过库检查"
        },
        {
          "id": "B",
          "text": "减少类型注解"
        },
        {
          "id": "C",
          "text": "使用 any 类型"
        },
        {
          "id": "D",
          "text": "删除接口定义"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 性能优化包括使用项目引用、启用增量编译、跳过库文件检查等策略。",
      "category": "性能优化",
      "difficulty": "高级",
      "hint": "编译器提供了多种优化选项。"
    },
    {
      "id": 16,
      "title": "类型体操实战",
      "description": "以下类型实现了什么功能？",
      "code": "type DeepReadonly<T> = {\n  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]\n};",
      "options": [
        {
          "id": "A",
          "text": "递归地将对象的所有属性设为只读"
        },
        {
          "id": "B",
          "text": "检查对象是否只读"
        },
        {
          "id": "C",
          "text": "创建对象的浅拷贝"
        },
        {
          "id": "D",
          "text": "获取对象的属性名"
        }
      ],
      "correctAnswer": "A",
      "explanation": "DeepReadonly 递归地将对象及其嵌套对象的所有属性都设置为只读，实现深度只读。",
      "category": "类型编程",
      "difficulty": "高级",
      "hint": "递归类型可以处理嵌套结构。"
    },
    {
      "id": 17,
      "title": "构建工具集成",
      "description": "TypeScript 与 Webpack 集成时，推荐使用哪个 loader？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "ts-loader 或 babel-loader"
        },
        {
          "id": "B",
          "text": "css-loader"
        },
        {
          "id": "C",
          "text": "file-loader"
        },
        {
          "id": "D",
          "text": "html-loader"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 与 Webpack 集成主要使用 ts-loader 或配置了 @babel/preset-typescript 的 babel-loader。",
      "category": "构建工具",
      "difficulty": "高级",
      "hint": "需要专门的 loader 处理 TypeScript 文件。"
    },
    {
      "id": 18,
      "title": "测试类型定义",
      "description": "如何测试 TypeScript 类型定义的正确性？",
      "code": "// @ts-expect-error\nconst invalid: string = 123;",
      "options": [
        {
          "id": "A",
          "text": "使用 @ts-expect-error 和类型断言"
        },
        {
          "id": "B",
          "text": "使用单元测试"
        },
        {
          "id": "C",
          "text": "使用集成测试"
        },
        {
          "id": "D",
          "text": "使用性能测试"
        }
      ],
      "correctAnswer": "A",
      "explanation": "可以使用 @ts-expect-error 注释来测试类型错误，使用类型断言来验证类型推断的正确性。",
      "category": "测试",
      "difficulty": "高级",
      "hint": "TypeScript 提供了特殊的注释来测试类型。"
    },
    {
      "id": 19,
      "title": "代码生成",
      "description": "TypeScript 编译器 API 的主要用途是什么？",
      "code": "import * as ts from 'typescript';",
      "options": [
        {
          "id": "A",
          "text": "程序化地分析和转换 TypeScript 代码"
        },
        {
          "id": "B",
          "text": "运行 TypeScript 代码"
        },
        {
          "id": "C",
          "text": "调试 TypeScript 代码"
        },
        {
          "id": "D",
          "text": "压缩 TypeScript 代码"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 编译器 API 允许程序化地解析、分析和转换 TypeScript 代码，用于代码生成工具。",
      "category": "编译器 API",
      "difficulty": "高级",
      "hint": "编译器 API 提供了编程接口。"
    },
    {
      "id": 20,
      "title": "微前端类型共享",
      "description": "微前端架构中如何共享 TypeScript 类型定义？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "通过 npm 包发布共享类型"
        },
        {
          "id": "B",
          "text": "复制粘贴类型定义"
        },
        {
          "id": "C",
          "text": "使用全局变量"
        },
        {
          "id": "D",
          "text": "不共享类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "微前端架构中通常通过发布独立的 npm 包来共享类型定义，确保类型的一致性和版本管理。",
      "category": "架构设计",
      "difficulty": "高级",
      "hint": "类型共享需要版本管理。"
    },
    {
      "id": 21,
      "title": "GraphQL 类型生成",
      "description": "如何从 GraphQL schema 生成 TypeScript 类型？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "使用 graphql-code-generator"
        },
        {
          "id": "B",
          "text": "手动编写类型"
        },
        {
          "id": "C",
          "text": "使用 any 类型"
        },
        {
          "id": "D",
          "text": "不使用类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "graphql-code-generator 可以从 GraphQL schema 自动生成对应的 TypeScript 类型定义。",
      "category": "代码生成",
      "difficulty": "高级",
      "hint": "自动化工具可以减少手动工作。"
    },
    {
      "id": 22,
      "title": "状态管理类型",
      "description": "Redux Toolkit 中如何正确定义 state 类型？",
      "code": "const store = configureStore({\n  reducer: rootReducer\n});\ntype RootState = ReturnType<typeof store.getState>;",
      "options": [
        {
          "id": "A",
          "text": "使用 ReturnType 工具类型"
        },
        {
          "id": "B",
          "text": "手动定义接口"
        },
        {
          "id": "C",
          "text": "使用 any 类型"
        },
        {
          "id": "D",
          "text": "不定义类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用 ReturnType 工具类型可以从 store.getState 方法推断出准确的 RootState 类型。",
      "category": "状态管理",
      "difficulty": "高级",
      "hint": "工具类型可以从函数推断类型。"
    },
    {
      "id": 23,
      "title": "API 客户端类型",
      "description": "如何为 REST API 客户端定义类型安全的接口？",
      "code": "interface ApiClient {\n  get<T>(url: string): Promise<T>;\n  post<T, U>(url: string, data: U): Promise<T>;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用泛型接口定义通用方法"
        },
        {
          "id": "B",
          "text": "为每个 API 定义单独方法"
        },
        {
          "id": "C",
          "text": "使用 any 类型"
        },
        {
          "id": "D",
          "text": "不使用类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用泛型接口可以定义类型安全的 API 客户端，保持方法的通用性同时提供类型检查。",
      "category": "API 设计",
      "difficulty": "高级",
      "hint": "泛型提供了灵活性和类型安全。"
    },
    {
      "id": 24,
      "title": "数据库 ORM 类型",
      "description": "TypeORM 中如何定义实体关系的类型？",
      "code": "@Entity()\nclass User {\n  @OneToMany(() => Post, post => post.author)\n  posts: Post[];\n}",
      "options": [
        {
          "id": "A",
          "text": "使用装饰器和类型注解"
        },
        {
          "id": "B",
          "text": "使用接口定义"
        },
        {
          "id": "C",
          "text": "使用枚举类型"
        },
        {
          "id": "D",
          "text": "使用联合类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeORM 使用装饰器定义实体关系，结合 TypeScript 的类型注解提供类型安全的数据库操作。",
      "category": "ORM",
      "difficulty": "高级",
      "hint": "ORM 框架通常使用装饰器。"
    },
    {
      "id": 25,
      "title": "函数重载高级应用",
      "description": "以下函数重载的设计目的是什么？",
      "code": "function createElement(tag: 'div'): HTMLDivElement;\nfunction createElement(tag: 'span'): HTMLSpanElement;\nfunction createElement(tag: string): HTMLElement;",
      "options": [
        {
          "id": "A",
          "text": "根据参数类型返回更精确的类型"
        },
        {
          "id": "B",
          "text": "提供多种调用方式"
        },
        {
          "id": "C",
          "text": "实现函数多态"
        },
        {
          "id": "D",
          "text": "优化性能"
        }
      ],
      "correctAnswer": "A",
      "explanation": "函数重载可以根据不同的参数类型返回更精确的返回类型，提供更好的类型推断。",
      "category": "函数重载",
      "difficulty": "高级",
      "hint": "重载可以提供更精确的类型信息。"
    },
    {
      "id": 26,
      "title": "类型安全的事件系统",
      "description": "如何实现类型安全的事件发布订阅系统？",
      "code": "interface EventMap {\n  'user:login': { userId: string };\n  'user:logout': { userId: string };\n}\n\nclass EventEmitter<T extends Record<string, any>> {\n  on<K extends keyof T>(event: K, handler: (data: T[K]) => void): void;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用映射类型和泛型约束"
        },
        {
          "id": "B",
          "text": "使用字符串字面量"
        },
        {
          "id": "C",
          "text": "使用枚举类型"
        },
        {
          "id": "D",
          "text": "使用 any 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "通过映射类型定义事件映射，使用泛型约束确保事件名和数据类型的对应关系。",
      "category": "事件系统",
      "difficulty": "高级",
      "hint": "类型安全需要约束事件和数据的关系。"
    },
    {
      "id": 27,
      "title": "插件系统设计",
      "description": "如何设计类型安全的插件系统？",
      "code": "interface Plugin<T = any> {\n  name: string;\n  install(app: T): void;\n}\n\nclass PluginManager<T> {\n  use(plugin: Plugin<T>): this;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用泛型接口和约束"
        },
        {
          "id": "B",
          "text": "使用继承"
        },
        {
          "id": "C",
          "text": "使用混入"
        },
        {
          "id": "D",
          "text": "使用装饰器"
        }
      ],
      "correctAnswer": "A",
      "explanation": "插件系统通过泛型接口定义插件契约，使用泛型约束确保插件与宿主应用的类型兼容性。",
      "category": "架构设计",
      "difficulty": "高级",
      "hint": "插件需要与宿主应用类型兼容。"
    },
    {
      "id": 28,
      "title": "中间件类型定义",
      "description": "Express 中间件的正确类型定义是什么？",
      "code": "type Middleware = (req: Request, res: Response, next: NextFunction) => void;",
      "options": [
        {
          "id": "A",
          "text": "接收 Request、Response 和 NextFunction 参数"
        },
        {
          "id": "B",
          "text": "只接收 Request 参数"
        },
        {
          "id": "C",
          "text": "返回 Promise"
        },
        {
          "id": "D",
          "text": "不需要参数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Express 中间件函数接收 Request、Response 和 NextFunction 三个参数，用于处理请求和控制流程。",
      "category": "中间件",
      "difficulty": "高级",
      "hint": "中间件需要控制请求流程。"
    },
    {
      "id": 29,
      "title": "类型安全的配置系统",
      "description": "如何实现类型安全的应用配置系统？",
      "code": "interface Config {\n  database: {\n    host: string;\n    port: number;\n  };\n  api: {\n    timeout: number;\n  };\n}\n\nfunction getConfig<K extends keyof Config>(key: K): Config[K];",
      "options": [
        {
          "id": "A",
          "text": "使用嵌套接口和键约束"
        },
        {
          "id": "B",
          "text": "使用字符串索引"
        },
        {
          "id": "C",
          "text": "使用 Map 结构"
        },
        {
          "id": "D",
          "text": "使用 JSON 对象"
        }
      ],
      "correctAnswer": "A",
      "explanation": "通过嵌套接口定义配置结构，使用键约束确保配置访问的类型安全性。",
      "category": "配置管理",
      "difficulty": "高级",
      "hint": "配置系统需要结构化的类型定义。"
    },
    {
      "id": 30,
      "title": "性能监控类型",
      "description": "如何为性能监控系统定义类型？",
      "code": "interface PerformanceMetric {\n  name: string;\n  value: number;\n  timestamp: Date;\n  tags?: Record<string, string>;\n}",
      "options": [
        {
          "id": "A",
          "text": "定义指标接口包含名称、值、时间戳等"
        },
        {
          "id": "B",
          "text": "使用数字数组"
        },
        {
          "id": "C",
          "text": "使用字符串记录"
        },
        {
          "id": "D",
          "text": "不定义类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "性能监控系统需要定义包含指标名称、数值、时间戳和可选标签的结构化接口。",
      "category": "监控系统",
      "difficulty": "高级",
      "hint": "监控数据需要结构化存储。"
    },
    {
      "id": 31,
      "title": "缓存系统类型",
      "description": "如何为缓存系统定义类型安全的接口？",
      "code": "interface Cache {\n  get<T>(key: string): Promise<T | null>;\n  set<T>(key: string, value: T, ttl?: number): Promise<void>;\n  del(key: string): Promise<boolean>;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用泛型方法确保值类型一致性"
        },
        {
          "id": "B",
          "text": "使用 any 类型"
        },
        {
          "id": "C",
          "text": "使用字符串类型"
        },
        {
          "id": "D",
          "text": "使用 unknown 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "缓存接口使用泛型方法确保存储和获取的值类型一致性，提供类型安全的缓存操作。",
      "category": "缓存系统",
      "difficulty": "高级",
      "hint": "缓存需要保持类型一致性。"
    },
    {
      "id": 32,
      "title": "队列系统类型",
      "description": "消息队列系统的类型定义应该包含什么？",
      "code": "interface MessageQueue<T> {\n  publish(topic: string, message: T): Promise<void>;\n  subscribe(topic: string, handler: (message: T) => void): void;\n}",
      "options": [
        {
          "id": "A",
          "text": "泛型消息类型和主题订阅机制"
        },
        {
          "id": "B",
          "text": "只需要字符串类型"
        },
        {
          "id": "C",
          "text": "使用 Buffer 类型"
        },
        {
          "id": "D",
          "text": "不需要类型定义"
        }
      ],
      "correctAnswer": "A",
      "explanation": "消息队列系统需要泛型消息类型确保消息的类型安全，以及主题订阅机制的类型定义。",
      "category": "消息队列",
      "difficulty": "高级",
      "hint": "消息队列需要类型安全的消息传递。"
    },
    {
      "id": 33,
      "title": "微服务通信类型",
      "description": "微服务间通信如何保证类型安全？",
      "code": "interface ServiceContract {\n  getUserById(id: string): Promise<User>;\n  createUser(data: CreateUserDto): Promise<User>;\n}",
      "options": [
        {
          "id": "A",
          "text": "定义服务契约接口"
        },
        {
          "id": "B",
          "text": "使用 HTTP 状态码"
        },
        {
          "id": "C",
          "text": "使用 JSON Schema"
        },
        {
          "id": "D",
          "text": "不保证类型安全"
        }
      ],
      "correctAnswer": "A",
      "explanation": "通过定义服务契约接口，可以在编译时确保微服务间通信的类型安全性。",
      "category": "微服务",
      "difficulty": "高级",
      "hint": "服务契约定义了通信接口。"
    },
    {
      "id": 34,
      "title": "实时通信类型",
      "description": "WebSocket 实时通信如何定义类型？",
      "code": "interface SocketEvents {\n  'message': { content: string; userId: string };\n  'user-joined': { userId: string; username: string };\n  'user-left': { userId: string };\n}",
      "options": [
        {
          "id": "A",
          "text": "定义事件映射接口"
        },
        {
          "id": "B",
          "text": "使用字符串类型"
        },
        {
          "id": "C",
          "text": "使用 any 类型"
        },
        {
          "id": "D",
          "text": "不定义类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "通过定义事件映射接口，可以为 WebSocket 通信提供类型安全的事件处理。",
      "category": "实时通信",
      "difficulty": "高级",
      "hint": "实时通信需要事件类型定义。"
    },
    {
      "id": 35,
      "title": "数据验证类型",
      "description": "如何结合 TypeScript 和运行时验证？",
      "code": "import { z } from 'zod';\n\nconst UserSchema = z.object({\n  id: z.string(),\n  email: z.string().email()\n});\n\ntype User = z.infer<typeof UserSchema>;",
      "options": [
        {
          "id": "A",
          "text": "使用 schema 库推断类型"
        },
        {
          "id": "B",
          "text": "手动编写验证函数"
        },
        {
          "id": "C",
          "text": "使用 JSON Schema"
        },
        {
          "id": "D",
          "text": "不进行验证"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用 Zod 等 schema 库可以定义验证规则并推断出对应的 TypeScript 类型，实现类型和验证的统一。",
      "category": "数据验证",
      "difficulty": "高级",
      "hint": "Schema 库可以同时提供类型和验证。"
    },
    {
      "id": 36,
      "title": "国际化类型",
      "description": "如何为国际化系统定义类型安全的翻译？",
      "code": "interface Translations {\n  'common.save': string;\n  'user.profile.title': string;\n  'error.validation.required': (field: string) => string;\n}\n\nfunction t<K extends keyof Translations>(key: K, ...args: Parameters<Translations[K]>): string;",
      "options": [
        {
          "id": "A",
          "text": "使用键约束和参数类型推断"
        },
        {
          "id": "B",
          "text": "使用字符串索引"
        },
        {
          "id": "C",
          "text": "使用枚举类型"
        },
        {
          "id": "D",
          "text": "使用 Map 结构"
        }
      ],
      "correctAnswer": "A",
      "explanation": "通过键约束确保翻译键的存在性，使用参数类型推断确保翻译函数参数的正确性。",
      "category": "国际化",
      "difficulty": "高级",
      "hint": "国际化需要键和参数的类型安全。"
    },
    {
      "id": 37,
      "title": "权限系统类型",
      "description": "如何设计类型安全的权限控制系统？",
      "code": "type Permission = 'read' | 'write' | 'delete';\ntype Resource = 'user' | 'post' | 'comment';\n\ninterface AccessControl {\n  hasPermission(permission: Permission, resource: Resource): boolean;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用字面量类型定义权限和资源"
        },
        {
          "id": "B",
          "text": "使用字符串类型"
        },
        {
          "id": "C",
          "text": "使用数字枚举"
        },
        {
          "id": "D",
          "text": "使用 boolean 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "使用字面量类型可以精确定义权限和资源的可选值，提供编译时的权限检查。",
      "category": "权限系统",
      "difficulty": "高级",
      "hint": "权限系统需要精确的类型定义。"
    },
    {
      "id": 38,
      "title": "日志系统类型",
      "description": "结构化日志系统的类型定义应该包含什么？",
      "code": "interface LogEntry {\n  level: 'debug' | 'info' | 'warn' | 'error';\n  message: string;\n  timestamp: Date;\n  context?: Record<string, any>;\n  error?: Error;\n}",
      "options": [
        {
          "id": "A",
          "text": "日志级别、消息、时间戳和上下文信息"
        },
        {
          "id": "B",
          "text": "只需要消息内容"
        },
        {
          "id": "C",
          "text": "只需要时间戳"
        },
        {
          "id": "D",
          "text": "使用字符串数组"
        }
      ],
      "correctAnswer": "A",
      "explanation": "结构化日志需要包含日志级别、消息内容、时间戳和可选的上下文信息，便于日志分析和查询。",
      "category": "日志系统",
      "difficulty": "高级",
      "hint": "结构化日志需要多维度信息。"
    },
    {
      "id": 39,
      "title": "工作流引擎类型",
      "description": "工作流引擎的状态机如何定义类型？",
      "code": "interface WorkflowState<T extends string> {\n  current: T;\n  transitions: Record<T, T[]>;\n  canTransition(from: T, to: T): boolean;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用泛型约束定义状态和转换"
        },
        {
          "id": "B",
          "text": "使用枚举类型"
        },
        {
          "id": "C",
          "text": "使用字符串类型"
        },
        {
          "id": "D",
          "text": "使用数字类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "工作流状态机使用泛型约束可以灵活定义不同的状态类型，同时保持类型安全的状态转换。",
      "category": "工作流",
      "difficulty": "高级",
      "hint": "状态机需要类型安全的状态转换。"
    },
    {
      "id": 40,
      "title": "分布式锁类型",
      "description": "分布式锁系统的接口应该如何设计？",
      "code": "interface DistributedLock {\n  acquire(key: string, ttl: number): Promise<LockHandle | null>;\n  release(handle: LockHandle): Promise<boolean>;\n}\n\ninterface LockHandle {\n  key: string;\n  token: string;\n  expiresAt: Date;\n}",
      "options": [
        {
          "id": "A",
          "text": "定义锁句柄和获取释放方法"
        },
        {
          "id": "B",
          "text": "使用字符串标识"
        },
        {
          "id": "C",
          "text": "使用数字 ID"
        },
        {
          "id": "D",
          "text": "不需要接口"
        }
      ],
      "correctAnswer": "A",
      "explanation": "分布式锁需要定义锁句柄来标识锁的状态，以及获取和释放锁的异步方法。",
      "category": "分布式系统",
      "difficulty": "高级",
      "hint": "分布式锁需要句柄管理。"
    },
    {
      "id": 41,
      "title": "数据流处理类型",
      "description": "流处理系统的类型定义重点是什么？",
      "code": "interface Stream<T> {\n  map<U>(fn: (item: T) => U): Stream<U>;\n  filter(predicate: (item: T) => boolean): Stream<T>;\n  collect(): Promise<T[]>;\n}",
      "options": [
        {
          "id": "A",
          "text": "泛型数据类型和链式操作"
        },
        {
          "id": "B",
          "text": "只需要数组类型"
        },
        {
          "id": "C",
          "text": "使用 Iterator 接口"
        },
        {
          "id": "D",
          "text": "使用 Promise 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "流处理系统需要泛型数据类型确保类型安全，以及支持链式操作的方法定义。",
      "category": "数据流",
      "difficulty": "高级",
      "hint": "流处理强调链式操作和类型转换。"
    },
    {
      "id": 42,
      "title": "服务发现类型",
      "description": "服务发现系统的类型定义应该包含什么？",
      "code": "interface ServiceRegistry {\n  register(service: ServiceInfo): Promise<void>;\n  discover(serviceName: string): Promise<ServiceInfo[]>;\n  health(serviceId: string): Promise<HealthStatus>;\n}\n\ninterface ServiceInfo {\n  id: string;\n  name: string;\n  host: string;\n  port: number;\n  metadata?: Record<string, string>;\n}",
      "options": [
        {
          "id": "A",
          "text": "服务信息、注册发现和健康检查"
        },
        {
          "id": "B",
          "text": "只需要服务名称"
        },
        {
          "id": "C",
          "text": "只需要 IP 地址"
        },
        {
          "id": "D",
          "text": "使用字符串数组"
        }
      ],
      "correctAnswer": "A",
      "explanation": "服务发现系统需要完整的服务信息定义，包括注册发现机制和健康检查接口。",
      "category": "服务发现",
      "difficulty": "高级",
      "hint": "服务发现需要完整的服务元信息。"
    },
    {
      "id": 43,
      "title": "配置中心类型",
      "description": "配置中心的动态配置如何定义类型？",
      "code": "interface ConfigCenter {\n  get<T>(key: string, defaultValue?: T): Promise<T>;\n  watch<T>(key: string, callback: (value: T) => void): () => void;\n  set<T>(key: string, value: T): Promise<void>;\n}",
      "options": [
        {
          "id": "A",
          "text": "泛型配置值和监听机制"
        },
        {
          "id": "B",
          "text": "使用 JSON 对象"
        },
        {
          "id": "C",
          "text": "使用字符串类型"
        },
        {
          "id": "D",
          "text": "使用 Map 结构"
        }
      ],
      "correctAnswer": "A",
      "explanation": "配置中心需要泛型支持不同类型的配置值，以及监听配置变化的机制。",
      "category": "配置中心",
      "difficulty": "高级",
      "hint": "配置中心需要支持动态更新。"
    },
    {
      "id": 44,
      "title": "熔断器类型",
      "description": "熔断器模式的状态如何定义？",
      "code": "type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';\n\ninterface CircuitBreaker {\n  execute<T>(fn: () => Promise<T>): Promise<T>;\n  getState(): CircuitState;\n  reset(): void;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用字面量类型定义三种状态"
        },
        {
          "id": "B",
          "text": "使用 boolean 类型"
        },
        {
          "id": "C",
          "text": "使用数字枚举"
        },
        {
          "id": "D",
          "text": "使用字符串类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "熔断器有三种明确的状态：关闭、打开和半开，使用字面量类型可以精确表示这些状态。",
      "category": "熔断器",
      "difficulty": "高级",
      "hint": "熔断器有固定的状态转换。"
    },
    {
      "id": 45,
      "title": "限流器类型",
      "description": "限流器的接口设计重点是什么？",
      "code": "interface RateLimiter {\n  isAllowed(key: string): Promise<boolean>;\n  consume(key: string, tokens?: number): Promise<RateLimitResult>;\n}\n\ninterface RateLimitResult {\n  allowed: boolean;\n  remaining: number;\n  resetTime: Date;\n}",
      "options": [
        {
          "id": "A",
          "text": "检查允许状态和消费令牌"
        },
        {
          "id": "B",
          "text": "只需要计数功能"
        },
        {
          "id": "C",
          "text": "使用时间戳"
        },
        {
          "id": "D",
          "text": "使用 boolean 返回"
        }
      ],
      "correctAnswer": "A",
      "explanation": "限流器需要检查请求是否被允许，消费令牌，并返回详细的限流状态信息。",
      "category": "限流器",
      "difficulty": "高级",
      "hint": "限流器需要详细的状态信息。"
    },
    {
      "id": 46,
      "title": "监控告警类型",
      "description": "监控告警系统的规则如何定义？",
      "code": "interface AlertRule {\n  id: string;\n  name: string;\n  condition: (metric: MetricValue) => boolean;\n  severity: 'low' | 'medium' | 'high' | 'critical';\n  actions: AlertAction[];\n}\n\ninterface AlertAction {\n  type: 'email' | 'sms' | 'webhook';\n  config: Record<string, any>;\n}",
      "options": [
        {
          "id": "A",
          "text": "规则条件、严重级别和告警动作"
        },
        {
          "id": "B",
          "text": "只需要阈值设置"
        },
        {
          "id": "C",
          "text": "使用字符串描述"
        },
        {
          "id": "D",
          "text": "使用数字比较"
        }
      ],
      "correctAnswer": "A",
      "explanation": "告警规则需要定义触发条件、严重级别和对应的告警动作，形成完整的告警处理流程。",
      "category": "监控告警",
      "difficulty": "高级",
      "hint": "告警系统需要完整的规则定义。"
    },
    {
      "id": 47,
      "title": "数据同步类型",
      "description": "数据同步系统的事件如何定义？",
      "code": "interface SyncEvent<T> {\n  type: 'create' | 'update' | 'delete';\n  entity: string;\n  data: T;\n  timestamp: Date;\n  source: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "事件类型、实体数据和元信息"
        },
        {
          "id": "B",
          "text": "只需要数据内容"
        },
        {
          "id": "C",
          "text": "使用字符串标识"
        },
        {
          "id": "D",
          "text": "使用数字 ID"
        }
      ],
      "correctAnswer": "A",
      "explanation": "数据同步事件需要包含操作类型、实体数据和时间戳等元信息，便于同步处理和冲突解决。",
      "category": "数据同步",
      "difficulty": "高级",
      "hint": "同步事件需要完整的上下文信息。"
    },
    {
      "id": 48,
      "title": "分布式事务类型",
      "description": "分布式事务的状态如何管理？",
      "code": "type TransactionState = 'PENDING' | 'COMMITTED' | 'ABORTED';\n\ninterface DistributedTransaction {\n  id: string;\n  state: TransactionState;\n  participants: string[];\n  commit(): Promise<void>;\n  abort(): Promise<void>;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用状态枚举和参与者列表"
        },
        {
          "id": "B",
          "text": "使用 boolean 标识"
        },
        {
          "id": "C",
          "text": "使用数字状态码"
        },
        {
          "id": "D",
          "text": "不需要状态管理"
        }
      ],
      "correctAnswer": "A",
      "explanation": "分布式事务需要明确的状态管理和参与者跟踪，确保事务的一致性和可靠性。",
      "category": "分布式事务",
      "difficulty": "高级",
      "hint": "分布式事务需要协调多个参与者。"
    },
    {
      "id": 49,
      "title": "云原生应用类型",
      "description": "Kubernetes 应用的配置类型应该如何定义？",
      "code": "interface K8sDeployment {\n  apiVersion: string;\n  kind: 'Deployment';\n  metadata: {\n    name: string;\n    namespace?: string;\n    labels?: Record<string, string>;\n  };\n  spec: DeploymentSpec;\n}",
      "options": [
        {
          "id": "A",
          "text": "遵循 Kubernetes API 规范定义"
        },
        {
          "id": "B",
          "text": "使用自定义格式"
        },
        {
          "id": "C",
          "text": "使用 JSON 对象"
        },
        {
          "id": "D",
          "text": "使用字符串配置"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Kubernetes 应用配置应该遵循官方 API 规范，确保与集群的兼容性和标准化。",
      "category": "云原生",
      "difficulty": "高级",
      "hint": "云原生应用需要遵循平台规范。"
    },
    {
      "id": 50,
      "title": "TypeScript 高级应用最佳实践",
      "description": "TypeScript 在大型项目中的最佳实践是什么？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "严格类型检查、模块化设计、性能优化、团队协作规范"
        },
        {
          "id": "B",
          "text": "使用 any 类型提高开发速度"
        },
        {
          "id": "C",
          "text": "避免使用泛型"
        },
        {
          "id": "D",
          "text": "不使用接口定义"
        }
      ],
      "correctAnswer": "A",
      "explanation": "大型 TypeScript 项目需要严格的类型检查、良好的模块化设计、性能优化和团队协作规范。",
      "category": "最佳实践",
      "difficulty": "高级",
      "hint": "大型项目需要全方位的最佳实践。"
    }
  ]
};

// 提供一个全局访问函数
window.getAdvancedQuestionsData = function() {
  return window.ADVANCED_QUESTIONS_DATA;
};

console.log('高阶精进 questions data loaded:', window.ADVANCED_QUESTIONS_DATA.questions.length, 'questions');
