# 手写 Promise.any

## 概述

Promise.any是Promise的静态方法，用于将多个Promise实例包装成一个新的Promise实例。它接收一个Promise数组，返回第一个成功完成的Promise的结果。如果所有Promise都失败，则返回AggregateError（聚合错误）。这是处理"任一成功"场景的重要方法，手写Promise.any是面试中的高频题。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 首次成功 | 返回第一个成功的Promise结果 |
| 全部失败处理 | 所有失败时返回AggregateError |
| 错误收集 | 收集所有失败的错误信息 |
| 参数验证 | 验证输入是否为数组 |
| 边界处理 | 处理空数组、非Promise值等情况 |

## 题目

手写一个Promise.any方法，实现与原生Promise.any相同的功能。

```javascript
// 使用示例
const promise1 = Promise.reject('error1');
const promise2 = Promise.resolve('success');
const promise3 = Promise.reject('error3');

Promise.any([promise1, promise2, promise3])
  .then(result => console.log(result)); // 'success'

// 全部失败的情况
const promises = [
  Promise.reject('error1'),
  Promise.reject('error2'),
  Promise.reject('error3')
];

Promise.any(promises)
  .catch(error => {
    console.log(error.errors); // ['error1', 'error2', 'error3']
    console.log(error.message); // 'All promises were rejected'
  });
```

## 标准答案

```javascript
Promise.any = function(promises) {
  return new Promise((resolve, reject) => {
    // 参数验证
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const errors = [];
    let count = 0;
    const length = promises.length;
    
    // 空数组直接reject
    if (length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    // 遍历所有Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve处理非Promise值
      Promise.resolve(promise).then(
        value => {
          // 第一个成功就resolve
          resolve(value);
        },
        reason => {
          // 收集错误
          errors[index] = reason;
          count++;
          
          // 所有Promise都失败
          if (count === length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
};
```

## 答题思路

### 第一步：理解Promise.any的作用

Promise.any返回第一个成功的结果，如果全部失败则返回AggregateError。

### 第二步：参数验证

验证输入必须是数组，处理空数组的情况。

### 第三步：错误收集

创建错误数组，按索引收集每个失败的错误。

### 第四步：成功处理

任何一个Promise成功，立即resolve其结果。

### 第五步：全部失败处理

所有Promise都失败时，reject AggregateError。

## 代码实现

### 基础版本

```javascript
// 基础Promise.any实现
Promise.any = function(promises) {
  return new Promise((resolve, reject) => {
    // 验证参数
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const errors = [];
    let count = 0;
    
    // 处理空数组
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    // 遍历Promise数组
    promises.forEach((promise, index) => {
      // 转换为Promise
      Promise.resolve(promise).then(
        // 成功回调
        value => {
          // 第一个成功就resolve
          resolve(value);
        },
        // 失败回调
        reason => {
          // 收集错误
          errors[index] = reason;
          count++;
          
          // 所有Promise都失败
          if (count === promises.length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
};
```

### 带详细注释的版本

```javascript
// 带详细注释的Promise.any实现
Promise.any = function(promises) {
  // 返回一个新的Promise
  return new Promise((resolve, reject) => {
    // 1. 参数类型检查
    if (!Array.isArray(promises)) {
      // 如果不是数组，抛出类型错误
      return reject(new TypeError('Argument must be an array'));
    }
    
    // 2. 初始化错误数组和计数器
    const errors = new Array(promises.length);
    let rejectedCount = 0;
    
    // 3. 处理空数组边界情况
    if (promises.length === 0) {
      // 空数组直接reject AggregateError
      return reject(new AggregateError('All promises were rejected'));
    }
    
    // 4. 遍历所有Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve确保处理非Promise值
      Promise.resolve(promise).then(
        // 成功回调
        value => {
          // 任何一个Promise成功，立即resolve
          resolve(value);
        },
        // 失败回调
        reason => {
          // 存储错误信息
          errors[index] = reason;
          // 增加失败计数
          rejectedCount++;
          
          // 检查是否所有Promise都失败
          if (rejectedCount === promises.length) {
            // 全部失败，reject AggregateError
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
};
```

### 支持迭代器的版本

```javascript
// 支持迭代器的Promise.any实现
Promise.any = function(iterable) {
  return new Promise((resolve, reject) => {
    // 转换为数组
    const promises = Array.from(iterable);
    
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be iterable'));
    }
    
    const errors = [];
    let count = 0;
    
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => resolve(value),
        reason => {
          errors[index] = reason;
          count++;
          
          if (count === promises.length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
};
```

### 带超时控制的版本

