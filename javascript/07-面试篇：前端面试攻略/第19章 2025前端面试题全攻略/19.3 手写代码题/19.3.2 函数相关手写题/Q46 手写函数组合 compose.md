# 手写函数组合 compose

## 概述

函数组合（Compose）是一种将多个函数组合成一个新函数的技术，新函数的执行顺序是从右到左（或从左到右）。这是函数式编程的核心概念，手写compose函数是面试中的高频题，主要考察对高阶函数、函数执行顺序、参数传递、错误处理等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 高阶函数 | 接受函数作为参数，返回新函数 |
| 执行顺序 | 理解从右到左的执行流程 |
| 参数传递 | 正确传递函数间的参数 |
| 错误处理 | 处理函数执行中的错误 |
| 异步支持 | 支持异步函数的组合 |

## 题目

手写一个函数组合compose，支持同步和异步函数的组合。

```javascript
// 使用示例
const add = x => x + 1;
const multiply = x => x * 2;
const subtract = x => x - 3;

const composed = compose(subtract, multiply, add);
console.log(composed(5)); // ((5 + 1) * 2) - 3 = 9

// 异步函数组合
const asyncAdd = async x => x + 1;
const asyncMultiply = async x => x * 2;
const asyncComposed = compose(asyncMultiply, asyncAdd);
```

## 标准答案

```javascript
// 基础版本
function compose(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return funcs.reduce((a, b) => (...args) => a(b(...args)));
}

// 支持异步的版本
async function composeAsync(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return funcs.reduce(async (a, b) => async (...args) => {
    const result = await b(...args);
    return a(result);
  });
}
```

## 答题思路

### 第一步：理解组合原理

函数组合是将多个函数串联执行，前一个函数的输出作为后一个函数的输入。

### 第二步：确定执行顺序

通常从右到左执行，类似数学中的函数组合 f(g(x))。

### 第三步：使用reduce实现

使用reduce将函数数组组合成单个函数。

### 第四步：处理边界情况

处理空函数数组、单个函数等特殊情况。

### 第五步：支持异步函数

使用async/await支持异步函数的组合。

## 代码实现

### 基础版本

```javascript
// 基础函数组合实现
function compose(...funcs) {
  // 如果没有函数，返回恒等函数
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  // 如果只有一个函数，直接返回
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  // 使用reduce组合函数
  return funcs.reduce((a, b) => (...args) => a(b(...args)));
}

// 使用示例
const add = x => x + 1;
const multiply = x => x * 2;
const subtract = x => x - 3;

const composed = compose(subtract, multiply, add);
console.log(composed(5)); // ((5 + 1) * 2) - 3 = 9

// 从左到右的组合
function pipe(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return funcs.reduce((a, b) => (...args) => b(a(...args)));
}

const piped = pipe(add, multiply, subtract);
console.log(piped(5)); // ((5 + 1) * 2) - 3 = 9
```

### 带错误处理的版本

```javascript
// 带错误处理的函数组合
function composeWithError(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return function(...args) {
    try {
      return funcs.reduce((acc, func) => {
        if (typeof acc === 'function') {
          return func(acc(...args));
        }
        return func(acc);
      });
    } catch (error) {
      console.error('Compose error:', error);
      throw error;
    }
  };
}

// 带错误回调的版本
function composeWithCallback(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return function(...args) {
    let index = funcs.length - 1;
    let result = funcs[index](...args);
    
    while (index > 0) {
      index--;
      try {
        result = funcs[index](result);
      } catch (error) {
        console.error(`Error in function at index ${index}:`, error);
        throw error;
      }
    }
    
    return result;
  };
}
```

### 支持异步的版本

```javascript
// 支持异步函数的组合
async function composeAsync(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return async function(...args) {
    let result = await funcs[funcs.length - 1](...args);
    
    for (let i = funcs.length - 2; i >= 0; i--) {
      result = await funcs[i](result);
    }
    
    return result;
  };
}

// 混合同步异步的组合
function composeMixed(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return async function(...args) {
    let result = funcs[funcs.length - 1](...args);
    
    // 确保结果是Promise
    result = Promise.resolve(result);
    
    for (let i = funcs.length - 2; i >= 0; i--) {
      result = result.then(res => funcs[i](res));
    }
    
    return result;
  };
}
```

### 带调试功能的版本

