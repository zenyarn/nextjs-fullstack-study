# 手写 Object.assign

## 概述

Object.assign是JavaScript中用于将所有可枚举属性的值从一个或多个源对象复制到目标对象的方法。这是对象操作的核心方法，手写Object.assign是面试中的高频题，主要考察对对象遍历、属性描述符、类型转换等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 属性遍历 | 掌握遍历对象属性的各种方法 |
| 可枚举性 | 理解属性的enumerable特性 |
| 类型转换 | 处理源对象的各种类型 |
| 属性描述符 | 理解assign只复制value的特性 |
| 原型链 | 是否复制原型链上的属性 |

## 题目

手写一个Object.assign方法，实现与原生Object.assign相同的功能。

```javascript
// 原生Object.assign使用示例
const target = { a: 1 };
const source1 = { b: 2 };
const source2 = { c: 3 };

const result = Object.assign(target, source1, source2);
console.log(result); // { a: 1, b: 2, c: 3 }
console.log(result === target); // true
```

## 标准答案

```javascript
function objectAssign(target, ...sources) {
  // 处理null或undefined的target
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  // 将target转换为对象
  const to = Object(target);
  
  // 遍历所有源对象
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    
    // 跳过null或undefined
    if (source === null || source === undefined) {
      continue;
    }
    
    // 将source转换为对象
    const from = Object(source);
    
    // 获取所有可枚举属性（包括Symbol）
    const keys = [
      ...Object.keys(from),
      ...Object.getOwnPropertySymbols(from)
    ];
    
    // 复制属性
    for (const key of keys) {
      const desc = Object.getOwnPropertyDescriptor(from, key);
      if (desc !== undefined && desc.enumerable) {
        to[key] = from[key];
      }
    }
  }
  
  return to;
}
```

## 答题思路

### 第一步：理解Object.assign的作用

将源对象的属性复制到目标对象，返回目标对象。

### 第二步：处理参数验证

验证target不能是null或undefined，源对象可以是任意类型。

### 第三步：属性遍历

遍历所有源对象的可枚举属性。

### 第四步：属性复制

只复制属性的值，不复制属性描述符。

### 第五步：返回结果

返回修改后的目标对象。

## 代码实现

### 基础版本

```javascript
// 基础实现版本
function objectAssignBasic(target, ...sources) {
  // 转换target为对象
  const to = Object(target);
  
  // 遍历源对象
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    
    if (source !== null && source !== undefined) {
      const from = Object(source);
      
      // 复制可枚举属性
      for (const key in from) {
        if (from.hasOwnProperty(key)) {
          to[key] = from[key];
        }
      }
    }
  }
  
  return to;
}
```

### 标准版本

```javascript
// 标准实现版本
function objectAssign(target, ...sources) {
  // 参数验证
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  // 转换为对象
  const to = Object(target);
  
  // 遍历源对象
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    
    // 跳过null和undefined
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    
    // 复制属性（包括Symbol）
    const keys = [
      ...Object.keys(from),
      ...Object.getOwnPropertySymbols(from)
    ];
    
    for (const key of keys) {
      // 检查可枚举性
      const desc = Object.getOwnPropertyDescriptor(from, key);
      if (desc && desc.enumerable) {
        to[key] = from[key];
      }
    }
  }
  
  return to;
}
```

### 完整版本

```javascript
// 完整实现版本
function objectAssign(target, ...sources) {
  // 处理target
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  // 处理每个源对象
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    
    // 跳过null和undefined
    if (source === null || source === undefined) {
      continue;
    }
    
    // 转换为对象
    const from = Object(source);
    
    // 获取所有可枚举的自有属性
    const ownKeys = Reflect.ownKeys(from);
    
    for (const key of ownKeys) {
      const desc = Object.getOwnPropertyDescriptor(from, key);
      
      // 只复制可枚举属性
      if (desc !== undefined && desc.enumerable) {
        try {
          to[key] = from[key];
        } catch (e) {
          // 处理只读属性错误
          if (e instanceof TypeError) {
            // 在严格模式下会抛出错误
            throw e;
          }
        }
      }
    }
  }
  
  return to;
}
```

