# 手写 Promise.all

## 概述

Promise.all是Promise的静态方法，用于将多个Promise实例包装成一个新的Promise实例。它接收一个Promise数组，当所有Promise都成功时返回所有结果的数组，只要有一个失败就立即失败。这是并发处理异步任务的重要方法，手写Promise.all是面试中的高频题。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 并发控制 | 同时处理多个异步任务 |
| 结果收集 | 按顺序收集所有Promise的结果 |
| 错误处理 | 任何一个失败立即reject |
| 参数验证 | 验证输入是否为数组 |
| 边界处理 | 处理空数组、非Promise值等情况 |

## 题目

手写一个Promise.all方法，实现与原生Promise.all相同的功能。

```javascript
// 使用示例
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => console.log(results)); // [1, 2, 3]

// 包含失败的情况
const promise4 = Promise.reject('error');
Promise.all([promise1, promise2, promise4])
  .catch(error => console.log(error)); // 'error'
```

## 标准答案

```javascript
Promise.all = function(promises) {
  return new Promise((resolve, reject) => {
    // 参数验证
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let count = 0;
    const length = promises.length;
    
    // 空数组直接返回
    if (length === 0) {
      return resolve([]);
    }
    
    // 遍历所有Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve处理非Promise值
      Promise.resolve(promise).then(
        value => {
          results[index] = value;
          count++;
          
          // 所有Promise都完成
          if (count === length) {
            resolve(results);
          }
        },
        reason => {
          // 任何一个失败就reject
          reject(reason);
        }
      );
    });
  });
};
```

## 答题思路

### 第一步：理解Promise.all的作用

Promise.all接收一个Promise数组，返回一个新的Promise。

### 第二步：参数验证

验证输入必须是数组，处理空数组的情况。

### 第三步：结果收集

创建结果数组，按索引存储每个Promise的结果。

### 第四步：计数器机制

使用计数器跟踪已完成的Promise数量。

### 第五步：错误处理

任何一个Promise失败，立即reject整个Promise。

## 代码实现

### 基础版本

```javascript
// 基础Promise.all实现
Promise.all = function(promises) {
  return new Promise((resolve, reject) => {
    // 验证参数
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let count = 0;
    
    // 处理空数组
    if (promises.length === 0) {
      return resolve([]);
    }
    
    // 遍历Promise数组
    promises.forEach((promise, index) => {
      // 转换为Promise
      Promise.resolve(promise).then(
        value => {
          results[index] = value;
          count++;
          
          // 所有Promise完成
          if (count === promises.length) {
            resolve(results);
          }
        },
        reason => {
          reject(reason);
        }
      );
    });
  });
};
```

### 带详细注释的版本

```javascript
// 带详细注释的Promise.all实现
Promise.all = function(promises) {
  // 返回一个新的Promise
  return new Promise((resolve, reject) => {
    // 1. 参数类型检查
    if (!Array.isArray(promises)) {
      // 如果不是数组，抛出类型错误
      return reject(new TypeError('Argument must be an array'));
    }
    
    // 2. 初始化结果数组和计数器
    const results = new Array(promises.length);
    let completedCount = 0;
    
    // 3. 处理空数组边界情况
    if (promises.length === 0) {
      return resolve([]);
    }
    
    // 4. 遍历所有Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve确保处理非Promise值
      Promise.resolve(promise).then(
        // 成功回调
        value => {
          // 将结果存入对应索引位置
          results[index] = value;
          // 增加完成计数
          completedCount++;
          
          // 检查是否所有Promise都完成
          if (completedCount === promises.length) {
            // 全部完成，resolve结果数组
            resolve(results);
          }
        },
        // 失败回调
        reason => {
          // 任何一个失败，立即reject
          reject(reason);
        }
      );
    });
  });
};
```

### 支持迭代器的版本

```javascript
// 支持迭代器的Promise.all实现
Promise.all = function(iterable) {
  return new Promise((resolve, reject) => {
    // 转换为数组
    const promises = Array.from(iterable);
    
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be iterable'));
    }
    
    const results = [];
    let count = 0;
    
    if (promises.length === 0) {
      return resolve([]);
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          results[index] = value;
          count++;
          
          if (count === promises.length) {
            resolve(results);
          }
        },
        reason => {
          reject(reason);
        }
      );
    });
  });
};
```

