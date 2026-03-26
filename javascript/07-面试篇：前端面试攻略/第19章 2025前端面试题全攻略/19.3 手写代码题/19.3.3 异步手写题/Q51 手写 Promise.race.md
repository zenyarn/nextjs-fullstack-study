# 手写 Promise.race

## 概述

Promise.race是Promise的静态方法，用于将多个Promise实例包装成一个新的Promise实例。它接收一个Promise数组，返回最先完成（成功或失败）的Promise的结果。这是处理竞态条件的重要方法，手写Promise.race是面试中的高频题。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 竞态处理 | 处理多个Promise的竞态条件 |
| 快速返回 | 返回最先完成的Promise结果 |
| 状态传递 | 正确传递成功或失败状态 |
| 参数验证 | 验证输入是否为数组 |
| 边界处理 | 处理空数组、非Promise值等情况 |

## 题目

手写一个Promise.race方法，实现与原生Promise.race相同的功能。

```javascript
// 使用示例
const promise1 = new Promise(resolve => 
  setTimeout(() => resolve('first'), 100)
);
const promise2 = new Promise(resolve => 
  setTimeout(() => resolve('second'), 50)
);
const promise3 = new Promise(reject => 
  setTimeout(() => reject('error'), 200)
);

Promise.race([promise1, promise2, promise3])
  .then(result => console.log(result)); // 'second'

// 失败的情况
const promise4 = new Promise(reject => 
  setTimeout(() => reject('fail'), 50)
);
Promise.race([promise1, promise4])
  .catch(error => console.log(error)); // 'fail'
```

## 标准答案

```javascript
Promise.race = function(promises) {
  return new Promise((resolve, reject) => {
    // 参数验证
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    // 空数组永远pending
    if (promises.length === 0) {
      return;
    }
    
    // 遍历所有Promise
    promises.forEach(promise => {
      // 使用Promise.resolve处理非Promise值
      Promise.resolve(promise).then(
        value => {
          // 第一个完成就resolve
          resolve(value);
        },
        reason => {
          // 第一个失败就reject
          reject(reason);
        }
      );
    });
  });
};
```

## 答题思路

### 第一步：理解Promise.race的作用

Promise.race返回最先完成的Promise的结果，无论成功还是失败。

### 第二步：参数验证

验证输入必须是数组，处理空数组的特殊情况。

### 第三步：遍历Promise

遍历所有Promise，为每个Promise添加成功和失败回调。

### 第四步：快速返回

任何一个Promise完成（成功或失败），立即返回其结果。

### 第五步：处理非Promise值

使用Promise.resolve包装非Promise值。

## 代码实现

### 基础版本

```javascript
// 基础Promise.race实现
Promise.race = function(promises) {
  return new Promise((resolve, reject) => {
    // 验证参数
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    // 遍历Promise数组
    promises.forEach(promise => {
      // 转换为Promise
      Promise.resolve(promise).then(
        value => {
          // 第一个成功就resolve
          resolve(value);
        },
        reason => {
          // 第一个失败就reject
          reject(reason);
        }
      );
    });
  });
};
```

### 带详细注释的版本

```javascript
// 带详细注释的Promise.race实现
Promise.race = function(promises) {
  // 返回一个新的Promise
  return new Promise((resolve, reject) => {
    // 1. 参数类型检查
    if (!Array.isArray(promises)) {
      // 如果不是数组，抛出类型错误
      return reject(new TypeError('Argument must be an array'));
    }
    
    // 2. 处理空数组
    // 根据规范，空数组返回永远pending的Promise
    if (promises.length === 0) {
      return;
    }
    
    // 3. 遍历所有Promise
    promises.forEach(promise => {
      // 使用Promise.resolve确保处理非Promise值
      Promise.resolve(promise).then(
        // 成功回调
        value => {
          // 任何一个Promise成功，立即resolve
          resolve(value);
        },
        // 失败回调
        reason => {
          // 任何一个Promise失败，立即reject
          reject(reason);
        }
      );
    });
  });
};
```

### 支持迭代器的版本

```javascript
// 支持迭代器的Promise.race实现
Promise.race = function(iterable) {
  return new Promise((resolve, reject) => {
    // 转换为数组
    const promises = Array.from(iterable);
    
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be iterable'));
    }
    
    if (promises.length === 0) {
      return;
    }
    
    promises.forEach(promise => {
      Promise.resolve(promise).then(
        value => resolve(value),
        reason => reject(reason)
      );
    });
  });
};
```

