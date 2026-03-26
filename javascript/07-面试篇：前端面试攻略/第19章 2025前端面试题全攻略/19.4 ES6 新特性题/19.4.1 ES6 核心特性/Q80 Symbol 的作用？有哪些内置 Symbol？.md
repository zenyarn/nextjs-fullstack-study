# Symbol 的作用？有哪些内置 Symbol？

## 概述

Symbol是ES6引入的第七种原始数据类型，表示独一无二的值。它主要用于解决属性名冲突问题，特别是在对象扩展和元编程场景中。Symbol还有一些内置的Symbol值，用于实现JavaScript的内部协议和钩子函数。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 唯一性 | Symbol值具有唯一性，不会重复 |
| 属性名 | 作为对象属性名，避免冲突 |
| 原始类型 | Symbol是JavaScript的第七种原始类型 |
| 内置Symbol | 系统预定义的Symbol值 |
| 元编程 | 实现对象的内部行为 |
| 不可枚举 | Symbol属性默认不可枚举 |
| 全局注册 | Symbol.for和Symbol.keyFor的使用 |

## 题目

请详细说明Symbol的作用和JavaScript中的内置Symbol值。

```javascript
// 创建Symbol
const s1 = Symbol();
const s2 = Symbol('description');
const s3 = Symbol('description');

console.log(s1 === s2); // false
console.log(s2 === s3); // false

// 作为属性名
const obj = {
  [Symbol('id')]: 123,
  name: 'Alice'
};

console.log(Object.getOwnPropertySymbols(obj)); // [ Symbol(id) ]
```

## 标准答案

Symbol的主要作用：

1. **唯一属性名**：创建不会冲突的对象属性
2. **私有属性**：实现类似私有属性的效果
3. **常量定义**：定义一组常量，保证值唯一
4. **元编程**：通过内置Symbol实现对象行为的自定义

内置Symbol值包括：
- Symbol.iterator：定义对象的默认迭代器
- Symbol.asyncIterator：定义对象的异步迭代器
- Symbol.match、Symbol.replace、Symbol.search、Symbol.split：字符串匹配相关
- Symbol.hasInstance：定义instanceof的行为
- Symbol.isConcatSpreadable：定义Array.concat的行为
- Symbol.species：定义创建派生对象时的构造函数
- Symbol.toPrimitive：定义对象转为原始值的行为
- Symbol.toStringTag：定义Object.prototype.toString的返回值
- Symbol.unscopables：定义with环境中排除的属性

## 答题思路

### 第一步：理解Symbol的基本特性

掌握Symbol的创建和唯一性特点。

### 第二步：学习Symbol作为属性名

理解Symbol属性的特殊性。

### 第三步：掌握全局Symbol注册

理解Symbol.for和Symbol.keyFor的机制。

### 第四步：学习内置Symbol

了解各种内置Symbol的用途。

### 第五步：分析实际应用场景

结合实际开发中的应用案例。

## 代码实现

### Symbol基础特性

```javascript
// 1. 创建Symbol
const sym1 = Symbol();
const sym2 = Symbol('description');
const sym3 = Symbol('description');

console.log(typeof sym1); // symbol
console.log(sym1 === sym2); // false
console.log(sym2 === sym3); // false (即使描述相同也不相等)

// 2. Symbol的描述
const sym = Symbol('my symbol');
console.log(sym.toString()); // Symbol(my symbol)
console.log(sym.description); // my symbol

// 3. Symbol不能使用new
// const s = new Symbol(); // TypeError: Symbol is not a constructor

// 4. Symbol作为属性名
const obj = {};
const idSymbol = Symbol('id');
obj[idSymbol] = 123;
obj.name = 'Alice';

console.log(obj[idSymbol]); // 123
console.log(obj['id']); // undefined (不能用字符串访问)

// 5. Symbol属性不可枚举
const obj2 = {
  [Symbol('hidden')]: 'hidden value',
  visible: 'visible value'
};

console.log(Object.keys(obj2)); // ['visible']
console.log(Object.getOwnPropertyNames(obj2)); // ['visible']
console.log(Object.getOwnPropertySymbols(obj2)); // [ Symbol(hidden) ]

// 6. JSON.stringify忽略Symbol属性
const jsonStr = JSON.stringify(obj2);
console.log(jsonStr); // {"visible":"visible value"}
```

### 全局Symbol注册

