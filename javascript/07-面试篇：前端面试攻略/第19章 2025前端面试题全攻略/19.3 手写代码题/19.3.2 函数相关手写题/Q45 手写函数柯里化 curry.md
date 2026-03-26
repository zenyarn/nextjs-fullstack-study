# 手写函数柯里化 curry

## 概述

函数柯里化（Currying）是一种将使用多个参数的函数转换成一系列使用一个参数的函数的技术。这是函数式编程的重要概念，手写柯里化函数是面试中的高频题，主要考察对闭包、参数传递、函数组合、递归等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 闭包应用 | 使用闭包保存已传递的参数 |
| 参数收集 | 收集参数直到达到期望数量 |
| 递归调用 | 递归返回新函数继续收集参数 |
| 函数执行 | 参数足够时执行原函数 |
| 占位符支持 | 支持占位符的高级特性 |

## 题目

手写一个柯里化函数curry，支持固定参数长度和占位符功能。

```javascript
// 使用示例
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1, 2, 3)); // 6

// 支持占位符
const _ = curry.placeholder;
const curriedAddWithPlaceholder = curry(add);
console.log(curriedAddWithPlaceholder(_, 2)(1)(3)); // 6
```

## 标准答案

```javascript
function curry(func, ...args) {
  // 获取函数需要的参数个数
  const length = func.length;
  
  return function(...newArgs) {
    // 合并参数
    const allArgs = [...args, ...newArgs];
    
    // 如果参数个数足够，执行函数
    if (allArgs.length >= length) {
      return func.apply(this, allArgs);
    } else {
      // 否则继续柯里化
      return curry(func, ...allArgs);
    }
  };
}

// 带占位符的版本
curry.placeholder = Symbol('placeholder');

function curryWithPlaceholder(func, ...args) {
  const length = func.length;
  const placeholder = curry.placeholder;
  
  return function(...newArgs) {
    // 替换占位符
    let allArgs = [...args];
    let i = 0;
    
    // 处理新参数
    for (const arg of newArgs) {
      // 找到下一个占位符位置
      while (i < allArgs.length && allArgs[i] !== placeholder) {
        i++;
      }
      
      if (i < allArgs.length) {
        allArgs[i] = arg;
        i++;
      } else {
        allArgs.push(arg);
      }
    }
    
    // 检查是否还有占位符
    const hasPlaceholder = allArgs.includes(placeholder);
    
    // 如果没有占位符且参数足够，执行函数
    if (!hasPlaceholder && allArgs.length >= length) {
      return func.apply(this, allArgs);
    } else {
      // 否则继续柯里化
      return curryWithPlaceholder(func, ...allArgs);
    }
  };
}
```

## 答题思路

### 第一步：理解柯里化原理

柯里化是将多参数函数转换为单参数函数序列的过程。

### 第二步：参数收集

收集每次调用传入的参数，直到达到函数需要的参数数量。

### 第三步：递归返回

参数不足时，返回新函数继续收集参数。

### 第四步：执行函数

参数足够时，执行原函数并返回结果。

### 第五步：支持占位符

实现占位符功能，允许参数位置灵活填充。

## 代码实现

### 基础版本

```javascript
// 基础柯里化实现
function curryBasic(func) {
  return function curried(...args) {
    // 如果参数个数足够，执行函数
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      // 否则返回新函数
      return function(...newArgs) {
        return curried.apply(this, [...args, ...newArgs]);
      };
    }
  };
}

// 使用示例
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curryBasic(add);
console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6
```

### 标准版本

```javascript
// 标准柯里化实现
function curry(func, ...args) {
  // 获取函数需要的参数个数
  const length = func.length;
  
  return function(...newArgs) {
    // 合并参数
    const allArgs = [...args, ...newArgs];
    
    // 如果参数个数足够，执行函数
    if (allArgs.length >= length) {
      return func.apply(this, allArgs);
    } else {
      // 否则继续柯里化
      return curry(func, ...allArgs);
    }
  };
}

// 测试
function multiply(a, b, c) {
  return a * b * c;
}

const curriedMultiply = curry(multiply);
console.log(curriedMultiply(2)(3)(4)); // 24
console.log(curriedMultiply(2, 3)(4)); // 24
console.log(curriedMultiply(2)(3, 4)); // 24
```

### 支持占位符版本

