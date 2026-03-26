# 手写 call、apply、bind

## 概述

call、apply、bind是JavaScript中Function对象的原型方法，用于改变函数执行时的this指向。手写这三个方法是面试中的高频题，主要考察对this绑定、函数调用、参数处理等核心概念的理解。通过实现这些方法，可以深入理解JavaScript的函数执行机制。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| this绑定机制 | 理解JavaScript中this的指向规则 |
| 参数处理 | 正确处理函数参数的传递 |
| 函数调用 | 掌握不同的函数调用方式 |
| 返回值处理 | call/apply立即执行，bind返回新函数 |
| 构造函数调用 | bind支持new操作符调用 |

## 题目

手写实现Function.prototype上的call、apply、bind方法。

```javascript
// 原生方法使用示例
const obj = { name: '张三' };
function say(age) {
  console.log(`我叫${this.name}，今年${age}岁`);
}

say.call(obj, 18); // 我叫张三，今年18岁
say.apply(obj, [18]); // 我叫张三，今年18岁
const boundSay = say.bind(obj, 18);
boundSay(); // 我叫张三，今年18岁
```

## 标准答案

```javascript
// 手写call
Function.prototype.myCall = function(context, ...args) {
  context = context || window;
  const fn = Symbol('fn');
  context[fn] = this;
  const result = context[fn](...args);
  delete context[fn];
  return result;
};

// 手写apply
Function.prototype.myApply = function(context, args) {
  context = context || window;
  const fn = Symbol('fn');
  context[fn] = this;
  const result = context[fn](...(args || []));
  delete context[fn];
  return result;
};

// 手写bind
Function.prototype.myBind = function(context, ...args) {
  const self = this;
  function F() {};
  F.prototype = this.prototype;
  
  const bound = function(...newArgs) {
    const isNewCall = this instanceof F;
    return self.apply(isNewCall ? this : context, [...args, ...newArgs]);
  };
  
  bound.prototype = new F();
  return bound;
};
```

## 答题思路

### 第一步：理解核心原理

通过将函数添加到对象上，然后通过对象调用该函数来实现this绑定。

### 第二步：处理参数

call接收散列参数，apply接收数组参数，bind可以预设部分参数。

### 第三步：处理返回值

call和apply立即执行返回结果，bind返回新函数。

### 第四步：处理特殊情况

考虑null/undefined作为this、bind的new调用等。

## 代码实现

### 手写call

```javascript
// 基础版本
Function.prototype.myCallBasic = function(context) {
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function');
  }
  
  context = context || window;
  context.fn = this;
  const args = Array.prototype.slice.call(arguments, 1);
  const result = context.fn(...args);
  delete context.fn;
  return result;
};

// 完整版本
Function.prototype.myCall = function(context, ...args) {
  // 类型检查
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function');
  }
  
  // 处理context为null或undefined的情况
  if (context === null || context === undefined) {
    context = globalThis;
  }
  
  // 使用Symbol避免属性冲突
  const fn = Symbol('fn');
  context[fn] = this;
  
  // 执行函数
  let result;
  try {
    result = context[fn](...args);
  } catch (e) {
    throw e;
  } finally {
    delete context[fn];
  }
  
  return result;
};
```

### 手写apply

```javascript
// 基础版本
Function.prototype.myApplyBasic = function(context, args) {
  if (typeof this !== 'function') {
    throw new TypeError('myApply must be called on a function');
  }
  
  context = context || window;
  context.fn = this;
  
  let result;
  if (!args) {
    result = context.fn();
  } else {
    result = context.fn(...args);
  }
  
  delete context.fn;
  return result;
};

// 完整版本
Function.prototype.myApply = function(context, args) {
  // 类型检查
  if (typeof this !== 'function') {
    throw new TypeError('myApply must be called on a function');
  }
  
  // 处理context
  if (context === null || context === undefined) {
    context = globalThis;
  }
  
  // 检查args
  if (args !== null && args !== undefined && !Array.isArray(args)) {
    throw new TypeError('CreateListFromArrayLike called on non-object');
  }
  
  // 使用Symbol
  const fn = Symbol('fn');
  context[fn] = this;
  
  // 执行函数
  let result;
  try {
    result = context[fn](...(args || []));
  } catch (e) {
    throw e;
  } finally {
    delete context[fn];
  }
  
  return result;
};
```

### 手写bind

```javascript
// 基础版本
Function.prototype.myBindBasic = function(context) {
  if (typeof this !== 'function') {
    throw new TypeError('myBind must be called on a function');
  }
  
  const self = this;
  const args = Array.prototype.slice.call(arguments, 1);
  
  function F() {}
  F.prototype = this.prototype;
  
  const bound = function() {
    const bindArgs = Array.prototype.slice.call(arguments);
    return self.apply(this instanceof F ? this : context, args.concat(bindArgs));
  };
  
  bound.prototype = new F();
  return bound;
};

// 完整版本
Function.prototype.myBind = function(context, ...args) {
  // 类型检查
  if (typeof this !== 'function') {
    throw new TypeError('myBind must be called on a function');
  }
  
  const self = this;
  
  // 中介函数
  function F() {}
  F.prototype = this.prototype;
  
  // 返回绑定函数
  const bound = function(...newArgs) {
    // 判断是否作为构造函数调用
    const isNewCall = this instanceof F;
    
    // 执行原函数
    return self.apply(
      isNewCall ? this : context,
      [...args, ...newArgs]
    );
  };
  
  // 设置原型链
  if (this.prototype) {
    bound.prototype = new F();
  }
  
  return bound;
};

// ES6简化版本
Function.prototype.myBindES6 = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myBind must be called on a function');
  }
  
  const self = this;
  
  return function(...newArgs) {
    return self.apply(context, [...args, ...newArgs]);
  };
};
```