```javascript
// 带调试功能的函数组合
function composeWithDebug(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return function(...args) {
    console.log('Compose input:', args);
    
    let result = args;
    let index = funcs.length - 1;
    
    while (index >= 0) {
      const func = funcs[index];
      console.log(`Executing function ${index}:`, func.name || 'anonymous');
      
      result = func(...(Array.isArray(result) ? result : [result]));
      console.log(`Result after function ${index}:`, result);
      
      index--;
    }
    
    console.log('Compose output:', result);
    return result;
  };
}

// 带性能监控的版本
function composeWithPerformance(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return function(...args) {
    const startTime = performance.now();
    
    try {
      let result = funcs.reduce((acc, func, index) => {
        const funcStartTime = performance.now();
        const funcResult = func(acc);
        const funcEndTime = performance.now();
        
        console.log(`Function ${index} took ${funcEndTime - funcStartTime}ms`);
        return funcResult;
      });
      
      const endTime = performance.now();
      console.log(`Total compose time: ${endTime - startTime}ms`);
      
      return result;
    } catch (error) {
      const endTime = performance.now();
      console.log(`Compose failed after ${endTime - startTime}ms`);
      throw error;
    }
  };
}
```

### 支持多参数的版本

```javascript
// 支持多参数的函数组合
function composeMulti(...funcs) {
  if (funcs.length === 0) {
    return (...args) => args;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return function(...args) {
    return funcs.reduce((acc, func, index) => {
      if (index === funcs.length - 1) {
        return func(...acc);
      }
      return func(acc);
    }, args);
  };
}

// 支持柯里化的组合
function composeCurried(...funcs) {
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  return funcs.reduce((a, b) => {
    return function(...args) {
      const bResult = b(...args);
      return typeof bResult === 'function' ? a(bResult) : a(bResult);
    };
  });
}
```

### 完整版本

```javascript
// 完整的函数组合实现
function compose(...funcs) {
  // 参数验证
  funcs.forEach(func => {
    if (typeof func !== 'function') {
      throw new TypeError('Expected all arguments to be functions');
    }
  });
  
  // 处理空函数数组
  if (funcs.length === 0) {
    return arg => arg;
  }
  
  // 处理单个函数
  if (funcs.length === 1) {
    return funcs[0];
  }
  
  // 返回组合函数
  return function(...args) {
    let result = funcs[funcs.length - 1](...args);
    
    for (let i = funcs.length - 2; i >= 0; i--) {
      result = funcs[i](result);
    }
    
    return result;
  };
}

// 带配置的compose
function createCompose(options = {}) {
  const {
    debug = false,
    performance = false,
    errorHandler = null
  } = options;
  
  return function compose(...funcs) {
    // 参数验证
    funcs.forEach(func => {
      if (typeof func !== 'function') {
        throw new TypeError('Expected all arguments to be functions');
      }
    });
    
    if (funcs.length === 0) {
      return arg => arg;
    }
    
    if (funcs.length === 1) {
      return funcs[0];
    }
    
    return function(...args) {
      const startTime = performance ? performance.now() : null;
      
      if (debug) {
        console.log('Compose input:', args);
      }
      
      try {
        let result = funcs[funcs.length - 1](...args);
        
        if (debug) {
          console.log('After last function:', result);
        }
        
        for (let i = funcs.length - 2; i >= 0; i--) {
          if (debug) {
            console.log(`Executing function ${i}:`, funcs[i].name || 'anonymous');
          }
          
          result = funcs[i](result);
          
          if (debug) {
            console.log(`Result after function ${i}:`, result);
          }
        }
        
        if (performance) {
          const endTime = performance.now();
          console.log(`Compose execution time: ${endTime - startTime}ms`);
        }
        
        if (debug) {
          console.log('Compose output:', result);
        }
        
        return result;
      } catch (error) {
        if (errorHandler) {
          return errorHandler(error);
        } else {
          throw error;
        }
      }
    };
  };
}
```

### 测试用例