```javascript
// 支持占位符的柯里化
function curryWithPlaceholder(func, ...args) {
  // 获取函数需要的参数个数
  const length = func.length;
  const placeholder = curryWithPlaceholder.placeholder;
  
  return function(...newArgs) {
    // 替换占位符
    let allArgs = [...args];
    let argIndex = 0;
    
    // 处理新参数
    for (const arg of newArgs) {
      // 找到下一个占位符位置
      let placeholderIndex = allArgs.indexOf(placeholder);
      
      if (placeholderIndex !== -1) {
        allArgs[placeholderIndex] = arg;
      } else {
        allArgs.push(arg);
      }
    }
    
    // 检查是否还有占位符
    const hasPlaceholder = allArgs.includes(placeholder);
    
    // 如果没有占位符且参数足够，执行函数
    if (!hasPlaceholder && allArgs.length >= length) {
      return func.apply(this, allArgs);
    } else {
      // 否则继续柯里化
      return curryWithPlaceholder(func, ...allArgs);
    }
  };
}

// 设置占位符
curryWithPlaceholder.placeholder = Symbol('placeholder');

// 使用示例
function subtract(a, b, c) {
  return a - b - c;
}

const _ = curryWithPlaceholder.placeholder;
const curriedSubtract = curryWithPlaceholder(subtract);

console.log(curriedSubtract(_, 2, 3)(10)); // 5 (10 - 2 - 3)
console.log(curriedSubtract(10, _, 3)(2)); // 5 (10 - 2 - 3)
console.log(curriedSubtract(10, 2, _)(3)); // 5 (10 - 2 - 3)
```

### 完整版本

```javascript
// 完整的柯里化实现
function curry(func, ...args) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  // 获取函数需要的参数个数
  const length = func.length;
  
  // 如果已经收集了足够的参数，直接执行
  if (args.length >= length) {
    return func.apply(this, args);
  }
  
  // 返回柯里化函数
  return function(...newArgs) {
    // 合并参数
    const allArgs = [...args, ...newArgs];
    
    // 递归调用
    return curry.call(this, func, ...allArgs);
  };
}

// 带占位符的完整版本
function curryAdvanced(func, ...args) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  const length = func.length;
  const placeholder = curryAdvanced.placeholder;
  
  // 检查是否所有参数都已填充
  const isFilled = (params) => {
    return params.length >= length && !params.includes(placeholder);
  };
  
  // 填充占位符
  const fillPlaceholders = (params, newParams) => {
    const result = [...params];
    let newIndex = 0;
    
    for (let i = 0; i < result.length && newIndex < newParams.length; i++) {
      if (result[i] === placeholder) {
        result[i] = newParams[newIndex++];
      }
    }
    
    // 添加剩余参数
    while (newIndex < newParams.length) {
      result.push(newParams[newIndex++]);
    }
    
    return result;
  };
  
  // 如果参数已填充完整，执行函数
  if (isFilled(args)) {
    return func.apply(this, args);
  }
  
  // 返回继续柯里化的函数
  return function(...newArgs) {
    const allArgs = fillPlaceholders(args, newArgs);
    return curryAdvanced.call(this, func, ...allArgs);
  };
}

// 设置占位符
curryAdvanced.placeholder = Symbol('placeholder');

// 带上下文的柯里化
function curryWithThis(func, ...args) {
  const length = func.length;
  
  return function(...newArgs) {
    const allArgs = [...args, ...newArgs];
    
    if (allArgs.length >= length) {
      return func.apply(this, allArgs);
    } else {
      return curryWithThis.call(this, func, ...allArgs);
    }
  };
}
```

### 反柯里化

```javascript
// 反柯里化 - 将柯里化函数转换回普通函数
function uncurry(curriedFunc) {
  return function(...args) {
    return args.reduce((acc, arg) => {
      return typeof acc === 'function' ? acc(arg) : acc;
    }, curriedFunc);
  };
}

// 使用示例
const curriedAdd = curry((a, b, c) => a + b + c);
const normalAdd = uncurry(curriedAdd);
console.log(normalAdd(1, 2, 3)); // 6
```

### 自动柯里化

```javascript
// 自动柯里化 - 根据调用方式自动决定是否柯里化
function autoCurry(func, ...args) {
  const length = func.length;
  
  // 如果参数足够，直接执行
  if (args.length >= length) {
    return func.apply(this, args);
  }
  
  // 否则返回柯里化函数
  return function(...newArgs) {
    // 如果新参数使总参数足够，执行函数
    if (args.length + newArgs.length >= length) {
      return func.apply(this, [...args, ...newArgs]);
    } else {
      // 否则继续柯里化
      return autoCurry.call(this, func, ...args, ...newArgs);
    }
  };
}
```

### 测试用例