```javascript
// 1. Symbol.for() - 全局注册
const globalSym1 = Symbol.for('global');
const globalSym2 = Symbol.for('global');

console.log(globalSym1 === globalSym2); // true (相同的key返回相同的Symbol)

const localSym = Symbol('local');
const globalSym3 = Symbol.for('local');

console.log(localSym === globalSym3); // false (本地Symbol和全局Symbol不同)

// 2. Symbol.keyFor() - 获取key
const key = Symbol.keyFor(globalSym1);
console.log(key); // 'global'

const noKey = Symbol.keyFor(localSym);
console.log(noKey); // undefined (本地Symbol没有key)

// 3. 全局Symbol的应用
// 跨文件/模块共享Symbol
// file1.js
const SHARED_SYMBOL = Symbol.for('shared');

// file2.js
const symbol = Symbol.for('shared');
console.log(symbol === SHARED_SYMBOL); // true

// 4. 全局Symbol注册表模拟
const globalSymbolRegistry = new Map();

function symbolFor(key) {
  if (!globalSymbolRegistry.has(key)) {
    globalSymbolRegistry.set(key, Symbol(key));
  }
  return globalSymbolRegistry.get(key);
}

function symbolKeyFor(symbol) {
  for (const [key, value] of globalSymbolRegistry) {
    if (value === symbol) return key;
  }
  return undefined;
}
```

### Symbol的实际应用

```javascript
// 1. 防止属性名冲突
class MyClass {
  constructor() {
    this[Symbol('private')] = 'private data';
  }
  
  getPrivate() {
    return this[Symbol('private')];
  }
}

// 2. 常量定义
const LogLevel = {
  DEBUG: Symbol('debug'),
  INFO: Symbol('info'),
  WARN: Symbol('warn'),
  ERROR: Symbol('error')
};

function log(level, message) {
  if (level === LogLevel.DEBUG) {
    console.debug(message);
  } else if (level === LogLevel.INFO) {
    console.info(message);
  }
}

// 3. 私有属性模式
const privateData = new WeakMap();

class PrivateClass {
  constructor(value) {
    privateData.set(this, { secret: value });
  }
  
  getSecret() {
    return privateData.get(this).secret;
  }
}

// 4. 元编程 - 自定义对象行为
const customObject = {
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') {
      return 42;
    }
    return 'custom object';
  },
  
  [Symbol.toStringTag]: 'CustomObject',
  
  valueOf() {
    return 'not this';
  }
};

console.log(Number(customObject)); // 42
console.log(String(customObject)); // custom object
console.log(Object.prototype.toString.call(customObject)); // [object CustomObject]
```

### 内置Symbol详解

```javascript
// 1. Symbol.iterator - 迭代器
const myIterable = {
  data: [1, 2, 3],
  [Symbol.iterator]() {
    let index = 0;
    const data = this.data;
    
    return {
      next() {
        if (index < data.length) {
          return { value: data[index++], done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const value of myIterable) {
  console.log(value); // 1 2 3
}

// 2. Symbol.asyncIterator - 异步迭代器
const asyncIterable = {
  data: ['a', 'b', 'c'],
  async [Symbol.asyncIterator]() {
    let index = 0;
    const data = this.data;
    
    return {
      async next() {
        if (index < data.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
          return { value: data[index++], done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

(async () => {
  for await (const value of asyncIterable) {
    console.log(value); // a b c (间隔100ms)
  }
})();

// 3. Symbol.match - 字符串匹配
const myMatcher = {
  [Symbol.match](string) {
    const matches = string.match(/\d+/g);
    return matches ? matches.map(Number) : null;
  }
};

console.log('abc123def456'.match(myMatcher)); // [123, 456]

// 4. Symbol.replace - 字符串替换
const myReplacer = {
  [Symbol.replace](string, replacement) {
    return string.toUpperCase();
  }
};

console.log('hello'.replace(myReplacer, '')); // HELLO

// 5. Symbol.search - 字符串搜索
const mySearcher = {
  [Symbol.search](string) {
    return string.indexOf('target');
  }
};

console.log('this is target string'.search(mySearcher)); // 8

// 6. Symbol.split - 字符串分割
const mySplitter = {
  [Symbol.split](string) {
    return string.split('').reverse().join('').split(' ');
  }
};

console.log('hello world'.split(mySplitter)); // ['dlrow', 'olleh']

// 7. Symbol.hasInstance - instanceof行为
class MyArray {
  static [Symbol.hasInstance](instance) {
    return Array.isArray(instance);
  }
}

console.log([] instanceof MyArray); // true
console.log({} instanceof MyArray); // false

// 8. Symbol.isConcatSpreadable - concat行为
const arrayLike = {
  0: 'a',
  1: 'b',
  length: 2,
  [Symbol.isConcatSpreadable]: true
};

console.log([].concat(arrayLike)); // ['a', 'b']

const notSpreadable = {
  0: 'a',
  1: 'b',
  length: 2,
  [Symbol.isConcatSpreadable]: false
};

console.log([].concat(notSpreadable)); // [{0: 'a', 1: 'b', length: 2}]

// 9. Symbol.species - 派生对象构造
class MyCollection extends Array {
  static get [Symbol.species]() {
    return Array;
  }
  
  clone() {
    return new this.constructor[Symbol.species](this);
  }
}

const collection = new MyCollection(1, 2, 3);
const cloned = collection.clone();
console.log(cloned instanceof MyCollection); // false
console.log(cloned instanceof Array); // true

// 10. Symbol.toPrimitive - 类型转换
const temperature = {
  celsius: 25,
  
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') {
      return this.celsius * 9 / 5 + 32; // 转为华氏度
    }
    return `${this.celsius}°C`;
  }
};

console.log(Number(temperature)); // 77
console.log(String(temperature)); // 25°C

// 11. Symbol.toStringTag - 对象标签
class MyClass {
  get [Symbol.toStringTag]() {
    return 'MyClass';
  }
}

console.log(Object.prototype.toString.call(new MyClass())); // [object MyClass]

// 12. Symbol.unscopables - with环境排除
const obj = {
  a: 1,
  b: 2,
  c: 3,
  [Symbol.unscopables]: {
    b: true,
    c: true
  }
};

with (obj) {
  console.log(a); // 1
  // console.log(b); // ReferenceError: b is not defined
}
```

