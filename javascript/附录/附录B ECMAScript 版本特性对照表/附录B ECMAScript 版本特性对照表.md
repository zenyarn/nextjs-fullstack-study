# ECMAScript 版本特性对照表

## 概述

ECMAScript是JavaScript语言的标准化规范，由Ecma国际组织的TC39技术委员会负责制定和维护。自1997年发布第一版以来，ECMAScript经历了多个版本的演进，每个版本都为JavaScript带来了新的特性和改进。从ES5的严格模式到ES2025的高级特性，JavaScript已经从一个简单的脚本语言发展成为功能强大的编程语言。本对照表详细列出了各个版本的主要特性，帮助开发者了解JavaScript的发展历程和演进方向。

## ES5 (2009年)

### 核心特性

```javascript
// 严格模式
"use strict";
x = 10; // ReferenceError: x is not defined

// JSON对象
const obj = { name: "Alice", age: 30 };
const json = JSON.stringify(obj);
const parsed = JSON.parse(json);

// 数组方法
const numbers = [1, 2, 3, 4, 5];
// forEach
numbers.forEach((item, index) => {
  console.log(`${index}: ${item}`);
});

// map
const doubled = numbers.map(x => x * 2);

// filter
const evens = numbers.filter(x => x % 2 === 0);

// reduce
const sum = numbers.reduce((acc, val) => acc + val, 0);

// some/every
const hasEven = numbers.some(x => x % 2 === 0);
const allPositive = numbers.every(x => x > 0);

// indexOf/lastIndexOf
const index = numbers.indexOf(3);
const lastIndex = numbers.lastIndexOf(3);

// Function.prototype.bind
const obj = { name: "Alice" };
function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}
const boundGreet = greet.bind(obj);
boundGreet("Hello");

// Date.now()
const timestamp = Date.now();

// Object.create
const personProto = {
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
};
const person = Object.create(personProto);
person.name = "Bob";
person.greet();

// Object.defineProperty
const user = {};
Object.defineProperty(user, "age", {
  value: 30,
  writable: false,
  enumerable: true,
  configurable: false
});

// Object.keys/Object.getOwnPropertyNames
const keys = Object.keys(obj);
const allKeys = Object.getOwnPropertyNames(obj);

// String.prototype.trim
const str = "  hello world  ";
const trimmed = str.trim();

// Array.isArray
console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray("123")); // false
```

### ES5重要意义

ES5是JavaScript发展史上的重要里程碑，引入了严格模式、JSON处理、数组方法等核心特性，为后续版本的快速发展奠定了基础。

## ES2015 (ES6) - 2015年

### 核心特性

```javascript
// let和const
let x = 10;
const y = 20;
// y = 30; // TypeError

// 箭头函数
const add = (a, b) => a + b;
const square = x => x * x;
const greet = () => "Hello";

// 模板字符串
const name = "Alice";
const age = 30;
const message = `My name is ${name} and I'm ${age} years old.`;

// 解构赋值
// 数组解构
const [a, b, c] = [1, 2, 3];
const [first, ...rest] = [1, 2, 3, 4, 5];

// 对象解构
const { name, age } = { name: "Bob", age: 25 };
const { name: userName, age: userAge } = { name: "Charlie", age: 35 };

// 函数参数解构
function greet({ name, age }) {
  console.log(`${name} is ${age} years old`);
}

// 默认参数
function multiply(a, b = 1) {
  return a * b;
}

// 剩余参数
function sum(...numbers) {
  return numbers.reduce((acc, val) => acc + val, 0);
}

// 类
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
  
  speak() {
    console.log(`${this.name} barks`);
  }
}

// 模块
// math.js
export const PI = 3.14159;
export function add(a, b) {
  return a + b;
}

export default class Calculator {
  add(a, b) {
    return a + b;
  }
}

// main.js
import Calculator, { PI, add } from './math';
import * as math from './math';

// Promise
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Success!");
  }, 1000);
});

promise.then(result => {
  console.log(result);
}).catch(error => {
  console.error(error);
});

// Promise.all
Promise.all([promise1, promise2, promise3])
  .then(results => console.log(results));

// Promise.race
Promise.race([promise1, promise2])
  .then(result => console.log(result));

// Symbol
const id = Symbol('description');
const obj = {
  [id]: 123,
  name: "Object"
};

// Iterator和for...of
const array = [1, 2, 3];
for (const value of array) {
  console.log(value);
}

// 自定义迭代器
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;
    
    return {
      next() {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
}

for (const num of new Range(1, 5)) {
  console.log(num);
}

// Map
const map = new Map();
map.set('key1', 'value1');
map.set('key2', 'value2');
map.set(1, 'number key');

for (const [key, value] of map) {
  console.log(`${key}: ${value}`);
}

// Set
const set = new Set([1, 2, 3, 3, 4]);
set.add(5);
set.delete(3);
console.log(set.has(2));

// WeakMap和WeakSet
const weakMap = new WeakMap();
const weakSet = new WeakSet();

// 代理(Proxy)
const handler = {
  get(target, property) {
    console.log(`Getting ${property}`);
    return target[property];
  },
  set(target, property, value) {
    console.log(`Setting ${property} to ${value}`);
    target[property] = value;
  }
};

const proxy = new Proxy({}, handler);
proxy.name = "Alice";
console.log(proxy.name);

// 反射(Reflect)
const obj = {};
Reflect.set(obj, 'name', 'Bob');
console.log(Reflect.get(obj, 'name'));

// Object.assign
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);

// Object.is
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(0, -0)); // false
```

### ES6的革命性意义

ES6是JavaScript历史上最大的一次更新，引入了类、模块、Promise、箭头函数等现代编程语言特性，使JavaScript成为真正通用的编程语言。

## ES2016 (ES7) - 2016年

### 新增特性

```javascript
// Array.prototype.includes
const numbers = [1, 2, 3, 4, 5];
console.log(numbers.includes(3)); // true
console.log(numbers.includes(6)); // false
console.log(numbers.includes(3, 3)); // false (从索引3开始查找)

// 与indexOf的区别
console.log(numbers.indexOf(3) !== -1); // true
console.log(numbers.indexOf(NaN) !== -1); // false
console.log(numbers.includes(NaN)); // true (includes可以正确处理NaN)

// 指数运算符 (**)
const square = 4 ** 2; // 16
const cube = 2 ** 3; // 8
const power = Math.pow(2, 10); // 1024
const power2 = 2 ** 10; // 1024

// 结合赋值运算符
let x = 2;
x **= 3; // x = x ** 3 = 8

