# 手写 async/await（基于 Generator）

## 概述

async/await是ES2017引入的异步编程语法糖，基于Generator和Promise实现。它让异步代码看起来像同步代码，极大提升了异步编程的可读性和可维护性。手写async/await是基于Generator实现的，这是面试中的超高频题，主要考察对Generator、Promise、执行器等核心概念的深入理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| Generator原理 | 理解Generator的执行机制 |
| Promise集成 | 将Generator与Promise结合 |
| 自动执行器 | 实现Generator的自动执行 |
| 错误处理 | 正确处理异步错误 |
| 返回值处理 | 处理async函数的返回值 |

## 题目

手写一个async/await实现，基于Generator函数和Promise，实现与原生async/await相同的功能。

```javascript
// 使用示例
async function fetchData() {
  const data1 = await fetch('/api/data1');
  const data2 = await fetch('/api/data2');
  return { data1, data2 };
}

// 手写实现
function fetchData() {
  return asyncToGenerator(function* () {
    const data1 = yield fetch('/api/data1');
    const data2 = yield fetch('/api/data2');
    return { data1, data2 };
  })();
}
```

## 标准答案

```javascript
// async/await的核心实现
function asyncToGenerator(generatorFunc) {
  return function(...args) {
    // 生成Generator实例
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      // 递归执行Generator
      function step(key, arg) {
        let generatorResult;
        
        try {
          generatorResult = gen[key](arg);
        } catch (error) {
          return reject(error);
        }
        
        const { value, done } = generatorResult;
        
        if (done) {
          return resolve(value);
        }
        
        // 继续执行
        Promise.resolve(value).then(
          val => step('next', val),
          err => step('throw', err)
        );
      }
      
      // 开始执行
      step('next');
    });
  };
}
```

## 答题思路

### 第一步：理解async/await的本质

async/await是Generator的语法糖，通过执行器自动执行Generator。

### 第二步：创建执行器

实现一个执行器函数，自动推进Generator的执行。

### 第三步：处理Promise

将yield的值转换为Promise，处理成功和失败。

### 第四步：递归执行

通过递归实现Generator的自动执行。

### 第五步：错误处理

正确处理Generator和Promise的错误。

## 代码实现

### 基础版本

```javascript
// 基础async/await实现
function asyncToGenerator(generatorFunc) {
  return function(...args) {
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      function step(key, arg) {
        let result;
        
        try {
          result = gen[key](arg);
        } catch (error) {
          return reject(error);
        }
        
        const { value, done } = result;
        
        if (done) {
          return resolve(value);
        }
        
        Promise.resolve(value).then(
          val => step('next', val),
          err => step('throw', err)
        );
      }
      
      step('next');
    });
  };
}

// 使用示例
const fetchData = asyncToGenerator(function* () {
  const data1 = yield Promise.resolve('data1');
  const data2 = yield Promise.resolve('data2');
  return { data1, data2 };
});

fetchData().then(console.log); // { data1: 'data1', data2: 'data2' }
```

### 带详细注释的版本

```javascript
// 带详细注释的async/await实现
function asyncToGenerator(generatorFunc) {
  // 返回一个新的函数，这个函数就是async函数
  return function(...args) {
    // 1. 创建Generator实例
    const gen = generatorFunc.apply(this, args);
    
    // 2. 返回Promise
    return new Promise((resolve, reject) => {
      // 3. 定义递归执行函数
      function step(key, arg) {
        let generatorResult;
        
        try {
          // 4. 调用Generator的方法
          generatorResult = gen[key](arg);
        } catch (error) {
          // 5. 捕获同步错误
          return reject(error);
        }
        
        // 6. 解构Generator的返回值
        const { value, done } = generatorResult;
        
        // 7. 检查是否完成
        if (done) {
          // 如果完成，resolve最终值
          return resolve(value);
        }
        
        // 8. 处理yield的值
        Promise.resolve(value).then(
          // 成功回调，继续next
          val => step('next', val),
          // 失败回调，抛出错误
          err => step('throw', err)
        );
      }
      
      // 9. 开始执行
      step('next');
    });
  };
}
```

### 支持return的版本

```javascript
// 支持return的async/await实现
function asyncToGenerator(generatorFunc) {
  return function(...args) {
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      function step(key, arg) {
        let result;
        
        try {
          result = gen[key](arg);
        } catch (error) {
          return reject(error);
        }
        
        const { value, done } = result;
        
        if (done) {
          return resolve(value);
        }
        
        Promise.resolve(value).then(
          val => step('next', val),
          err => step('throw', err)
        );
      }
      
      // 处理return
      const originalReturn = gen.return;
      gen.return = function(value) {
        const result = originalReturn.call(gen, value);
        return {
          value: result.value,
          done: true
        };
      };
      
      step('next');
    });
  };
}
```

### 支持finally的版本

