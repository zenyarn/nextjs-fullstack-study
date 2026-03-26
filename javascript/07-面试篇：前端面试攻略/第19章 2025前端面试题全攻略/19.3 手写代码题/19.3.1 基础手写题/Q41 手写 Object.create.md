# 手写 Object.create

## 概述

Object.create是JavaScript中用于创建一个新对象，使用现有对象作为新对象的原型的方法。这是原型继承的核心方法，手写Object.create是面试中的高频题，主要考察对原型链、对象创建、属性描述符等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 原型链理解 | 深入理解JavaScript的原型继承机制 |
| 对象创建 | 掌握创建对象的不同方式 |
| 属性描述符 | 理解并处理属性的描述符 |
| 边界情况 | 处理null、undefined等特殊情况 |
| 性能考虑 | 避免不必要的性能开销 |

## 题目

手写一个Object.create方法，实现与原生Object.create相同的功能。

```javascript
// 原生Object.create使用示例
const person = {
  name: '张三',
  say() {
    console.log(`我叫${this.name}`);
  }
};

const p = Object.create(person);
p.age = 18;
console.log(p.name); // '张三' (从原型继承)
console.log(p.age); // 18 (自身属性)
p.say(); // '我叫张三'
```

## 标准答案

```javascript
function objectCreate(proto, propertiesObject) {
  // 处理null原型
  if (proto === null) {
    const obj = {};
    Object.setPrototypeOf(obj, null);
    return propertiesObject ? Object.defineProperties(obj, propertiesObject) : obj;
  }
  
  // 验证proto
  if (typeof proto !== 'object' && typeof proto !== 'function') {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // 创建空对象并设置原型
  function F() {}
  F.prototype = proto;
  const obj = new F();
  
  // 添加属性
  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
}
```

## 答题思路

### 第一步：理解Object.create的作用

创建一个新对象，使用指定的对象作为原型。

### 第二步：处理原型设置

使用构造函数F来设置原型链。

### 第三步：处理属性描述符

支持第二个参数，添加属性描述符。

### 第四步：处理特殊情况

处理null原型、非对象参数等情况。

### 第五步：验证功能

确保创建的对象具有正确的原型链。

## 代码实现

### 基础版本

```javascript
// 基础实现版本
function objectCreateBasic(proto) {
  // 创建空函数
  function F() {}
  
  // 设置原型
  F.prototype = proto;
  
  // 创建实例
  return new F();
}
```

### 标准版本

```javascript
// 标准实现版本
function objectCreate(proto, propertiesObject) {
  // 参数验证
  if (typeof proto !== 'object' && typeof proto !== 'function' && proto !== null) {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // 创建空对象
  const obj = {};
  
  // 设置原型
  Object.setPrototypeOf(obj, proto);
  
  // 添加属性
  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
}
```

### 完整版本

```javascript
// 完整实现版本
function objectCreate(proto, propertiesObject) {
  // 处理undefined原型
  if (proto === undefined) {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // 创建对象
  let obj;
  
  if (proto === null) {
    // 处理null原型
    obj = {};
    // 使用Object.setPrototypeOf设置null原型
    Object.setPrototypeOf(obj, null);
  } else {
    // 验证proto类型
    if (typeof proto !== 'object' && typeof proto !== 'function') {
      throw new TypeError('Object prototype may only be an Object or null');
    }
    
    // 使用构造函数方法设置原型
    function F() {}
    F.prototype = proto;
    obj = new F();
  }
  
  // 处理属性描述符
  if (propertiesObject !== undefined) {
    // 验证propertiesObject
    if (typeof propertiesObject !== 'object') {
      throw new TypeError('Property description must be an object');
    }
    
    // 定义属性
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
}
```

### ES5兼容版本

```javascript
// ES5兼容版本（不使用Object.setPrototypeOf）
function objectCreateES5(proto, propertiesObject) {
  // 参数验证
  if (proto !== null && (typeof proto !== 'object' && typeof proto !== 'function')) {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // 创建空对象
  const obj = {};
  
  // 设置__proto__
  if (proto === null) {
    // 创建一个没有原型的对象
    obj.__proto__ = null;
  } else {
    obj.__proto__ = proto;
  }
  
  // 添加属性
  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
}
```

### 使用Proxy实现

```javascript
// 使用Proxy实现的高级版本
function objectCreateWithProxy(proto, propertiesObject) {
  // 验证参数
  if (proto !== null && (typeof proto !== 'object' && typeof proto !== 'function')) {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // 创建代理对象
  const obj = new Proxy({}, {
    get(target, prop) {
      // 检查自身属性
      if (prop in target) {
        return target[prop];
      }
      // 检查原型属性
      if (proto !== null) {
        return Reflect.get(proto, prop);
      }
      return undefined;
    },
    
    has(target, prop) {
      return prop in target || (proto !== null && prop in proto);
    },
    
    getPrototypeOf() {
      return proto;
    }
  });
  
  // 添加属性
  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
}
```

### 测试用例