### 带超时控制的版本

```javascript
// 带超时控制的Promise.all实现
function promiseAllWithTimeout(promises, timeout = 5000) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let count = 0;
    let isTimeout = false;
    
    if (promises.length === 0) {
      return resolve([]);
    }
    
    // 设置超时
    const timeoutId = setTimeout(() => {
      isTimeout = true;
      reject(new Error(`Promise.all timeout after ${timeout}ms`));
    }, timeout);
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          if (isTimeout) return;
          
          results[index] = value;
          count++;
          
          if (count === promises.length) {
            clearTimeout(timeoutId);
            resolve(results);
          }
        },
        reason => {
          if (isTimeout) return;
          
          clearTimeout(timeoutId);
          reject(reason);
        }
      );
    });
  });
}
```

### 支持进度回调的版本

```javascript
// 支持进度回调的Promise.all实现
function promiseAllWithProgress(promises, onProgress) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let count = 0;
    
    if (promises.length === 0) {
      return resolve([]);
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          results[index] = value;
          count++;
          
          // 调用进度回调
          if (typeof onProgress === 'function') {
            onProgress(count, promises.length, index, value);
          }
          
          if (count === promises.length) {
            resolve(results);
          }
        },
        reason => {
          reject(reason);
        }
      );
    });
  });
}
```

### 完整版本

```javascript
// 完整的Promise.all实现
Promise.all = function(iterable) {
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
    
    const results = new Array(promises.length);
    let remaining = 0;
    
    // 处理空数组
    if (promises.length === 0) {
      return resolve(results);
    }
    
    // 遍历处理每个Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve处理各种值
      Promise.resolve(promise).then(
        value => {
          // 存储结果
          results[index] = value;
          
          // 检查是否全部完成
          if (++remaining === promises.length) {
            resolve(results);
          }
        },
        reason => {
          // 任何一个失败立即reject
          reject(reason);
        }
      );
    });
  });
};

// 增强版本 - 支持取消
function createCancellablePromiseAll() {
  let cancelCallback = null;
  
  function cancellablePromiseAll(promises) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      const results = [];
      let count = 0;
      let cancelled = false;
      
      if (promises.length === 0) {
        return resolve([]);
      }
      
      // 设置取消回调
      cancelCallback = () => {
        cancelled = true;
        reject(new Error('Promise.all cancelled'));
      };
      
      promises.forEach((promise, index) => {
        Promise.resolve(promise).then(
          value => {
            if (cancelled) return;
            
            results[index] = value;
            count++;
            
            if (count === promises.length) {
              resolve(results);
            }
          },
          reason => {
            if (cancelled) return;
            
            reject(reason);
          }
        );
      });
    });
  }
  
  return {
    promiseAll: cancellablePromiseAll,
    cancel: () => {
      if (cancelCallback) {
        cancelCallback();
      }
    }
  };
}
```

### 测试用例