// 实际应用示例
// 计算复利
function calculateCompoundInterest(principal, rate, years) {
  return principal * (1 + rate) ** years;
}

const futureValue = calculateCompoundInterest(1000, 0.05, 10);
console.log(futureValue); // 1628.89

// 检查数组中的特殊值
const specialValues = [0, -0, NaN, Infinity, -Infinity];
console.log(specialValues.includes(NaN)); // true
console.log(specialValues.includes(Infinity)); // true
```

### ES7的特点

ES7是一个较小的更新版本，只引入了两个实用特性：Array.prototype.includes和指数运算符，但这两个特性在实际开发中非常常用。

## ES2017 (ES8) - 2017年

### 新增特性

```javascript
// 异步函数 async/await
async function fetchUserData(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

// 使用async函数
fetchUserData(1)
  .then(user => console.log(user))
  .catch(error => console.error(error));

// async函数返回Promise
async function getValue() {
  return 42;
}
getValue().then(value => console.log(value)); // 42

// 并行执行
async function fetchMultipleUsers() {
  const [user1, user2, user3] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ]);
  
  return { user1, user2, user3 };
}

// Object.entries
const obj = { a: 1, b: 2, c: 3 };
const entries = Object.entries(obj);
console.log(entries); // [['a', 1], ['b', 2], ['c', 3]]

// 遍历对象
for (const [key, value] of Object.entries(obj)) {
  console.log(`${key}: ${value}`);
}

// Object.values
const values = Object.values(obj);
console.log(values); // [1, 2, 3]

// Object.getOwnPropertyDescriptors
const descriptors = Object.getOwnPropertyDescriptors(obj);
console.log(descriptors.a.value); // 1
console.log(descriptors.a.writable); // true

// 字符串填充
// padStart
const str = "5";
const padded = str.padStart(3, "0"); // "005"
const padded2 = "hello".padStart(10, "*"); // "*****hello"

// padEnd
const padded3 = "5".padEnd(3, "0"); // "500"
const padded4 = "hello".padEnd(10, "*"); // "hello*****"

// 实际应用
// 格式化数字
function formatNumber(num, width = 10) {
  return num.toString().padStart(width, " ");
}

console.log(formatNumber(42)); // "         42"
console.log(formatNumber(123456)); // "     123456"

// 对齐文本
function alignText(text, width = 20, align = 'left') {
  switch(align) {
    case 'left':
      return text.padEnd(width);
    case 'right':
      return text.padStart(width);
    case 'center':
      const pad = (width - text.length) / 2;
      return text.padStart(width - Math.floor(pad)).padEnd(width);
    default:
      return text;
  }
}

console.log(alignText("Title", 30, "center")); // "           Title           "

// 函数参数末尾逗号
function func(
  param1,
  param2,
  param3, // 末尾逗号是允许的
) {
  // 函数体
}

// 数组末尾逗号
const arr = [
  1,
  2,
  3, // 末尾逗号是允许的
];

// 对象末尾逗号
const obj = {
  a: 1,
  b: 2,
  c: 3, // 末尾逗号是允许的
};

// SharedArrayBuffer和Atomics (实验性)
const sharedBuffer = new SharedArrayBuffer(1024);
const sharedArray = new Int32Array(sharedBuffer);

// 原子操作
Atomics.store(sharedArray, 0, 100);
const value = Atomics.load(sharedArray, 0);
Atomics.add(sharedArray, 0, 10);
Atomics.sub(sharedArray, 0, 5);
```

### ES8的改进

ES8主要引入了async/await语法糖，极大地简化了异步编程，同时增加了Object的实用方法和字符串填充功能。

## ES2018 (ES9) - 2018年

### 新增特性

```javascript
// 对象Rest/Spread属性
// Spread属性
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3, d: 4 };
console.log(obj2); // { a: 1, b: 2, c: 3, d: 4 }

// 覆盖属性
const obj3 = { a: 1, b: 2 };
const obj4 = { ...obj3, a: 10 }; // a被覆盖
console.log(obj4); // { a: 10, b: 2 }

// Rest属性
const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log(a, b, rest); // 1 2 { c: 3, d: 4 }

// 实际应用：合并配置
const defaultConfig = {
  api: "https://api.example.com",
  timeout: 5000,
  retries: 3
};

const userConfig = {
  timeout: 10000,
  debug: true
};

const finalConfig = { ...defaultConfig, ...userConfig };
console.log(finalConfig);
// { api: "https://api.example.com", timeout: 10000, retries: 3, debug: true }

// 异步迭代
// 异步生成器
async function* asyncGenerator() {
  yield await Promise.resolve(1);
  yield await Promise.resolve(2);
  yield await Promise.resolve(3);
}

// for await...of
async function processAsync() {
  for await (const value of asyncGenerator()) {
    console.log(value);
  }
}

// 异步迭代器实现
class AsyncCounter {
  constructor(end) {
    this.end = end;
  }
  
