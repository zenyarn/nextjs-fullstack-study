# 手写 new 操作符

## 概述

new操作符是JavaScript中用于创建构造函数实例的关键字。手写new操作符是面试中的高频题，主要考察对JavaScript构造函数、原型链、this绑定等核心概念的理解。通过实现new操作符，可以深入理解JavaScript的对象创建机制。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 对象创建 | 理解new创建对象的完整过程 |
| 原型链设置 | 正确设置实例的原型链 |
| this绑定 | 理解构造函数中this的指向 |
| 返回值处理 | 处理构造函数的返回值 |
| 边界情况 | 处理各种特殊情况 |

## 题目

手写一个new操作符，实现与原生new相同的功能。

```javascript
// 原生new使用示例
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.say = function() {
  console.log(`我叫${this.name}，今年${this.age}岁`);
};

const p = new Person('张三', 18);
p.say(); // 我叫张三，今年18岁
console.log(p instanceof Person); // true
```

## 标准答案

```javascript
function myNew(Con, ...args) {
  // 1. 创建一个新对象
  const obj = {};
  
  // 2. 设置对象的原型
  obj.__proto__ = Con.prototype;
  
  // 3. 绑定this并执行构造函数
  const result = Con.apply(obj, args);
  
  // 4. 处理返回值
  return result instanceof Object ? result : obj;
}
```

## 答题思路

### 第一步：理解new的工作原理

new操作符执行时做了四件事：创建对象、设置原型、绑定this执行构造函数、处理返回值。

### 第二步：创建空对象

使用字面量或Object.create创建新对象。

### 第三步：设置原型链

将新对象的__proto__指向构造函数的prototype。

### 第四步：执行构造函数

使用apply改变this指向并执行构造函数。

### 第五步：处理返回值

判断构造函数是否返回对象，决定最终返回值。

## 代码实现

### 基础版本

```javascript
// 基础实现版本
function myNewBasic(Con) {
  // 创建空对象
  const obj = {};
  
  // 获取参数
  const args = Array.prototype.slice.call(arguments, 1);
  
  // 设置原型链
  obj.__proto__ = Con.prototype;
  
  // 执行构造函数
  Con.apply(obj, args);
  
  // 返回对象
  return obj;
}
```

### 标准版本

```javascript
// 标准实现版本
function myNew(Con, ...args) {
  // 1. 创建一个空对象
  const obj = Object.create(Con.prototype);
  
  // 2. 执行构造函数，绑定this
  const result = Con.apply(obj, args);
  
  // 3. 处理返回值
  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }
  
  return obj;
}
```

### 完整版本

```javascript
// 完整实现版本，包含所有边界情况
function myNewComplete(Con, ...args) {
  // 检查Con是否是函数
  if (typeof Con !== 'function') {
    throw new TypeError('Con is not a constructor');
  }
  
  // 创建新对象，设置原型
  const obj = Object.create(Con.prototype);
  
  // 执行构造函数
  let result;
  try {
    result = Con.apply(obj, args);
  } catch (e) {
    // 如果构造函数抛出错误，直接抛出
    throw e;
  }
  
  // 处理返回值
  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }
  
  return obj;
}
```

### ES5兼容版本

```javascript
// ES5兼容版本
function myNewES5(Con) {
  // 创建空对象
  const obj = {};
  
  // 获取参数
  const args = Array.prototype.slice.call(arguments, 1);
  
  // 设置原型链
  obj.__proto__ = Con.prototype;
  
  // 执行构造函数
  const result = Con.apply(obj, args);
  
  // 处理返回值
  if (result != null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }
  
  return obj;
}
```

### 测试用例

