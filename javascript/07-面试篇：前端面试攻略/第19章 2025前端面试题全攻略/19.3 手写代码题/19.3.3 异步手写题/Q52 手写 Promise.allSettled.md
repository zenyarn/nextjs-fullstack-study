# 手写 Promise.allSettled

## 概述

Promise.allSettled是Promise的静态方法，用于将多个Promise实例包装成一个新的Promise实例。它接收一个Promise数组，等待所有Promise完成（无论成功还是失败），返回包含每个Promise状态和结果的数组。这是处理需要知道所有Promise结果场景的重要方法，手写Promise.allSettled是面试中的高频题。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 状态收集 | 收集所有Promise的完成状态 |
| 结果保存 | 保存成功和失败的结果 |
| 等待机制 | 等待所有Promise完成 |
| 参数验证 | 验证输入是否为数组 |
| 边界处理 | 处理空数组、非Promise值等情况 |

## 题目

手写一个Promise.allSettled方法，实现与原生Promise.allSettled相同的功能。

```javascript
// 使用示例
const promise1 = Promise.resolve(1);
const promise2 = Promise.reject('error');
const promise3 = Promise.resolve(3);

Promise.allSettled([promise1, promise2, promise3])
  .then(results => console.log(results));
// [
//   { status: 'fulfilled', value: 1 },
//   { status: 'rejected', reason: 'error' },
//   { status: 'fulfilled', value: 3 }
// ]
```

## 标准答案

```javascript
Promise.allSettled = function(promises) {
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
          results[index] = { status: 'fulfilled', value };
          count++;
          
          // 所有Promise都完成
          if (count === length) {
            resolve(results);
          }
        },
        reason => {
          results[index] = { status: 'rejected', reason };
          count++;
          
          // 所有Promise都完成
          if (count === length) {
            resolve(results);
          }
        }
      );
    });
  });
};
```

## 答题思路

### 第一步：理解Promise.allSettled的作用

Promise.allSettled等待所有Promise完成，返回每个Promise的状态和结果。

### 第二步：参数验证

验证输入必须是数组，处理空数组的情况。

### 第三步：结果收集

创建结果数组，按索引存储每个Promise的状态和结果。

### 第四步：计数器机制

使用计数器跟踪已完成的Promise数量。

### 第五步：状态处理

无论成功还是失败，都收集结果并继续等待其他Promise。

## 代码实现

### 基础版本

```javascript
// 基础Promise.allSettled实现
Promise.allSettled = function(promises) {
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
        // 成功回调
        value => {
          results[index] = { status: 'fulfilled', value };
          count++;
          
          // 所有Promise完成
          if (count === promises.length) {
            resolve(results);
          }
        },
        // 失败回调
        reason => {
          results[index] = { status: 'rejected', reason };
          count++;
          
          // 所有Promise完成
          if (count === promises.length) {
            resolve(results);
          }
        }
      );
    });
  });
};
```

### 带详细注释的版本

```javascript
// 带详细注释的Promise.allSettled实现
Promise.allSettled = function(promises) {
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
          // 存储成功状态和值
          results[index] = { status: 'fulfilled', value };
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
          // 存储失败状态和原因
          results[index] = { status: 'rejected', reason };
          // 增加完成计数
          completedCount++;
          
          // 检查是否所有Promise都完成
          if (completedCount === promises.length) {
            // 全部完成，resolve结果数组
            resolve(results);
          }
        }
      );
    });
  });
};
```

### 支持迭代器的版本

```javascript
// 支持迭代器的Promise.allSettled实现
Promise.allSettled = function(iterable) {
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
          results[index] = { status: 'fulfilled', value };
          count++;
          
          if (count === promises.length) {
            resolve(results);
          }
        },
        reason => {
          results[index] = { status: 'rejected', reason };
          count++;
          
          if (count === promises.length) {
            resolve(results);
          }
        }
      );
    });
  });
};
```

### 带进度回调的版本

```javascript
// 带进度回调的Promise.allSettled实现
function promiseAllSettledWithProgress(promises, onProgress) {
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
          results[index] = { status: 'fulfilled', value };
          count++;
          
          // 调用进度回调
          if (typeof onProgress === 'function') {
            onProgress(count, promises.length, index, 'fulfilled', value);
          }
          
          if (count === promises.length) {
            resolve(results);
          }
        },
        reason => {
          results[index] = { status: 'rejected', reason };
          count++;
          
          // 调用进度回调
          if (typeof onProgress === 'function') {
            onProgress(count, promises.length, index, 'rejected', reason);
          }
          
          if (count === promises.length) {
            resolve(results);
          }
        }
      );
    });
  });
}
```