### 带超时控制的版本

```javascript
// 带超时控制的Promise.race实现
function promiseRaceWithTimeout(promises, timeout = 5000) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return;
    }
    
    // 创建超时Promise
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error(`Promise.race timeout after ${timeout}ms`));
      }, timeout);
    });
    
    // 将超时Promise加入竞态
    Promise.race([...promises, timeoutPromise])
      .then(resolve)
      .catch(reject);
  });
}
```

### 带取消功能的版本

```javascript
// 带取消功能的Promise.race实现
function createCancellablePromiseRace() {
  let cancelCallback = null;
  
  function cancellablePromiseRace(promises) {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      if (promises.length === 0) {
        return;
      }
      
      let settled = false;
      
      // 设置取消回调
      cancelCallback = () => {
        if (!settled) {
          settled = true;
          reject(new Error('Promise.race cancelled'));
        }
      };
      
      promises.forEach(promise => {
        Promise.resolve(promise).then(
          value => {
            if (!settled) {
              settled = true;
              resolve(value);
            }
          },
          reason => {
            if (!settled) {
              settled = true;
              reject(reason);
            }
          }
        );
      });
    });
  }
  
  return {
    promiseRace: cancellablePromiseRace,
    cancel: () => {
      if (cancelCallback) {
        cancelCallback();
      }
    }
  };
}
```

### 带回调通知的版本

```javascript
// 带回调通知的Promise.race实现
function promiseRaceWithCallbacks(promises, onSettle) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return;
    }
    
    let settled = false;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          if (!settled) {
            settled = true;
            if (typeof onSettle === 'function') {
              onSettle('fulfilled', value, index);
            }
            resolve(value);
          }
        },
        reason => {
          if (!settled) {
            settled = true;
            if (typeof onSettle === 'function') {
              onSettle('rejected', reason, index);
            }
            reject(reason);
          }
        }
      );
    });
  });
}
```

### 完整版本