  [Symbol.asyncIterator]() {
    let current = 0;
    const end = this.end;
    
    return {
      async next() {
        if (current < end) {
          await new Promise(resolve => setTimeout(resolve, 100));
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
}

async function countAsync() {
  const counter = new AsyncCounter(5);
  for await (const num of counter) {
    console.log(num);
  }
}

// Promise.prototype.finally
function fetchData() {
  return fetch('/api/data')
    .then(response => response.json())
    .catch(error => {
      console.error('Error:', error);
      throw error;
    })
    .finally(() => {
      console.log('Request completed');
      hideLoadingSpinner();
    });
}

// 实际应用：资源清理
async function processFile(filename) {
  let fileHandle;
  try {
    fileHandle = await openFile(filename);
    const data = await readFile(fileHandle);
    return processData(data);
  } catch (error) {
    console.error('Processing failed:', error);
    throw error;
  } finally {
    if (fileHandle) {
      await fileHandle.close();
    }
  }
}

// 正则表达式改进
// 后行断言 (lookbehind)
const text = "The price is $100, not $200";
const pattern = /(?<=\$)\d+/g;
const prices = text.match(pattern);
console.log(prices); // ["100", "200"]

// 负向后行断言
const pattern2 = /(?<!\$)\d+/g;
const numbers = "100 $200 300".match(pattern2);
console.log(numbers); // ["100", "300"]

// 命名捕获组
const datePattern = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
const match = "2023-12-25".match(datePattern);
console.log(match.groups.year); // "2023"
console.log(match.groups.month); // "12"
console.log(match.groups.day); // "25"

// 在replace中使用命名捕获组
const formatted = "2023-12-25".replace(datePattern, "$<day>/$<month>/$<year>");
console.log(formatted); // "25/12/2023"

// dotAll模式 (s标志)
const text = "Line 1\nLine 2\nLine 3";
const pattern3 = /Line.*Line/s;
console.log(text.match(pattern3)); // 匹配多行

// Unicode属性转义
const greekPattern = /\p{Script=Greek}/gu;
const greekText = "Αλφαβητικό";
console.log(greekText.match(greekPattern)); // 匹配所有希腊字母

// 模板字符串限制移除
function tag(strings, ...values) {
  console.log(strings);
  console.log(values);
}

tag`Hello ${name}, you are ${age} years old`;
// 之前：strings必须是真正的数组
// 现在：strings可以是类数组对象
```

### ES9的增强

ES9主要增强了对象操作（Rest/Spread）、异步编程（异步迭代）和正则表达式功能，使JavaScript更加强大和灵活。

## ES2019 (ES10) - 2019年

### 新增特性

```javascript
// Array.prototype.flat
const nestedArray = [1, [2, 3], [4, [5, 6]]];
const flat1 = nestedArray.flat(); // [1, 2, 3, [4, [5, 6]]]
const flat2 = nestedArray.flat(2); // [1, 2, 3, 4, 5, 6]

// 实际应用：扁平化菜单结构
const menu = [
  {
    name: "File",
    items: ["New", "Open", "Save"]
  },
  {
    name: "Edit",
    items: ["Cut", "Copy", "Paste"]
  }
];

const allMenuItems = menu.flatMap(item => item.items);
console.log(allMenuItems); // ["New", "Open", "Save", "Cut", "Copy", "Paste"]

// Array.prototype.flatMap
const numbers = [1, 2, 3, 4];
const doubledAndFiltered = numbers
  .flatMap(x => x % 2 === 0 ? [] : [x * 2]);
console.log(doubledAndFiltered); // [2, 6]

// 等价于
const result = numbers
  .map(x => x % 2 === 0 ? [] : [x * 2])
  .flat();
console.log(result); // [2, 6]

// Object.fromEntries
const entries = [
  ['a', 1],
  ['b', 2],
  ['c', 3]
];
const obj = Object.fromEntries(entries);
console.log(obj); // { a: 1, b: 2, c: 3 }

// 实际应用：查询字符串转换
const queryString = "name=Alice&age=30&city=NewYork";
const params = new URLSearchParams(queryString);
const paramObj = Object.fromEntries(params);
console.log(paramObj); // { name: "Alice", age: "30", city: "NewYork" }

// Map转对象
const map = new Map([
  ['key1', 'value1'],
  ['key2', 'value2']
]);
const objFromMap = Object.fromEntries(map);

// String.prototype.trimStart/trimEnd
const str = "   hello world   ";
console.log(str.trimStart()); // "hello world   "
console.log(str.trimEnd()); // "   hello world"
console.log(str.trim()); // "hello world"

// 兼容性别名
console.log(str.trimLeft() === str.trimStart()); // true
console.log(str.trimRight() === str.trimEnd()); // true

// 实际应用：清理用户输入
function cleanInput(input) {
  return input.trim().toLowerCase();
}

// 可选的catch绑定
try {
  // 可能出错的代码
  riskyOperation();
} catch { // 不需要错误参数
  console.log("An error occurred");
}

// 带错误参数的传统写法
try {
  riskyOperation();
} catch (error) {
  console.log("An error occurred:", error.message);
}

// Function.prototype.toString改进
function example() {
  /* 注释 */
  return 42;
}

console.log(example.toString());
// 保留注释和格式

// 箭头函数的toString
const arrow = () => 42;
console.log(arrow.toString()); // "() => 42"

// Symbol.prototype.description
const symbol1 = Symbol('description');
console.log(symbol1.description); // "description"

const symbol2 = Symbol();
console.log(symbol2.description); // undefined

const symbol3 = Symbol.for('key');
console.log(symbol3.description); // "key"

// JSON改进
// JSON.stringify()处理额外字符
const jsonString = JSON.stringify('\u{D834}');
console.log(jsonString); // "\"\\ud834\""

// 不是有效的UTF-8但格式正确的UTF-16代码单元
const jsonString2 = JSON.stringify('\uDF06\uD834');
console.log(jsonString2); // "\"\\udf06\\ud834\""
```

### ES10的实用特性

ES10引入了许多实用的数组方法和对象操作方法，同时改进了字符串处理和错误处理，使日常编程更加便捷。

## ES2020 (ES11) - 2020年

### 新增特性

```javascript
// BigInt
// 创建BigInt
const bigInt1 = 123n;
const bigInt2 = BigInt(123);
const bigInt3 = BigInt("123456789012345678901234567890");

// 运算
const sum = bigInt1 + bigInt2;
const product = bigInt1 * bigInt2;
const power = bigInt1 ** 10n;

// 与Number比较
console.log(123n === 123); // false
console.log(123n == 123); // true

// 实际应用：大数计算
function factorial(n) {
  if (n <= 1n) return 1n;
  return n * factorial(n - 1n);
}

const bigFactorial = factorial(100n);
console.log(bigFactorial.toString());

// 空值合并运算符 (??)
const value1 = null ?? 'default'; // 'default'
const value2 = undefined ?? 'default'; // 'default'
const value3 = 0 ?? 'default'; // 0
const value4 = '' ?? 'default'; // ''
const value5 = false ?? 'default'; // false

// 与||运算符的区别
const a = 0;
const b = a || 10; // 10 (0是falsy)
const c = a ?? 10; // 0 (只有null和undefined触发默认值)

// 实际应用：配置默认值
const config = {
  timeout: userConfig.timeout ?? 5000,
  retries: userConfig.retries ?? 3,
  debug: userConfig.debug ?? false
};

// 可选链操作符 (?.)
const user = {
  name: "Alice",
  address: {
    street: "123 Main St",
    city: "New York"
  }
};

// 安全访问嵌套属性
const street = user?.address?.street; // "123 Main St"
const zipCode = user?.address?.zipCode; // undefined
const phone = user?.contact?.phone; // undefined

// 可选链调用
const result = obj?.method?.();
const length = array?.length;

// 与函数调用结合
const result2 = user?.getName?.();

// 实际应用：API响应处理
function getUserName(response) {
  return response?.data?.user?.name ?? 'Anonymous';
}

// Promise.allSettled
const promises = [
  Promise.resolve(1),
  Promise.reject('error'),
  Promise.resolve(3)
];

Promise.allSettled(promises).then(results => {
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`Promise ${index}: ${result.value}`);
    } else {
      console.log(`Promise ${index} rejected: ${result.reason}`);
    }
  });
});