```javascript
// 支持finally的async/await实现
function asyncToGenerator(generatorFunc) {
  return function(...args) {
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      let settled = false;
      
      function step(key, arg) {
        if (settled) return;
        
        let result;
        
        try {
          result = gen[key](arg);
        } catch (error) {
          settled = true;
          return reject(error);
        }
        
        const { value, done } = result;
        
        if (done) {
          settled = true;
          return resolve(value);
        }
        
        Promise.resolve(value).then(
          val => step('next', val),
          err => step('throw', err)
        );
      }
      
      // 处理finally
      const originalFinally = gen.finally;
      gen.finally = function(onFinally) {
        const promise = step('next');
        return Promise.resolve(promise).finally(onFinally);
      };
      
      step('next');
    });
  };
}
```

### 完整版本

```javascript
// 完整的async/await实现
function asyncToGenerator(generatorFunc) {
  return function(...args) {
    // 创建Generator实例
    const gen = generatorFunc.apply(this, args);
    
    // 返回Promise
    return new Promise((resolve, reject) => {
      let settled = false;
      
      // 核心执行函数
      function step(key, arg) {
        // 防止多次执行
        if (settled) return;
        
        let result;
        
        try {
          // 执行Generator方法
          result = gen[key](arg);
        } catch (error) {
          settled = true;
          return reject(error);
        }
        
        // 获取value和done
        const { value, done } = result;
        
        // 如果完成
        if (done) {
          settled = true;
          return resolve(value);
        }
        
        // 处理yield的值
        Promise.resolve(value).then(
          // 成功继续
          val => step('next', val),
          // 失败抛出
          err => step('throw', err)
        );
      }
      
      // 开始执行
      step('next');
    });
  };
}

// 增强版本 - 支持并发await
function asyncToGeneratorEnhanced(generatorFunc) {
  return function(...args) {
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      let settled = false;
      
      function step(key, arg) {
        if (settled) return;
        
        let result;
        
        try {
          result = gen[key](arg);
        } catch (error) {
          settled = true;
          return reject(error);
        }
        
        const { value, done } = result;
        
        if (done) {
          settled = true;
          return resolve(value);
        }
        
        // 支持并发await
        if (Array.isArray(value)) {
          Promise.all(value.map(v => Promise.resolve(v))).then(
            vals => step('next', vals),
            err => step('throw', err)
          );
        } else {
          Promise.resolve(value).then(
            val => step('next', val),
            err => step('throw', err)
          );
        }
      }
      
      step('next');
    });
  };
}

// 带调试的版本
function asyncToGeneratorDebug(generatorFunc, debug = false) {
  return function(...args) {
    const gen = generatorFunc.apply(this, args);
    
    return new Promise((resolve, reject) => {
      let stepCount = 0;
      
      function step(key, arg) {
        stepCount++;
        
        if (debug) {
          console.log(`Step ${stepCount}: ${key}`, arg);
        }
        
        let result;
        
        try {
          result = gen[key](arg);
        } catch (error) {
          if (debug) {
            console.error(`Step ${stepCount} error:`, error);
          }
          return reject(error);
        }
        
        const { value, done } = result;
        
        if (debug) {
          console.log(`Step ${stepCount} result:`, { value, done });
        }
        
        if (done) {
          if (debug) {
            console.log(`Completed after ${stepCount} steps`);
          }
          return resolve(value);
        }
        
        Promise.resolve(value).then(
          val => step('next', val),
          err => step('throw', err)
        );
      }
      
      step('next');
    });
  };
}
```

### async函数包装器

```javascript
// async函数包装器
function async(fn) {
  return function(...args) {
    return asyncToGenerator(fn).apply(this, args);
  };
}

// 使用示例
const myAsyncFunction = async(function* () {
  const result1 = yield Promise.resolve('Hello');
  const result2 = yield Promise.resolve('World');
  return result1 + ' ' + result2;
});

myAsyncFunction().then(console.log); // 'Hello World'
```

### 测试用例

