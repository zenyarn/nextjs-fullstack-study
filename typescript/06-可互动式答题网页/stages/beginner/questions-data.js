/**
 * 零基础入门 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: 2025/8/19 11:57:07
 * 题目数量: 50
 */

window.BEGINNER_QUESTIONS_DATA = {
  "stage": "beginner",
  "title": "零基础入门",
  "description": "TypeScript 基础语法与核心概念",
  "totalQuestions": 50,
  "questions": [
    {
      "id": 1,
      "title": "TypeScript 是什么？",
      "description": "请选择对 TypeScript 最准确的描述。",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "TypeScript 是一种完全独立的编程语言"
        },
        {
          "id": "B",
          "text": "TypeScript 是 JavaScript 的超集，添加了静态类型检查"
        },
        {
          "id": "C",
          "text": "TypeScript 是 JavaScript 的替代品"
        },
        {
          "id": "D",
          "text": "TypeScript 只能在服务器端运行"
        }
      ],
      "correctAnswer": "B",
      "explanation": "TypeScript 是 JavaScript 的超集，这意味着所有有效的 JavaScript 代码也是有效的 TypeScript 代码。TypeScript 主要添加了静态类型检查和其他特性，最终会编译成 JavaScript。",
      "category": "基础概念",
      "difficulty": "基础",
      "hint": "思考 TypeScript 与 JavaScript 的关系，以及 TypeScript 的主要特性。"
    },
    {
      "id": 2,
      "title": "基本类型声明",
      "description": "以下哪种方式正确声明了一个字符串类型的变量？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "let name: string = 'John';"
        },
        {
          "id": "B",
          "text": "let name = string('John');"
        },
        {
          "id": "C",
          "text": "let name: String = 'John';"
        },
        {
          "id": "D",
          "text": "string name = 'John';"
        }
      ],
      "correctAnswer": "A",
      "explanation": "在 TypeScript 中，使用冒号(:)后跟类型名来声明变量类型。基本类型使用小写字母，如 string、number、boolean 等。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "注意 TypeScript 中类型声明的语法格式。"
    },
    {
      "id": 3,
      "title": "数字类型",
      "description": "TypeScript 中的数字类型可以表示哪些值？",
      "code": "let count: number = 42;\nlet price: number = 19.99;\nlet hex: number = 0xFF;",
      "options": [
        {
          "id": "A",
          "text": "只能表示整数"
        },
        {
          "id": "B",
          "text": "只能表示小数"
        },
        {
          "id": "C",
          "text": "可以表示整数、浮点数、十六进制、八进制等"
        },
        {
          "id": "D",
          "text": "只能表示正数"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 的 number 类型可以表示所有数字，包括整数、浮点数、十六进制、八进制、二进制等格式的数字。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码示例中的不同数字格式。"
    },
    {
      "id": 4,
      "title": "布尔类型",
      "description": "以下哪个不是有效的布尔值？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "true"
        },
        {
          "id": "B",
          "text": "false"
        },
        {
          "id": "C",
          "text": "1"
        },
        {
          "id": "D",
          "text": "Boolean(0)"
        }
      ],
      "correctAnswer": "C",
      "explanation": "在 TypeScript 中，boolean 类型只有两个值：true 和 false。数字 1 虽然在 JavaScript 中可以转换为 true，但它本身不是 boolean 类型。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "区分 boolean 类型的值和可以转换为 boolean 的值。"
    },
    {
      "id": 5,
      "title": "数组类型声明",
      "description": "以下哪种方式可以正确声明一个数字数组？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "let numbers: number[] = [1, 2, 3];"
        },
        {
          "id": "B",
          "text": "let numbers: Array<number> = [1, 2, 3];"
        },
        {
          "id": "C",
          "text": "以上两种都正确"
        },
        {
          "id": "D",
          "text": "let numbers = number[1, 2, 3];"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 提供了两种声明数组类型的方式：类型[] 和 Array<类型>。两种方式都是正确的，可以根据个人喜好选择。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "TypeScript 支持多种数组类型声明语法。"
    },
    {
      "id": 6,
      "title": "元组类型",
      "description": "什么是 TypeScript 中的元组（Tuple）？",
      "code": "let person: [string, number] = ['Alice', 25];",
      "options": [
        {
          "id": "A",
          "text": "一种特殊的数组，元素类型和数量都是固定的"
        },
        {
          "id": "B",
          "text": "一种对象类型"
        },
        {
          "id": "C",
          "text": "一种函数类型"
        },
        {
          "id": "D",
          "text": "一种字符串类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "元组是一种特殊的数组类型，它允许你指定数组中每个位置元素的类型，并且元素的数量是固定的。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码示例中数组的结构特点。"
    },
    {
      "id": 7,
      "title": "枚举类型",
      "description": "以下哪个是正确的枚举声明？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "enum Color { Red, Green, Blue }"
        },
        {
          "id": "B",
          "text": "enum Color = { Red, Green, Blue }"
        },
        {
          "id": "C",
          "text": "enum Color: { Red, Green, Blue }"
        },
        {
          "id": "D",
          "text": "Color enum { Red, Green, Blue }"
        }
      ],
      "correctAnswer": "A",
      "explanation": "枚举使用 enum 关键字声明，语法为 enum 枚举名 { 成员1, 成员2, ... }。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "注意 enum 关键字的使用语法。"
    },
    {
      "id": 8,
      "title": "Any 类型",
      "description": "any 类型的作用是什么？",
      "code": "let value: any = 42;\nvalue = 'hello';\nvalue = true;",
      "options": [
        {
          "id": "A",
          "text": "表示任意类型，关闭类型检查"
        },
        {
          "id": "B",
          "text": "只能表示字符串类型"
        },
        {
          "id": "C",
          "text": "只能表示数字类型"
        },
        {
          "id": "D",
          "text": "表示空值"
        }
      ],
      "correctAnswer": "A",
      "explanation": "any 类型可以表示任意类型的值，使用 any 类型会关闭 TypeScript 的类型检查。虽然灵活，但应该尽量避免使用。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码中变量值的变化。"
    },
    {
      "id": 9,
      "title": "Void 类型",
      "description": "void 类型通常用在什么地方？",
      "code": "function sayHello(): void {\n  console.log('Hello!');\n}",
      "options": [
        {
          "id": "A",
          "text": "表示函数没有返回值"
        },
        {
          "id": "B",
          "text": "表示函数有返回值"
        },
        {
          "id": "C",
          "text": "表示变量为空"
        },
        {
          "id": "D",
          "text": "表示数组类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "void 类型表示没有任何类型，通常用作函数的返回类型，表示函数不返回任何值。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察函数的返回值情况。"
    },
    {
      "id": 10,
      "title": "Null 和 Undefined",
      "description": "在 TypeScript 中，null 和 undefined 的关系是？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "它们是完全相同的"
        },
        {
          "id": "B",
          "text": "它们是不同的类型，但在严格模式下有特殊规则"
        },
        {
          "id": "C",
          "text": "null 是 undefined 的子类型"
        },
        {
          "id": "D",
          "text": "它们不能在 TypeScript 中使用"
        }
      ],
      "correctAnswer": "B",
      "explanation": "null 和 undefined 在 TypeScript 中是不同的类型。在严格空检查模式下，它们只能赋值给自己和 any 类型。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "考虑 TypeScript 的严格模式设置。"
    },
    {
      "id": 11,
      "title": "Never 类型",
      "description": "never 类型表示什么？",
      "code": "function error(message: string): never {\n  throw new Error(message);\n}",
      "options": [
        {
          "id": "A",
          "text": "表示永远不会有返回值的类型"
        },
        {
          "id": "B",
          "text": "表示空值"
        },
        {
          "id": "C",
          "text": "表示任意类型"
        },
        {
          "id": "D",
          "text": "表示布尔类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "never 类型表示永远不会有返回值的类型，通常用于总是抛出异常或无限循环的函数。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察函数的执行流程。"
    },
    {
      "id": 12,
      "title": "类型断言",
      "description": "以下哪种是正确的类型断言语法？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "<string>someValue"
        },
        {
          "id": "B",
          "text": "someValue as string"
        },
        {
          "id": "C",
          "text": "以上两种都正确"
        },
        {
          "id": "D",
          "text": "string(someValue)"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 支持两种类型断言语法：<类型>值 和 值 as 类型。在 JSX 中推荐使用 as 语法。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "TypeScript 提供了多种类型断言的写法。"
    },
    {
      "id": 13,
      "title": "联合类型",
      "description": "什么是联合类型？",
      "code": "let value: string | number = 'hello';",
      "options": [
        {
          "id": "A",
          "text": "表示值可以是多种类型中的一种"
        },
        {
          "id": "B",
          "text": "表示值必须同时是多种类型"
        },
        {
          "id": "C",
          "text": "表示数组类型"
        },
        {
          "id": "D",
          "text": "表示对象类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "联合类型使用 | 符号连接多个类型，表示值可以是这些类型中的任意一种。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "注意代码中的 | 符号的含义。"
    },
    {
      "id": 14,
      "title": "交叉类型",
      "description": "交叉类型使用什么符号？",
      "code": "type Person = { name: string } & { age: number };",
      "options": [
        {
          "id": "A",
          "text": "|"
        },
        {
          "id": "B",
          "text": "&"
        },
        {
          "id": "C",
          "text": "+"
        },
        {
          "id": "D",
          "text": "*"
        }
      ],
      "correctAnswer": "B",
      "explanation": "交叉类型使用 & 符号，表示同时具有多个类型的特性。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码示例中连接类型的符号。"
    },
    {
      "id": 15,
      "title": "函数类型声明",
      "description": "以下哪种是正确的函数类型声明？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "function add(a: number, b: number): number { return a + b; }"
        },
        {
          "id": "B",
          "text": "let add: (a: number, b: number) => number;"
        },
        {
          "id": "C",
          "text": "以上两种都正确"
        },
        {
          "id": "D",
          "text": "function add: number(a, b) { return a + b; }"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 支持多种函数类型声明方式，包括函数声明和函数类型表达式。",
      "category": "函数",
      "difficulty": "基础",
      "hint": "考虑不同的函数定义方式。"
    },
    {
      "id": 16,
      "title": "可选参数",
      "description": "如何声明一个可选参数？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "function greet(name: string, age: number?) { }"
        },
        {
          "id": "B",
          "text": "function greet(name: string, age?: number) { }"
        },
        {
          "id": "C",
          "text": "function greet(name: string, optional age: number) { }"
        },
        {
          "id": "D",
          "text": "function greet(name: string, age: number | undefined) { }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "可选参数使用 ? 符号标记，写在参数名后面、类型前面。",
      "category": "函数",
      "difficulty": "基础",
      "hint": "注意 ? 符号的位置。"
    },
    {
      "id": 17,
      "title": "默认参数",
      "description": "以下哪个是正确的默认参数语法？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "function greet(name: string = 'World') { }"
        },
        {
          "id": "B",
          "text": "function greet(name: string := 'World') { }"
        },
        {
          "id": "C",
          "text": "function greet(name: string default 'World') { }"
        },
        {
          "id": "D",
          "text": "function greet(default name: string = 'World') { }"
        }
      ],
      "correctAnswer": "A",
      "explanation": "默认参数使用 = 符号设置默认值，语法与 JavaScript 相同。",
      "category": "函数",
      "difficulty": "基础",
      "hint": "默认参数的语法与 JavaScript 一致。"
    },
    {
      "id": 18,
      "title": "剩余参数",
      "description": "如何声明剩余参数？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "function sum(numbers: number[]) { }"
        },
        {
          "id": "B",
          "text": "function sum(...numbers: number[]) { }"
        },
        {
          "id": "C",
          "text": "function sum(rest numbers: number[]) { }"
        },
        {
          "id": "D",
          "text": "function sum(numbers...: number[]) { }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "剩余参数使用 ... 语法，可以接收任意数量的参数并组成数组。",
      "category": "函数",
      "difficulty": "基础",
      "hint": "注意三个点的使用位置。"
    },
    {
      "id": 19,
      "title": "对象类型",
      "description": "以下哪种是正确的对象类型声明？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "let person: { name: string; age: number } = { name: 'John', age: 30 };"
        },
        {
          "id": "B",
          "text": "let person: { name string, age number } = { name: 'John', age: 30 };"
        },
        {
          "id": "C",
          "text": "let person: object = { name: 'John', age: 30 };"
        },
        {
          "id": "D",
          "text": "选项 A 和 C 都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "可以使用对象字面量类型或 object 类型来声明对象，但对象字面量类型更具体和安全。",
      "category": "对象",
      "difficulty": "基础",
      "hint": "考虑不同的对象类型声明方式。"
    },
    {
      "id": 20,
      "title": "接口基础",
      "description": "什么是 TypeScript 接口？",
      "code": "interface Person {\n  name: string;\n  age: number;\n}",
      "options": [
        {
          "id": "A",
          "text": "定义对象结构的契约"
        },
        {
          "id": "B",
          "text": "一种类"
        },
        {
          "id": "C",
          "text": "一种函数"
        },
        {
          "id": "D",
          "text": "一种变量"
        }
      ],
      "correctAnswer": "A",
      "explanation": "接口是定义对象结构的契约，描述了对象应该具有哪些属性和方法。",
      "category": "接口",
      "difficulty": "基础",
      "hint": "思考接口的作用和用途。"
    },
    {
      "id": 21,
      "title": "接口可选属性",
      "description": "如何在接口中声明可选属性？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "interface Person { name: string; age: number?; }"
        },
        {
          "id": "B",
          "text": "interface Person { name: string; age?: number; }"
        },
        {
          "id": "C",
          "text": "interface Person { name: string; optional age: number; }"
        },
        {
          "id": "D",
          "text": "interface Person { name: string; age: number | undefined; }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "接口中的可选属性使用 ? 符号标记，写在属性名后面。",
      "category": "接口",
      "difficulty": "基础",
      "hint": "可选属性的语法与可选参数类似。"
    },
    {
      "id": 22,
      "title": "只读属性",
      "description": "如何在接口中声明只读属性？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "interface Person { const name: string; }"
        },
        {
          "id": "B",
          "text": "interface Person { readonly name: string; }"
        },
        {
          "id": "C",
          "text": "interface Person { final name: string; }"
        },
        {
          "id": "D",
          "text": "interface Person { immutable name: string; }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "只读属性使用 readonly 关键字声明，表示属性只能在创建时赋值。",
      "category": "接口",
      "difficulty": "基础",
      "hint": "注意 readonly 关键字的使用。"
    },
    {
      "id": 23,
      "title": "类的基本语法",
      "description": "以下哪个是正确的类声明？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "class Person { name: string; constructor(name: string) { this.name = name; } }"
        },
        {
          "id": "B",
          "text": "Person class { name: string; constructor(name: string) { this.name = name; } }"
        },
        {
          "id": "C",
          "text": "class Person: { name: string; constructor(name: string) { this.name = name; } }"
        },
        {
          "id": "D",
          "text": "define Person { name: string; constructor(name: string) { this.name = name; } }"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类使用 class 关键字声明，语法为 class 类名 { 类体 }。",
      "category": "类",
      "difficulty": "基础",
      "hint": "注意 class 关键字的位置。"
    },
    {
      "id": 24,
      "title": "访问修饰符",
      "description": "TypeScript 中有哪些访问修饰符？",
      "code": null,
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
          "text": "open, closed, sealed"
        },
        {
          "id": "D",
          "text": "visible, hidden, restricted"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持三种访问修饰符：public（公共）、private（私有）、protected（受保护）。",
      "category": "类",
      "difficulty": "基础",
      "hint": "这些修饰符控制成员的可访问性。"
    },
    {
      "id": 25,
      "title": "继承",
      "description": "TypeScript 中如何实现类的继承？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "class Child inherits Parent { }"
        },
        {
          "id": "B",
          "text": "class Child extends Parent { }"
        },
        {
          "id": "C",
          "text": "class Child implements Parent { }"
        },
        {
          "id": "D",
          "text": "class Child from Parent { }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "类的继承使用 extends 关键字，语法为 class 子类 extends 父类。",
      "category": "类",
      "difficulty": "基础",
      "hint": "注意继承关键字的选择。"
    },
    {
      "id": 26,
      "title": "抽象类",
      "description": "如何声明抽象类？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "virtual class Animal { }"
        },
        {
          "id": "B",
          "text": "abstract class Animal { }"
        },
        {
          "id": "C",
          "text": "interface class Animal { }"
        },
        {
          "id": "D",
          "text": "base class Animal { }"
        }
      ],
      "correctAnswer": "B",
      "explanation": "抽象类使用 abstract 关键字声明，不能被直接实例化。",
      "category": "类",
      "difficulty": "基础",
      "hint": "抽象类不能被直接创建实例。"
    },
    {
      "id": 27,
      "title": "泛型基础",
      "description": "什么是泛型？",
      "code": "function identity<T>(arg: T): T {\n  return arg;\n}",
      "options": [
        {
          "id": "A",
          "text": "一种可以在定义时不指定具体类型，在使用时指定类型的特性"
        },
        {
          "id": "B",
          "text": "一种特殊的类"
        },
        {
          "id": "C",
          "text": "一种特殊的接口"
        },
        {
          "id": "D",
          "text": "一种特殊的函数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "泛型允许我们在定义函数、类或接口时不指定具体的类型，而在使用时再指定类型，提供了类型安全和代码复用。",
      "category": "泛型",
      "difficulty": "基础",
      "hint": "观察代码中的 <T> 语法。"
    },
    {
      "id": 28,
      "title": "泛型约束",
      "description": "如何对泛型进行约束？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "function func<T extends string>(arg: T): T { }"
        },
        {
          "id": "B",
          "text": "function func<T implements string>(arg: T): T { }"
        },
        {
          "id": "C",
          "text": "function func<T: string>(arg: T): T { }"
        },
        {
          "id": "D",
          "text": "function func<T = string>(arg: T): T { }"
        }
      ],
      "correctAnswer": "A",
      "explanation": "泛型约束使用 extends 关键字，限制泛型必须符合某种类型。",
      "category": "泛型",
      "difficulty": "基础",
      "hint": "约束泛型的语法使用 extends。"
    },
    {
      "id": 29,
      "title": "模块导出",
      "description": "以下哪种是正确的模块导出语法？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "export function myFunction() { }"
        },
        {
          "id": "B",
          "text": "export default function myFunction() { }"
        },
        {
          "id": "C",
          "text": "export { myFunction };"
        },
        {
          "id": "D",
          "text": "以上都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 支持多种导出语法：命名导出、默认导出、批量导出等。",
      "category": "模块",
      "difficulty": "基础",
      "hint": "TypeScript 支持多种模块导出方式。"
    },
    {
      "id": 30,
      "title": "模块导入",
      "description": "以下哪种是正确的模块导入语法？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "import { myFunction } from './module';"
        },
        {
          "id": "B",
          "text": "import myFunction from './module';"
        },
        {
          "id": "C",
          "text": "import * as myModule from './module';"
        },
        {
          "id": "D",
          "text": "以上都正确"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 支持多种导入语法：命名导入、默认导入、命名空间导入等。",
      "category": "模块",
      "difficulty": "基础",
      "hint": "TypeScript 支持多种模块导入方式。"
    },
    {
      "id": 31,
      "title": "命名空间",
      "description": "如何声明命名空间？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "namespace MyNamespace { }"
        },
        {
          "id": "B",
          "text": "module MyNamespace { }"
        },
        {
          "id": "C",
          "text": "以上两种都正确"
        },
        {
          "id": "D",
          "text": "package MyNamespace { }"
        }
      ],
      "correctAnswer": "C",
      "explanation": "TypeScript 支持 namespace 和 module 两种命名空间声明语法，但推荐使用 namespace。",
      "category": "模块",
      "difficulty": "基础",
      "hint": "TypeScript 有两种命名空间语法。"
    },
    {
      "id": 32,
      "title": "类型别名",
      "description": "如何创建类型别名？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "type StringOrNumber = string | number;"
        },
        {
          "id": "B",
          "text": "alias StringOrNumber = string | number;"
        },
        {
          "id": "C",
          "text": "typedef StringOrNumber = string | number;"
        },
        {
          "id": "D",
          "text": "define StringOrNumber = string | number;"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型别名使用 type 关键字创建，可以为复杂类型创建简短的名称。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "注意 type 关键字的使用。"
    },
    {
      "id": 33,
      "title": "字符串字面量类型",
      "description": "什么是字符串字面量类型？",
      "code": "type Direction = 'up' | 'down' | 'left' | 'right';",
      "options": [
        {
          "id": "A",
          "text": "只能是特定字符串值的类型"
        },
        {
          "id": "B",
          "text": "任意字符串类型"
        },
        {
          "id": "C",
          "text": "数字类型"
        },
        {
          "id": "D",
          "text": "布尔类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "字符串字面量类型限制变量只能是特定的字符串值之一，提供了更精确的类型控制。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码中的具体字符串值。"
    },
    {
      "id": 34,
      "title": "数字字面量类型",
      "description": "以下哪个是有效的数字字面量类型？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;"
        },
        {
          "id": "B",
          "text": "type DiceRoll = number;"
        },
        {
          "id": "C",
          "text": "type DiceRoll = 'one' | 'two' | 'three';"
        },
        {
          "id": "D",
          "text": "type DiceRoll = boolean;"
        }
      ],
      "correctAnswer": "A",
      "explanation": "数字字面量类型限制变量只能是特定的数字值之一。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "数字字面量类型使用具体的数字值。"
    },
    {
      "id": 35,
      "title": "索引签名",
      "description": "什么是索引签名？",
      "code": "interface StringDictionary {\n  [key: string]: string;\n}",
      "options": [
        {
          "id": "A",
          "text": "允许对象具有任意数量的属性"
        },
        {
          "id": "B",
          "text": "限制对象只能有固定属性"
        },
        {
          "id": "C",
          "text": "定义数组类型"
        },
        {
          "id": "D",
          "text": "定义函数类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "索引签名允许对象具有任意数量的属性，只要键和值的类型符合签名要求。",
      "category": "接口",
      "difficulty": "基础",
      "hint": "观察代码中的方括号语法。"
    },
    {
      "id": 36,
      "title": "映射类型基础",
      "description": "以下哪个是 TypeScript 内置的映射类型？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "Partial<T>"
        },
        {
          "id": "B",
          "text": "Required<T>"
        },
        {
          "id": "C",
          "text": "Readonly<T>"
        },
        {
          "id": "D",
          "text": "以上都是"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 提供了多个内置映射类型，如 Partial、Required、Readonly 等，用于转换现有类型。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "这些都是 TypeScript 的内置工具类型。"
    },
    {
      "id": 37,
      "title": "条件类型基础",
      "description": "条件类型的语法是什么？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "T extends U ? X : Y"
        },
        {
          "id": "B",
          "text": "T if U then X else Y"
        },
        {
          "id": "C",
          "text": "T === U ? X : Y"
        },
        {
          "id": "D",
          "text": "T instanceof U ? X : Y"
        }
      ],
      "correctAnswer": "A",
      "explanation": "条件类型使用三元运算符语法：T extends U ? X : Y，根据类型关系选择不同的类型。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "条件类型类似于三元运算符。"
    },
    {
      "id": 38,
      "title": "keyof 操作符",
      "description": "keyof 操作符的作用是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n}\ntype PersonKeys = keyof Person;",
      "options": [
        {
          "id": "A",
          "text": "获取对象类型的所有键名"
        },
        {
          "id": "B",
          "text": "获取对象的值"
        },
        {
          "id": "C",
          "text": "创建新对象"
        },
        {
          "id": "D",
          "text": "删除对象属性"
        }
      ],
      "correctAnswer": "A",
      "explanation": "keyof 操作符用于获取对象类型的所有键名，返回键名的联合类型。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "观察 PersonKeys 会是什么类型。"
    },
    {
      "id": 39,
      "title": "typeof 操作符",
      "description": "在 TypeScript 中，typeof 操作符可以用来做什么？",
      "code": "const person = { name: 'John', age: 30 };\ntype PersonType = typeof person;",
      "options": [
        {
          "id": "A",
          "text": "获取变量的类型"
        },
        {
          "id": "B",
          "text": "检查变量的值"
        },
        {
          "id": "C",
          "text": "创建新变量"
        },
        {
          "id": "D",
          "text": "删除变量"
        }
      ],
      "correctAnswer": "A",
      "explanation": "typeof 操作符可以获取变量的类型，用于类型定义中。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "typeof 在类型上下文中的作用。"
    },
    {
      "id": 40,
      "title": "装饰器基础",
      "description": "装饰器是什么？",
      "code": "@Component\nclass MyClass { }",
      "options": [
        {
          "id": "A",
          "text": "一种为类、方法、属性添加元数据或修改行为的特性"
        },
        {
          "id": "B",
          "text": "一种特殊的函数"
        },
        {
          "id": "C",
          "text": "一种特殊的类"
        },
        {
          "id": "D",
          "text": "一种特殊的接口"
        }
      ],
      "correctAnswer": "A",
      "explanation": "装饰器是一种特殊的声明，可以附加到类、方法、属性或参数上，用于添加元数据或修改行为。",
      "category": "装饰器",
      "difficulty": "基础",
      "hint": "观察代码中的 @ 符号。"
    },
    {
      "id": 41,
      "title": "类型守卫",
      "description": "什么是类型守卫？",
      "code": "function isString(value: any): value is string {\n  return typeof value === 'string';\n}",
      "options": [
        {
          "id": "A",
          "text": "用于在运行时检查类型的函数"
        },
        {
          "id": "B",
          "text": "用于创建新类型的函数"
        },
        {
          "id": "C",
          "text": "用于删除类型的函数"
        },
        {
          "id": "D",
          "text": "用于转换类型的函数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型守卫是用于在运行时检查类型的函数，帮助 TypeScript 进行类型推断。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "注意函数返回类型中的 'is' 关键字。"
    },
    {
      "id": 42,
      "title": "可辨识联合",
      "description": "什么是可辨识联合？",
      "code": "interface Square {\n  kind: 'square';\n  size: number;\n}\ninterface Circle {\n  kind: 'circle';\n  radius: number;\n}\ntype Shape = Square | Circle;",
      "options": [
        {
          "id": "A",
          "text": "具有共同字面量类型属性的联合类型"
        },
        {
          "id": "B",
          "text": "普通的联合类型"
        },
        {
          "id": "C",
          "text": "交叉类型"
        },
        {
          "id": "D",
          "text": "数组类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "可辨识联合是具有共同字面量类型属性的联合类型，可以通过该属性区分不同的类型。",
      "category": "高级类型",
      "difficulty": "基础",
      "hint": "观察两个接口中的 kind 属性。"
    },
    {
      "id": 43,
      "title": "模块解析",
      "description": "TypeScript 支持哪些模块解析策略？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "Node 和 Classic"
        },
        {
          "id": "B",
          "text": "AMD 和 CommonJS"
        },
        {
          "id": "C",
          "text": "ES6 和 SystemJS"
        },
        {
          "id": "D",
          "text": "UMD 和 IIFE"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持两种模块解析策略：Node（模拟 Node.js 的解析）和 Classic（TypeScript 1.6 之前的默认策略）。",
      "category": "模块",
      "difficulty": "基础",
      "hint": "这是 TypeScript 编译器的配置选项。"
    },
    {
      "id": 44,
      "title": "声明文件",
      "description": "声明文件的扩展名是什么？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": ".d.ts"
        },
        {
          "id": "B",
          "text": ".ts"
        },
        {
          "id": "C",
          "text": ".js"
        },
        {
          "id": "D",
          "text": ".tsx"
        }
      ],
      "correctAnswer": "A",
      "explanation": "声明文件使用 .d.ts 扩展名，用于为 JavaScript 库提供类型信息。",
      "category": "模块",
      "difficulty": "基础",
      "hint": "声明文件专门用于类型声明。"
    },
    {
      "id": 45,
      "title": "编译选项",
      "description": "TypeScript 的配置文件名是什么？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "tsconfig.json"
        },
        {
          "id": "B",
          "text": "typescript.json"
        },
        {
          "id": "C",
          "text": "config.ts"
        },
        {
          "id": "D",
          "text": "ts.config"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 的配置文件名为 tsconfig.json，用于配置编译选项和项目设置。",
      "category": "配置",
      "difficulty": "基础",
      "hint": "这是 TypeScript 项目的标准配置文件。"
    },
    {
      "id": 46,
      "title": "严格模式",
      "description": "TypeScript 的严格模式包括哪些检查？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "strictNullChecks, noImplicitAny, strictFunctionTypes 等"
        },
        {
          "id": "B",
          "text": "只有 strictNullChecks"
        },
        {
          "id": "C",
          "text": "只有 noImplicitAny"
        },
        {
          "id": "D",
          "text": "没有特殊检查"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 的严格模式包括多个检查选项，如 strictNullChecks、noImplicitAny、strictFunctionTypes 等。",
      "category": "配置",
      "difficulty": "基础",
      "hint": "严格模式是多个检查选项的组合。"
    },
    {
      "id": 47,
      "title": "编译目标",
      "description": "TypeScript 可以编译到哪些 JavaScript 版本？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "ES3, ES5, ES6/ES2015, ES2017, ES2018, ES2019, ES2020 等"
        },
        {
          "id": "B",
          "text": "只能编译到 ES5"
        },
        {
          "id": "C",
          "text": "只能编译到 ES6"
        },
        {
          "id": "D",
          "text": "只能编译到最新版本"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持编译到多个 JavaScript 版本，从 ES3 到最新的 ES 版本。",
      "category": "配置",
      "difficulty": "基础",
      "hint": "TypeScript 支持多个编译目标。"
    },
    {
      "id": 48,
      "title": "JSX 支持",
      "description": "TypeScript 如何支持 JSX？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "通过 .tsx 文件扩展名和 jsx 编译选项"
        },
        {
          "id": "B",
          "text": "不支持 JSX"
        },
        {
          "id": "C",
          "text": "只能在 .ts 文件中使用"
        },
        {
          "id": "D",
          "text": "需要额外的插件"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 通过 .tsx 文件扩展名和 jsx 编译选项来支持 JSX 语法。",
      "category": "配置",
      "difficulty": "基础",
      "hint": "JSX 需要特殊的文件扩展名。"
    },
    {
      "id": 49,
      "title": "类型推断",
      "description": "TypeScript 的类型推断是什么？",
      "code": "let x = 3; // TypeScript 推断 x 为 number 类型",
      "options": [
        {
          "id": "A",
          "text": "TypeScript 自动推断变量类型的能力"
        },
        {
          "id": "B",
          "text": "手动指定类型的过程"
        },
        {
          "id": "C",
          "text": "类型转换的过程"
        },
        {
          "id": "D",
          "text": "类型检查的过程"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型推断是 TypeScript 根据代码上下文自动推断变量类型的能力，减少了显式类型注解的需要。",
      "category": "类型系统",
      "difficulty": "基础",
      "hint": "观察代码中没有显式类型声明的情况。"
    },
    {
      "id": 50,
      "title": "最佳实践",
      "description": "以下哪个是 TypeScript 的最佳实践？",
      "code": null,
      "options": [
        {
          "id": "A",
          "text": "尽量避免使用 any 类型"
        },
        {
          "id": "B",
          "text": "启用严格模式"
        },
        {
          "id": "C",
          "text": "使用有意义的接口和类型名称"
        },
        {
          "id": "D",
          "text": "以上都是"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 的最佳实践包括：避免使用 any、启用严格模式、使用有意义的命名、充分利用类型系统等。",
      "category": "最佳实践",
      "difficulty": "基础",
      "hint": "好的 TypeScript 代码应该充分利用类型系统的优势。"
    }
  ]
};

// 提供一个全局访问函数
window.getBeginnerQuestionsData = function() {
  return window.BEGINNER_QUESTIONS_DATA;
};

console.log('零基础入门 questions data loaded:', window.BEGINNER_QUESTIONS_DATA.questions.length, 'questions');