### 带过滤功能的版本

```javascript
// 带过滤功能的Promise.allSettled实现
function promiseAllSettledWithFilter(promises, filterFn) {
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
          const result = { status: 'fulfilled', value };
          results[index] = result;
          count++;
          
          if (count === promises.length) {
            const filteredResults = filterFn ? results.filter(filterFn) : results;
            resolve(filteredResults);
          }
        },
        reason => {
          const result = { status: 'rejected', reason };
          results[index] = result;
          count++;
          
          if (count === promises.length) {
            const filteredResults = filterFn ? results.filter(filterFn) : results;
            resolve(filteredResults);
          }
        }
      );
    });
  });
}
```

### 完整版本

```javascript
// 完整的Promise.allSettled实现
Promise.allSettled = function(iterable) {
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
        // 成功处理
        value => {
          results[index] = { status: 'fulfilled', value };
          
          // 检查是否全部完成
          if (++remaining === promises.length) {
            resolve(results);
          }
        },
        // 失败处理
        reason => {
          results[index] = { status: 'rejected', reason };
          
          // 检查是否全部完成
          if (++remaining === promises.length) {
            resolve(results);
          }
        }
      );
    });
  });
};

// 增强版本 - 支持分组统计
function promiseAllSettledWithStats(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let count = 0;
    let fulfilledCount = 0;
    let rejectedCount = 0;
    
    if (promises.length === 0) {
      return resolve({
        results: [],
        stats: { fulfilled: 0, rejected: 0, total: 0 }
      });
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          results[index] = { status: 'fulfilled', value };
          fulfilledCount++;
          count++;
          
          if (count === promises.length) {
            resolve({
              results,
              stats: {
                fulfilled: fulfilledCount,
                rejected: rejectedCount,
                total: promises.length
              }
            });
          }
        },
        reason => {
          results[index] = { status: 'rejected', reason };
          rejectedCount++;
          count++;
          
          if (count === promises.length) {
            resolve({
              results,
              stats: {
                fulfilled: fulfilledCount,
                rejected: rejectedCount,
                total: promises.length
              }
            });
          }
        }
      );
    });
  });
}
```

### 测试用例