### 使用Reflect实现

```javascript
// 使用Reflect实现
function objectAssignWithReflect(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    const keys = Reflect.ownKeys(from);
    
    for (const key of keys) {
      if (Reflect.has(from, key)) {
        const desc = Reflect.getOwnPropertyDescriptor(from, key);
        if (desc && desc.enumerable) {
          Reflect.set(to, key, from[key]);
        }
      }
    }
  }
  
  return to;
}
```

### 支持属性描述符的版本

```javascript
// 支持复制属性描述符的版本
function objectAssignWithDescriptors(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    const keys = Reflect.ownKeys(from);
    
    for (const key of keys) {
      const desc = Reflect.getOwnPropertyDescriptor(from, key);
      if (desc && desc.enumerable) {
        Reflect.defineProperty(to, key, desc);
      }
    }
  }
  
  return to;
}
```

### 测试用例

```javascript
// 测试函数
function testObjectAssign() {
  // 基础测试
  const target = { a: 1 };
  const source1 = { b: 2 };
  const source2 = { c: 3 };
  
  const result = objectAssign(target, source1, source2);
  console.log('基础测试:', result); // { a: 1, b: 2, c: 3 }
  console.log('返回target:', result === target); // true
  
  // 覆盖测试
  const obj1 = { a: 1, b: 2 };
  const obj2 = { b: 3, c: 4 };
  const merged = objectAssign(obj1, obj2);
  console.log('\n覆盖测试:', merged); // { a: 1, b: 3, c: 4 }
  
  // Symbol测试
  const sym1 = Symbol('sym1');
  const sym2 = Symbol('sym2');
  const obj3 = { [sym1]: 'value1', a: 1 };
  const obj4 = { [sym2]: 'value2', b: 2 };
  
  const withSymbols = objectAssign({}, obj3, obj4);
  console.log('\nSymbol测试:');
  console.log(withSymbols[sym1]); // 'value1'
  console.log(withSymbols[sym2]); // 'value2'
  
  // 不可枚举属性测试
  const obj5 = {};
  Object.defineProperty(obj5, 'hidden', {
    value: 'secret',
    enumerable: false
  });
  obj5.visible = 'show';
  
  const obj6 = objectAssign({}, obj5);
  console.log('\n不可枚举属性测试:');
  console.log(obj6.hidden); // undefined
  console.log(obj6.visible); // 'show'
  
  // 原型链测试
  const parent = { inherited: 'parent' };
  const child = Object.create(parent);
  child.own = 'child';
  
  const obj7 = objectAssign({}, child);
  console.log('\n原型链测试:');
  console.log(obj7.own); // 'child'
  console.log(obj7.inherited); // undefined
  
  // 错误处理测试
  console.log('\n错误处理测试:');
  try {
    objectAssign(null, {});
  } catch (e) {
    console.log(e instanceof TypeError); // true
  }
  
  // 基本类型测试
  const num = objectAssign(5, { a: 1 });
  console.log('\n基本类型测试:', num); // Number {5, a: 1}
  
  // null和undefined源对象测试
  const obj8 = objectAssign({}, null, undefined, { a: 1 });
  console.log('\nnull/undefined测试:', obj8); // { a: 1 }
}

testObjectAssign();
```

### 性能测试

```javascript
// 性能测试函数
function performanceTest() {
  const iterations = 100000;
  
  // 创建测试对象
  const source = {};
  for (let i = 0; i < 100; i++) {
    source[`key${i}`] = i;
  }
  
  // 原生Object.assign
  console.time('Object.assign');
  for (let i = 0; i < iterations; i++) {
    Object.assign({}, source);
  }
  console.timeEnd('Object.assign');
  
  // 自定义实现
  console.time('custom objectAssign');
  for (let i = 0; i < iterations; i++) {
    objectAssign({}, source);
  }
  console.timeEnd('custom objectAssign');
}
```