```javascript
// 带超时控制的Promise.any实现
function promiseAnyWithTimeout(promises, timeout = 5000) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    const errors = [];
    let count = 0;
    let isTimeout = false;
    
    // 设置超时
    const timeoutId = setTimeout(() => {
      isTimeout = true;
      reject(new Error(`Promise.any timeout after ${timeout}ms`));
    }, timeout);
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          if (isTimeout) return;
          
          clearTimeout(timeoutId);
          resolve(value);
        },
        reason => {
          if (isTimeout) return;
          
          errors[index] = reason;
          count++;
          
          if (count === promises.length) {
            clearTimeout(timeoutId);
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
}
```

### 带成功回调的版本

```javascript
// 带成功回调的Promise.any实现
function promiseAnyWithCallback(promises, onSuccess) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    const errors = [];
    let count = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          // 调用成功回调
          if (typeof onSuccess === 'function') {
            onSuccess(value, index);
          }
          resolve(value);
        },
        reason => {
          errors[index] = reason;
          count++;
          
          if (count === promises.length) {
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
}
```

### 完整版本

```javascript
// 完整的Promise.any实现
Promise.any = function(iterable) {
  // 参数验证
  if (iterable === null || iterable === undefined) {
    return Promise.reject(new TypeError('Cannot read property of undefined or null'));
  }
  
  // 转换为数组
  const promises = Array.from(iterable);
  
  return new Promise((resolve, reject) => {
    // 验证转换结果
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be iterable'));
    }
    
    const errors = new Array(promises.length);
    let remaining = 0;
    
    // 处理空数组
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    // 遍历处理每个Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve处理各种值
      Promise.resolve(promise).then(
        // 成功处理
        value => {
          // 任何一个成功立即resolve
          resolve(value);
        },
        // 失败处理
        reason => {
          // 收集错误
          errors[index] = reason;
          
          // 检查是否全部失败
          if (++remaining === promises.length) {
            // 全部失败，reject AggregateError
            reject(new AggregateError(errors, 'All promises were rejected'));
          }
        }
      );
    });
  });
};

// AggregateError实现（如果环境不支持）
if (typeof AggregateError === 'undefined') {
  window.AggregateError = class AggregateError extends Error {
    constructor(errors, message) {
      super(message);
      this.errors = errors;
      this.name = 'AggregateError';
    }
  };
}

// 增强版本 - 支持重试
function promiseAnyWithRetry(promises, maxRetries = 3) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return reject(new AggregateError('All promises were rejected'));
    }
    
    const errors = [];
    let count = 0;
    let retryCount = 0;
    
    const tryPromises = () => {
      promises.forEach((promise, index) => {
        Promise.resolve(promise).then(
          value => {
            resolve(value);
          },
          reason => {
            errors[index] = reason;
            count++;
            
            if (count === promises.length) {
              if (retryCount < maxRetries) {
                retryCount++;
                count = 0;
                setTimeout(tryPromises, 1000 * retryCount);
              } else {
                reject(new AggregateError(errors, 'All promises were rejected'));
              }
            }
          }
        );
      });
    };
    
    tryPromises();
  });
}
```

### 测试用例