```javascript
// 测试函数
function testPromiseAll() {
  // 基础成功测试
  console.log('=== 基础成功测试 ===');
  const p1 = Promise.resolve(1);
  const p2 = Promise.resolve(2);
  const p3 = Promise.resolve(3);
  
  Promise.all([p1, p2, p3]).then(results => {
    console.log('基础成功测试:', results); // [1, 2, 3]
  });
  
  // 基础失败测试
  console.log('=== 基础失败测试 ===');
  const p4 = Promise.resolve(1);
  const p5 = Promise.reject('error');
  const p6 = Promise.resolve(3);
  
  Promise.all([p4, p5, p6]).catch(error => {
    console.log('基础失败测试:', error); // 'error'
  });
  
  // 混合值测试
  console.log('=== 混合值测试 ===');
  Promise.all([1, Promise.resolve(2), 3]).then(results => {
    console.log('混合值测试:', results); // [1, 2, 3]
  });
  
  // 空数组测试
  console.log('=== 空数组测试 ===');
  Promise.all([]).then(results => {
    console.log('空数组测试:', results); // []
  });
  
  // 异步Promise测试
  console.log('=== 异步Promise测试 ===');
  const asyncPromises = [
    new Promise(resolve => setTimeout(() => resolve(1), 100)),
    new Promise(resolve => setTimeout(() => resolve(2), 50)),
    new Promise(resolve => setTimeout(() => resolve(3), 200))
  ];
  
  Promise.all(asyncPromises).then(results => {
    console.log('异步Promise测试:', results); // [1, 2, 3]
  });
  
  // 参数验证测试
  console.log('=== 参数验证测试 ===');
  Promise.all('not an array').catch(error => {
    console.log('参数验证测试:', error instanceof TypeError); // true
  });
  
  // 顺序保持测试
  console.log('=== 顺序保持测试 ===');
  const orderPromises = [
    new Promise(resolve => setTimeout(() => resolve('first'), 100)),
    new Promise(resolve => setTimeout(() => resolve('second'), 50)),
    new Promise(resolve => setTimeout(() => resolve('third'), 200))
  ];
  
  Promise.all(orderPromises).then(results => {
    console.log('顺序保持测试:', results); // ['first', 'second', 'third']
  });
  
  // 进度回调测试
  console.log('=== 进度回调测试 ===');
  const progressPromises = [
    Promise.resolve(1),
    Promise.resolve(2),
    Promise.resolve(3)
  ];
  
  promiseAllWithProgress(progressPromises, (completed, total, index, value) => {
    console.log(`进度: ${completed}/${total}, 索引: ${index}, 值: ${value}`);
  }).then(results => {
    console.log('进度回调测试完成:', results);
  });
}

testPromiseAll();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const count = 1000;
  const promises = Array(count).fill(0).map((_, i) => Promise.resolve(i));
  
  // 测试原生Promise.all
  console.time('原生Promise.all');
  Promise.all(promises).then(() => {
    console.timeEnd('原生Promise.all');
  });
  
  // 测试手写Promise.all
  console.time('手写Promise.all');
  Promise.all(promises).then(() => {
    console.timeEnd('手写Promise.all');
  });
}
```

## 扩展问题

### 追问1：Promise.all和Promise.allSettled的区别？

Promise.all遇到失败立即reject，Promise.allSettled等待所有Promise完成，返回包含状态和结果的对象数组。

### 追问2：如何处理Promise.all中的错误？

使用catch捕获错误，或者使用Promise.allSettled获取所有结果。

### 追问3：Promise.all的性能特点？

并发执行所有Promise，但结果按输入顺序返回。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略参数验证 | 验证输入是否为数组或可迭代对象 |
| 结果顺序错误 | 使用索引保持结果顺序 |
| 忘记处理非Promise值 | 使用Promise.resolve包装 |
| 计数器错误 | 正确跟踪完成的Promise数量 |
| 空数组未处理 | 空数组应直接resolve空数组 |

## 相关题目

- Promise.race实现
- Promise.allSettled实现
- Promise并发控制
- 异步编程模式

## 适用场景

Promise.all常见于：

1. **并发请求**：同时发送多个API请求
2. **批量处理**：并行处理多个任务
3. **依赖加载**：加载多个依赖资源
4. **数据聚合**：聚合多个数据源
5. **性能优化**：并行执行提升性能

## 注意事项

1. **快速失败**：任何一个Promise失败都会导致整体失败
2. **结果顺序**：结果顺序与输入顺序一致
3. **内存占用**：大量并发Promise可能占用较多内存
4. **错误处理**：需要正确处理失败情况
5. **空数组**：空数组返回已完成的Promise

## 总结

手写Promise.all的核心要点：

1. **并发执行**：所有Promise并行执行
2. **结果收集**：按顺序收集所有结果
3. **错误处理**：任何一个失败立即reject
4. **参数处理**：正确处理各种输入类型
5. **边界情况**：处理空数组等特殊情况

Promise.all是处理并发异步任务的重要工具，掌握其实现有助于理解Promise的并发机制和异步编程模式。