// 实际应用：批量操作
async function uploadFiles(files) {
  const results = await Promise.allSettled(
    files.map(file => uploadFile(file))
  );
  
  const successful = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
    
  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);
    
  return { successful, failed };
}

// globalThis
// 在不同环境中获取全局对象
// 浏览器中：globalThis === window
// Node.js中：globalThis === global
// Web Worker中：globalThis === self

// 统一的全局对象访问
function getGlobal() {
  return globalThis;
}

// globalThis.globalVariable = "I am global";

// String.prototype.matchAll
const text = "test1test2test3";
const regex = /t(e)(st(\d?))/g;
const matches = text.matchAll(regex);

for (const match of matches) {
  console.log(match);
  console.log(match.index);
  console.log(match.groups);
}

// 实际应用：提取所有邮箱
const emailRegex = /(?<email>[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
const textWithEmails = "Contact: alice@example.com or bob@test.org";
const emails = [...textWithEmails.matchAll(emailRegex)]
  .map(match => match.groups.email);

// 模块命名空间导出
// 在模块中
export * as utils from './utils.js';
export * as helpers from './helpers.js';

// 导入使用
import { utils, helpers } from './module.js';

// for-in标准化
const obj = { a: 1, b: 2, c: 3 };
for (const key in obj) {
  console.log(key); // 按插入顺序：a, b, c
}
```

### ES11的重要更新

ES2020引入了BigInt、空值合并运算符、可选链等重要特性，显著改善了JavaScript处理大数值、空值和嵌套对象的能力。

## ES2021 (ES12) - 2021年

### 新增特性

```javascript
// String.prototype.replaceAll
const text = "apple, banana, apple, orange, apple";
const replaced = text.replaceAll('apple', 'grape');
console.log(replaced); // "grape, banana, grape, orange, grape"

// 与replace的区别（全局标志）
const replaced2 = text.replace(/apple/g, 'grape');
console.log(replaced2); // 相同结果

// 使用函数
const replaced3 = text.replaceAll('apple', (match, offset, string) => {
  return `grape-${offset}`;
});

// 实际应用：模板变量替换
function templateReplace(template, variables) {
  let result = template;
  for (const [key, value] of Object.entries(variables)) {
    result = result.replaceAll(`{{${key}}}`, value);
  }
  return result;
}

const template = "Hello {{name}}, you are {{age}} years old";
const variables = { name: "Alice", age: 30 };
const result = templateReplace(template, variables);

// Promise.any
const promises = [
  Promise.reject('error1'),
  Promise.reject('error2'),
  Promise.resolve('success'),
  Promise.reject('error3')
];

Promise.any(promises).then(result => {
  console.log(result); // "success"
}).catch(error => {
  console.log(error); // AggregateError: All promises were rejected
});

// 实际应用：最快的API端点
async function fetchFromFastestEndpoint(urls) {
  try {
    const response = await Promise.any(
      urls.map(url => fetch(url))
    );
    return response.json();
  } catch (error) {
    console.error('All endpoints failed:', error.errors);
    throw error;
  }
}

// WeakRef
const weakRef = new WeakRef({ data: "important" });
const obj = weakRef.deref();

if (obj) {
  console.log(obj.data); // "important"
} else {
  console.log("Object was garbage collected");
}

// 实际应用：缓存大对象
class LargeObjectCache {
  constructor() {
    this.cache = new Map();
    this.refs = new Map();
  }
  
  set(key, value) {
    // 清理旧的引用
    if (this.refs.has(key)) {
      const oldRef = this.refs.get(key);
      oldRef.deref(); // 尝试获取，如果已被清理则返回undefined
    }
    
    this.cache.set(key, value);
    this.refs.set(key, new WeakRef(value));
  }
  
  get(key) {
    const ref = this.refs.get(key);
    if (ref) {
      const value = ref.deref();
      if (value === undefined) {
        // 对象已被垃圾回收
        this.cache.delete(key);
        this.refs.delete(key);
        return null;
      }
      return value;
    }
    return null;
  }
}

// FinalizationRegistry
const registry = new FinalizationRegistry((heldValue) => {
  console.log(`Object ${heldValue} was cleaned up`);
});

let obj = { data: "important" };
registry.register(obj, "myObject");

// 当obj被垃圾回收时，回调会被执行
obj = null; // 允许垃圾回收

// 实际应用：资源管理
class ResourceManager {
  constructor() {
    this.registry = new FinalizationRegistry((resourceId) => {
      this.releaseResource(resourceId);
    });
    this.resources = new Map();
  }
  
  acquireResource(id) {
    const resource = createResource(id);
    this.resources.set(id, resource);
    this.registry.register(resource, id);
    return resource;
  }
  
  releaseResource(id) {
    if (this.resources.has(id)) {
      const resource = this.resources.get(id);
      cleanup(resource);
      this.resources.delete(id);
    }
  }
}

// 逻辑赋值运算符
// ??= (空值合并赋值)
let x = null;
x ??= 'default'; // x = 'default'

let y = 0;
y ??= 'default'; // y = 0 (0不是null或undefined)

// ||= (逻辑或赋值)
let a = null;
a ||= 'default'; // a = 'default'

let b = 0;
b ||= 'default'; // b = 'default' (0是falsy)

// &&= (逻辑与赋值)
let c = true;
c &&= false; // c = false

let d = false;
d &&= true; // d = false (短路)

// 实际应用：配置更新
function updateConfig(config, updates) {
  config.timeout ??= 5000;
  config.retries ||= 3;
  config.debug &&= false;
  
  return config;
}

// 数字分隔符
const billion = 1_000_000_000;
const million = 1_000_000;
const bytes = 0xFF_FF_FF_FF;
const binary = 0b1010_1100_1110_0001;
const hex = 0xA0_B0_C0_D0;

// 实际应用：提高可读性
const PI = 3.141_592_653_589_793;
const PRICE = 1_299.99;
const PHONE = 555_123_4567;
```

### ES12的改进

ES2021引入了字符串替换增强、Promise.any、WeakRef等内存管理特性，以及逻辑赋值运算符和数字分隔符等语法糖。

## ES2022 (ES13) - 2022年

### 新增特性

```javascript
// 顶层await
// 在模块顶层使用await
// config.js
const response = await fetch('/api/config');
export const config = await response.json();

// 动态导入模块
const module = await import('./module.js');
const { func } = await import('./module.js');

// 条件模块加载
if (condition) {
  const { feature } = await import('./feature.js');
  feature();
}

// 实际应用：配置初始化
// app-config.js
const env = process.env.NODE_ENV ?? 'development';
const config = await import(`./config/${env}.js`);
export default config.default;

// Array.prototype.at
const array = [10, 20, 30, 40, 50];
console.log(array.at(0)); // 10
console.log(array.at(1)); // 20
console.log(array.at(-1)); // 50 (最后一个)
console.log(array.at(-2)); // 40 (倒数第二个)
console.log(array.at(10)); // undefined (超出范围)

// 实际应用：循环访问
function getNextItem(array, currentIndex) {
  const nextIndex = (currentIndex + 1) % array.length;
  return array.at(nextIndex);
}

// Object.hasOwn
const obj = { name: "Alice", age: 30 };
console.log(Object.hasOwn(obj, 'name')); // true
console.log(Object.hasOwn(obj, 'toString')); // false

// 与hasOwnProperty的区别
console.log(obj.hasOwnProperty('name')); // true
console.log(obj.hasOwnProperty('toString')); // false

// 安全的属性检查
const hasProperty = (obj, prop) => Object.hasOwn(obj, prop);

// 实际应用：避免原型链污染
function safeAssign(target, source) {
  for (const key of Object.keys(source)) {
    if (Object.hasOwn(source, key)) {
      target[key] = source[key];
    }
  }
  return target;
}

// 错误对象cause
try {
  // 一些可能失败的操作
  await riskyOperation();
} catch (error) {
  throw new Error('Operation failed', {
    cause: error
  });
}

// 访问错误原因
try {
  // 可能抛出带cause错误的代码
} catch (error) {
  console.log(error.message);
  console.log(error.cause.message); // 原始错误信息
}

// 实际应用：错误链追踪
class DatabaseError extends Error {
  constructor(message, query, cause) {
    super(message, { cause });
    this.query = query;
  }
}

try {
  await db.query('SELECT * FROM users');
} catch (error) {
  throw new DatabaseError('Failed to fetch users', query, error);
}

// 类的私有字段和私有方法
class Counter {
  #count = 0; // 私有字段
  #increment() { // 私有方法
    this.#count++;
  }
  
  getValue() {
    return this.#count;
  }
  
  increment() {
    this.#increment();
    return this.getValue();
  }
}

const counter = new Counter();
console.log(counter.increment()); // 1
// counter.#count = 10; // SyntaxError
// counter.#increment(); // SyntaxError

// 静态私有字段
class Logger {
  static #instance = null;
  
  static getInstance() {
    if (!Logger.#instance) {
      Logger.#instance = new Logger();
    }
    return Logger.#instance;
  }
}

// 实际应用：封装内部状态
class Stack {
  #items = [];
  
  push(item) {
    this.#items.push(item);
  }
  
  pop() {
    return this.#items.pop();
  }
  
  isEmpty() {
    return this.#items.length === 0;
  }
  
  // 私有方法
  #validateItem(item) {
    if (item === null || item === undefined) {
      throw new Error('Invalid item');
    }
  }
}