```javascript
// 测试函数
function testPromiseAny() {
  // 基础成功测试
  console.log('=== 基础成功测试 ===');
  const p1 = Promise.reject('error1');
  const p2 = Promise.resolve('success');
  const p3 = Promise.reject('error3');
  
  Promise.any([p1, p2, p3]).then(result => {
    console.log('基础成功测试:', result); // 'success'
  });
  
  // 全部失败测试
  console.log('=== 全部失败测试 ===');
  const errorPromises = [
    Promise.reject('error1'),
    Promise.reject('error2'),
    Promise.reject('error3')
  ];
  
  Promise.any(errorPromises).catch(error => {
    console.log('全部失败测试 - 错误数组:', error.errors);
    console.log('全部失败测试 - 错误信息:', error.message);
  });
  
  // 混合值测试
  console.log('=== 混合值测试 ===');
  Promise.any([1, Promise.reject('error'), 'string']).then(result => {
    console.log('混合值测试:', result); // 1
  });
  
  // 空数组测试
  console.log('=== 空数组测试 ===');
  Promise.any([]).catch(error => {
    console.log('空数组测试:', error instanceof AggregateError); // true
    console.log('空数组测试 - 错误信息:', error.message);
  });
  
  // 异步Promise测试
  console.log('=== 异步Promise测试 ===');
  const asyncPromises = [
    new Promise((resolve, reject) => setTimeout(() => reject('error1'), 100)),
    new Promise(resolve => setTimeout(() => resolve('success'), 50)),
    new Promise((resolve, reject) => setTimeout(() => reject('error3'), 200))
  ];
  
  Promise.any(asyncPromises).then(result => {
    console.log('异步Promise测试:', result); // 'success'
  });
  
  // 第一个成功测试
  console.log('=== 第一个成功测试 ===');
  const firstSuccessPromises = [
    new Promise(resolve => setTimeout(() => resolve('first'), 100)),
    new Promise(resolve => setTimeout(() => resolve('second'), 50)),
    new Promise(resolve => setTimeout(() => resolve('third'), 200))
  ];
  
  Promise.any(firstSuccessPromises).then(result => {
    console.log('第一个成功测试:', result); // 'second'
  });
  
  // 超时测试
  console.log('=== 超时测试 ===');
  const slowPromises = [
    new Promise((resolve, reject) => setTimeout(() => reject('slow1'), 2000)),
    new Promise((resolve, reject) => setTimeout(() => reject('slow2'), 3000))
  ];
  
  promiseAnyWithTimeout(slowPromises, 1000)
    .then(result => {
      console.log('超时测试 - 成功:', result);
    })
    .catch(error => {
      console.log('超时测试 - 失败:', error.message); // timeout error
    });
  
  // 成功回调测试
  console.log('=== 成功回调测试 ===');
  const callbackPromises = [
    Promise.reject('error1'),
    Promise.resolve('success'),
    Promise.reject('error3')
  ];
  
  promiseAnyWithCallback(
    callbackPromises,
    (value, index) => {
      console.log(`成功回调 - 值: ${value}, 索引: ${index}`);
    }
  ).then(result => {
    console.log('成功回调测试完成:', result);
  });
  
  // 重试测试
  console.log('=== 重试测试 ===');
  const retryPromises = [
    new Promise((resolve, reject) => {
      setTimeout(() => reject('retry error'), 100);
    })
  ];
  
  promiseAnyWithRetry(retryPromises, 2)
    .then(result => {
      console.log('重试测试 - 成功:', result);
    })
    .catch(error => {
      console.log('重试测试 - 失败:', error.message);
    });
}

testPromiseAny();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const count = 1000;
  const promises = Array(count).fill(0).map((_, i) => 
    i === 0 ? Promise.resolve('success') : Promise.reject(`error${i}`)
  );
  
  // 测试原生Promise.any
  console.time('原生Promise.any');
  Promise.any(promises).then(() => {
    console.timeEnd('原生Promise.any');
  });
  
  // 测试手写Promise.any
  console.time('手写Promise.any');
  Promise.any(promises).then(() => {
    console.timeEnd('手写Promise.any');
  });
}
```

## 扩展问题

### 追问1：Promise.any和Promise.race的区别？

Promise.any返回第一个成功的结果，Promise.race返回第一个完成的结果（无论成功失败）。

### 追问2：AggregateError是什么？

AggregateError是一个特殊的错误类型，用于包装多个错误，包含errors属性。

### 追问3：Promise.any的应用场景？

多源备份、重试机制、竞速获取、容错处理等。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略参数验证 | 验证输入是否为数组或可迭代对象 |
| 错误收集不完整 | 正确收集所有失败的错误 |
| 空数组处理错误 | 空数组应reject AggregateError |
| 忘记处理非Promise值 | 使用Promise.resolve包装 |
| AggregateError使用错误 | 正确创建和使用AggregateError |

## 相关题目

- Promise.all实现
- Promise.race实现
- Promise.allSettled实现
- 错误处理机制

## 适用场景

Promise.any常见于：

1. **多源备份**：从多个源获取数据，使用第一个成功的
2. **重试机制**：多个重试尝试，任一成功即可
3. **竞速获取**：多个服务竞争，最快响应的获胜
4. **容错处理**：部分失败不影响整体成功
5. **资源选择**：选择第一个可用的资源

## 注意事项

1. **首次成功**：只返回第一个成功的结果
2. **全部失败**：所有失败时返回AggregateError
3. **错误收集**：需要收集所有失败的错误信息
4. **空数组处理**：空数组直接reject AggregateError
5. **性能考虑**：一旦成功就停止处理其他Promise

## 总结

手写Promise.any的核心要点：

1. **首次成功**：返回第一个成功的Promise结果
2. **全部失败处理**：所有失败时返回AggregateError
3. **错误收集**：收集所有失败的错误信息
4. **快速返回**：一旦成功立即返回
5. **容错特性**：提供"任一成功"的容错机制

Promise.any是处理容错场景的重要工具，掌握其实现有助于理解Promise的错误处理机制和异步编程模式。