```javascript
// 测试函数
function testPromiseAllSettled() {
  // 基础测试
  console.log('=== 基础测试 ===');
  const p1 = Promise.resolve(1);
  const p2 = Promise.reject('error');
  const p3 = Promise.resolve(3);
  
  Promise.allSettled([p1, p2, p3]).then(results => {
    console.log('基础测试:', results);
    // [
    //   { status: 'fulfilled', value: 1 },
    //   { status: 'rejected', reason: 'error' },
    //   { status: 'fulfilled', value: 3 }
    // ]
  });
  
  // 全部成功测试
  console.log('=== 全部成功测试 ===');
  const successPromises = [
    Promise.resolve('a'),
    Promise.resolve('b'),
    Promise.resolve('c')
  ];
  
  Promise.allSettled(successPromises).then(results => {
    console.log('全部成功测试:', results);
    // [
    //   { status: 'fulfilled', value: 'a' },
    //   { status: 'fulfilled', value: 'b' },
    //   { status: 'fulfilled', value: 'c' }
    // ]
  });
  
  // 全部失败测试
  console.log('=== 全部失败测试 ===');
  const errorPromises = [
    Promise.reject('error1'),
    Promise.reject('error2'),
    Promise.reject('error3')
  ];
  
  Promise.allSettled(errorPromises).then(results => {
    console.log('全部失败测试:', results);
    // [
    //   { status: 'rejected', reason: 'error1' },
    //   { status: 'rejected', reason: 'error2' },
    //   { status: 'rejected', reason: 'error3' }
    // ]
  });
  
  // 混合值测试
  console.log('=== 混合值测试 ===');
  Promise.allSettled([1, Promise.resolve(2), 'string']).then(results => {
    console.log('混合值测试:', results);
    // [
    //   { status: 'fulfilled', value: 1 },
    //   { status: 'fulfilled', value: 2 },
    //   { status: 'fulfilled', value: 'string' }
    // ]
  });
  
  // 空数组测试
  console.log('=== 空数组测试 ===');
  Promise.allSettled([]).then(results => {
    console.log('空数组测试:', results); // []
  });
  
  // 异步Promise测试
  console.log('=== 异步Promise测试 ===');
  const asyncPromises = [
    new Promise(resolve => setTimeout(() => resolve(1), 100)),
    new Promise((resolve, reject) => setTimeout(() => reject('error'), 50)),
    new Promise(resolve => setTimeout(() => resolve(3), 200))
  ];
  
  Promise.allSettled(asyncPromises).then(results => {
    console.log('异步Promise测试:', results);
  });
  
  // 进度回调测试
  console.log('=== 进度回调测试 ===');
  const progressPromises = [
    Promise.resolve(1),
    Promise.reject('error'),
    Promise.resolve(3)
  ];
  
  promiseAllSettledWithProgress(
    progressPromises,
    (completed, total, index, status, value) => {
      console.log(`进度: ${completed}/${total}, 索引: ${index}, 状态: ${status}, 值: ${value}`);
    }
  ).then(results => {
    console.log('进度回调测试完成:', results);
  });
  
  // 过滤测试
  console.log('=== 过滤测试 ===');
  const filterPromises = [
    Promise.resolve(1),
    Promise.reject('error'),
    Promise.resolve(3),
    Promise.reject('error2')
  ];
  
  // 只保留成功的结果
  promiseAllSettledWithFilter(
    filterPromises,
    result => result.status === 'fulfilled'
  ).then(results => {
    console.log('过滤测试 - 仅成功:', results);
  });
  
  // 统计测试
  console.log('=== 统计测试 ===');
  const statsPromises = [
    Promise.resolve(1),
    Promise.reject('error'),
    Promise.resolve(3),
    Promise.reject('error2'),
    Promise.resolve(5)
  ];
  
  promiseAllSettledWithStats(statsPromises).then(({ results, stats }) => {
    console.log('统计测试 - 结果:', results);
    console.log('统计测试 - 统计:', stats);
    // { fulfilled: 3, rejected: 2, total: 5 }
  });
}

testPromiseAllSettled();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const count = 1000;
  const promises = Array(count).fill(0).map((_, i) => 
    i % 2 === 0 ? Promise.resolve(i) : Promise.reject(`error${i}`)
  );
  
  // 测试原生Promise.allSettled
  console.time('原生Promise.allSettled');
  Promise.allSettled(promises).then(() => {
    console.timeEnd('原生Promise.allSettled');
  });
  
  // 测试手写Promise.allSettled
  console.time('手写Promise.allSettled');
  Promise.allSettled(promises).then(() => {
    console.timeEnd('手写Promise.allSettled');
  });
}
```

## 扩展问题

### 追问1：Promise.allSettled和Promise.all的区别？

Promise.all遇到失败立即reject，Promise.allSettled等待所有完成，返回包含状态和结果的对象数组。

### 追问2：Promise.allSettled的应用场景？

需要知道所有Promise结果的场景，如批量操作、错误统计、并发控制等。

### 追问3：如何从Promise.allSettled结果中提取成功或失败的值？

使用filter方法过滤status为'fulfilled'或'rejected'的结果。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略参数验证 | 验证输入是否为数组或可迭代对象 |
| 结果格式错误 | 返回包含status和value/reason的对象 |
| 计数器错误 | 正确跟踪完成的Promise数量 |
| 忘记处理非Promise值 | 使用Promise.resolve包装 |
| 空数组未处理 | 空数组应直接resolve空数组 |

## 相关题目

- Promise.all实现
- Promise.race实现
- Promise.any实现
- 异步编程模式

## 适用场景

Promise.allSettled常见于：

1. **批量操作**：执行多个独立操作，收集所有结果
2. **错误统计**：统计成功和失败的操作数量
3. **并发控制**：等待所有任务完成后再处理
4. **数据验证**：验证多个数据源，收集验证结果
5. **容错处理**：即使部分失败也能获取其他结果

## 注意事项

1. **总是成功**：Promise.allSettled总是resolve，不会reject
2. **结果顺序**：结果顺序与输入顺序一致
3. **状态格式**：返回包含status和value/reason的对象
4. **内存占用**：需要存储所有结果，可能占用较多内存
5. **性能考虑**：需要等待所有Promise完成

## 总结

手写Promise.allSettled的核心要点：

1. **等待所有**：等待所有Promise完成
2. **状态收集**：收集每个Promise的状态和结果
3. **总是成功**：永远不会reject，总是resolve
4. **结果格式**：返回标准的状态对象格式
5. **顺序保持**：结果顺序与输入顺序一致

Promise.allSettled是处理需要知道所有异步操作结果场景的重要工具，掌握其实现有助于理解Promise的并发机制和容错处理。