// 类的静态初始化块
class MyClass {
  static property1 = "value1";
  static property2;
  
  // 静态初始化块
  static {
    try {
      this.property2 = loadConfig();
    } catch (error) {
      this.property2 = "default";
    }
  }
  
  static {
    console.log('Class initialized');
  }
}

// 实际应用：复杂的静态初始化
class Database {
  static #connection;
  static #config;
  
  static {
    this.#config = this.loadConfig();
    this.#connection = this.createConnection();
  }
  
  static loadConfig() {
    // 加载配置逻辑
    return {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432
    };
  }
  
  static createConnection() {
    // 创建连接逻辑
    return new Connection(this.#config);
  }
  
  static getConnection() {
    return this.#connection;
  }
}

// 正则表达式的d标志 (indices)
const text = "Hello world, hello universe";
const regex = /hello/dgi;
const match = text.match(regex);

console.log(match.indices);
// [
//   [0, 5],
//   [13, 18]
// ]

// 实际应用：精确的文本定位
function findMatches(text, pattern) {
  const regex = new RegExp(pattern, 'gd');
  const matches = [...text.matchAll(regex)];
  
  return matches.map(match => ({
    value: match[0],
    start: match.indices[0][0],
    end: match.indices[0][1]
  }));
}

// Object.hasOwn的polyfill检查
if (!Object.hasOwn) {
  Object.hasOwn = function(obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop);
  };
}
```

### ES13的增强

ES2022增强了类的封装性（私有字段）、改进了错误处理（Error.cause）、简化了数组访问（at方法）并支持顶层await。

## ES2023 (ES14) - 2023年

### 新增特性

```javascript
// Array.prototype.toReversed
const numbers = [1, 2, 3, 4, 5];
const reversed = numbers.toReversed();
console.log(reversed); // [5, 4, 3, 2, 1]
console.log(numbers); // [1, 2, 3, 4, 5] (原数组不变)

// 与reverse的区别
const numbers2 = [1, 2, 3, 4, 5];
const reversed2 = numbers2.reverse();
console.log(numbers2); // [5, 4, 3, 2, 1] (原数组被修改)

// Array.prototype.toSorted
const arr = [3, 1, 4, 1, 5, 9];
const sorted = arr.toSorted();
console.log(sorted); // [1, 1, 3, 4, 5, 9]
console.log(arr); // [3, 1, 4, 1, 5, 9] (原数组不变)

// 自定义比较
const sortedDesc = arr.toSorted((a, b) => b - a);
console.log(sortedDesc); // [9, 5, 4, 3, 1, 1]

// 实际应用：不可变数据操作
function processUsers(users) {
  // 返回按年龄排序的新数组，不修改原数组
  return users.toSorted((a, b) => a.age - b.age);
}

// Array.prototype.toSpliced
const array = [1, 2, 3, 4, 5];
const spliced = array.toSpliced(1, 2, 'a', 'b');
console.log(spliced); // [1, 'a', 'b', 4, 5]
console.log(array); // [1, 2, 3, 4, 5] (原数组不变)

// 只删除不添加
const spliced2 = array.toSpliced(2, 2);
console.log(spliced2); // [1, 2, 5]

// 只添加不删除
const spliced3 = array.toSpliced(2, 0, 'a', 'b');
console.log(spliced3); // [1, 2, 'a', 'b', 3, 4, 5]

// 实际应用：批量更新
function updateItems(items, index, count, ...newItems) {
  return items.toSpliced(index, count, ...newItems);
}

// Array.prototype.with
const arr2 = [1, 2, 3, 4, 5];
const withArr = arr2.with(2, 99);
console.log(withArr); // [1, 2, 99, 4, 5]
console.log(arr2); // [1, 2, 3, 4, 5] (原数组不变)