### 测试用例

```javascript
// 测试函数
function testCallApplyBind() {
  const obj = { name: '张三' };
  
  // 测试数据
  function say(greeting, age) {
    return `${greeting}，我叫${this.name}，今年${age}岁`;
  }
  
  // 测试call
  console.log(say.myCall(obj, '你好', 18)); // 你好，我叫张三，今年18岁
  console.log(say.call(obj, '你好', 18)); // 对比原生
  
  // 测试apply
  console.log(say.myApply(obj, ['你好', 18])); // 你好，我叫张三，今年18岁
  console.log(say.apply(obj, ['你好', 18])); // 对比原生
  
  // 测试bind
  const boundSay = say.myBind(obj, '你好');
  console.log(boundSay(18)); // 你好，我叫张三，今年18岁
  
  // 测试null/undefined作为this
  function showThis() {
    return this;
  }
  console.log(showThis.myCall(null) === globalThis); // true
  console.log(showThis.myApply(undefined) === globalThis); // true
  
  // 测试bind的构造函数调用
  function Person(name) {
    this.name = name;
  }
  Person.prototype.say = function() {
    return `我叫${this.name}`;
  };
  
  const BoundPerson = Person.myBind(null, '李四');
  const p = new BoundPerson();
  console.log(p instanceof Person); // true
  console.log(p.say()); // 我叫李四
  
  // 测试函数作为方法调用
  const obj2 = {
    name: '王五',
    say: function() {
      return `我叫${this.name}`;
    }
  };
  
  console.log(obj2.say.myCall({ name: '赵六' })); // 我叫赵六
  
  // 测试参数处理
  function sum() {
    return Array.from(arguments).reduce((a, b) => a + b, 0);
  }
  
  console.log(sum.myCall(null, 1, 2, 3, 4)); // 10
  console.log(sum.myApply(null, [1, 2, 3, 4])); // 10
  
  // 测试错误处理
  try {
    const obj = {};
    obj.myCall(); // 抛出错误
  } catch (e) {
    console.log(e instanceof TypeError); // true
  }
}

testCallApplyBind();
```

### 高级版本实现

```javascript
// 支持函数名和length属性的bind
Function.prototype.myBindAdvanced = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myBind must be called on a function');
  }
  
  const self = this;
  
  // 创建绑定函数
  const bound = function(...newArgs) {
    // 检查是否通过new调用
    if (new.target) {
      // 构造函数调用
      return Reflect.construct(self, [...args, ...newArgs], new.target);
    } else {
      // 普通调用
      return self.apply(context, [...args, ...newArgs]);
    }
  };
  
  // 复制函数描述符
  Object.defineProperties(bound, {
    name: {
      value: `bound ${this.name}`,
      configurable: true
    },
    length: {
      value: Math.max(0, this.length - args.length),
      configurable: true
    }
  });
  
  // 设置原型
  if (this.prototype) {
    bound.prototype = Object.create(this.prototype);
  }
  
  return bound;
};

// 使用Proxy实现的call
Function.prototype.myCallWithProxy = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function');
  }
  
  context = context || globalThis;
  
  const proxy = new Proxy(context, {
    get(target, prop) {
      if (prop === Symbol.for('fn')) {
        return this;
      }
      return Reflect.get(target, prop);
    },
    set(target, prop, value) {
      return Reflect.set(target, prop, value);
    }
  });
  
  const fn = Symbol.for('fn');
  proxy[fn] = this;
  
  try {
    return proxy[fn](...args);
  } finally {
    delete proxy[fn];
  }
};
```

## 扩展问题

### 追问1：为什么bind返回的函数可以作为构造函数？

bind内部通过原型链继承，当使用new调用时，this指向新创建的实例而不是绑定的context。

### 追问2：call、apply、bind的区别？

call和apply立即执行，bind返回新函数；call接收散列参数，apply接收数组参数。

### 追问3：如何实现一个支持柯里化的bind？

可以通过递归绑定参数，直到参数数量足够才执行原函数。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 使用普通属性名 | 使用Symbol避免属性冲突 |
| 忘记处理null/undefined | 默认指向globalThis |
| bind不支持new调用 | 正确处理构造函数调用场景 |
| 参数处理错误 | 正确展开和合并参数 |
| 忘记删除临时属性 | 使用try-finally确保清理 |

## 相关题目

- this指向问题
- 函数柯里化实现
- JavaScript函数调用机制
- 原型链继承

## 适用场景

手写call、apply、bind常见于：

1. **大厂面试**：考察JavaScript基础掌握程度
2. **框架开发**：需要深度理解函数调用机制
3. **工具函数开发**：实现函数式编程工具
4. **源码阅读**：理解lodash等库的实现原理

## 注意事项

1. **性能考虑**：Symbol比字符串属性更安全但稍慢
2. **浏览器兼容性**：Symbol在ES6支持，需要考虑兼容性
3. **内存泄漏**：确保临时属性被正确删除
4. **错误处理**：妥善处理各种异常情况
5. **函数属性**：bind需要保留name和length属性

## 总结

手写call、apply、bind的核心要点：

1. **this绑定**：通过临时属性实现this指向改变
2. **参数处理**：正确处理和传递函数参数
3. **执行时机**：call/apply立即执行，bind延迟执行
4. **特殊情况**：处理null/undefined和构造函数调用
5. **内存管理**：正确清理临时属性避免内存泄漏

通过实现这些方法，可以深入理解JavaScript的函数执行机制和this绑定原理，这对于掌握JavaScript高级特性至关重要。