### 高级特性实现

```javascript
// 深度合并版本
function deepAssign(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    const keys = Reflect.ownKeys(from);
    
    for (const key of keys) {
      const desc = Object.getOwnPropertyDescriptor(from, key);
      if (desc && desc.enumerable) {
        const value = from[key];
        
        // 深度合并对象
        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          to[key] = deepAssign(to[key] || {}, value);
        } else {
          to[key] = value;
        }
      }
    }
  }
  
  return to;
}

// 使用示例
const obj1 = { a: { b: 1 } };
const obj2 = { a: { c: 2 } };
const deepMerged = deepAssign(obj1, obj2);
console.log(deepMerged); // { a: { b: 1, c: 2 } }

// 只读属性处理版本
function safeAssign(target, ...sources) {
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    const keys = Reflect.ownKeys(from);
    
    for (const key of keys) {
      const desc = Object.getOwnPropertyDescriptor(from, key);
      if (desc && desc.enumerable) {
        try {
          to[key] = from[key];
        } catch (e) {
          // 忽略只读属性错误
          console.warn(`Cannot assign to read-only property '${key}'`);
        }
      }
    }
  }
  
  return to;
}
```

### 处理边界情况

```javascript
// 处理循环引用
function assignWithCircularCheck(target, ...sources) {
  const seen = new WeakSet();
  
  function assignValue(to, from, key) {
    const value = from[key];
    
    // 检查循环引用
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) {
        to[key] = '[Circular]';
        return;
      }
      seen.add(value);
    }
    
    to[key] = value;
  }
  
  if (target === null || target === undefined) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) {
      continue;
    }
    
    const from = Object(source);
    const keys = Reflect.ownKeys(from);
    
    for (const key of keys) {
      const desc = Object.getOwnPropertyDescriptor(from, key);
      if (desc && desc.enumerable) {
        assignValue(to, from, key);
      }
    }
  }
  
  return to;
}
```

## 扩展问题

### 追问1：Object.assign和扩展运算符的区别？

Object.assign会触发setter，扩展运算符不会；Object.assign可以接收多个源对象。

### 追问2：为什么Object.assign不复制原型链上的属性？

因为Object.assign只复制对象的自有属性，不包含继承的属性。

### 追问3：如何实现深度合并？

需要递归检查属性值，如果是对象则递归合并。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略Symbol属性 | 使用Object.getOwnPropertySymbols |
| 复制原型属性 | 只复制自有属性 |
| 忘记类型转换 | 使用Object()转换基本类型 |
| 错误处理不足 | 验证target参数 |
| 属性描述符错误 | 只复制value，不复制描述符 |

## 相关题目

- 手写Object.create
- 对象属性遍历
- JavaScript对象系统
- 属性描述符

## 适用场景

Object.assign常见于：

1. **对象合并**：合并多个对象的属性
2. **配置合并**：合并默认配置和用户配置
3. **状态更新**：更新对象的部分属性
4. **克隆对象**：创建对象的浅拷贝
5. **混入模式**：实现多重继承

## 注意事项

1. **浅拷贝**：Object.assign是浅拷贝，引用类型属性会共享
2. **属性覆盖**：后面的源对象会覆盖前面的同名属性
3. **只读属性**：在严格模式下，给只读属性赋值会抛出错误
4. **Symbol属性**：会复制Symbol属性
5. **原型链**：不会复制原型链上的属性

## 总结

手写Object.assign的核心要点：

1. **参数处理**：正确处理target和sources参数
2. **属性遍历**：遍历所有可枚举的自有属性
3. **属性复制**：只复制属性的值，不复制描述符
4. **类型转换**：将基本类型转换为对象
5. **错误处理**：提供适当的错误提示

Object.assign是JavaScript对象操作的基础方法，掌握其实现有助于理解对象属性系统和属性操作机制。