// 负索引
const withArr2 = arr2.with(-1, 99);
console.log(withArr2); // [1, 2, 3, 4, 99]

// 实际应用：状态更新
function updateState(state, index, value) {
  return state.with(index, value);
}

// Hashbang (Shebang)
#!/usr/bin/env node

// myscript.js
console.log("Hello from script");

// 可以直接运行
// ./myscript.js

// Array.prototype.findLast
const numbers3 = [5, 12, 8, 130, 44];
const lastLarge = numbers3.findLast(x => x > 100);
console.log(lastLarge); // 130

// Array.prototype.findLastIndex
const lastIndex = numbers3.findLastIndex(x => x > 100);
console.log(lastIndex); // 3

// 实际应用：查找最后一个符合条件的项
function findLastActiveUser(users) {
  return users.findLast(user => user.isActive);
}

function findLastActiveUserIndex(users) {
  return users.findLastIndex(user => user.isActive);
}

// WeakMap的增强
// 允许使用Symbol作为键
const weakMap = new WeakMap();
const symbolKey = Symbol('key');
const obj = {};

weakMap.set(symbolKey, 'value');
weakMap.set(obj, 'object value');

// 实际应用：私有数据存储
class PrivateData {
  #data = new WeakMap();
  
  setPrivate(obj, data) {
    this.#data.set(obj, data);
  }
  
  getPrivate(obj) {
    return this.#data.get(obj);
  }
}

// 国际化API增强
// Intl.Segmenter
const segmenter = new Intl.Segmenter('en', { granularity: 'word' });
const segments = segmenter.segment('Hello world!');
console.log([...segments]);
// [
//   { segment: "Hello", index: 0, input: "Hello world!", isWordLike: true },
//   { segment: " ", index: 5, input: "Hello world!", isWordLike: false },
//   { segment: "world", index: 6, input: "Hello world!", isWordLike: true },
//   { segment: "!", index: 11, input: "Hello world!", isWordLike: false }
// ]

// 实际应用：文本分析
function wordCount(text) {
  const segmenter = new Intl.Segmenter(text, { granularity: 'word' });
  return [...segmenter.segment(text)]
    .filter(segment => segment.isWordLike)
    .length;
}

// Intl.DurationFormat
const durationFormat = new Intl.DurationFormat('en', {
  style: 'long',
  years: 'numeric',
  months: 'numeric',
  weeks: 'numeric',
  days: 'numeric',
  hours: 'numeric',
  minutes: 'numeric',
  seconds: 'numeric'
});

const duration = {
  years: 1,
  months: 2,
  days: 3,
  hours: 4,
  minutes: 5,
  seconds: 6
};

console.log(durationFormat.format(duration));
// "1 year, 2 months, 3 days, 4 hours, 5 minutes, and 6 seconds"

// Intl.NumberFormat v3增强
const numberFormat = new Intl.NumberFormat('en', {
  notation: 'compact',
  compactDisplay: 'short',
  roundingPriority: 'lessPrecision',
  roundingIncrement: 2,
  trailingZeroDisplay: 'stripIfInteger'
});

console.log(numberFormat.format(1234567)); // "1.2M"
console.log(numberFormat.format(1200000)); // "1.2M"
```

### ES14的实用更新

ES2023引入了多个数组的不可变方法（toReversed、toSorted、toSpliced、with），支持函数式编程风格，同时增加了Hashbang支持和国际化API增强。

## ES2024 (ES15) - 2024年

### 新增特性

```javascript
// Object.groupBy
const products = [
  { name: 'Apple', category: 'fruit', price: 1.5 },
  { name: 'Carrot', category: 'vegetable', price: 0.8 },
  { name: 'Banana', category: 'fruit', price: 1.2 },
  { name: 'Broccoli', category: 'vegetable', price: 1.0 }
];

const groupedByCategory = Object.groupBy(products, product => product.category);
console.log(groupedByCategory);
// {
//   fruit: [
//     { name: 'Apple', category: 'fruit', price: 1.5 },
//     { name: 'Banana', category: 'fruit', price: 1.2 }
//   ],
//   vegetable: [
//     { name: 'Carrot', category: 'vegetable', price: 0.8 },
//     { name: 'Broccoli', category: 'vegetable', price: 1.0 }
//   ]
// }

// 按价格分组
const groupedByPrice = Object.groupBy(products, product => {
  return product.price < 1 ? 'cheap' : 'expensive';
});

// Map.groupBy
const groupedMap = Map.groupBy(products, product => product.category);
console.log(groupedMap);
// Map {
//   'fruit' => [...],
//   'vegetable' => [...]
// }

// 实际应用：数据聚合
function aggregateSales(sales) {
  return Object.groupBy(sales, sale => sale.region);
}

// Promise.withResolvers
const { promise, resolve, reject } = Promise.withResolvers();

// 可以在外部控制Promise
setTimeout(() => {
  resolve('Success!');
}, 1000);

promise.then(console.log);

// 实际应用：事件驱动的Promise
function createEventPromise() {
  const { promise, resolve, reject } = Promise.withResolvers();
  
  const element = document.getElementById('button');
  element.addEventListener('click', resolve);
  setTimeout(() => reject(new Error('Timeout')), 5000);
  
  return promise;
}

// ArrayBuffer.transfer
const originalBuffer = new ArrayBuffer(8);
const view = new Uint8Array(originalBuffer);
view[0] = 1;
view[1] = 2;
view[2] = 3;

// 转移ArrayBuffer
const transferredBuffer = ArrayBuffer.transfer(originalBuffer, 16);
console.log(transferredBuffer.byteLength); // 16
console.log(originalBuffer.byteLength); // 0 (已被转移)

// 保留数据
const view2 = new Uint8Array(transferredBuffer);
console.log(view2[0]); // 1
console.log(view2[1]); // 2
console.log(view2[2]); // 3

// 实际应用：动态调整缓冲区大小
function resizeBuffer(buffer, newSize) {
  return ArrayBuffer.transfer(buffer, newSize);
}

// 正则表达式v标志
// 更精确的字符类匹配
const regex = /^[\p{Number}&&\p{ASCII}]+$/v;
console.log(regex.test('123')); // true
console.log(regex.test('一二三')); // false (非ASCII)
console.log(regex.test('12a3')); // false (包含非数字)

// 字符串差集
const regex2 = /[\p{Letter}--\p{Greek}]+/v;
console.log(regex2.test('Hello')); // true
console.log(regex2.test('Αλφα')); // false (希腊字母)