### 高级应用场景

```javascript
// 1. 装饰器模式
function readonly(target, propertyKey, descriptor) {
  descriptor.writable = false;
  return descriptor;
}

function log(target, propertyKey, descriptor) {
  const originalMethod = descriptor.value;
  
  descriptor.value = function(...args) {
    console.log(`Calling ${propertyKey} with`, args);
    return originalMethod.apply(this, args);
  };
  
  return descriptor;
}

// 2. 混入模式
const TimestampMixin = {
  [Symbol.for('timestamp')]: Date.now(),
  
  getTimestamp() {
    return this[Symbol.for('timestamp')];
  }
};

class User {
  constructor(name) {
    this.name = name;
    Object.assign(this, TimestampMixin);
  }
}

// 3. 协议实现
const Serializable = {
  [Symbol.for('serializable')]: true,
  
  serialize() {
    return JSON.stringify(this);
  },
  
  deserialize(json) {
    return Object.assign(this, JSON.parse(json));
  }
};

// 4. 状态管理
const StateSymbol = Symbol('state');
const ActionsSymbol = Symbol('actions');

class StateMachine {
  constructor(initialState) {
    this[StateSymbol] = initialState;
    this[ActionsSymbol] = new Map();
  }
  
  defineAction(name, handler) {
    this[ActionsSymbol].set(name, handler);
  }
  
  dispatch(action, payload) {
    const handler = this[ActionsSymbol].get(action);
    if (handler) {
      this[StateSymbol] = handler(this[StateSymbol], payload);
    }
  }
  
  getState() {
    return this[StateSymbol];
  }
}
```

## 扩展问题

### 追问1：Symbol属性如何通过JSON序列化？

Symbol属性会被JSON.stringify忽略，需要自定义序列化逻辑。

### 追问2：Symbol.for和Symbol()的区别？

Symbol()每次创建新值，Symbol.for()在全局注册表中查找或创建。

### 追问3：如何检测Symbol类型？

使用typeof操作符，返回"symbol"。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 使用new创建Symbol | Symbol()是函数不是构造函数 |
| 期望Symbol可枚举 | Symbol属性默认不可枚举 |
| 混淆本地和全局Symbol | 理解Symbol.for的注册机制 |
| JSON序列化Symbol | 需要自定义处理逻辑 |
| 忽略Symbol描述 | 描述仅用于调试，不影响唯一性 |

## 相关题目

- ES6新特性
- 对象属性和方法
- 元编程
- 数据类型

## 适用场景

Symbol适用于：

1. **避免属性冲突**：扩展第三方对象时
2. **实现私有属性**：模拟真正的私有属性
3. **定义常量**：确保常量值的唯一性
4. **元编程**：自定义对象行为
5. **协议实现**：实现JavaScript内部协议

## 注意事项

1. **唯一性保证**：Symbol值永远不相等
2. **不可枚举**：Symbol属性不出现在for...in循环中
3. **JSON忽略**：序列化时需要特殊处理
4. **调试友好**：description仅用于调试
5. **性能考虑**：大量使用时注意性能影响

## 总结

Symbol的核心价值：

1. **唯一性**：创建真正唯一的属性标识符
2. **元编程**：通过内置Symbol实现语言级别的钩子
3. **私有性**：实现类似私有属性的效果
4. **协议支持**：支持JavaScript的内部协议
5. **扩展性**：安全地扩展对象而不产生冲突

Symbol是JavaScript强大的元编程工具，理解其特性和内置Symbol的用途，有助于深入理解JavaScript语言机制和编写更灵活的代码。

