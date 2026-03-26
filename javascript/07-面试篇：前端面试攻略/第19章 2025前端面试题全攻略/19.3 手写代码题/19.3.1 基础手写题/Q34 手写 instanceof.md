# 手写 instanceof

## 概述

instanceof是JavaScript中用于检测构造函数的prototype属性是否出现在某个实例对象的原型链上的运算符。这是一个高频面试题，主要考察对JavaScript原型链机制的理解深度，以及如何通过底层API实现语言特性的能力。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 原型链理解 | 深入理解JavaScript的原型链机制 |
| Object.getPrototypeOf使用 | 掌握获取对象原型的方法 |
| 循环遍历原型链 | 实现原型链的向上遍历逻辑 |
| 边界条件处理 | 处理null、undefined等特殊情况 |
| 性能考虑 | 避免无限循环和性能优化 |

## 题目

手写一个instanceof运算符，实现与原生instanceof相同的功能。

```javascript
// 原生instanceof使用示例
function Person() {}
const p = new Person();
console.log(p instanceof Person); // true
console.log(p instanceof Object); // true
console.log([] instanceof Array); // true
console.log([] instanceof Object); // true
```

## 标准答案

```javascript
function myInstanceof(left, right) {
  // 获取对象的原型
  let leftProto = Object.getPrototypeOf(left);
  // 获取构造函数的原型
  let rightProto = right.prototype;
  
  // 遍历原型链
  while (true) {
    // 如果到达原型链顶端仍未找到
    if (leftProto === null) {
      return false;
    }
    // 找到匹配的原型
    if (leftProto === rightProto) {
      return true;
    }
    // 继续向上查找
    leftProto = Object.getPrototypeOf(leftProto);
  }
}
```

## 答题思路

### 第一步：理解instanceof原理

instanceof的本质是检查构造函数的prototype是否在实例对象的原型链上。

### 第二步：获取原型对象

使用Object.getPrototypeOf()方法获取对象的原型。

### 第三步：遍历原型链

通过循环不断向上查找原型，直到找到匹配或到达原型链末端。

### 第四步：处理边界情况

考虑null、undefined等特殊情况的处理。

## 代码实现

### 基础版本

```javascript
// 基础实现版本
function myInstanceofBasic(left, right) {
  // 基本类型直接返回false
  if (typeof left !== 'object' || left === null) {
    return false;
  }
  
  // 获取原型
  let leftProto = Object.getPrototypeOf(left);
  let rightProto = right.prototype;
  
  // 遍历原型链
  while (leftProto !== null) {
    if (leftProto === rightProto) {
      return true;
    }
    leftProto = Object.getPrototypeOf(leftProto);
  }
  
  return false;
}
```

### 完整版本

```javascript
// 完整实现版本，包含所有边界情况处理
function myInstanceof(left, right) {
  // 处理基本类型
  if (left === null || typeof left !== 'object') {
    return false;
  }
  
  // 处理right不是函数的情况
  if (typeof right !== 'function') {
    throw new TypeError('Right-hand side of instanceof is not callable');
  }
  
  // 获取原型对象
  let leftProto = Object.getPrototypeOf(left);
  let rightProto = right.prototype;
  
  // 处理right.prototype不是对象的情况
  if (typeof rightProto !== 'object' || rightProto === null) {
    throw new TypeError('Function has non-object prototype in instanceof check');
  }
  
  // 遍历原型链
  while (leftProto !== null) {
    if (leftProto === rightProto) {
      return true;
    }
    leftProto = Object.getPrototypeOf(leftProto);
  }
  
  return false;
}
```

### 优化版本（支持Symbol）

```javascript
// 支持Symbol的优化版本
function myInstanceofOptimized(left, right) {
  // 处理基本类型和null
  if (left === null || (typeof left !== 'object' && typeof left !== 'function')) {
    return false;
  }
  
  // 处理right不是函数的情况
  if (typeof right !== 'function') {
    throw new TypeError('Right-hand side of instanceof is not callable');
  }
  
  // 获取原型
  let leftProto = Object.getPrototypeOf(left);
  let rightProto = right.prototype;
  
  // 处理原型为null的情况
  if (rightProto === null) {
    while (leftProto !== null) {
      leftProto = Object.getPrototypeOf(leftProto);
    }
    return leftProto === null;
  }
  
  // 遍历原型链
  while (leftProto !== null) {
    if (leftProto === rightProto) {
      return true;
    }
    leftProto = Object.getPrototypeOf(leftProto);
  }
  
  return false;
}
```

### 测试用例