```javascript
// 完整的Promise.race实现
Promise.race = function(iterable) {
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
    
    // 处理空数组
    if (promises.length === 0) {
      // 空数组返回永远pending的Promise
      return;
    }
    
    let settled = false;
    
    // 遍历处理每个Promise
    promises.forEach((promise, index) => {
      // 使用Promise.resolve处理各种值
      Promise.resolve(promise).then(
        value => {
          // 确保只处理第一次完成
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        reason => {
          // 确保只处理第一次失败
          if (!settled) {
            settled = true;
            reject(reason);
          }
        }
      );
    });
  });
};

// 增强版本 - 支持获取所有结果
function promiseRaceWithAllResults(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return;
    }
    
    const results = [];
    let settled = false;
    let completedCount = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        value => {
          results[index] = { status: 'fulfilled', value };
          completedCount++;
          
          if (!settled) {
            settled = true;
            resolve({
              winner: value,
              winnerIndex: index,
              allResults: results
            });
          }
        },
        reason => {
          results[index] = { status: 'rejected', reason };
          completedCount++;
          
          if (!settled) {
            settled = true;
            reject({
              error: reason,
              errorIndex: index,
              allResults: results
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
function testPromiseRace() {
  // 基础成功测试
  console.log('=== 基础成功测试 ===');
  const p1 = new Promise(resolve => 
    setTimeout(() => resolve('first'), 100)
  );
  const p2 = new Promise(resolve => 
    setTimeout(() => resolve('second'), 50)
  );
  const p3 = new Promise(resolve => 
    setTimeout(() => resolve('third'), 200)
  );
  
  Promise.race([p1, p2, p3]).then(result => {
    console.log('基础成功测试:', result); // 'second'
  });
  
  // 基础失败测试
  console.log('=== 基础失败测试 ===');
  const p4 = new Promise(resolve => 
    setTimeout(() => resolve('success'), 100)
  );
  const p5 = new Promise(reject => 
    setTimeout(() => reject('error'), 50)
  );
  
  Promise.race([p4, p5]).catch(error => {
    console.log('基础失败测试:', error); // 'error'
  });
  
  // 混合值测试
  console.log('=== 混合值测试 ===');
  Promise.race(['immediate', Promise.resolve('promise')]).then(result => {
    console.log('混合值测试:', result); // 'immediate'
  });
  
  // 空数组测试
  console.log('=== 空数组测试 ===');
  const emptyRace = Promise.race([]);
  setTimeout(() => {
    console.log('空数组测试 - 永远pending:', emptyRace); // pending
  }, 100);
  
  // 已完成的Promise测试
  console.log('=== 已完成的Promise测试 ===');
  const alreadyResolved = Promise.resolve('done');
  const alreadyRejected = Promise.reject('failed');
  
  Promise.race([alreadyResolved, new Promise(resolve => 
    setTimeout(() => resolve('later'), 100)
  )]).then(result => {
    console.log('已完成Promise测试:', result); // 'done'
  });
  
  // 并发竞态测试
  console.log('=== 并发竞态测试 ===');
  const racePromises = Array(10).fill(0).map((_, i) => 
    new Promise(resolve => 
      setTimeout(() => resolve(i), Math.random() * 100)
    )
  );
  
  Promise.race(racePromises).then(winner => {
    console.log('并发竞态测试 - 获胜者:', winner);
  });
  
  // 超时测试
  console.log('=== 超时测试 ===');
  const slowPromise = new Promise(resolve => 
    setTimeout(() => resolve('slow'), 2000)
  );
  
  promiseRaceWithTimeout([slowPromise], 1000)
    .then(result => {
      console.log('超时测试 - 成功:', result);
    })
    .catch(error => {
      console.log('超时测试 - 失败:', error.message); // timeout error
    });
  
  // 回调通知测试
  console.log('=== 回调通知测试 ===');
  const callbackPromises = [
    new Promise(resolve => setTimeout(() => resolve('a'), 100)),
    new Promise(resolve => setTimeout(() => resolve('b'), 50)),
    new Promise(resolve => setTimeout(() => resolve('c'), 200))
  ];
  
  promiseRaceWithCallbacks(
    callbackPromises,
    (status, value, index) => {
      console.log(`回调通知 - 状态: ${status}, 值: ${value}, 索引: ${index}`);
    }
  ).then(result => {
    console.log('回调通知测试完成:', result);
  });
}

testPromiseRace();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const count = 1000;
  const promises = Array(count).fill(0).map((_, i) => 
    Promise.resolve(i)
  );
  
  // 测试原生Promise.race
  console.time('原生Promise.race');
  Promise.race(promises).then(() => {
    console.timeEnd('原生Promise.race');
  });
  
  // 测试手写Promise.race
  console.time('手写Promise.race');
  Promise.race(promises).then(() => {
    console.timeEnd('手写Promise.race');
  });
}
```

## 扩展问题

### 追问1：Promise.race的应用场景？

超时控制、多源数据获取、竞态条件处理、请求取消等。

### 追问2：Promise.race和Promise.all的区别？

Promise.all等待所有完成，Promise.race返回第一个完成的。

### 追问3：如何实现Promise的超时控制？

使用Promise.race竞态一个超时Promise。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略参数验证 | 验证输入是否为数组或可迭代对象 |
| 空数组处理错误 | 空数组应返回永远pending的Promise |
| 多次调用resolve/reject | 使用标志位确保只调用一次 |
| 忘记处理非Promise值 | 使用Promise.resolve包装 |
| 错误传递不完整 | 正确传递成功和失败状态 |

## 相关题目

- Promise.all实现
- Promise.allSettled实现
- 超时控制实现
- 异步编程模式

## 适用场景

Promise.race常见于：

1. **超时控制**：为异步操作设置超时
2. **多源获取**：从多个源获取最快返回的数据
3. **竞态处理**：处理多个竞态的异步操作
4. **请求取消**：通过竞态实现请求取消
5. **资源竞争**：多个资源竞争同一个任务

## 注意事项

1. **快速返回**：一旦有结果立即返回
2. **空数组处理**：空数组返回永远pending的Promise
3. **状态传递**：正确传递成功或失败状态
4. **竞态特性**：只处理第一个完成的结果
5. **内存考虑**：未完成的Promise仍会占用内存

## 总结

手写Promise.race的核心要点：

1. **竞态处理**：处理多个Promise的竞态条件
2. **快速返回**：返回最先完成的结果
3. **状态传递**：正确传递成功或失败状态
4. **参数处理**：正确处理各种输入类型
5. **边界情况**：处理空数组等特殊情况

Promise.race是处理竞态条件的重要工具，掌握其实现有助于理解Promise的竞态机制和异步编程模式。