// 实际应用：密码验证
function validatePassword(password) {
  const hasLetter = /[\p{Letter}]+/v.test(password);
  const hasNumber = /[\p{Number}]+/v.test(password);
  const hasSpecial = /[^\p{Letter}\p{Number}]+/v.test(password);
  
  return hasLetter && hasNumber && hasSpecial;
}

// Temporal API (部分)
// AbsoluteDate
const date = Temporal.AbsoluteDate.from('2024-01-01');
console.log(date.toString()); // '2024-01-01'

const today = Temporal.AbsoluteDate.from(new Date());
const tomorrow = today.add({ days: 1 });

// ZonedDateTime
const zoned = Temporal.ZonedDateTime.from('2024-01-01T12:00:00[America/New_York]');
const converted = zoned.withTimeZone('Asia/Tokyo');

// 实际应用：日期计算
function calculateBusinessDays(startDate, endDate) {
  let current = Temporal.AbsoluteDate.from(startDate);
  const end = Temporal.AbsoluteDate.from(endDate);
  let businessDays = 0;
  
  while (current <= end) {
    const dayOfWeek = current.dayOfWeek;
    if (dayOfWeek !== 6 && dayOfWeek !== 7) { // 非周末
      businessDays++;
    }
    current = current.add({ days: 1 });
  }
  
  return businessDays;
}

// Iterator Helper方法 (部分)
const iterator = [1, 2, 3, 4, 5][Symbol.iterator]();

// map方法
const mapped = iterator.map(x => x * 2);
console.log([...mapped]); // [2, 4, 6, 8, 10]

// filter方法
const filtered = iterator.filter(x => x % 2 === 0);
console.log([...filtered]); // [2, 4]

// take方法
const taken = iterator.take(3);
console.log([...taken]); // [1, 2, 3]

// 实际应用：数据处理管道
function processLargeDataset(data) {
  return data[Symbol.iterator]()
    .filter(item => item.active)
    .map(item => ({
      ...item,
      processed: true
    }))
    .take(100);
}

// JSON.parse的源字符串访问
function parseJSON(jsonString) {
  const source = jsonString;
  const parsed = JSON.parse(jsonString);
  parsed.__source = source;
  return parsed;
}

// Set的新方法
// intersection
const set1 = new Set([1, 2, 3, 4]);
const set2 = new Set([3, 4, 5, 6]);
const intersection = set1.intersection(set2);
console.log([...intersection]); // [3, 4]

// union
const union = set1.union(set2);
console.log([...union]); // [1, 2, 3, 4, 5, 6]

// difference
const difference = set1.difference(set2);
console.log([...difference]); // [1, 2]

// symmetricDifference
const symDiff = set1.symmetricDifference(set2);
console.log([...symDiff]); // [1, 2, 5, 6]

// isSubsetOf
console.log(set1.isSubsetOf(new Set([1, 2, 3, 4, 5]))); // true

// isSupersetOf
console.log(set1.isSupersetOf(new Set([1, 2]))); // true

// isDisjointFrom
console.log(set1.isDisjointFrom(new Set([5, 6, 7]))); // false
```

### ES15的进展

ES2024引入了Object.groupBy、Map.groupBy等数据分组方法，Promise.withResolvers简化了Promise创建，同时增强了正则表达式和日期处理能力。

## ES2025 (ES16) - 2025年

### 新增特性

```javascript
// Iterator Helpers
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 完整的迭代器辅助方法
const result = numbers
  [Symbol.iterator]()
  .filter(x => x % 2 === 0)
  .map(x => x * x)
  .take(3)
  .toArray();

console.log(result); // [4, 16, 36]

// reduce方法
const sum = numbers[Symbol.iterator]().reduce((acc, x) => acc + x, 0);
console.log(sum); // 55

// forEach方法
numbers[Symbol.iterator]().forEach(x => console.log(x));

// some方法
const hasEven = numbers[Symbol.iterator]().some(x => x % 2 === 0);
console.log(hasEven); // true

// every方法
const allPositive = numbers[Symbol.iterator]().every(x => x > 0);
console.log(allPositive); // true

// find方法
const firstLarge = numbers[Symbol.iterator]().find(x => x > 5);
console.log(firstLarge); // 6