```javascript
// 测试函数
function testMyNew() {
  // 测试基本功能
  function Person(name, age) {
    this.name = name;
    this.age = age;
  }
  Person.prototype.say = function() {
    return `我叫${this.name}，今年${this.age}岁`;
  };
  
  const p1 = myNew(Person, '张三', 18);
  console.log(p1.name); // '张三'
  console.log(p1.age); // 18
  console.log(p1.say()); // '我叫张三，今年18岁'
  console.log(p1 instanceof Person); // true
  
  // 测试返回对象的情况
  function TestReturn() {
    this.a = 1;
    return { b: 2 };
  }
  const t1 = myNew(TestReturn);
  console.log(t1.a); // undefined
  console.log(t1.b); // 2
  
  // 测试返回函数的情况
  function TestReturnFn() {
    this.a = 1;
    return function() { return 2; };
  }
  const t2 = myNew(TestReturnFn);
  console.log(t2.a); // undefined
  console.log(typeof t2); // 'function'
  
  // 测试返回基本类型
  function TestReturnBasic() {
    this.a = 1;
    return 2;
  }
  const t3 = myNew(TestReturnBasic);
  console.log(t3.a); // 1
  console.log(t3); // { a: 1 }
  
  // 测试带参数的构造函数
  function Animal(type, name) {
    this.type = type;
    this.name = name;
  }
  const a1 = myNew(Animal, '狗', '旺财');
  console.log(a1.type); // '狗'
  console.log(a1.name); // '旺财'
  
  // 测试原型链
  function Parent() {}
  Parent.prototype.parentMethod = function() { return 'parent'; };
  function Child() {}
  Child.prototype = Object.create(Parent.prototype);
  Child.prototype.childMethod = function() { return 'child'; };
  
  const c1 = myNew(Child);
  console.log(c1.parentMethod()); // 'parent'
  console.log(c1.childMethod()); // 'child'
  console.log(c1 instanceof Child); // true
  console.log(c1 instanceof Parent); // true
}

testMyNew();
```

### 高级版本（支持Proxy）

```javascript
// 支持Proxy的高级版本
function myNewWithProxy(Con, ...args) {
  // 检查构造函数
  if (typeof Con !== 'function') {
    throw new TypeError('Con is not a constructor');
  }
  
  // 创建代理对象
  const proxy = new Proxy({}, {
    get(target, prop) {
      if (prop === 'constructor') {
        return Con;
      }
      return target[prop];
    }
  });
  
  // 设置原型
  Object.setPrototypeOf(proxy, Con.prototype);
  
  // 执行构造函数
  const result = Con.apply(proxy, args);
  
  // 处理返回值
  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }
  
  return proxy;
}
```

### 带错误处理的版本

```javascript
// 带详细错误处理的版本
function myNewWithErrorHandling(Con, ...args) {
  // 参数验证
  if (Con === null || typeof Con !== 'function') {
    throw new TypeError('Constructor must be a function');
  }
  
  // 创建对象
  let obj;
  try {
    obj = Object.create(Con.prototype);
  } catch (e) {
    throw new Error('Failed to create object: ' + e.message);
  }
  
  // 执行构造函数
  let result;
  try {
    result = Con.apply(obj, args);
  } catch (e) {
    // 构造函数执行失败，清理对象
    obj = null;
    throw e;
  }
  
  // 处理返回值
  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }
  
  return obj;
}
```

## 扩展问题

### 追问1：Object.create和直接设置__proto__有什么区别？

Object.create是标准方法，更安全可靠；__proto__是非标准属性，虽然广泛支持但不推荐在生产环境使用。

### 追问2：为什么构造函数可以返回对象？

这是JavaScript的特性，如果构造函数显式返回对象，new操作符会返回该对象而不是新创建的实例。

### 追问3：new操作符和Object.create的区别？

new会执行构造函数，Object.create只是创建对象并设置原型，不执行任何初始化代码。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忘记处理返回值 | 检查构造函数返回值是否为对象 |
| 直接使用{}创建对象 | 使用Object.create设置正确的原型 |
| 参数获取错误 | 使用剩余参数或Array.prototype.slice |
| 原型设置错误 | 正确设置__proto__或使用Object.create |
| 忽略边界情况 | 处理null、undefined等特殊情况 |

## 相关题目

- 手写instanceof
- 手写Object.create
- 原型链继承实现
- JavaScript对象创建机制

## 适用场景

手写new操作符常见于：

1. **大厂面试**：考察JavaScript基础掌握程度
2. **框架开发**：需要深度理解对象创建机制
3. **工具函数开发**：实现工厂模式或依赖注入
4. **代码优化**：理解new的性能影响

## 注意事项

1. **性能考虑**：Object.create比直接设置__proto__慢但更标准
2. **浏览器兼容性**：__proto__在IE11+支持，Object.create在IE9+支持
3. **内存管理**：正确处理对象创建失败的情况
4. **错误处理**：构造函数可能抛出异常
5. **返回值处理**：必须正确处理构造函数的返回值

## 总结

手写new操作符的核心要点：

1. **创建对象**：使用Object.create创建新对象
2. **设置原型**：正确设置对象的原型链
3. **绑定this**：使用apply绑定this并执行构造函数
4. **处理返回值**：根据构造函数返回值决定最终返回
5. **错误处理**：妥善处理各种异常情况

通过实现new操作符，可以深入理解JavaScript的对象创建机制和原型链原理，这对于掌握JavaScript面向对象编程至关重要。