```javascript
// 测试函数
function testCompose() {
  // 基础测试
  const add = x => x + 1;
  const multiply = x => x * 2;
  const subtract = x => x - 3;
  
  const composed = compose(subtract, multiply, add);
  console.log('基础测试:', composed(5)); // ((5 + 1) * 2) - 3 = 9
  
  // 空函数测试
  const emptyCompose = compose();
  console.log('空函数测试:', emptyCompose(5)); // 5
  
  // 单函数测试
  const singleCompose = compose(add);
  console.log('单函数测试:', singleCompose(5)); // 6
  
  // 多参数测试
  const addTwo = (a, b) => a + b;
  const multiplyByTwo = x => x * 2;
  const composedMulti = compose(multiplyByTwo, addTwo);
  console.log('多参数测试:', composedMulti(3, 4)); // (3 + 4) * 2 = 14
  
  // 异步测试
  const asyncAdd = async x => {
    await new Promise(resolve => setTimeout(resolve, 10));
    return x + 1;
  };
  
  const asyncMultiply = async x => {
    await new Promise(resolve => setTimeout(resolve, 10));
    return x * 2;
  };
  
  composeAsync(asyncMultiply, asyncAdd)(5).then(result => {
    console.log('异步测试:', result); // (5 + 1) * 2 = 12
  });
  
  // 错误处理测试
  const throwError = () => {
    throw new Error('Test error');
  };
  
  const errorCompose = compose(throwError, add);
  
  try {
    errorCompose(5);
  } catch (error) {
    console.log('错误处理测试:', error.message); // 'Test error'
  }
  
  // 调试测试
  const debugCompose = composeWithDebug(add, multiply);
  console.log('调试测试:');
  debugCompose(5);
  
  // 实际应用测试
  const users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 35 }
  ];
  
  const filterAdults = users => users.filter(user => user.age >= 30);
  const getNames = users => users.map(user => user.name);
  const joinNames = names => names.join(', ');
  
  const getAdultNames = compose(joinNames, getNames, filterAdults);
  console.log('实际应用测试:', getAdultNames(users)); // 'Bob, Charlie'
}

testCompose();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 100000;
  
  // 创建测试函数
  const funcs = Array(10).fill(0).map((_, i) => x => x + 1);
  
  // 测试compose
  console.time('Compose');
  const composed = compose(...funcs);
  for (let i = 0; i < iterations; i++) {
    composed(i);
  }
  console.timeEnd('Compose');
  
  // 测试pipe
  console.time('Pipe');
  const piped = pipe(...funcs);
  for (let i = 0; i < iterations; i++) {
    piped(i);
  }
  console.timeEnd('Pipe');
  
  // 测试直接调用
  console.time('Direct');
  for (let i = 0; i < iterations; i++) {
    let result = i;
    for (const func of funcs) {
      result = func(result);
    }
  }
  console.timeEnd('Direct');
}
```

## 扩展问题

### 追问1：compose和pipe的区别？

compose从右到左执行，pipe从左到右执行，两者本质相同只是执行顺序不同。

### 追问2：如何处理异步函数的组合？

使用async/await或Promise链式调用处理异步函数。

### 追问3：函数组合的优势？

代码可读性高、函数复用、易于测试、符合函数式编程思想。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 执行顺序错误 | 确保从右到左的执行顺序 |
| 参数传递错误 | 正确传递函数间的参数 |
| 错误处理缺失 | 添加try-catch处理异常 |
| 异步处理错误 | 使用async/await或Promise |
| 性能考虑不足 | 避免过深的函数组合 |

## 相关题目

- 函数柯里化
- 高阶函数应用
- 函数式编程
- 异步编程

## 适用场景

函数组合常见于：

1. **数据处理管道**：构建数据处理流程
2. **中间件系统**：Express/Koa中间件
3. **Redux中间件**：Redux的applyMiddleware
4. **函数式编程**：实现函数式编程范式
5. **代码复用**：组合已有函数创建新功能

## 注意事项

1. **执行顺序**：理解compose的执行顺序
2. **性能考虑**：避免过深的函数组合
3. **错误处理**：妥善处理函数执行错误
4. **调试困难**：组合后的函数调试较困难
5. **类型安全**：TypeScript中需要正确的类型定义

## 总结

手写函数组合的核心要点：

1. **高阶函数**：接受函数返回新函数
2. **执行顺序**：从右到左或从左到右执行
3. **参数传递**：正确传递函数间的参数
4. **错误处理**：处理执行过程中的错误
5. **异步支持**：支持异步函数的组合

函数组合是函数式编程的核心技术，掌握其实现有助于理解高阶函数、函数式编程思想，提升代码的可读性和可维护性。