```javascript
// 测试函数
function testObjectCreate() {
  // 基础测试
  const parent = {
    name: 'parent',
    method() {
      return 'parent method';
    }
  };
  
  const child = objectCreate(parent);
  child.ownProp = 'child';
  
  console.log('基础测试:');
  console.log(child.name); // 'parent' (继承)
  console.log(child.ownProp); // 'child' (自身)
  console.log(child.method()); // 'parent method' (继承)
  console.log(Object.getPrototypeOf(child) === parent); // true
  
  // 属性描述符测试
  const obj2 = objectCreate(parent, {
    prop1: {
      value: 'value1',
      writable: true,
      enumerable: true,
      configurable: true
    },
    prop2: {
      value: 'value2',
      writable: false
    }
  });
  
  console.log('\n属性描述符测试:');
  console.log(obj2.prop1); // 'value1'
  console.log(obj2.prop2); // 'value2'
  
  const descriptor1 = Object.getOwnPropertyDescriptor(obj2, 'prop1');
  console.log(descriptor1.writable); // true
  
  // null原型测试
  const nullProtoObj = objectCreate(null);
  console.log('\nnull原型测试:');
  console.log(Object.getPrototypeOf(nullProtoObj)); // null
  console.log(nullProtoObj.toString); // undefined
  
  // 错误处理测试
  console.log('\n错误处理测试:');
  try {
    objectCreate(123);
  } catch (e) {
    console.log(e instanceof TypeError); // true
  }
  
  try {
    objectCreate(undefined);
  } catch (e) {
    console.log(e instanceof TypeError); // true
  }
  
  // 原型链测试
  const grandparent = { grand: 'grand' };
  const parent2 = objectCreate(grandparent);
  parent2.parent = 'parent';
  const child2 = objectCreate(parent2);
  child2.child = 'child';
  
  console.log('\n原型链测试:');
  console.log(child2.grand); // 'grand'
  console.log(child2.parent); // 'parent'
  console.log(child2.child); // 'child'
  console.log(child2 instanceof Object); // true
}

testObjectCreate();
```

### 性能对比

```javascript
// 性能测试
function performanceTest() {
  const proto = { value: 1 };
  const iterations = 100000;
  
  // 原生Object.create
  console.time('Object.create');
  for (let i = 0; i < iterations; i++) {
    Object.create(proto);
  }
  console.timeEnd('Object.create');
  
  // 自定义实现
  console.time('custom objectCreate');
  for (let i = 0; i < iterations; i++) {
    objectCreate(proto);
  }
  console.timeEnd('custom objectCreate');
  
  // 使用__proto__
  console.time('__proto__');
  for (let i = 0; i < iterations; i++) {
    const obj = {};
    obj.__proto__ = proto;
  }
  console.timeEnd('__proto__');
}
```

### 高级特性实现

```javascript
// 支持原型链检查的版本
function objectCreateWithValidation(proto, propertiesObject) {
  // 创建对象
  const obj = objectCreate(proto, propertiesObject);
  
  // 添加验证方法
  obj.isPrototypeOf = function(obj) {
    let current = obj;
    while (current !== null) {
      if (current === this) {
        return true;
      }
      current = Object.getPrototypeOf(current);
    }
    return false;
  };
  
  return obj;
}

// 支持原型链遍历的版本
function objectCreateWithTraversal(proto, propertiesObject) {
  const obj = objectCreate(proto, propertiesObject);
  
  // 添加遍历原型链的方法
  obj.traversePrototypeChain = function(callback) {
    let current = this;
    let index = 0;
    
    while (current !== null) {
      callback(current, index);
      current = Object.getPrototypeOf(current);
      index++;
    }
  };
  
  return obj;
}

// 使用示例
const obj = objectCreateWithTraversal({ a: 1 });
obj.traversePrototypeChain((item, index) => {
  console.log(`Level ${index}:`, item);
});
```

### 处理特殊情况

```javascript
// 处理函数原型
function createFromFunction(fn) {
  return objectCreate(fn.prototype);
}

// 处理类
function createFromClass(cls) {
  return objectCreate(cls.prototype);
}

// 处理混合对象
function createMixin(...protos) {
  const result = objectCreate(null);
  
  protos.forEach(proto => {
    Object.getOwnPropertyNames(proto).forEach(name => {
      if (name !== 'constructor') {
        Object.defineProperty(result, name, Object.getOwnPropertyDescriptor(proto, name));
      }
    });
  });
  
  return result;
}

// 使用示例
const mixin1 = { method1() { return 'method1'; } };
const mixin2 = { method2() { return 'method2'; } };
const mixed = createMixin(mixin1, mixin2);
console.log(mixed.method1()); // 'method1'
console.log(mixed.method2()); // 'method2'
```

## 扩展问题

### 追问1：Object.create和new的区别？

Object.create只设置原型，new还会执行构造函数。

### 追问2：为什么使用构造函数F而不是直接设置__proto__？

__proto__是非标准属性，使用构造函数更标准。

### 追问3：如何实现一个没有原型的对象？

使用Object.create(null)或设置__proto__为null。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略参数验证 | 验证proto必须是对象或null |
| 忘记处理null原型 | 特殊处理null原型的情况 |
| 不支持属性描述符 | 正确处理第二个参数 |
| 使用__proto__ | 使用标准方法Object.setPrototypeOf |
| 忽略错误处理 | 添加适当的错误处理 |

## 相关题目

- 手写new操作符
- 原型链继承
- Object.setPrototypeOf实现
- JavaScript继承机制

## 适用场景

Object.create常见于：

1. **原型继承**：实现对象间的继承关系
2. **工厂模式**：创建具有相同原型的对象
3. **混入模式**：组合多个对象的功能
4. **沙箱环境**：创建隔离的对象环境
5. **API设计**：创建具有特定行为的对象

## 注意事项

1. **性能考虑**：Object.create比直接创建对象稍慢
2. **浏览器兼容性**：__proto__在IE11+支持
3. **内存管理**：正确设置原型链避免内存泄漏
4. **属性查找**：理解原型链上的属性查找机制
5. **null原型**：null原型对象没有toString等方法

## 总结

手写Object.create的核心要点：

1. **原型设置**：正确设置对象的原型链
2. **参数处理**：支持原型和属性描述符参数
3. **特殊情况**：处理null原型和各种边界情况
4. **标准遵循**：使用标准API而非私有属性
5. **错误处理**：提供适当的错误提示

Object.create是JavaScript原型继承的基础，掌握其实现原理有助于深入理解JavaScript的对象系统和继承机制。

