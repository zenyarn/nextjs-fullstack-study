/**
 * 进阶提升 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: 2025/8/19 11:57:07
 * 题目数量: 50
 */

window.INTERMEDIATE_QUESTIONS_DATA = {
  "stage": "intermediate",
  "title": "进阶语法",
  "description": "TypeScript 进阶特性与高级语法",
  "totalQuestions": 50,
  "questions": [
    {
      "id": 1,
      "title": "高级泛型约束",
      "description": "以下代码中，T extends keyof U 的含义是什么？",
      "code": "function getProperty<T, U>(obj: U, key: T extends keyof U ? T : never): U[T] {\n  return obj[key];\n}",
      "options": [
        {
          "id": "A",
          "text": "T 必须是 U 的键名之一"
        },
        {
          "id": "B",
          "text": "T 必须是 U 的子类型"
        },
        {
          "id": "C",
          "text": "T 必须是字符串类型"
        },
        {
          "id": "D",
          "text": "T 可以是任意类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "T extends keyof U 表示泛型 T 必须是类型 U 的键名之一，这确保了类型安全的属性访问。",
      "category": "泛型",
      "difficulty": "进阶",
      "hint": "keyof 操作符返回对象类型的所有键名。"
    },
    {
      "id": 2,
      "title": "条件类型推断",
      "description": "以下条件类型的作用是什么？",
      "code": "type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;",
      "options": [
        {
          "id": "A",
          "text": "获取函数类型的返回值类型"
        },
        {
          "id": "B",
          "text": "获取函数类型的参数类型"
        },
        {
          "id": "C",
          "text": "检查是否为函数类型"
        },
        {
          "id": "D",
          "text": "创建新的函数类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个条件类型使用 infer 关键字推断函数的返回值类型。如果 T 是函数类型，则返回其返回值类型 R，否则返回 any。",
      "category": "条件类型",
      "difficulty": "进阶",
      "hint": "注意 infer R 的位置和作用。"
    },
    {
      "id": 3,
      "title": "映射类型修饰符",
      "description": "以下映射类型的作用是什么？",
      "code": "type Mutable<T> = {\n  -readonly [P in keyof T]: T[P];\n};",
      "options": [
        {
          "id": "A",
          "text": "移除所有属性的 readonly 修饰符"
        },
        {
          "id": "B",
          "text": "添加 readonly 修饰符"
        },
        {
          "id": "C",
          "text": "移除所有属性的可选修饰符"
        },
        {
          "id": "D",
          "text": "添加可选修饰符"
        }
      ],
      "correctAnswer": "A",
      "explanation": "-readonly 语法用于移除映射类型中的 readonly 修饰符，使所有属性变为可变的。",
      "category": "映射类型",
      "difficulty": "进阶",
      "hint": "注意减号 (-) 的作用。"
    },
    {
      "id": 4,
      "title": "模板字面量类型",
      "description": "以下模板字面量类型会产生什么结果？",
      "code": "type EventName<T extends string> = `on${Capitalize<T>}`;\ntype ButtonEvent = EventName<'click'>;",
      "options": [
        {
          "id": "A",
          "text": "'onClick'"
        },
        {
          "id": "B",
          "text": "'onclick'"
        },
        {
          "id": "C",
          "text": "'onCLICK'"
        },
        {
          "id": "D",
          "text": "'on click'"
        }
      ],
      "correctAnswer": "A",
      "explanation": "模板字面量类型结合 Capitalize 工具类型，将 'click' 首字母大写后与 'on' 拼接，结果为 'onClick'。",
      "category": "模板字面量类型",
      "difficulty": "进阶",
      "hint": "Capitalize 会将首字母大写。"
    },
    {
      "id": 5,
      "title": "递归类型定义",
      "description": "以下递归类型定义的作用是什么？",
      "code": "type DeepReadonly<T> = {\n  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];\n};",
      "options": [
        {
          "id": "A",
          "text": "深度设置所有属性为只读"
        },
        {
          "id": "B",
          "text": "只设置第一层属性为只读"
        },
        {
          "id": "C",
          "text": "移除只读属性"
        },
        {
          "id": "D",
          "text": "检查对象是否只读"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个递归类型定义会深度遍历对象的所有层级，将每个属性都设置为只读，包括嵌套对象的属性。",
      "category": "递归类型",
      "difficulty": "进阶",
      "hint": "注意递归调用 DeepReadonly<T[P]>。"
    },
    {
      "id": 6,
      "title": "分布式条件类型",
      "description": "以下代码的执行结果是什么？",
      "code": "type ToArray<T> = T extends any ? T[] : never;\ntype Result = ToArray<string | number>;",
      "options": [
        {
          "id": "A",
          "text": "string[] | number[]"
        },
        {
          "id": "B",
          "text": "(string | number)[]"
        },
        {
          "id": "C",
          "text": "never"
        },
        {
          "id": "D",
          "text": "any[]"
        }
      ],
      "correctAnswer": "A",
      "explanation": "当条件类型作用于联合类型时，会分布式地应用到每个成员上，所以 string | number 会变成 string[] | number[]。",
      "category": "条件类型",
      "difficulty": "进阶",
      "hint": "联合类型在条件类型中会分布式处理。"
    },
    {
      "id": 7,
      "title": "类型谓词",
      "description": "以下类型谓词函数的作用是什么？",
      "code": "function isNumber(value: unknown): value is number {\n  return typeof value === 'number';\n}",
      "options": [
        {
          "id": "A",
          "text": "类型守卫，帮助 TypeScript 推断类型"
        },
        {
          "id": "B",
          "text": "类型转换函数"
        },
        {
          "id": "C",
          "text": "普通的布尔函数"
        },
        {
          "id": "D",
          "text": "类型检查函数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型谓词函数使用 'value is type' 语法，作为类型守卫帮助 TypeScript 在条件分支中正确推断类型。",
      "category": "类型守卫",
      "difficulty": "进阶",
      "hint": "注意返回类型中的 'is' 关键字。"
    },
    {
      "id": 8,
      "title": "断言函数",
      "description": "以下断言函数的特点是什么？",
      "code": "function assertIsNumber(value: unknown): asserts value is number {\n  if (typeof value !== 'number') {\n    throw new Error('Not a number');\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "如果不抛出异常，TypeScript 会将参数类型缩窄为指定类型"
        },
        {
          "id": "B",
          "text": "总是返回 true"
        },
        {
          "id": "C",
          "text": "只是普通的检查函数"
        },
        {
          "id": "D",
          "text": "用于类型转换"
        }
      ],
      "correctAnswer": "A",
      "explanation": "断言函数使用 'asserts value is type' 语法，如果函数正常执行完毕（不抛出异常），TypeScript 会将参数的类型缩窄为指定类型。",
      "category": "断言函数",
      "difficulty": "进阶",
      "hint": "注意 'asserts' 关键字的作用。"
    },
    {
      "id": 9,
      "title": "索引访问类型",
      "description": "以下代码中 PersonName 的类型是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n  address: { city: string; country: string };\n}\ntype PersonName = Person['name'];",
      "options": [
        {
          "id": "A",
          "text": "string"
        },
        {
          "id": "B",
          "text": "Person"
        },
        {
          "id": "C",
          "text": "'name'"
        },
        {
          "id": "D",
          "text": "unknown"
        }
      ],
      "correctAnswer": "A",
      "explanation": "索引访问类型 Person['name'] 获取 Person 接口中 name 属性的类型，即 string。",
      "category": "索引访问类型",
      "difficulty": "进阶",
      "hint": "方括号语法用于访问类型的属性类型。"
    },
    {
      "id": 10,
      "title": "多重索引访问",
      "description": "以下代码中 CityType 的类型是什么？",
      "code": "interface Person {\n  address: { city: string; country: string };\n}\ntype CityType = Person['address']['city'];",
      "options": [
        {
          "id": "A",
          "text": "string"
        },
        {
          "id": "B",
          "text": "{ city: string; country: string }"
        },
        {
          "id": "C",
          "text": "Person"
        },
        {
          "id": "D",
          "text": "'city'"
        }
      ],
      "correctAnswer": "A",
      "explanation": "多重索引访问类型可以深入访问嵌套对象的属性类型，Person['address']['city'] 最终得到 string 类型。",
      "category": "索引访问类型",
      "difficulty": "进阶",
      "hint": "可以链式访问嵌套属性的类型。"
    },
    {
      "id": 11,
      "title": "联合类型的索引访问",
      "description": "以下代码的结果类型是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n}\ntype NameOrAge = Person['name' | 'age'];",
      "options": [
        {
          "id": "A",
          "text": "string | number"
        },
        {
          "id": "B",
          "text": "string"
        },
        {
          "id": "C",
          "text": "number"
        },
        {
          "id": "D",
          "text": "'name' | 'age'"
        }
      ],
      "correctAnswer": "A",
      "explanation": "当使用联合类型作为索引时，结果是对应属性类型的联合，即 string | number。",
      "category": "索引访问类型",
      "difficulty": "进阶",
      "hint": "联合类型的索引访问会产生类型的联合。"
    },
    {
      "id": 12,
      "title": "Exclude 工具类型",
      "description": "Exclude<T, U> 的作用是什么？",
      "code": "type Result = Exclude<'a' | 'b' | 'c', 'a' | 'b'>;",
      "options": [
        {
          "id": "A",
          "text": "从 T 中排除可以赋值给 U 的类型，结果为 'c'"
        },
        {
          "id": "B",
          "text": "从 T 中提取可以赋值给 U 的类型"
        },
        {
          "id": "C",
          "text": "T 和 U 的交集"
        },
        {
          "id": "D",
          "text": "T 和 U 的并集"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Exclude<T, U> 从联合类型 T 中排除可以赋值给 U 的类型，这里排除 'a' 和 'b'，剩下 'c'。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Exclude 是排除的意思。"
    },
    {
      "id": 13,
      "title": "Extract 工具类型",
      "description": "Extract<T, U> 的作用是什么？",
      "code": "type Result = Extract<'a' | 'b' | 'c', 'a' | 'b'>;",
      "options": [
        {
          "id": "A",
          "text": "从 T 中提取可以赋值给 U 的类型，结果为 'a' | 'b'"
        },
        {
          "id": "B",
          "text": "从 T 中排除可以赋值给 U 的类型"
        },
        {
          "id": "C",
          "text": "T 和 U 的差集"
        },
        {
          "id": "D",
          "text": "T 和 U 的并集"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Extract<T, U> 从联合类型 T 中提取可以赋值给 U 的类型，这里提取出 'a' 和 'b'。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Extract 是提取的意思，与 Exclude 相反。"
    },
    {
      "id": 14,
      "title": "NonNullable 工具类型",
      "description": "NonNullable<T> 的作用是什么？",
      "code": "type Result = NonNullable<string | number | null | undefined>;",
      "options": [
        {
          "id": "A",
          "text": "从 T 中排除 null 和 undefined，结果为 string | number"
        },
        {
          "id": "B",
          "text": "只保留 null 和 undefined"
        },
        {
          "id": "C",
          "text": "检查 T 是否为 null"
        },
        {
          "id": "D",
          "text": "将 T 转换为可空类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "NonNullable<T> 从类型 T 中排除 null 和 undefined，只保留非空类型。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "NonNullable 排除空值类型。"
    },
    {
      "id": 15,
      "title": "Pick 工具类型",
      "description": "Pick<T, K> 的作用是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n  email: string;\n}\ntype PersonName = Pick<Person, 'name' | 'age'>;",
      "options": [
        {
          "id": "A",
          "text": "从 T 中选择指定的属性 K 构成新类型"
        },
        {
          "id": "B",
          "text": "从 T 中排除指定的属性 K"
        },
        {
          "id": "C",
          "text": "检查 T 是否包含属性 K"
        },
        {
          "id": "D",
          "text": "将 T 的所有属性设为可选"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Pick<T, K> 从类型 T 中选择指定的属性 K，构成一个新的类型。这里选择 name 和 age 属性。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Pick 是挑选的意思。"
    },
    {
      "id": 16,
      "title": "Omit 工具类型",
      "description": "Omit<T, K> 的作用是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n  email: string;\n}\ntype PersonWithoutEmail = Omit<Person, 'email'>;",
      "options": [
        {
          "id": "A",
          "text": "从 T 中排除指定的属性 K 构成新类型"
        },
        {
          "id": "B",
          "text": "从 T 中选择指定的属性 K"
        },
        {
          "id": "C",
          "text": "将 T 的属性 K 设为可选"
        },
        {
          "id": "D",
          "text": "将 T 的属性 K 设为必需"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Omit<T, K> 从类型 T 中排除指定的属性 K，构成一个新的类型。这里排除 email 属性。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Omit 是省略的意思，与 Pick 相反。"
    },
    {
      "id": 17,
      "title": "Record 工具类型",
      "description": "Record<K, T> 的作用是什么？",
      "code": "type PageInfo = Record<'home' | 'about' | 'contact', { title: string; url: string }>;",
      "options": [
        {
          "id": "A",
          "text": "构造一个对象类型，键为 K，值为 T"
        },
        {
          "id": "B",
          "text": "从对象中记录指定的属性"
        },
        {
          "id": "C",
          "text": "检查对象是否包含指定键"
        },
        {
          "id": "D",
          "text": "将对象转换为数组"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Record<K, T> 构造一个对象类型，其属性键为 K 类型，属性值为 T 类型。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Record 用于构造对象类型。"
    },
    {
      "id": 18,
      "title": "Parameters 工具类型",
      "description": "Parameters<T> 的作用是什么？",
      "code": "function greet(name: string, age: number): string {\n  return `Hello ${name}, you are ${age}`;\n}\ntype GreetParams = Parameters<typeof greet>;",
      "options": [
        {
          "id": "A",
          "text": "获取函数类型的参数类型元组，结果为 [string, number]"
        },
        {
          "id": "B",
          "text": "获取函数的返回值类型"
        },
        {
          "id": "C",
          "text": "获取函数的名称"
        },
        {
          "id": "D",
          "text": "检查是否为函数类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Parameters<T> 获取函数类型 T 的参数类型，以元组形式返回。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Parameters 获取函数参数类型。"
    },
    {
      "id": 19,
      "title": "ConstructorParameters 工具类型",
      "description": "ConstructorParameters<T> 的作用是什么？",
      "code": "class Person {\n  constructor(name: string, age: number) {}\n}\ntype PersonConstructorParams = ConstructorParameters<typeof Person>;",
      "options": [
        {
          "id": "A",
          "text": "获取构造函数的参数类型元组"
        },
        {
          "id": "B",
          "text": "获取类的实例类型"
        },
        {
          "id": "C",
          "text": "获取类的静态属性"
        },
        {
          "id": "D",
          "text": "检查是否为构造函数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "ConstructorParameters<T> 获取构造函数类型 T 的参数类型，以元组形式返回。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "类似于 Parameters，但针对构造函数。"
    },
    {
      "id": 20,
      "title": "InstanceType 工具类型",
      "description": "InstanceType<T> 的作用是什么？",
      "code": "class Person {\n  name: string;\n  constructor(name: string) {\n    this.name = name;\n  }\n}\ntype PersonInstance = InstanceType<typeof Person>;",
      "options": [
        {
          "id": "A",
          "text": "获取构造函数的实例类型"
        },
        {
          "id": "B",
          "text": "获取构造函数的参数类型"
        },
        {
          "id": "C",
          "text": "获取类的静态类型"
        },
        {
          "id": "D",
          "text": "检查是否为类实例"
        }
      ],
      "correctAnswer": "A",
      "explanation": "InstanceType<T> 获取构造函数类型 T 的实例类型，即通过该构造函数创建的对象的类型。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Instance 指的是类的实例。"
    },
    {
      "id": 21,
      "title": "ThisParameterType 工具类型",
      "description": "ThisParameterType<T> 的作用是什么？",
      "code": "function greet(this: { name: string }, message: string) {\n  return `${this.name}: ${message}`;\n}\ntype ThisType = ThisParameterType<typeof greet>;",
      "options": [
        {
          "id": "A",
          "text": "提取函数类型中 this 参数的类型"
        },
        {
          "id": "B",
          "text": "获取函数的返回值类型"
        },
        {
          "id": "C",
          "text": "获取函数的参数类型"
        },
        {
          "id": "D",
          "text": "检查函数是否有 this 参数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "ThisParameterType<T> 提取函数类型中 this 参数的类型，这里是 { name: string }。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "关注函数的 this 参数类型。"
    },
    {
      "id": 22,
      "title": "OmitThisParameter 工具类型",
      "description": "OmitThisParameter<T> 的作用是什么？",
      "code": "function greet(this: { name: string }, message: string): string {\n  return `${this.name}: ${message}`;\n}\ntype NewGreet = OmitThisParameter<typeof greet>;",
      "options": [
        {
          "id": "A",
          "text": "从函数类型中移除 this 参数"
        },
        {
          "id": "B",
          "text": "添加 this 参数到函数类型"
        },
        {
          "id": "C",
          "text": "获取 this 参数的类型"
        },
        {
          "id": "D",
          "text": "检查函数是否有 this 参数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "OmitThisParameter<T> 从函数类型中移除 this 参数，返回一个新的函数类型。",
      "category": "工具类型",
      "difficulty": "进阶",
      "hint": "Omit 表示移除。"
    },
    {
      "id": 23,
      "title": "模板字面量类型",
      "description": "以下模板字面量类型的结果是什么？",
      "code": "type EventName<T extends string> = `on${Capitalize<T>}`;\ntype ClickEvent = EventName<'click'>;",
      "options": [
        {
          "id": "A",
          "text": "'onClick'"
        },
        {
          "id": "B",
          "text": "'onCLICK'"
        },
        {
          "id": "C",
          "text": "'onclick'"
        },
        {
          "id": "D",
          "text": "'on' + 'click'"
        }
      ],
      "correctAnswer": "A",
      "explanation": "模板字面量类型结合 Capitalize 工具类型，将 'click' 首字母大写后与 'on' 拼接，得到 'onClick'。",
      "category": "模板字面量类型",
      "difficulty": "进阶",
      "hint": "Capitalize 将首字母大写。"
    },
    {
      "id": 24,
      "title": "Uppercase 工具类型",
      "description": "Uppercase<T> 的作用是什么？",
      "code": "type Result = Uppercase<'hello world'>;",
      "options": [
        {
          "id": "A",
          "text": "将字符串字面量类型转换为大写，结果为 'HELLO WORLD'"
        },
        {
          "id": "B",
          "text": "将字符串字面量类型转换为小写"
        },
        {
          "id": "C",
          "text": "将首字母大写"
        },
        {
          "id": "D",
          "text": "检查字符串是否为大写"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Uppercase<T> 将字符串字面量类型转换为全大写形式。",
      "category": "字符串工具类型",
      "difficulty": "进阶",
      "hint": "Uppercase 转换为大写。"
    },
    {
      "id": 25,
      "title": "Lowercase 工具类型",
      "description": "Lowercase<T> 的作用是什么？",
      "code": "type Result = Lowercase<'HELLO WORLD'>;",
      "options": [
        {
          "id": "A",
          "text": "将字符串字面量类型转换为小写，结果为 'hello world'"
        },
        {
          "id": "B",
          "text": "将字符串字面量类型转换为大写"
        },
        {
          "id": "C",
          "text": "将首字母小写"
        },
        {
          "id": "D",
          "text": "检查字符串是否为小写"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Lowercase<T> 将字符串字面量类型转换为全小写形式。",
      "category": "字符串工具类型",
      "difficulty": "进阶",
      "hint": "Lowercase 转换为小写。"
    },
    {
      "id": 26,
      "title": "Capitalize 工具类型",
      "description": "Capitalize<T> 的作用是什么？",
      "code": "type Result = Capitalize<'hello world'>;",
      "options": [
        {
          "id": "A",
          "text": "将字符串字面量类型的首字母大写，结果为 'Hello world'"
        },
        {
          "id": "B",
          "text": "将整个字符串转换为大写"
        },
        {
          "id": "C",
          "text": "将整个字符串转换为小写"
        },
        {
          "id": "D",
          "text": "将每个单词的首字母大写"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Capitalize<T> 只将字符串字面量类型的首字母转换为大写，其余保持不变。",
      "category": "字符串工具类型",
      "difficulty": "进阶",
      "hint": "只有首字母大写。"
    },
    {
      "id": 27,
      "title": "Uncapitalize 工具类型",
      "description": "Uncapitalize<T> 的作用是什么？",
      "code": "type Result = Uncapitalize<'Hello World'>;",
      "options": [
        {
          "id": "A",
          "text": "将字符串字面量类型的首字母小写，结果为 'hello World'"
        },
        {
          "id": "B",
          "text": "将整个字符串转换为小写"
        },
        {
          "id": "C",
          "text": "将整个字符串转换为大写"
        },
        {
          "id": "D",
          "text": "将每个单词的首字母小写"
        }
      ],
      "correctAnswer": "A",
      "explanation": "Uncapitalize<T> 只将字符串字面量类型的首字母转换为小写，其余保持不变。",
      "category": "字符串工具类型",
      "difficulty": "进阶",
      "hint": "只有首字母小写。"
    },
    {
      "id": 28,
      "title": "keyof 操作符",
      "description": "以下代码中 PersonKeys 的类型是什么？",
      "code": "interface Person {\n  name: string;\n  age: number;\n  email: string;\n}\ntype PersonKeys = keyof Person;",
      "options": [
        {
          "id": "A",
          "text": "'name' | 'age' | 'email'"
        },
        {
          "id": "B",
          "text": "string | number | string"
        },
        {
          "id": "C",
          "text": "Person"
        },
        {
          "id": "D",
          "text": "string[]"
        }
      ],
      "correctAnswer": "A",
      "explanation": "keyof 操作符获取对象类型的所有键，以字符串字面量联合类型的形式返回。",
      "category": "keyof 操作符",
      "difficulty": "进阶",
      "hint": "keyof 获取对象的键。"
    },
    {
      "id": 29,
      "title": "typeof 操作符",
      "description": "以下代码中 PersonType 的类型是什么？",
      "code": "const person = {\n  name: 'John',\n  age: 30,\n  email: 'john@example.com'\n};\ntype PersonType = typeof person;",
      "options": [
        {
          "id": "A",
          "text": "{ name: string; age: number; email: string; }"
        },
        {
          "id": "B",
          "text": "object"
        },
        {
          "id": "C",
          "text": "any"
        },
        {
          "id": "D",
          "text": "Person"
        }
      ],
      "correctAnswer": "A",
      "explanation": "typeof 操作符获取值的类型，这里获取 person 对象的类型结构。",
      "category": "typeof 操作符",
      "difficulty": "进阶",
      "hint": "typeof 获取值的类型。"
    },
    {
      "id": 30,
      "title": "in 操作符",
      "description": "以下代码中 in 操作符的作用是什么？",
      "code": "type Keys = 'name' | 'age' | 'email';\ntype Person = {\n  [K in Keys]: string;\n};",
      "options": [
        {
          "id": "A",
          "text": "遍历联合类型的每个成员，创建映射类型"
        },
        {
          "id": "B",
          "text": "检查属性是否存在于对象中"
        },
        {
          "id": "C",
          "text": "创建数组类型"
        },
        {
          "id": "D",
          "text": "类型断言"
        }
      ],
      "correctAnswer": "A",
      "explanation": "在映射类型中，in 操作符用于遍历联合类型的每个成员，为每个成员创建对应的属性。",
      "category": "映射类型",
      "difficulty": "进阶",
      "hint": "in 用于映射类型中的遍历。"
    },
    {
      "id": 31,
      "title": "条件类型的嵌套",
      "description": "以下嵌套条件类型的结果是什么？",
      "code": "type TypeName<T> = T extends string\n  ? 'string'\n  : T extends number\n  ? 'number'\n  : T extends boolean\n  ? 'boolean'\n  : 'other';\ntype Result = TypeName<42>;",
      "options": [
        {
          "id": "A",
          "text": "'number'"
        },
        {
          "id": "B",
          "text": "'string'"
        },
        {
          "id": "C",
          "text": "'boolean'"
        },
        {
          "id": "D",
          "text": "'other'"
        }
      ],
      "correctAnswer": "A",
      "explanation": "嵌套条件类型按顺序检查，42 是 number 类型，所以结果是 'number'。",
      "category": "条件类型",
      "difficulty": "进阶",
      "hint": "按顺序检查条件。"
    },
    {
      "id": 32,
      "title": "infer 关键字",
      "description": "以下代码中 infer 关键字的作用是什么？",
      "code": "type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;",
      "options": [
        {
          "id": "A",
          "text": "推断并捕获函数的返回值类型"
        },
        {
          "id": "B",
          "text": "检查是否为函数类型"
        },
        {
          "id": "C",
          "text": "获取函数的参数类型"
        },
        {
          "id": "D",
          "text": "创建新的类型变量"
        }
      ],
      "correctAnswer": "A",
      "explanation": "infer 关键字用于在条件类型中推断并捕获类型，这里推断函数的返回值类型 R。",
      "category": "条件类型",
      "difficulty": "进阶",
      "hint": "infer 用于类型推断。"
    },
    {
      "id": 33,
      "title": "协变和逆变",
      "description": "在 TypeScript 中，函数参数的类型检查是什么性质的？",
      "code": "type Handler<T> = (arg: T) => void;\nlet stringHandler: Handler<string>;\nlet anyHandler: Handler<any>;\n// stringHandler = anyHandler; // 这样赋值是否安全？",
      "options": [
        {
          "id": "A",
          "text": "逆变的，子类型可以赋值给父类型"
        },
        {
          "id": "B",
          "text": "协变的，父类型可以赋值给子类型"
        },
        {
          "id": "C",
          "text": "不变的，类型必须完全匹配"
        },
        {
          "id": "D",
          "text": "双变的，可以任意赋值"
        }
      ],
      "correctAnswer": "A",
      "explanation": "函数参数是逆变的，这意味着参数类型更宽泛的函数可以赋值给参数类型更具体的函数变量。",
      "category": "类型系统",
      "difficulty": "进阶",
      "hint": "函数参数的类型检查方向与返回值相反。"
    },
    {
      "id": 34,
      "title": "品牌类型",
      "description": "以下品牌类型的目的是什么？",
      "code": "type UserId = string & { readonly brand: unique symbol };\ntype ProductId = string & { readonly brand: unique symbol };\n\nfunction getUser(id: UserId) { /* ... */ }\nfunction getProduct(id: ProductId) { /* ... */ }",
      "options": [
        {
          "id": "A",
          "text": "创建名义类型，防止不同用途的相同基础类型混用"
        },
        {
          "id": "B",
          "text": "增加类型的存储空间"
        },
        {
          "id": "C",
          "text": "提高运行时性能"
        },
        {
          "id": "D",
          "text": "简化类型定义"
        }
      ],
      "correctAnswer": "A",
      "explanation": "品牌类型通过添加唯一标识符创建名义类型，防止结构相同但用途不同的类型被错误混用。",
      "category": "高级类型",
      "difficulty": "进阶",
      "hint": "品牌类型用于区分相同结构的不同用途类型。"
    },
    {
      "id": 35,
      "title": "模块声明合并",
      "description": "以下代码展示了什么特性？",
      "code": "declare module 'express' {\n  interface Request {\n    user?: User;\n  }\n}\n\n// 现在可以使用 req.user",
      "options": [
        {
          "id": "A",
          "text": "模块声明合并，扩展第三方库的类型定义"
        },
        {
          "id": "B",
          "text": "创建新的模块"
        },
        {
          "id": "C",
          "text": "导入模块"
        },
        {
          "id": "D",
          "text": "类型断言"
        }
      ],
      "correctAnswer": "A",
      "explanation": "模块声明合并允许我们扩展现有模块的类型定义，常用于为第三方库添加自定义属性。",
      "category": "模块系统",
      "difficulty": "进阶",
      "hint": "declare module 用于扩展模块类型。"
    },
    {
      "id": 36,
      "title": "全局声明合并",
      "description": "以下全局声明的作用是什么？",
      "code": "declare global {\n  interface Window {\n    myCustomProperty: string;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "扩展全局 Window 接口，添加自定义属性"
        },
        {
          "id": "B",
          "text": "创建新的全局变量"
        },
        {
          "id": "C",
          "text": "导入全局模块"
        },
        {
          "id": "D",
          "text": "声明全局函数"
        }
      ],
      "correctAnswer": "A",
      "explanation": "declare global 用于在模块中扩展全局作用域的类型定义，这里扩展了 Window 接口。",
      "category": "模块系统",
      "difficulty": "进阶",
      "hint": "declare global 扩展全局类型。"
    },
    {
      "id": 37,
      "title": "命名空间合并",
      "description": "以下代码展示了什么特性？",
      "code": "namespace Utils {\n  export function formatDate(date: Date): string { /* ... */ }\n}\n\nnamespace Utils {\n  export function formatTime(date: Date): string { /* ... */ }\n}",
      "options": [
        {
          "id": "A",
          "text": "命名空间合并，多个同名命名空间会自动合并"
        },
        {
          "id": "B",
          "text": "命名空间重载"
        },
        {
          "id": "C",
          "text": "命名空间继承"
        },
        {
          "id": "D",
          "text": "命名空间冲突"
        }
      ],
      "correctAnswer": "A",
      "explanation": "TypeScript 支持命名空间合并，多个同名命名空间的成员会自动合并到一个命名空间中。",
      "category": "命名空间",
      "difficulty": "进阶",
      "hint": "同名命名空间会自动合并。"
    },
    {
      "id": 38,
      "title": "抽象类",
      "description": "以下抽象类的特点是什么？",
      "code": "abstract class Animal {\n  abstract makeSound(): void;\n  move(): void {\n    console.log('Moving...');\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "不能直接实例化，必须被继承，子类必须实现抽象方法"
        },
        {
          "id": "B",
          "text": "可以直接实例化"
        },
        {
          "id": "C",
          "text": "所有方法都必须是抽象的"
        },
        {
          "id": "D",
          "text": "不能包含具体实现"
        }
      ],
      "correctAnswer": "A",
      "explanation": "抽象类不能直接实例化，只能被继承。子类必须实现所有抽象方法，但可以继承具体方法。",
      "category": "类",
      "difficulty": "进阶",
      "hint": "抽象类需要被继承才能使用。"
    },
    {
      "id": 39,
      "title": "访问修饰符",
      "description": "以下代码中 protected 修饰符的作用是什么？",
      "code": "class Animal {\n  protected name: string;\n  constructor(name: string) {\n    this.name = name;\n  }\n}\n\nclass Dog extends Animal {\n  bark() {\n    console.log(`${this.name} is barking`);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "只能在类内部和子类中访问"
        },
        {
          "id": "B",
          "text": "只能在类内部访问"
        },
        {
          "id": "C",
          "text": "可以在任何地方访问"
        },
        {
          "id": "D",
          "text": "只能在同一个文件中访问"
        }
      ],
      "correctAnswer": "A",
      "explanation": "protected 修饰符允许成员在类内部和子类中访问，但不能在类外部直接访问。",
      "category": "类",
      "difficulty": "进阶",
      "hint": "protected 介于 private 和 public 之间。"
    },
    {
      "id": 40,
      "title": "静态成员",
      "description": "以下代码中静态成员的特点是什么？",
      "code": "class MathUtils {\n  static PI = 3.14159;\n  static calculateArea(radius: number): number {\n    return this.PI * radius * radius;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "属于类本身，不需要实例化就可以访问"
        },
        {
          "id": "B",
          "text": "每个实例都有自己的副本"
        },
        {
          "id": "C",
          "text": "只能在实例方法中访问"
        },
        {
          "id": "D",
          "text": "不能被继承"
        }
      ],
      "correctAnswer": "A",
      "explanation": "静态成员属于类本身而不是实例，可以直接通过类名访问，不需要创建实例。",
      "category": "类",
      "difficulty": "进阶",
      "hint": "static 成员属于类，不属于实例。"
    },
    {
      "id": 41,
      "title": "getter 和 setter",
      "description": "以下代码中 getter 和 setter 的作用是什么？",
      "code": "class Person {\n  private _age: number = 0;\n  \n  get age(): number {\n    return this._age;\n  }\n  \n  set age(value: number) {\n    if (value >= 0) {\n      this._age = value;\n    }\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "提供对私有属性的受控访问，可以添加验证逻辑"
        },
        {
          "id": "B",
          "text": "只是普通的方法"
        },
        {
          "id": "C",
          "text": "用于继承"
        },
        {
          "id": "D",
          "text": "用于静态访问"
        }
      ],
      "correctAnswer": "A",
      "explanation": "getter 和 setter 提供对属性的受控访问，可以在获取或设置值时添加验证、计算或其他逻辑。",
      "category": "类",
      "difficulty": "进阶",
      "hint": "getter/setter 提供属性访问控制。"
    },
    {
      "id": 42,
      "title": "装饰器基础",
      "description": "以下装饰器的作用是什么？",
      "code": "function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {\n  const originalMethod = descriptor.value;\n  descriptor.value = function(...args: any[]) {\n    console.log(`Calling ${propertyKey}`);\n    return originalMethod.apply(this, args);\n  };\n}\n\nclass Service {\n  @log\n  getData() { /* ... */ }\n}",
      "options": [
        {
          "id": "A",
          "text": "方法装饰器，在方法调用前添加日志输出"
        },
        {
          "id": "B",
          "text": "类装饰器"
        },
        {
          "id": "C",
          "text": "属性装饰器"
        },
        {
          "id": "D",
          "text": "参数装饰器"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这是一个方法装饰器，它修改了原方法的行为，在调用原方法前添加了日志输出。",
      "category": "装饰器",
      "difficulty": "进阶",
      "hint": "装饰器可以修改类、方法、属性的行为。"
    },
    {
      "id": 43,
      "title": "混入 (Mixins)",
      "description": "以下混入模式的目的是什么？",
      "code": "type Constructor = new (...args: any[]) => {};\n\nfunction Timestamped<TBase extends Constructor>(Base: TBase) {\n  return class extends Base {\n    timestamp = Date.now();\n  };\n}\n\nclass User {\n  name: string;\n}\n\nconst TimestampedUser = Timestamped(User);",
      "options": [
        {
          "id": "A",
          "text": "实现多重继承，为类添加额外功能"
        },
        {
          "id": "B",
          "text": "创建单例模式"
        },
        {
          "id": "C",
          "text": "实现工厂模式"
        },
        {
          "id": "D",
          "text": "创建抽象类"
        }
      ],
      "correctAnswer": "A",
      "explanation": "混入模式允许将多个类的功能组合到一个类中，实现类似多重继承的效果。",
      "category": "高级模式",
      "difficulty": "进阶",
      "hint": "Mixins 用于组合多个类的功能。"
    },
    {
      "id": 44,
      "title": "类型保护函数",
      "description": "以下类型保护函数的作用是什么？",
      "code": "interface Fish {\n  swim(): void;\n}\n\ninterface Bird {\n  fly(): void;\n}\n\nfunction isFish(pet: Fish | Bird): pet is Fish {\n  return (pet as Fish).swim !== undefined;\n}\n\nfunction move(pet: Fish | Bird) {\n  if (isFish(pet)) {\n    pet.swim(); // TypeScript 知道这里 pet 是 Fish\n  } else {\n    pet.fly(); // TypeScript 知道这里 pet 是 Bird\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "帮助 TypeScript 在运行时确定联合类型的具体类型"
        },
        {
          "id": "B",
          "text": "转换类型"
        },
        {
          "id": "C",
          "text": "创建新类型"
        },
        {
          "id": "D",
          "text": "检查类型是否存在"
        }
      ],
      "correctAnswer": "A",
      "explanation": "类型保护函数使用 'is' 语法帮助 TypeScript 在运行时确定联合类型的具体类型，从而提供正确的类型推断。",
      "category": "类型守卫",
      "difficulty": "进阶",
      "hint": "类型保护帮助缩窄联合类型。"
    },
    {
      "id": 45,
      "title": "可辨识联合",
      "description": "以下可辨识联合的优势是什么？",
      "code": "interface Square {\n  kind: 'square';\n  size: number;\n}\n\ninterface Rectangle {\n  kind: 'rectangle';\n  width: number;\n  height: number;\n}\n\ntype Shape = Square | Rectangle;\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case 'square':\n      return shape.size * shape.size;\n    case 'rectangle':\n      return shape.width * shape.height;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "通过共同的字面量属性实现类型区分，提供完整的类型安全"
        },
        {
          "id": "B",
          "text": "减少内存使用"
        },
        {
          "id": "C",
          "text": "提高运行时性能"
        },
        {
          "id": "D",
          "text": "简化代码结构"
        }
      ],
      "correctAnswer": "A",
      "explanation": "可辨识联合通过共同的字面量属性（如 kind）来区分不同的类型，TypeScript 可以在 switch 语句中提供完整的类型安全和智能提示。",
      "category": "联合类型",
      "difficulty": "进阶",
      "hint": "可辨识联合使用共同属性区分类型。"
    },
    {
      "id": 46,
      "title": "索引签名",
      "description": "以下索引签名的作用是什么？",
      "code": "interface StringDictionary {\n  [key: string]: string;\n}\n\ninterface NumberDictionary {\n  [key: string]: number;\n  length: number; // 可以，length 是 number 类型\n  name: string;   // 错误，name 的类型与索引类型不匹配\n}",
      "options": [
        {
          "id": "A",
          "text": "定义对象可以有任意数量的指定类型属性"
        },
        {
          "id": "B",
          "text": "创建数组类型"
        },
        {
          "id": "C",
          "text": "定义函数签名"
        },
        {
          "id": "D",
          "text": "创建元组类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "索引签名允许对象有任意数量的指定类型属性，所有明确定义的属性类型必须与索引签名的类型兼容。",
      "category": "接口",
      "difficulty": "进阶",
      "hint": "索引签名定义动态属性的类型。"
    },
    {
      "id": 47,
      "title": "函数重载",
      "description": "以下函数重载的目的是什么？",
      "code": "function makeDate(timestamp: number): Date;\nfunction makeDate(m: number, d: number, y: number): Date;\nfunction makeDate(mOrTimestamp: number, d?: number, y?: number): Date {\n  if (d !== undefined && y !== undefined) {\n    return new Date(y, mOrTimestamp, d);\n  } else {\n    return new Date(mOrTimestamp);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "为同一个函数提供多种调用方式和类型安全"
        },
        {
          "id": "B",
          "text": "创建多个不同的函数"
        },
        {
          "id": "C",
          "text": "提高函数性能"
        },
        {
          "id": "D",
          "text": "简化函数实现"
        }
      ],
      "correctAnswer": "A",
      "explanation": "函数重载允许为同一个函数定义多个签名，提供不同的调用方式，同时保持类型安全。",
      "category": "函数",
      "difficulty": "进阶",
      "hint": "函数重载提供多种调用签名。"
    },
    {
      "id": 48,
      "title": "条件类型的实际应用",
      "description": "以下条件类型的实际用途是什么？",
      "code": "type ApiResponse<T> = T extends string\n  ? { message: T }\n  : T extends number\n  ? { code: T }\n  : T extends boolean\n  ? { success: T }\n  : { data: T };",
      "options": [
        {
          "id": "A",
          "text": "根据输入类型动态生成不同结构的响应类型"
        },
        {
          "id": "B",
          "text": "检查类型是否正确"
        },
        {
          "id": "C",
          "text": "转换类型格式"
        },
        {
          "id": "D",
          "text": "创建联合类型"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个条件类型根据输入的不同类型动态生成不同结构的 API 响应类型，提供了灵活的类型定义。",
      "category": "条件类型",
      "difficulty": "进阶",
      "hint": "条件类型可以根据输入动态生成类型。"
    },
    {
      "id": 49,
      "title": "映射类型的实际应用",
      "description": "以下映射类型的作用是什么？",
      "code": "type EventHandlers<T> = {\n  [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void;\n};\n\ninterface User {\n  name: string;\n  age: number;\n}\n\ntype UserEventHandlers = EventHandlers<User>;",
      "options": [
        {
          "id": "A",
          "text": "为对象的每个属性生成对应的事件处理器类型"
        },
        {
          "id": "B",
          "text": "复制对象类型"
        },
        {
          "id": "C",
          "text": "创建数组类型"
        },
        {
          "id": "D",
          "text": "检查对象属性"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这个映射类型为输入对象的每个属性生成对应的事件处理器，属性名会转换为 'on' + 首字母大写的形式。",
      "category": "映射类型",
      "difficulty": "进阶",
      "hint": "映射类型可以转换属性名和类型。"
    },
    {
      "id": 50,
      "title": "高级类型组合",
      "description": "以下复杂类型定义的作用是什么？",
      "code": "type DeepPartial<T> = {\n  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];\n};\n\ntype RequiredKeys<T> = {\n  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;\n}[keyof T];\n\ntype OptionalKeys<T> = {\n  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;\n}[keyof T];",
      "options": [
        {
          "id": "A",
          "text": "创建深度可选类型和提取必需/可选属性键的工具类型"
        },
        {
          "id": "B",
          "text": "简单的类型复制"
        },
        {
          "id": "C",
          "text": "类型检查工具"
        },
        {
          "id": "D",
          "text": "性能优化工具"
        }
      ],
      "correctAnswer": "A",
      "explanation": "这些高级类型组合了多种 TypeScript 特性：DeepPartial 创建深度可选类型，RequiredKeys 和 OptionalKeys 分别提取对象类型中的必需和可选属性键。",
      "category": "高级类型",
      "difficulty": "进阶",
      "hint": "组合多种类型特性实现复杂的类型操作。"
    }
  ]
};

// 提供一个全局访问函数
window.getIntermediateQuestionsData = function() {
  return window.INTERMEDIATE_QUESTIONS_DATA;
};

console.log('进阶提升 questions data loaded:', window.INTERMEDIATE_QUESTIONS_DATA.questions.length, 'questions');