```javascript
// 测试函数
function testCurry() {
  // 基础测试
  function add(a, b, c) {
    return a + b + c;
  }
  
  const curriedAdd = curry(add);
  
  console.log('基础柯里化测试:');
  console.log(curriedAdd(1)(2)(3)); // 6
  console.log(curriedAdd(1, 2)(3)); // 6
  console.log(curriedAdd(1)(2, 3)); // 6
  console.log(curriedAdd(1, 2, 3)); // 6
  
  // 不同参数个数测试
  function zero() { return 0; }
  function one(a) { return a; }
  function two(a, b) { return a + b; }
  
  console.log('\n不同参数个数测试:');
  console.log(curry(zero)()); // 0
  console.log(curry(one)(1)); // 1
  console.log(curry(two)(1)(2)); // 3
  
  // 占位符测试
  const _ = curryAdvanced.placeholder;
  const curriedWithPlaceholder = curryAdvanced((a, b, c) => a * b * c);
  
  console.log('\n占位符测试:');
  console.log(curriedWithPlaceholder(_, 2, 3)(4)); // 24
  console.log(curriedWithPlaceholder(4, _, 3)(2)); // 24
  console.log(curriedWithPlaceholder(4, 2, _)(3)); // 24
  
  // 复杂占位符测试
  console.log(curriedWithPlaceholder(_, _, _)(2)(3)(4)); // 24
  console.log(curriedWithPlaceholder(_, 2, _)(_, 3)(4, _)(5)); // 错误示例
  
  // this绑定测试
  const obj = {
    multiplier: 2,
    multiply: curry(function(a, b) {
      return this.multiplier * a * b;
    })
  };
  
  console.log('\nthis绑定测试:');
  console.log(obj.multiply(3)(4)); // 24
  
  // 实际应用测试
  const match = curry((pattern, str) => str.match(pattern));
  const hasNumber = match(/\d+/g);
  
  console.log('\n实际应用测试:');
  console.log(hasNumber('abc123def')); // ['123']
  console.log(hasNumber('abcdef')); // null
  
  // 函数组合测试
  const compose = (f, g) => (x) => f(g(x));
  const map = curry((fn, arr) => arr.map(fn));
  const filter = curry((fn, arr) => arr.filter(fn));
  
  const getEvenNumbers = compose(filter(x => x % 2 === 0), map(x => x * 2));
  console.log('函数组合测试:', getEvenNumbers([1, 2, 3, 4])); // [2, 4, 6, 8]
}

testCurry();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 100000;
  
  // 普通函数
  function normalAdd(a, b, c) {
    return a + b + c;
  }
  
  // 柯里化函数
  const curriedAdd = curry(normalAdd);
  
  // 测试普通函数
  console.time('普通函数');
  for (let i = 0; i < iterations; i++) {
    normalAdd(1, 2, 3);
  }
  console.timeEnd('普通函数');
  
  // 测试柯里化函数
  console.time('柯里化函数');
  for (let i = 0; i < iterations; i++) {
    curriedAdd(1)(2)(3);
  }
  console.timeEnd('柯里化函数');
}
```

## 扩展问题

### 追问1：柯里化的应用场景？

函数复用、函数组合、延迟计算、参数复用等。

### 追问2：柯里化和偏函数的区别？

柯里化是将多参数函数转换为单参数函数序列，偏函数是固定部分参数返回新函数。

### 追问3：如何实现一个支持任意参数个数的柯里化？

通过递归和参数收集，直到所有参数传递完毕。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 参数长度判断错误 | 使用func.length获取期望参数个数 |
| this丢失 | 使用apply或call绑定this |
| 占位符处理错误 | 正确替换占位符位置 |
| 递归终止条件错误 | 检查参数个数是否足够 |
| 参数合并错误 | 正确合并已收集和新传入的参数 |

## 相关题目

- 函数组合compose
- 偏函数partial
- 函数记忆化memoize
- 高阶函数应用

## 适用场景

柯里化函数常见于：

1. **函数复用**：创建可复用的函数片段
2. **函数组合**：构建函数管道
3. **参数复用**：固定部分参数
4. **延迟计算**：推迟函数执行
5. **函数式编程**：实现函数式编程范式

## 注意事项

1. **性能考虑**：柯里化会有一定的性能开销
2. **参数长度**：注意函数的length属性
3. **this绑定**：确保执行时this正确
4. **占位符**：占位符实现相对复杂
5. **调试困难**：柯里化后的函数调试较困难

## 总结

手写柯里化函数的核心要点：

1. **参数收集**：逐步收集函数参数
2. **递归返回**：参数不足时返回新函数
3. **执行时机**：参数足够时执行原函数
4. **占位符支持**：实现灵活的参数填充
5. **函数式编程**：理解函数式编程思想

柯里化是函数式编程的重要技术，掌握其实现有助于理解高阶函数、闭包等JavaScript核心概念。

