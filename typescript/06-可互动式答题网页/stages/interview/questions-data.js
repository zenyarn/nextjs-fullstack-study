/**
 * 面试高频 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: 2025/8/19 11:57:07
 * 题目数量: 50
 */

window.INTERVIEW_QUESTIONS_DATA = {
  "stage": "interview",
  "title": "面试题库",
  "description": "TypeScript 面试常见问题与解答",
  "totalQuestions": 50,
  "questions": [
    {
      "id": 1,
      "title": "什么是 TypeScript 的类型推断？",
      "description": "请选择对 TypeScript 类型推断最准确的描述。",
      "code": "let x = 3;\nlet y = [0, 1, null];",
      "options": [
        {
          "id": "A",
          "text": "TypeScript 无法进行类型推断"
        },
        {
          "id": "B",
          "text": "TypeScript 可以根据初始值自动推断变量类型"
        },
        {
          "id": "C",
          "text": "类型推断只适用于基本类型"
        },
        {
          "id": "D",
          "text": "类型推断会降低代码性能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "TypeScript 具有强大的类型推断能力，可以根据变量的初始值、函数的返回值等自动推断出类型。在上面的例子中，x 被推断为 number 类型，y 被推断为 (number | null)[] 类型。",
      "category": "类型系统",
      "difficulty": "medium",
      "tags": [
        "类型推断",
        "面试常考"
      ]
    },
    {
      "id": 2,
      "title": "interface 和 type 的区别是什么？",
      "description": "请选择 interface 和 type 的主要区别。",
      "code": "interface User {\n  name: string;\n}\n\ntype UserType = {\n  name: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "interface 可以扩展，type 不能"
        },
        {
          "id": "B",
          "text": "interface 支持声明合并，type 不支持"
        },
        {
          "id": "C",
          "text": "type 可以定义联合类型，interface 不能"
        },
        {
          "id": "D",
          "text": "以上都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "interface 和 type 都可以用来定义对象类型，但有一些关键区别：1) interface 支持声明合并，可以多次声明同名接口；2) interface 可以被类实现和扩展；3) type 可以定义联合类型、交叉类型等复杂类型；4) type 可以使用计算属性名。",
      "category": "类型定义",
      "difficulty": "medium",
      "tags": [
        "interface",
        "type",
        "面试重点"
      ]
    },
    {
      "id": 3,
      "title": "什么是 TypeScript 的泛型？",
      "description": "请选择对泛型最准确的描述。",
      "code": "function identity<T>(arg: T): T {\n  return arg;\n}",
      "options": [
        {
          "id": "A",
          "text": "泛型是一种特殊的数据类型"
        },
        {
          "id": "B",
          "text": "泛型允许我们创建可重用的组件，支持多种类型"
        },
        {
          "id": "C",
          "text": "泛型只能用于函数"
        },
        {
          "id": "D",
          "text": "泛型会影响运行时性能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "泛型是 TypeScript 中一个强大的特性，允许我们创建可重用的组件，这些组件可以支持多种类型而不是单一类型。泛型提供了一种方式来创建可重用的代码，同时保持类型安全。",
      "category": "泛型",
      "difficulty": "medium",
      "tags": [
        "泛型",
        "代码复用"
      ]
    },
    {
      "id": 4,
      "title": "什么是 TypeScript 的装饰器？",
      "description": "请选择对装饰器最准确的描述。",
      "code": "@Component\nclass MyComponent {\n  @Input() name: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "装饰器是一种特殊的注释"
        },
        {
          "id": "B",
          "text": "装饰器是一种元编程的方式，可以修改类、方法、属性等"
        },
        {
          "id": "C",
          "text": "装饰器只能用于类"
        },
        {
          "id": "D",
          "text": "装饰器是 JavaScript 的原生特性"
        }
      ],
      "correctAnswer": "B",
      "explanation": "装饰器是一种特殊类型的声明，它能够被附加到类声明、方法、访问符、属性或参数上。装饰器使用 @expression 这种形式，是一种元编程的方式，可以在不修改原有代码的情况下扩展功能。",
      "category": "装饰器",
      "difficulty": "hard",
      "tags": [
        "装饰器",
        "元编程"
      ]
    },
    {
      "id": 5,
      "title": "TypeScript 中的 never 类型表示什么？",
      "description": "请选择对 never 类型最准确的描述。",
      "code": "function error(message: string): never {\n  throw new Error(message);\n}",
      "options": [
        {
          "id": "A",
          "text": "never 类型表示空值"
        },
        {
          "id": "B",
          "text": "never 类型表示永远不会返回的函数的返回值类型"
        },
        {
          "id": "C",
          "text": "never 类型等同于 void 类型"
        },
        {
          "id": "D",
          "text": "never 类型表示未定义的值"
        }
      ],
      "correctAnswer": "B",
      "explanation": "never 类型表示的是那些永不存在的值的类型。例如，never 类型是那些总是会抛出异常或根本就不会有返回值的函数表达式或箭头函数表达式的返回值类型。",
      "category": "类型系统",
      "difficulty": "medium",
      "tags": [
        "never",
        "类型系统"
      ]
    },
    {
      "id": 6,
      "title": "什么是 TypeScript 的联合类型？",
      "description": "请选择对联合类型最准确的描述。",
      "code": "let value: string | number;\nvalue = 'hello';\nvalue = 42;",
      "options": [
        {
          "id": "A",
          "text": "联合类型表示一个值可以是几种类型之一"
        },
        {
          "id": "B",
          "text": "联合类型只能用于基本类型"
        },
        {
          "id": "C",
          "text": "联合类型会自动转换类型"
        },
        {
          "id": "D",
          "text": "联合类型等同于 any 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "联合类型（Union Types）表示一个值可以是几种类型之一。我们用竖线（|）分隔每个类型，所以 number | string | boolean 表示一个值可以是 number，string，或 boolean。",
      "category": "类型系统",
      "difficulty": "easy",
      "tags": [
        "联合类型",
        "基础概念"
      ]
    },
    {
      "id": 7,
      "title": "TypeScript 中的可选属性如何定义？",
      "description": "请选择定义可选属性的正确语法。",
      "code": "interface User {\n  name: string;\n  age?: number;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 ? 符号"
        },
        {
          "id": "B",
          "text": "使用 | undefined"
        },
        {
          "id": "C",
          "text": "使用 optional 关键字"
        },
        {
          "id": "D",
          "text": "A 和 B 都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "在 TypeScript 中，可选属性可以通过两种方式定义：1) 使用 ? 符号，如 age?: number；2) 使用联合类型，如 age: number | undefined。两种方式都表示该属性可以不存在。",
      "category": "接口",
      "difficulty": "easy",
      "tags": [
        "可选属性",
        "接口"
      ]
    },
    {
      "id": 8,
      "title": "什么是 TypeScript 的类型断言？",
      "description": "请选择对类型断言最准确的描述。",
      "code": "let someValue: unknown = 'this is a string';\nlet strLength: number = (someValue as string).length;",
      "options": [
        {
          "id": "A",
          "text": "类型断言会在运行时检查类型"
        },
        {
          "id": "B",
          "text": "类型断言告诉编译器将值视为指定类型"
        },
        {
          "id": "C",
          "text": "类型断言会转换值的类型"
        },
        {
          "id": "D",
          "text": "类型断言等同于类型转换"
        }
      ],
      "correctAnswer": "B",
      "explanation": "类型断言（Type Assertion）是一种告诉编译器'相信我，我知道自己在干什么'的方式。类型断言没有运行时的影响，只是在编译阶段起作用。",
      "category": "类型断言",
      "difficulty": "medium",
      "tags": [
        "类型断言",
        "编译时"
      ]
    },
    {
      "id": 9,
      "title": "TypeScript 中的枚举有什么特点？",
      "description": "请选择对枚举最准确的描述。",
      "code": "enum Color {\n  Red,\n  Green,\n  Blue\n}",
      "options": [
        {
          "id": "A",
          "text": "枚举默认从 0 开始递增"
        },
        {
          "id": "B",
          "text": "枚举可以反向映射"
        },
        {
          "id": "C",
          "text": "枚举会生成 JavaScript 对象"
        },
        {
          "id": "D",
          "text": "以上都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 枚举的特点：1) 数字枚举默认从 0 开始递增；2) 支持反向映射，可以通过值获取名称；3) 编译后会生成一个 JavaScript 对象。",
      "category": "枚举",
      "difficulty": "medium",
      "tags": [
        "枚举",
        "反向映射"
      ]
    },
    {
      "id": 10,
      "title": "什么是 TypeScript 的交叉类型？",
      "description": "请选择对交叉类型最准确的描述。",
      "code": "type A = { name: string };\ntype B = { age: number };\ntype C = A & B;",
      "options": [
        {
          "id": "A",
          "text": "交叉类型表示同时具有多个类型的特性"
        },
        {
          "id": "B",
          "text": "交叉类型等同于联合类型"
        },
        {
          "id": "C",
          "text": "交叉类型只能用于对象类型"
        },
        {
          "id": "D",
          "text": "交叉类型会选择其中一个类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "交叉类型（Intersection Types）是将多个类型合并为一个类型。这让我们可以把现有的多种类型叠加到一起成为一种类型，它包含了所需的所有类型的特性。",
      "category": "类型系统",
      "difficulty": "medium",
      "tags": [
        "交叉类型",
        "类型合并"
      ]
    },
    {
      "id": 11,
      "title": "TypeScript 中的类型守卫是什么？",
      "description": "请选择对类型守卫最准确的描述。",
      "code": "function isString(value: any): value is string {\n  return typeof value === 'string';\n}",
      "options": [
        {
          "id": "A",
          "text": "类型守卫是一种运行时类型检查机制"
        },
        {
          "id": "B",
          "text": "类型守卫帮助 TypeScript 缩窄类型范围"
        },
        {
          "id": "C",
          "text": "类型守卫只能用于基本类型"
        },
        {
          "id": "D",
          "text": "类型守卫等同于类型断言"
        }
      ],
      "correctAnswer": "B",
      "explanation": "类型守卫是一些表达式，它们会在运行时检查以确保在某个作用域里的类型。要定义一个类型守卫，我们只要简单地定义一个函数，它的返回值是一个类型谓词。",
      "category": "类型守卫",
      "difficulty": "medium",
      "tags": [
        "类型守卫",
        "类型缩窄"
      ]
    },
    {
      "id": 12,
      "title": "TypeScript 中的映射类型如何工作？",
      "description": "请选择对映射类型最准确的描述。",
      "code": "type Readonly<T> = {\n  readonly [P in keyof T]: T[P];\n}",
      "options": [
        {
          "id": "A",
          "text": "映射类型基于旧类型创建新类型"
        },
        {
          "id": "B",
          "text": "映射类型只能添加修饰符"
        },
        {
          "id": "C",
          "text": "映射类型不能遍历属性"
        },
        {
          "id": "D",
          "text": "映射类型等同于接口继承"
        }
      ],
      "correctAnswer": "A",
      "explanation": "映射类型是一种泛型类型，它使用 PropertyKey 的联合类型（通常通过 keyof 创建）来迭代键以创建类型。映射类型基于旧类型创建新类型，通过某种方式转换旧类型中的每个属性。",
      "category": "映射类型",
      "difficulty": "hard",
      "tags": [
        "映射类型",
        "高级类型"
      ]
    },
    {
      "id": 13,
      "title": "TypeScript 中的条件类型是什么？",
      "description": "请选择对条件类型最准确的描述。",
      "code": "type NonNullable<T> = T extends null | undefined ? never : T;",
      "options": [
        {
          "id": "A",
          "text": "条件类型根据条件选择类型"
        },
        {
          "id": "B",
          "text": "条件类型只能用于泛型"
        },
        {
          "id": "C",
          "text": "条件类型在运行时执行"
        },
        {
          "id": "D",
          "text": "条件类型等同于三元运算符"
        }
      ],
      "correctAnswer": "A",
      "explanation": "条件类型能够表达非统一的类型映射，即根据条件来决定类型。条件类型的形式有点像 JavaScript 中的条件表达式（condition ? trueExpression : falseExpression）。",
      "category": "条件类型",
      "difficulty": "hard",
      "tags": [
        "条件类型",
        "高级类型"
      ]
    },
    {
      "id": 14,
      "title": "TypeScript 中的 keyof 操作符有什么作用？",
      "description": "请选择对 keyof 操作符最准确的描述。",
      "code": "interface Person {\n  name: string;\n  age: number;\n}\ntype PersonKeys = keyof Person;",
      "options": [
        {
          "id": "A",
          "text": "keyof 获取对象类型的所有键的联合类型"
        },
        {
          "id": "B",
          "text": "keyof 获取对象的值"
        },
        {
          "id": "C",
          "text": "keyof 只能用于接口"
        },
        {
          "id": "D",
          "text": "keyof 等同于 Object.keys()"
        }
      ],
      "correctAnswer": "A",
      "explanation": "keyof 操作符接受一个对象类型，并产生其键的字符串或数字字面量的联合。在上面的例子中，PersonKeys 的类型是 'name' | 'age'。",
      "category": "索引类型",
      "difficulty": "medium",
      "tags": [
        "keyof",
        "索引类型"
      ]
    },
    {
      "id": 15,
      "title": "TypeScript 中的 typeof 操作符有什么特殊用法？",
      "description": "请选择 TypeScript 中 typeof 的特殊用法。",
      "code": "const config = {\n  apiUrl: 'https://api.example.com',\n  timeout: 5000\n};\ntype Config = typeof config;",
      "options": [
        {
          "id": "A",
          "text": "typeof 可以获取变量的类型"
        },
        {
          "id": "B",
          "text": "typeof 只能用于基本类型"
        },
        {
          "id": "C",
          "text": "typeof 等同于 JavaScript 的 typeof"
        },
        {
          "id": "D",
          "text": "typeof 不能用于对象"
        }
      ],
      "correctAnswer": "A",
      "explanation": "在 TypeScript 中，typeof 操作符可以用在类型上下文中来获取变量或属性的类型。这对于从现有的 JavaScript 代码中提取类型非常有用。",
      "category": "类型查询",
      "difficulty": "medium",
      "tags": [
        "typeof",
        "类型查询"
      ]
    },
    {
      "id": 16,
      "title": "TypeScript 中的函数重载如何实现？",
      "description": "请选择函数重载的正确实现方式。",
      "code": "function add(a: number, b: number): number;\nfunction add(a: string, b: string): string;\nfunction add(a: any, b: any): any {\n  return a + b;\n}",
      "options": [
        {
          "id": "A",
          "text": "通过多个函数声明和一个实现"
        },
        {
          "id": "B",
          "text": "通过联合类型参数"
        },
        {
          "id": "C",
          "text": "通过泛型约束"
        },
        {
          "id": "D",
          "text": "TypeScript 不支持函数重载"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 允许函数重载，即为同一个函数提供多个函数类型定义来进行函数重载。编译器会根据这个列表去处理函数的调用。需要注意的是，只有最后一个函数声明是实现，前面的都是重载签名。",
      "category": "函数",
      "difficulty": "medium",
      "tags": [
        "函数重载",
        "多态"
      ]
    },
    {
      "id": 17,
      "title": "TypeScript 中的抽象类有什么特点？",
      "description": "请选择对抽象类最准确的描述。",
      "code": "abstract class Animal {\n  abstract makeSound(): void;\n  move(): void {\n    console.log('roaming the earth...');\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "抽象类不能被实例化"
        },
        {
          "id": "B",
          "text": "抽象类可以包含抽象方法和具体方法"
        },
        {
          "id": "C",
          "text": "抽象方法必须在派生类中实现"
        },
        {
          "id": "D",
          "text": "以上都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "抽象类的特点：1) 不能被直接实例化；2) 可以包含抽象方法和具体方法；3) 抽象方法没有实现，必须在派生类中实现；4) 抽象类通常作为其他类的基类使用。",
      "category": "类",
      "difficulty": "medium",
      "tags": [
        "抽象类",
        "继承"
      ]
    },
    {
      "id": 18,
      "title": "TypeScript 中的访问修饰符有哪些？",
      "description": "请选择 TypeScript 支持的访问修饰符。",
      "code": "class Person {\n  public name: string;\n  private age: number;\n  protected email: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "public, private, protected"
        },
        {
          "id": "B",
          "text": "public, private, internal"
        },
        {
          "id": "C",
          "text": "public, private, static"
        },
        {
          "id": "D",
          "text": "只有 public 和 private"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持三种访问修饰符：1) public：公共的，可以在任何地方被访问；2) private：私有的，只能在声明它的类内部访问；3) protected：受保护的，可以在声明它的类及其子类中访问。",
      "category": "类",
      "difficulty": "easy",
      "tags": [
        "访问修饰符",
        "封装"
      ]
    },
    {
      "id": 19,
      "title": "TypeScript 中的模块系统支持哪些格式？",
      "description": "请选择 TypeScript 支持的模块格式。",
      "code": "// ES6 模块\nexport default class MyClass {}\n\n// CommonJS\nmodule.exports = MyClass;",
      "options": [
        {
          "id": "A",
          "text": "ES6 模块和 CommonJS"
        },
        {
          "id": "B",
          "text": "只支持 ES6 模块"
        },
        {
          "id": "C",
          "text": "ES6, CommonJS, AMD, UMD"
        },
        {
          "id": "D",
          "text": "只支持 CommonJS"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 支持多种模块格式：ES6 模块（import/export）、CommonJS（require/module.exports）、AMD（define）、UMD（通用模块定义）等。可以通过 tsconfig.json 中的 module 选项来指定编译目标。",
      "category": "模块",
      "difficulty": "medium",
      "tags": [
        "模块系统",
        "导入导出"
      ]
    },
    {
      "id": 20,
      "title": "TypeScript 中的命名空间有什么作用？",
      "description": "请选择对命名空间最准确的描述。",
      "code": "namespace Validation {\n  export interface StringValidator {\n    isAcceptable(s: string): boolean;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "命名空间用于组织代码，避免全局污染"
        },
        {
          "id": "B",
          "text": "命名空间等同于模块"
        },
        {
          "id": "C",
          "text": "命名空间只能包含类型定义"
        },
        {
          "id": "D",
          "text": "命名空间已被完全废弃"
        }
      ],
      "correctAnswer": "A",
      "explanation": "命名空间是 TypeScript 早期的模块化方案，主要用于组织代码和避免全局命名冲突。虽然现在推荐使用 ES6 模块，但命名空间在某些场景下仍然有用，特别是在编写声明文件时。",
      "category": "命名空间",
      "difficulty": "medium",
      "tags": [
        "命名空间",
        "代码组织"
      ]
    },
    {
      "id": 21,
      "title": "TypeScript 中的工具类型 Partial 有什么作用？",
      "description": "请选择对 Partial 工具类型最准确的描述。",
      "code": "interface User {\n  name: string;\n  age: number;\n}\ntype PartialUser = Partial<User>;",
      "options": [
        {
          "id": "A",
          "text": "Partial 将所有属性变为可选"
        },
        {
          "id": "B",
          "text": "Partial 将所有属性变为必需"
        },
        {
          "id": "C",
          "text": "Partial 删除所有属性"
        },
        {
          "id": "D",
          "text": "Partial 复制所有属性"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Partial<T> 工具类型将类型 T 的所有属性变为可选属性。这在需要创建对象的部分更新时非常有用。",
      "category": "工具类型",
      "difficulty": "medium",
      "tags": [
        "Partial",
        "工具类型"
      ]
    },
    {
      "id": 22,
      "title": "TypeScript 中的 Pick 工具类型如何使用？",
      "description": "请选择对 Pick 工具类型最准确的描述。",
      "code": "interface User {\n  id: number;\n  name: string;\n  email: string;\n}\ntype UserName = Pick<User, 'name'>;",
      "options": [
        {
          "id": "A",
          "text": "Pick 从类型中选择指定的属性"
        },
        {
          "id": "B",
          "text": "Pick 删除指定的属性"
        },
        {
          "id": "C",
          "text": "Pick 重命名属性"
        },
        {
          "id": "D",
          "text": "Pick 合并多个类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Pick<T, K> 工具类型从类型 T 中选择属性 K 的子集来构造新类型。在上面的例子中，UserName 类型只包含 name 属性。",
      "category": "工具类型",
      "difficulty": "medium",
      "tags": [
        "Pick",
        "工具类型"
      ]
    },
    {
      "id": 23,
      "title": "TypeScript 中的 Omit 工具类型有什么作用？",
      "description": "请选择对 Omit 工具类型最准确的描述。",
      "code": "interface User {\n  id: number;\n  name: string;\n  password: string;\n}\ntype PublicUser = Omit<User, 'password'>;",
      "options": [
        {
          "id": "A",
          "text": "Omit 从类型中排除指定的属性"
        },
        {
          "id": "B",
          "text": "Omit 只保留指定的属性"
        },
        {
          "id": "C",
          "text": "Omit 重命名属性"
        },
        {
          "id": "D",
          "text": "Omit 添加新属性"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Omit<T, K> 工具类型从类型 T 中排除属性 K 来构造新类型。它与 Pick 相反，用于创建不包含某些属性的新类型。",
      "category": "工具类型",
      "difficulty": "medium",
      "tags": [
        "Omit",
        "工具类型"
      ]
    },
    {
      "id": 24,
      "title": "TypeScript 中的 Record 工具类型如何使用？",
      "description": "请选择对 Record 工具类型最准确的描述。",
      "code": "type Status = 'pending' | 'success' | 'error';\ntype StatusMessages = Record<Status, string>;",
      "options": [
        {
          "id": "A",
          "text": "Record 创建键值对映射类型"
        },
        {
          "id": "B",
          "text": "Record 创建数组类型"
        },
        {
          "id": "C",
          "text": "Record 创建函数类型"
        },
        {
          "id": "D",
          "text": "Record 创建联合类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Record<K, T> 工具类型创建一个对象类型，其属性键为 K，属性值为 T。它用于创建键值对映射类型。",
      "category": "工具类型",
      "difficulty": "medium",
      "tags": [
        "Record",
        "工具类型"
      ]
    },
    {
      "id": 25,
      "title": "TypeScript 中的 readonly 修饰符有什么作用？",
      "description": "请选择对 readonly 修饰符最准确的描述。",
      "code": "interface User {\n  readonly id: number;\n  name: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "readonly 使属性只读，不能被修改"
        },
        {
          "id": "B",
          "text": "readonly 使属性私有"
        },
        {
          "id": "C",
          "text": "readonly 使属性可选"
        },
        {
          "id": "D",
          "text": "readonly 使属性静态"
        }
      ],
      "correctAnswer": "A",
      "explanation": "readonly 修饰符用于标记属性为只读，这意味着属性只能在对象创建时被赋值，之后不能被修改。这有助于创建不可变的数据结构。",
      "category": "修饰符",
      "difficulty": "easy",
      "tags": [
        "readonly",
        "不可变"
      ]
    },
    {
      "id": 26,
      "title": "TypeScript 中的 as const 断言有什么作用？",
      "description": "请选择对 as const 断言最准确的描述。",
      "code": "const colors = ['red', 'green', 'blue'] as const;",
      "options": [
        {
          "id": "A",
          "text": "as const 创建只读的字面量类型"
        },
        {
          "id": "B",
          "text": "as const 转换为常量"
        },
        {
          "id": "C",
          "text": "as const 创建数组类型"
        },
        {
          "id": "D",
          "text": "as const 等同于 readonly"
        }
      ],
      "correctAnswer": "A",
      "explanation": "as const 断言告诉 TypeScript 将值推断为最具体的字面量类型，并且使所有属性变为只读。在上面的例子中，colors 的类型是 readonly ['red', 'green', 'blue']。",
      "category": "类型断言",
      "difficulty": "medium",
      "tags": [
        "as const",
        "字面量类型"
      ]
    },
    {
      "id": 27,
      "title": "TypeScript 中的 infer 关键字有什么作用？",
      "description": "请选择对 infer 关键字最准确的描述。",
      "code": "type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;",
      "options": [
        {
          "id": "A",
          "text": "infer 用于在条件类型中推断类型"
        },
        {
          "id": "B",
          "text": "infer 用于类型断言"
        },
        {
          "id": "C",
          "text": "infer 用于创建泛型"
        },
        {
          "id": "D",
          "text": "infer 用于类型守卫"
        }
      ],
      "correctAnswer": "A",
      "explanation": "infer 关键字用于在条件类型中推断类型。它只能在条件类型的 extends 子句中使用，用于声明一个类型变量，该变量可以在条件类型的真分支中使用。",
      "category": "条件类型",
      "difficulty": "hard",
      "tags": [
        "infer",
        "类型推断"
      ]
    },
    {
      "id": 28,
      "title": "TypeScript 中的模板字面量类型如何使用？",
      "description": "请选择对模板字面量类型最准确的描述。",
      "code": "type EventName<T extends string> = `on${Capitalize<T>}`;",
      "options": [
        {
          "id": "A",
          "text": "模板字面量类型用于创建字符串模式类型"
        },
        {
          "id": "B",
          "text": "模板字面量类型只能用于运行时"
        },
        {
          "id": "C",
          "text": "模板字面量类型等同于字符串类型"
        },
        {
          "id": "D",
          "text": "模板字面量类型不支持泛型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "模板字面量类型基于字符串字面量类型，可以通过模板字面量语法创建新的字符串类型。它们可以与泛型结合使用，创建强类型的字符串模式。",
      "category": "模板字面量类型",
      "difficulty": "hard",
      "tags": [
        "模板字面量",
        "字符串类型"
      ]
    },
    {
      "id": 29,
      "title": "TypeScript 中的声明合并是什么？",
      "description": "请选择对声明合并最准确的描述。",
      "code": "interface User {\n  name: string;\n}\ninterface User {\n  age: number;\n}",
      "options": [
        {
          "id": "A",
          "text": "声明合并将多个同名声明合并为一个"
        },
        {
          "id": "B",
          "text": "声明合并会产生错误"
        },
        {
          "id": "C",
          "text": "声明合并只适用于类"
        },
        {
          "id": "D",
          "text": "声明合并会覆盖之前的声明"
        }
      ],
      "correctAnswer": "A",
      "explanation": "声明合并是指 TypeScript 编译器将针对同一个名字的多个独立声明合并为单一声明。合并后的声明同时拥有原先多个声明的特性。",
      "category": "声明合并",
      "difficulty": "medium",
      "tags": [
        "声明合并",
        "接口扩展"
      ]
    },
    {
      "id": 30,
      "title": "TypeScript 中的 this 类型有什么特殊用法？",
      "description": "请选择对 this 类型最准确的描述。",
      "code": "class Calculator {\n  add(n: number): this {\n    return this;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "this 类型表示当前类的实例类型"
        },
        {
          "id": "B",
          "text": "this 类型等同于 void"
        },
        {
          "id": "C",
          "text": "this 类型只能用于函数"
        },
        {
          "id": "D",
          "text": "this 类型不能作为返回类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "this 类型表示当前类的实例类型。它在方法链模式中特别有用，可以确保方法返回正确的类型，支持继承和多态。",
      "category": "this 类型",
      "difficulty": "medium",
      "tags": [
        "this 类型",
        "方法链"
      ]
    },
    {
      "id": 31,
      "title": "TypeScript 中的 strictNullChecks 有什么作用？",
      "description": "请选择对 strictNullChecks 最准确的描述。",
      "code": "// strictNullChecks: true\nlet name: string = null; // Error",
      "options": [
        {
          "id": "A",
          "text": "strictNullChecks 启用严格的 null 检查"
        },
        {
          "id": "B",
          "text": "strictNullChecks 禁用 null 类型"
        },
        {
          "id": "C",
          "text": "strictNullChecks 自动转换 null"
        },
        {
          "id": "D",
          "text": "strictNullChecks 只影响运行时"
        }
      ],
      "correctAnswer": "A",
      "explanation": "strictNullChecks 是 TypeScript 编译器选项，启用后，null 和 undefined 不再是所有类型的子类型，必须显式声明或检查，有助于避免空指针错误。",
      "category": "编译选项",
      "difficulty": "medium",
      "tags": [
        "strictNullChecks",
        "空值检查"
      ]
    },
    {
      "id": 32,
      "title": "TypeScript 中的 unknown 类型与 any 有什么区别？",
      "description": "请选择 unknown 和 any 的主要区别。",
      "code": "let value: unknown;\nvalue.foo; // Error\n\nlet anyValue: any;\nanyValue.foo; // OK",
      "options": [
        {
          "id": "A",
          "text": "unknown 是类型安全的 any"
        },
        {
          "id": "B",
          "text": "unknown 和 any 完全相同"
        },
        {
          "id": "C",
          "text": "unknown 不能赋值给其他类型"
        },
        {
          "id": "D",
          "text": "unknown 只能用于函数参数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "unknown 是类型安全的 any。与 any 不同，unknown 类型的值不能直接使用，必须先进行类型检查或类型断言。这提供了更好的类型安全性。",
      "category": "类型系统",
      "difficulty": "medium",
      "tags": [
        "unknown",
        "类型安全"
      ]
    },
    {
      "id": 33,
      "title": "TypeScript 中的 void 类型表示什么？",
      "description": "请选择对 void 类型最准确的描述。",
      "code": "function log(message: string): void {\n  console.log(message);\n}",
      "options": [
        {
          "id": "A",
          "text": "void 表示没有返回值的函数"
        },
        {
          "id": "B",
          "text": "void 表示空对象"
        },
        {
          "id": "C",
          "text": "void 表示 null 或 undefined"
        },
        {
          "id": "D",
          "text": "void 等同于 any"
        }
      ],
      "correctAnswer": "A",
      "explanation": "void 类型表示没有任何类型，通常用作不返回值的函数的返回类型。当函数没有返回值时，TypeScript 会推断其返回类型为 void。",
      "category": "类型系统",
      "difficulty": "easy",
      "tags": [
        "void",
        "函数返回类型"
      ]
    },
    {
      "id": 34,
      "title": "TypeScript 中的元组类型有什么特点？",
      "description": "请选择对元组类型最准确的描述。",
      "code": "let tuple: [string, number] = ['hello', 42];",
      "options": [
        {
          "id": "A",
          "text": "元组是固定长度和类型的数组"
        },
        {
          "id": "B",
          "text": "元组等同于普通数组"
        },
        {
          "id": "C",
          "text": "元组只能包含相同类型"
        },
        {
          "id": "D",
          "text": "元组长度可以任意变化"
        }
      ],
      "correctAnswer": "A",
      "explanation": "元组类型允许表示一个已知元素数量和类型的数组，各元素的类型不必相同。元组的长度是固定的，每个位置的类型也是确定的。",
      "category": "元组",
      "difficulty": "easy",
      "tags": [
        "元组",
        "固定数组"
      ]
    },
    {
      "id": 35,
      "title": "TypeScript 中的字面量类型有什么用途？",
      "description": "请选择对字面量类型最准确的描述。",
      "code": "type Direction = 'up' | 'down' | 'left' | 'right';",
      "options": [
        {
          "id": "A",
          "text": "字面量类型限制值为特定的字面量"
        },
        {
          "id": "B",
          "text": "字面量类型等同于 string 类型"
        },
        {
          "id": "C",
          "text": "字面量类型只能用于数字"
        },
        {
          "id": "D",
          "text": "字面量类型不能组合使用"
        }
      ],
      "correctAnswer": "A",
      "explanation": "字面量类型是集合类型的子类型，它可以限制变量的值只能是特定的字面量值。结合联合类型，可以创建类似枚举的效果。",
      "category": "字面量类型",
      "difficulty": "medium",
      "tags": [
        "字面量类型",
        "值限制"
      ]
    },
    {
      "id": 36,
      "title": "TypeScript 中的索引签名如何使用？",
      "description": "请选择对索引签名最准确的描述。",
      "code": "interface StringDictionary {\n  [key: string]: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "索引签名允许对象具有任意数量的属性"
        },
        {
          "id": "B",
          "text": "索引签名只能用于数组"
        },
        {
          "id": "C",
          "text": "索引签名限制对象只能有一个属性"
        },
        {
          "id": "D",
          "text": "索引签名等同于 any 类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "索引签名用于描述对象可以具有任意数量的属性，这些属性的键和值都符合指定的类型。它提供了一种描述动态对象结构的方式。",
      "category": "索引签名",
      "difficulty": "medium",
      "tags": [
        "索引签名",
        "动态属性"
      ]
    },
    {
      "id": 37,
      "title": "TypeScript 中的类型别名和接口的性能有区别吗？",
      "description": "请选择关于类型别名和接口性能的正确描述。",
      "code": "type UserType = { name: string };\ninterface UserInterface { name: string }",
      "options": [
        {
          "id": "A",
          "text": "在编译后的 JavaScript 中没有区别"
        },
        {
          "id": "B",
          "text": "接口性能更好"
        },
        {
          "id": "C",
          "text": "类型别名性能更好"
        },
        {
          "id": "D",
          "text": "接口会生成运行时代码"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型别名和接口都是 TypeScript 的编译时特性，在编译后的 JavaScript 中都会被擦除，因此在运行时性能上没有区别。选择使用哪个主要基于功能需求和代码风格。",
      "category": "性能",
      "difficulty": "medium",
      "tags": [
        "性能",
        "编译时"
      ]
    },
    {
      "id": 38,
      "title": "TypeScript 中的 declare 关键字有什么作用？",
      "description": "请选择对 declare 关键字最准确的描述。",
      "code": "declare const jQuery: any;",
      "options": [
        {
          "id": "A",
          "text": "declare 用于声明已存在的变量或函数的类型"
        },
        {
          "id": "B",
          "text": "declare 用于创建新的变量"
        },
        {
          "id": "C",
          "text": "declare 用于导入模块"
        },
        {
          "id": "D",
          "text": "declare 用于定义常量"
        }
      ],
      "correctAnswer": "A",
      "explanation": "declare 关键字用于告诉 TypeScript 编译器某个变量、函数或类已经在其他地方定义了，通常用于为第三方库提供类型声明。",
      "category": "声明文件",
      "difficulty": "medium",
      "tags": [
        "declare",
        "类型声明"
      ]
    },
    {
      "id": 39,
      "title": "TypeScript 中的 namespace 和 module 有什么区别？",
      "description": "请选择 namespace 和 module 的主要区别。",
      "code": "namespace MyNamespace {}\n// vs\n// module MyModule {}",
      "options": [
        {
          "id": "A",
          "text": "namespace 是新语法，module 已废弃"
        },
        {
          "id": "B",
          "text": "module 是新语法，namespace 已废弃"
        },
        {
          "id": "C",
          "text": "两者完全相同"
        },
        {
          "id": "D",
          "text": "namespace 用于类型，module 用于值"
        }
      ],
      "correctAnswer": "A",
      "explanation": "在 TypeScript 1.5 中，module 关键字被重命名为 namespace，以避免与 ES6 模块的混淆。现在推荐使用 namespace 关键字。",
      "category": "命名空间",
      "difficulty": "medium",
      "tags": [
        "namespace",
        "历史变更"
      ]
    },
    {
      "id": 40,
      "title": "TypeScript 中的类型兼容性是如何工作的？",
      "description": "请选择对 TypeScript 类型兼容性最准确的描述。",
      "code": "interface Named { name: string; }\nclass Person { name: string; }\nlet p: Named = new Person();",
      "options": [
        {
          "id": "A",
          "text": "TypeScript 使用结构化类型系统"
        },
        {
          "id": "B",
          "text": "TypeScript 使用名义类型系统"
        },
        {
          "id": "C",
          "text": "TypeScript 不支持类型兼容性"
        },
        {
          "id": "D",
          "text": "类型兼容性只适用于基本类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 使用结构化类型系统（也称为鸭子类型），这意味着如果两个类型具有相同的结构，它们就被认为是兼容的，而不管它们的名称是什么。",
      "category": "类型兼容性",
      "difficulty": "medium",
      "tags": [
        "结构化类型",
        "兼容性"
      ]
    },
    {
      "id": 41,
      "title": "TypeScript 中的协变和逆变是什么？",
      "description": "请选择对协变和逆变最准确的描述。",
      "code": "// 协变：Array<Dog> 可以赋值给 Array<Animal>\n// 逆变：(animal: Animal) => void 可以赋值给 (dog: Dog) => void",
      "options": [
        {
          "id": "A",
          "text": "协变保持类型关系方向，逆变反转类型关系方向"
        },
        {
          "id": "B",
          "text": "协变和逆变是相同的概念"
        },
        {
          "id": "C",
          "text": "协变用于输入，逆变用于输出"
        },
        {
          "id": "D",
          "text": "TypeScript 不支持协变和逆变"
        }
      ],
      "correctAnswer": "A",
      "explanation": "协变（Covariance）保持类型关系的方向，如果 Dog 是 Animal 的子类型，那么 Array<Dog> 也是 Array<Animal> 的子类型。逆变（Contravariance）反转类型关系的方向，主要出现在函数参数中。",
      "category": "类型理论",
      "difficulty": "hard",
      "tags": [
        "协变",
        "逆变"
      ]
    },
    {
      "id": 42,
      "title": "TypeScript 中的 const 断言和 readonly 有什么区别？",
      "description": "请选择 const 断言和 readonly 的主要区别。",
      "code": "const arr1 = [1, 2, 3] as const;\nconst arr2: readonly number[] = [1, 2, 3];",
      "options": [
        {
          "id": "A",
          "text": "const 断言创建深度只读，readonly 只是浅层只读"
        },
        {
          "id": "B",
          "text": "两者完全相同"
        },
        {
          "id": "C",
          "text": "const 断言只能用于数组"
        },
        {
          "id": "D",
          "text": "readonly 更严格"
        }
      ],
      "correctAnswer": "A",
      "explanation": "const 断言（as const）创建深度只读的字面量类型，而 readonly 修饰符通常只提供浅层的只读保护。const 断言还会将类型推断为最具体的字面量类型。",
      "category": "只读类型",
      "difficulty": "medium",
      "tags": [
        "const 断言",
        "readonly"
      ]
    },
    {
      "id": 43,
      "title": "TypeScript 中的品牌类型（Branded Types）是什么？",
      "description": "请选择对品牌类型最准确的描述。",
      "code": "type UserId = string & { __brand: 'UserId' };\ntype ProductId = string & { __brand: 'ProductId' };",
      "options": [
        {
          "id": "A",
          "text": "品牌类型用于区分结构相同但语义不同的类型"
        },
        {
          "id": "B",
          "text": "品牌类型是 TypeScript 的内置特性"
        },
        {
          "id": "C",
          "text": "品牌类型只能用于数字"
        },
        {
          "id": "D",
          "text": "品牌类型会影响运行时性能"
        }
      ],
      "correctAnswer": "A",
      "explanation": "品牌类型是一种设计模式，通过添加唯一的品牌属性来区分结构相同但语义不同的类型，提供更强的类型安全性。这是一种编译时技术，不会影响运行时。",
      "category": "设计模式",
      "difficulty": "hard",
      "tags": [
        "品牌类型",
        "类型安全"
      ]
    },
    {
      "id": 44,
      "title": "TypeScript 中的 satisfies 操作符有什么作用？",
      "description": "请选择对 satisfies 操作符最准确的描述。",
      "code": "const config = {\n  development: 'localhost',\n  production: 'prod.example.com'\n} satisfies Record<string, string>;",
      "options": [
        {
          "id": "A",
          "text": "satisfies 确保值满足类型约束但保持原始类型"
        },
        {
          "id": "B",
          "text": "satisfies 等同于类型断言"
        },
        {
          "id": "C",
          "text": "satisfies 用于类型转换"
        },
        {
          "id": "D",
          "text": "satisfies 只能用于对象"
        }
      ],
      "correctAnswer": "A",
      "explanation": "satisfies 操作符（TypeScript 4.9+）用于确保表达式满足某个类型约束，但不改变表达式的推断类型。这提供了类型安全检查的同时保持了更精确的类型信息。",
      "category": "类型检查",
      "difficulty": "hard",
      "tags": [
        "satisfies",
        "类型约束"
      ]
    },
    {
      "id": 45,
      "title": "TypeScript 中的递归类型有什么限制？",
      "description": "请选择对递归类型限制最准确的描述。",
      "code": "type JSONValue = string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue };",
      "options": [
        {
          "id": "A",
          "text": "递归类型有深度限制，过深会导致编译错误"
        },
        {
          "id": "B",
          "text": "递归类型没有任何限制"
        },
        {
          "id": "C",
          "text": "递归类型不能用于对象"
        },
        {
          "id": "D",
          "text": "递归类型只能用于数组"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 对递归类型有深度限制，以防止无限递归导致编译器崩溃。当递归深度过深时，TypeScript 会报告错误或将类型简化为 any。",
      "category": "递归类型",
      "difficulty": "hard",
      "tags": [
        "递归类型",
        "编译限制"
      ]
    },
    {
      "id": 46,
      "title": "TypeScript 中的 import type 和普通 import 有什么区别？",
      "description": "请选择 import type 和普通 import 的主要区别。",
      "code": "import type { User } from './types';\nimport { createUser } from './utils';",
      "options": [
        {
          "id": "A",
          "text": "import type 只导入类型，编译后会被擦除"
        },
        {
          "id": "B",
          "text": "import type 和普通 import 完全相同"
        },
        {
          "id": "C",
          "text": "import type 性能更差"
        },
        {
          "id": "D",
          "text": "import type 只能用于接口"
        }
      ],
      "correctAnswer": "A",
      "explanation": "import type 语法用于明确表示只导入类型信息，这些导入在编译后的 JavaScript 中会被完全擦除，有助于避免循环依赖和减少包大小。",
      "category": "模块",
      "difficulty": "medium",
      "tags": [
        "import type",
        "类型导入"
      ]
    },
    {
      "id": 47,
      "title": "TypeScript 中的 override 关键字有什么作用？",
      "description": "请选择对 override 关键字最准确的描述。",
      "code": "class Child extends Parent {\n  override method() {\n    // implementation\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "override 明确标记方法重写，提供编译时检查"
        },
        {
          "id": "B",
          "text": "override 用于创建新方法"
        },
        {
          "id": "C",
          "text": "override 等同于 super"
        },
        {
          "id": "D",
          "text": "override 只能用于抽象方法"
        }
      ],
      "correctAnswer": "A",
      "explanation": "override 关键字（TypeScript 4.3+）用于明确标记子类中重写父类方法的意图，编译器会检查父类中是否确实存在该方法，提供更好的类型安全性。",
      "category": "继承",
      "difficulty": "medium",
      "tags": [
        "override",
        "方法重写"
      ]
    },
    {
      "id": 48,
      "title": "TypeScript 中的 noImplicitAny 选项有什么作用？",
      "description": "请选择对 noImplicitAny 选项最准确的描述。",
      "code": "// noImplicitAny: true\nfunction add(a, b) { // Error: Parameter 'a' implicitly has an 'any' type\n  return a + b;\n}",
      "options": [
        {
          "id": "A",
          "text": "noImplicitAny 禁止隐式的 any 类型"
        },
        {
          "id": "B",
          "text": "noImplicitAny 禁止所有 any 类型"
        },
        {
          "id": "C",
          "text": "noImplicitAny 自动推断类型"
        },
        {
          "id": "D",
          "text": "noImplicitAny 只影响函数参数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "noImplicitAny 编译选项要求所有变量都有明确的类型注解，禁止 TypeScript 隐式推断为 any 类型。这有助于提高代码的类型安全性。",
      "category": "编译选项",
      "difficulty": "medium",
      "tags": [
        "noImplicitAny",
        "类型安全"
      ]
    },
    {
      "id": 49,
      "title": "TypeScript 中的 exactOptionalPropertyTypes 选项有什么作用？",
      "description": "请选择对 exactOptionalPropertyTypes 最准确的描述。",
      "code": "interface User {\n  name: string;\n  age?: number;\n}\n// exactOptionalPropertyTypes: true\nconst user: User = { name: 'John', age: undefined }; // Error",
      "options": [
        {
          "id": "A",
          "text": "exactOptionalPropertyTypes 区分未定义属性和 undefined 值"
        },
        {
          "id": "B",
          "text": "exactOptionalPropertyTypes 禁用可选属性"
        },
        {
          "id": "C",
          "text": "exactOptionalPropertyTypes 自动添加 undefined"
        },
        {
          "id": "D",
          "text": "exactOptionalPropertyTypes 只影响接口"
        }
      ],
      "correctAnswer": "A",
      "explanation": "exactOptionalPropertyTypes 选项（TypeScript 4.4+）使可选属性更加严格，区分属性不存在和属性值为 undefined 的情况，提供更精确的类型检查。",
      "category": "编译选项",
      "difficulty": "hard",
      "tags": [
        "exactOptionalPropertyTypes",
        "可选属性"
      ]
    },
    {
      "id": 50,
      "title": "TypeScript 的未来发展趋势是什么？",
      "description": "请选择对 TypeScript 未来发展最准确的描述。",
      "code": "// TypeScript 持续演进中...",
      "options": [
        {
          "id": "A",
          "text": "更强的类型推断、更好的性能、更多的语言特性"
        },
        {
          "id": "B",
          "text": "TypeScript 将被 JavaScript 完全替代"
        },
        {
          "id": "C",
          "text": "TypeScript 将不再更新"
        },
        {
          "id": "D",
          "text": "TypeScript 只专注于类型检查"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 持续发展，重点关注更强的类型推断能力、更好的编译性能、更多实用的语言特性，以及与 JavaScript 生态系统的更好集成。",
      "category": "发展趋势",
      "difficulty": "easy",
      "tags": [
        "未来发展",
        "技术趋势"
      ]
    }
  ]
};

// 提供一个全局访问函数
window.getInterviewQuestionsData = function() {
  return window.INTERVIEW_QUESTIONS_DATA;
};

console.log('面试高频 questions data loaded:', window.INTERVIEW_QUESTIONS_DATA.questions.length, 'questions');