```javascript
// 测试函数
function testMyInstanceof() {
  // 测试普通对象
  function Person() {}
  const p = new Person();
  console.log(myInstanceof(p, Person) === (p instanceof Person)); // true
  console.log(myInstanceof(p, Object) === (p instanceof Object)); // true
  
  // 测试数组
  const arr = [];
  console.log(myInstanceof(arr, Array) === (arr instanceof Array)); // true
  console.log(myInstanceof(arr, Object) === (arr instanceof Object)); // true
  
  // 测试基本类型
  console.log(myInstanceof(123, Number) === (123 instanceof Number)); // false
  console.log(myInstanceof('hello', String) === ('hello' instanceof String)); // false
  console.log(myInstanceof(true, Boolean) === (true instanceof Boolean)); // false
  
  // 测试null和undefined
  console.log(myInstanceof(null, Object) === (null instanceof Object)); // false
  console.log(myInstanceof(undefined, Object) === (undefined instanceof Object)); // false
  
  // 测试函数
  function fn() {}
  console.log(myInstanceof(fn, Function) === (fn instanceof Function)); // true
  console.log(myInstanceof(fn, Object) === (fn instanceof Object)); // true
  
  // 测试Symbol
  const sym = Symbol('test');
  console.log(myInstanceof(sym, Symbol) === (sym instanceof Symbol)); // false
  
  // 测试自定义原型链
  function A() {}
  function B() {}
  B.prototype = Object.create(A.prototype);
  function C() {}
  C.prototype = Object.create(B.prototype);
  
  const c = new C();
  console.log(myInstanceof(c, A) === (c instanceof A)); // true
  console.log(myInstanceof(c, B) === (c instanceof B)); // true
  console.log(myInstanceof(c, C) === (c instanceof C)); // true
}

testMyInstanceof();
```

### 性能优化版本

```javascript
// 使用缓存优化性能
const instanceofCache = new WeakMap();

function myInstanceofCached(left, right) {
  // 基本类型检查
  if (left === null || typeof left !== 'object') {
    return false;
  }
  
  // 检查缓存
  const cacheKey = `${left.constructor?.name || 'Object'}_${right.name}`;
  if (instanceofCache.has(cacheKey)) {
    return instanceofCache.get(cacheKey);
  }
  
  // 执行检查
  let leftProto = Object.getPrototypeOf(left);
  let rightProto = right.prototype;
  
  while (leftProto !== null) {
    if (leftProto === rightProto) {
      instanceofCache.set(cacheKey, true);
      return true;
    }
    leftProto = Object.getPrototypeOf(leftProto);
  }
  
  instanceofCache.set(cacheKey, false);
  return false;
}
```

## 扩展问题

### 追问1：为什么不直接使用__proto__？

__proto__是非标准属性，虽然在大多数浏览器中支持，但不推荐在生产环境中使用。Object.getPrototypeOf()是标准方法，更可靠。

### 追问2：如何处理跨iframe的instanceof？

跨iframe的构造函数是不同的对象，即使功能相同，instanceof也会返回false。需要通过字符串比较或其他方式处理。

### 追问3：instanceof和typeof的区别？

typeof用于判断基本数据类型，instanceof用于判断引用类型的具体构造函数。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 直接使用left.__proto__ | 使用Object.getPrototypeOf(left) |
| 忽略基本类型的处理 | 添加类型检查，基本类型返回false |
| 忘记处理null | null不是对象，需要特殊处理 |
| 无限循环风险 | 确保循环有终止条件 |
| 不处理right为非函数情况 | 添加类型验证，抛出适当错误 |

## 相关题目

- 手写new操作符
- 原型链相关题目
- Object.create实现
- JavaScript继承机制

## 适用场景

instanceof手写实现常见于：

1. **大厂面试**：考察JavaScript基础掌握程度
2. **框架开发**：需要深度理解原型机制
3. **工具库开发**：实现类型检查功能
4. **代码调试**：理解对象类型判断原理

## 注意事项

1. **性能考虑**：原型链遍历可能影响性能，避免过度使用
2. **浏览器兼容性**：Object.getPrototypeOf在IE9+支持
3. **Symbol处理**：Symbol不能作为构造函数使用
4. **跨域问题**：不同iframe的构造函数不相等
5. **内存泄漏**：缓存版本注意WeakMap的使用

## 总结

手写instanceof的核心要点：

1. **原理理解**：本质是原型链上的查找
2. **API使用**：正确使用Object.getPrototypeOf
3. **边界处理**：考虑所有可能的输入情况
4. **性能优化**：避免不必要的原型链遍历
5. **标准遵循**：使用标准API而非私有属性

通过实现instanceof，可以深入理解JavaScript的原型链机制，这对于掌握JavaScript面向对象编程至关重要。