// 实际应用：无限序列处理
function* fibonacci() {
  let a = 0, b = 1;
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const fibNumbers = fibonacci()
  .take(10)
  .toArray();

console.log(fibNumbers); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

// Set方法增强
const set = new Set([1, 2, 3, 4, 5]);

// 新增的集合运算方法已在ES2024中介绍

// Import Attributes
// 导入JSON模块
import data from './data.json' with { type: 'json' };

// 导入CSS模块
import styles from './styles.css' with { type: 'css' };

// 导入WebAssembly模块
import wasmModule from './module.wasm' with { type: 'webassembly' };

// 动态导入带属性
const jsonModule = await import('./data.json', {
  with: { type: 'json' }
});

// 实际应用：类型安全的资源导入
async function loadResource(url, type) {
  const module = await import(url, {
    with: { type }
  });
  return module.default;
}

// Float16Array
const float16Array = new Float16Array(4);
float16Array[0] = 1.5;
float16Array[1] = 2.5;
float16Array[2] = 3.5;
float16Array[3] = 4.5;

// 转换为其他类型
const float32Array = Float32Array.from(float16Array);
const float64Array = Float64Array.from(float16Array);

// 实际应用：图形处理
function processImageFloat16(data) {
  const float16Data = new Float16Array(data);
  // 处理16位浮点数据
  return float16Data.map(x => x * 2);
}

// Promise.try
function safeOperation() {
  return Promise.try(() => {
    // 可能抛出同步错误的操作
    if (Math.random() > 0.5) {
      throw new Error('Random error');
    }
    return 'Success';
  });
}

safeOperation()
  .then(result => console.log(result))
  .catch(error => console.error(error));

// 实际应用：统一错误处理
function apiCall(url, options) {
  return Promise.try(async () => {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  });
}

// RegExp.escape
const userInput = 'hello.world?*+';
const escaped = RegExp.escape(userInput);
console.log(escaped); // 'hello\.world\?\*\+'

const regex = new RegExp(`^${escaped}$`);
console.log(regex.test('hello.world?*+')); // true

// 实际应用：安全的正则表达式构建
function searchUsers(query) {
  const escapedQuery = RegExp.escape(query);
  const regex = new RegExp(escapedQuery, 'i');
  return users.filter(user => regex.test(user.name));
}

// RegExp修饰符
// y标志（sticky）
const stickyRegex = /abc/y;
const text = 'abc abc abc';
stickyRegex.lastIndex = 4;
console.log(stickyRegex.test(text)); // false (必须从lastIndex开始匹配)

// u标志（Unicode）
const unicodeRegex = /\p{Emoji}/gu;
console.log('👍🏽'.match(unicodeRegex)); // ['👍', '🏽']

// s标志（dotAll）
const dotAllRegex = /hello.world/s;
console.log('hello\nworld'.match(dotAllRegex)); // 匹配成功

// Atomics.pause
async function busyWait(condition) {
  while (!condition()) {
    // 让出控制权，但不完全阻塞
    Atomics.pause(100); // 暂停100微秒
  }
}

// 实际应用：自旋锁
class SpinLock {
  constructor() {
    this.locked = false;
  }
  
  acquire() {
    while (this.locked) {
      Atomics.pause(10);
    }
    this.locked = true;
  }
  
  release() {
    this.locked = false;
  }
}

// using/await using
class FileWriter {
  #handle;
  
  constructor(filename) {
    this.#handle = openFile(filename);
  }
  
  [Symbol.dispose]() {
    if (this.#handle) {
      this.#handle.close();
      this.#handle = null;
    }
  }
  
  write(data) {
    this.#handle.write(data);
  }
}

// 使用using自动清理
{
  using writer = new FileWriter('output.txt');
  writer.write('Hello');
  writer.write('World');
  // writer自动关闭
}

// 异步资源管理
class AsyncDatabase {
  #connection;
  
  async connect() {
    this.#connection = await createConnection();
  }
  
  async [Symbol.asyncDispose]() {
    if (this.#connection) {
      await this.#connection.close();
      this.#connection = null;
    }
  }
  
  async query(sql) {
    return await this.#connection.query(sql);
  }
}

// 使用await using
async function processData() {
  await using db = new AsyncDatabase();
  await db.connect();
  
  const result = await db.query('SELECT * FROM users');
  return result;
  // db自动关闭
}

// 管道操作符|> (提案)
const result = 5
  |> x => x * 2
  |> x => x + 10
  |> x => x.toString();

console.log(result); // "20"

// Decimal类型 (提案)
const decimal1 = new Decimal('123.456');
const decimal2 = Decimal('789.012');
const sum = decimal1.plus(decimal2);

// 精确的金融计算
function calculateTax(amount, rate) {
  const amountDecimal = new Decimal(amount);
  const rateDecimal = new Decimal(rate);
  return amountDecimal.times(rateDecimal);
}

// Error.isError
const error = new Error('test');
console.log(Error.isError(error)); // true
console.log(Error.isError({ message: 'fake error' })); // false

// Array.fromAsync
async function* asyncGenerator() {
  for (let i = 0; i < 5; i++) {
    yield Promise.resolve(i);
  }
}

const array = await Array.fromAsync(asyncGenerator());
console.log(array); // [0, 1, 2, 3, 4]

// Temporal API增强
const absoluteDate = Temporal.AbsoluteDate.from('2025-01-01');
const zonedDateTime = Temporal.ZonedDateTime.from('2025-01-01T12:00:00[Asia/Tokyo]');

// 模式匹配 (提案)
const result = match (value) {
  1: "one",
  2: "two",
  x when x > 2: "greater than two",
  default: "unknown"
};

// Record和Tuple (提案)
const record = #{ name: "Alice", age: 30 };
const tuple = #[1, 2, 3];
```

### ES16的完整特性

ES2025是JavaScript的又一次重大更新，包含了Iterator Helpers、Set方法增强、Import Attributes、Promise.try、Float16Array等多个实用特性，同时继续推进了Temporal、Decimal、模式匹配等提案。

## 版本演进总结

| 版本 | 发布年份 | 主要特性 | 重要意义 |
|------|----------|----------|----------|
| ES5 | 2009 | 严格模式、JSON、数组方法 | 现代JavaScript基础 |
| ES2015 | 2015 | 类、模块、Promise、箭头函数 | 最大的版本更新 |
| ES2016 | 2016 | Array.includes、**运算符 | 小而实用的更新 |
| ES2017 | 2018 | async/await、Object方法 | 异步编程革命 |
| ES2018 | 2019 | 对象Rest/Spread、异步迭代 | 对象操作增强 |
| ES2019 | 2020 | flat/flatMap、Object.fromEntries | 数组操作增强 |
| ES2020 | 2021 | BigInt、??、?.、Promise.allSettled | 空值处理改进 |
| ES2021 | 2022 | replaceAll、Promise.any、WeakRef | 字符串和内存管理 |
| ES2022 | 2023 | 顶层await、私有字段、at() | 类封装增强 |
| ES2023 | 2024 | 不可变数组方法、Hashbang | 函数式编程支持 |
| ES2024 | 2025 | groupBy、Promise.withResolvers | 数据分组增强 |
| ES2025 | 2025 | Iterator Helpers、Set方法 | 迭代器和集合增强 |

## 常见问题

### 问题1：如何选择使用哪个版本的特性？

根据目标环境和项目需求选择，使用Babel等工具可以转译新特性。

### 问题2：所有新特性都值得学习吗？

优先学习核心特性如Promise、async/await、解构等，其他特性按需学习。

### 问题3：版本兼容性如何处理？

使用polyfill和转译工具确保在旧环境中的兼容性。

### 问题4：提案阶段特性可以使用吗？

Stage 3及以上的提案相对稳定，可以使用但需要构建工具支持。

### 问题5：如何跟踪ECMAScript发展？

关注TC39会议记录、官方博客和MDN文档更新。

## 适用场景

版本特性对照表适用于：

1. **学习规划**：了解JavaScript发展历程
2. **技术选型**：选择合适的特性
3. **兼容性检查**：确定环境支持
4. **升级决策**：评估升级收益
5. **面试准备**：掌握版本差异

## 注意事项

1. **渐进采用**：不必一次性使用所有新特性
2. **团队共识**：确保团队对特性使用达成一致
3. **工具支持**：使用适当的构建和测试工具
4. **性能考虑**：某些新特性可能有性能影响
5. **向后兼容**：考虑旧环境的兼容性需求

## 总结

ECMAScript的版本演进展现了JavaScript的持续发展：

1. **年度发布**：稳定的发布节奏便于规划
2. **渐进增强**：每个版本都在前版本基础上改进
3. **社区驱动**：TC39 process确保提案质量
4. **实用导向**：特性解决实际开发问题
5. **未来可期**：持续创新推动语言发展

了解版本特性对照表有助于开发者更好地理解JavaScript的发展脉络，合理选择和使用语言特性。