```javascript
// 测试函数
function testAsyncToGenerator() {
  // 基础测试
  console.log('=== 基础测试 ===');
  const basicAsync = asyncToGenerator(function* () {
    const result1 = yield Promise.resolve('step1');
    const result2 = yield Promise.resolve('step2');
    return result1 + ' -> ' + result2;
  });
  
  basicAsync().then(result => {
    console.log('基础测试:', result); // 'step1 -> step2'
  });
  
  // 错误处理测试
  console.log('=== 错误处理测试 ===');
  const errorAsync = asyncToGenerator(function* () {
    const result1 = yield Promise.resolve('success');
    const result2 = yield Promise.reject('error');
    return result1 + ' -> ' + result2;
  });
  
  errorAsync().catch(error => {
    console.log('错误处理测试:', error); // 'error'
  });
  
  // 同步yield测试
  console.log('=== 同步yield测试 ===');
  const syncAsync = asyncToGenerator(function* () {
    const result1 = yield 'sync value';
    const result2 = yield Promise.resolve('async value');
    return result1 + ' -> ' + result2;
  });
  
  syncAsync().then(result => {
    console.log('同步yield测试:', result); // 'sync value -> async value'
  });
  
  // 嵌套async测试
  console.log('=== 嵌套async测试 ===');
  const nestedAsync = asyncToGenerator(function* () {
    const inner = asyncToGenerator(function* () {
      return yield Promise.resolve('inner result');
    });
    
    const outer = yield Promise.resolve('outer result');
    const innerResult = yield inner();
    
    return outer + ' -> ' + innerResult;
  });
  
  nestedAsync().then(result => {
    console.log('嵌套async测试:', result); // 'outer result -> inner result'
  });
  
  // 循环测试
  console.log('=== 循环测试 ===');
  const loopAsync = asyncToGenerator(function* () {
    const results = [];
    for (let i = 0; i < 3; i++) {
      const result = yield Promise.resolve(`item${i}`);
      results.push(result);
    }
    return results;
  });
  
  loopAsync().then(result => {
    console.log('循环测试:', result); // ['item0', 'item1', 'item2']
  });
  
  // 条件测试
  console.log('=== 条件测试 ===');
  const conditionAsync = asyncToGenerator(function* () {
    const condition = yield Promise.resolve(true);
    
    if (condition) {
      return yield Promise.resolve('condition is true');
    } else {
      return yield Promise.resolve('condition is false');
    }
  });
  
  conditionAsync().then(result => {
    console.log('条件测试:', result); // 'condition is true'
  });
  
  // 调试测试
  console.log('=== 调试测试 ===');
  const debugAsync = asyncToGeneratorDebug(function* () {
    const step1 = yield Promise.resolve('debug step1');
    const step2 = yield Promise.resolve('debug step2');
    return step1 + ' -> ' + step2;
  }, true);
  
  debugAsync().then(result => {
    console.log('调试测试完成:', result);
  });
  
  // 实际应用测试 - 模拟fetch
  console.log('=== 实际应用测试 ===');
  function mockFetch(url) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(`data from ${url}`);
      }, 100);
    });
  }
  
  const fetchData = asyncToGenerator(function* () {
    const user = yield mockFetch('/api/user');
    const posts = yield mockFetch('/api/posts');
    const comments = yield mockFetch('/api/comments');
    
    return { user, posts, comments };
  });
  
  fetchData().then(data => {
    console.log('实际应用测试:', data);
  });
}

testAsyncToGenerator();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const count = 1000;
  
  // 原生async/await
  async function nativeAsync() {
    let sum = 0;
    for (let i = 0; i < count; i++) {
      sum += await Promise.resolve(i);
    }
    return sum;
  }
  
  // 手写async/await
  const manualAsync = asyncToGenerator(function* () {
    let sum = 0;
    for (let i = 0; i < count; i++) {
      sum += yield Promise.resolve(i);
    }
    return sum;
  });
  
  // 测试原生
  console.time('原生async/await');
  nativeAsync().then(() => {
    console.timeEnd('原生async/await');
  });
  
  // 测试手写
  console.time('手写async/await');
  manualAsync().then(() => {
    console.timeEnd('手写async/await');
  });
}
```

## 扩展问题

### 追问1：async/await相比Promise的优势？

代码更简洁、错误处理更直观、调试更方便、支持条件语句和循环。

### 追问2：async函数的返回值是什么？

async函数总是返回Promise，即使函数内部没有await。

### 追问3：如何实现并发await？

使用Promise.all配合await，或者自定义实现支持并发的执行器。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忘记Promise.resolve | 需要将yield的值转换为Promise |
| 错误处理不完整 | 正确处理Generator和Promise的错误 |
| 递归终止条件错误 | 检查done属性决定是否继续 |
| this绑定丢失 | 使用apply保持正确的this |
| 参数传递错误 | 正确传递参数给Generator |

## 相关题目

- Generator原理
- Promise实现
- co函数库实现
- 异步编程模式

## 适用场景

async/await常见于：

1. **异步流程控制**：替代回调地狱
2. **API调用**：处理网络请求
3. **文件操作**：异步读写文件
4. **数据库操作**：异步查询数据
5. **任何异步场景**：替代Promise链式调用

## 注意事项

1. **错误处理**：使用try/catch处理异步错误
2. **性能考虑**：过度使用可能影响性能
3. **并发控制**：注意并发执行的特性
4. **兼容性**：需要考虑浏览器兼容性
5. **调试困难**：异步调试相对困难

## 总结

手写async/await的核心要点：

1. **Generator基础**：基于Generator函数实现
2. **自动执行器**：实现Generator的自动执行
3. **Promise集成**：将yield与Promise结合
4. **错误处理**：正确处理异步错误
5. **语法糖本质**：理解async/await是语法糖

async/await是JavaScript异步编程的重大改进，掌握其实现原理有助于深入理解异步编程、Generator、Promise等核心概念。

