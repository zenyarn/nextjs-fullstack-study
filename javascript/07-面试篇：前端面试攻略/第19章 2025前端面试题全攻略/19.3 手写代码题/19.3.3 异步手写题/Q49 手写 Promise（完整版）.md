# 手写 Promise（完整版）

## 概述

Promise是JavaScript中处理异步操作的核心机制，它提供了一种更优雅、更强大的异步编程方式。手写Promise是面试中的超高频题，主要考察对异步编程、状态管理、链式调用、错误处理等核心概念的深入理解。完整实现Promise需要符合Promise/A+规范。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 状态管理 | 理解pending、fulfilled、rejected三种状态 |
| 链式调用 | 实现then方法的链式调用 |
| 异步执行 | 使用setTimeout实现异步执行 |
| 错误处理 | 正确处理异常和错误传递 |
| 规范遵循 | 符合Promise/A+规范的要求 |

## 题目

手写一个完整的Promise实现，支持then、catch、finally、resolve、reject、all、race等方法。

```javascript
// 使用示例
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('success');
  }, 1000);
});

promise
  .then(value => console.log(value))
  .catch(error => console.error(error))
  .finally(() => console.log('completed'));
```

## 标准答案

```javascript
// Promise状态常量
const PENDING = 'pending';
const FULFILLED = 'fulfilled';
const REJECTED = 'rejected';

class MyPromise {
  constructor(executor) {
    this.status = PENDING;
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];
    
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.status = FULFILLED;
        this.value = value;
        this.onFulfilledCallbacks.forEach(callback => callback());
      }
    };
    
    const reject = (reason) => {
      if (this.status === PENDING) {
        this.status = REJECTED;
        this.reason = reason;
        this.onRejectedCallbacks.forEach(callback => callback());
      }
    };
    
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }
  
  then(onFulfilled, onRejected) {
    onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : value => value;
    onRejected = typeof onRejected === 'function' ? onRejected : reason => { throw reason; };
    
    const promise2 = new MyPromise((resolve, reject) => {
      if (this.status === FULFILLED) {
        setTimeout(() => {
          try {
            const x = onFulfilled(this.value);
            resolvePromise(promise2, x, resolve, reject);
          } catch (error) {
            reject(error);
          }
        }, 0);
      } else if (this.status === REJECTED) {
        setTimeout(() => {
          try {
            const x = onRejected(this.reason);
            resolvePromise(promise2, x, resolve, reject);
          } catch (error) {
            reject(error);
          }
        }, 0);
      } else if (this.status === PENDING) {
        this.onFulfilledCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onFulfilled(this.value);
              resolvePromise(promise2, x, resolve, reject);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
        
        this.onRejectedCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onRejected(this.reason);
              resolvePromise(promise2, x, resolve, reject);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
      }
    });
    
    return promise2;
  }
  
  catch(onRejected) {
    return this.then(null, onRejected);
  }
  
  finally(onFinally) {
    return this.then(
      value => MyPromise.resolve(onFinally()).then(() => value),
      reason => MyPromise.resolve(onFinally()).then(() => { throw reason; })
    );
  }
  
  static resolve(value) {
    if (value instanceof MyPromise) {
      return value;
    }
    return new MyPromise(resolve => resolve(value));
  }
  
  static reject(reason) {
    return new MyPromise((resolve, reject) => reject(reason));
  }
  
  static all(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      const results = [];
      let count = 0;
      
      if (promises.length === 0) {
        return resolve(results);
      }
      
      promises.forEach((promise, index) => {
        MyPromise.resolve(promise).then(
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
  }
  
  static race(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      promises.forEach(promise => {
        MyPromise.resolve(promise).then(
          value => resolve(value),
          reason => reject(reason)
        );
      });
    });
  }
}

// 处理then方法的返回值
function resolvePromise(promise2, x, resolve, reject) {
  if (promise2 === x) {
    return reject(new TypeError('Chaining cycle detected for promise'));
  }
  
  if (x instanceof MyPromise) {
    x.then(
      value => resolvePromise(promise2, value, resolve, reject),
      reason => reject(reason)
    );
  } else if (x !== null && (typeof x === 'object' || typeof x === 'function')) {
    let then;
    try {
      then = x.then;
    } catch (error) {
      return reject(error);
    }
    
    if (typeof then === 'function') {
      let called = false;
      try {
        then.call(
          x,
          value => {
            if (called) return;
            called = true;
            resolvePromise(promise2, value, resolve, reject);
          },
          reason => {
            if (called) return;
            called = true;
            reject(reason);
          }
        );
      } catch (error) {
        if (called) return;
        reject(error);
      }
    } else {
      resolve(x);
    }
  } else {
    resolve(x);
  }
}
```

## 答题思路

### 第一步：理解Promise核心

Promise是一个有状态的对象，有三种状态：pending、fulfilled、rejected。

### 第二步：实现构造函数

实现构造函数，初始化状态和回调队列，执行executor函数。

### 第三步：实现then方法

实现then方法，处理不同状态的执行逻辑，支持链式调用。

### 第四步：处理异步执行

使用setTimeout确保then的回调异步执行。

### 第五步：实现静态方法

实现resolve、reject、all、race等静态方法。

## 代码实现

### 基础版本

```javascript
// 基础Promise实现
const PENDING = 'pending';
const FULFILLED = 'fulfilled';
const REJECTED = 'rejected';

class Promise {
  constructor(executor) {
    this.status = PENDING;
    this.value = undefined;
    this.reason = undefined;
    
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.status = FULFILLED;
        this.value = value;
      }
    };
    
    const reject = (reason) => {
      if (this.status === PENDING) {
        this.status = REJECTED;
        this.reason = reason;
      }
    };
    
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }
  
  then(onFulfilled, onRejected) {
    if (this.status === FULFILLED) {
      onFulfilled(this.value);
    }
    
    if (this.status === REJECTED) {
      onRejected(this.reason);
    }
  }
}
```

### 支持异步的版本

```javascript
// 支持异步的Promise
class Promise {
  constructor(executor) {
    this.status = PENDING;
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];
    
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.status = FULFILLED;
        this.value = value;
        this.onFulfilledCallbacks.forEach(fn => fn());
      }
    };
    
    const reject = (reason) => {
      if (this.status === PENDING) {
        this.status = REJECTED;
        this.reason = reason;
        this.onRejectedCallbacks.forEach(fn => fn());
      }
    };
    
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }
  
  then(onFulfilled, onRejected) {
    if (this.status === FULFILLED) {
      setTimeout(() => onFulfilled(this.value), 0);
    }
    
    if (this.status === REJECTED) {
      setTimeout(() => onRejected(this.reason), 0);
    }
    
    if (this.status === PENDING) {
      this.onFulfilledCallbacks.push(() => {
        setTimeout(() => onFulfilled(this.value), 0);
      });
      
      this.onRejectedCallbacks.push(() => {
        setTimeout(() => onRejected(this.reason), 0);
      });
    }
  }
}
```

### 支持链式调用的版本

```javascript
// 支持链式调用的Promise
class Promise {
  constructor(executor) {
    this.status = PENDING;
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];
    
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.status = FULFILLED;
        this.value = value;
        this.onFulfilledCallbacks.forEach(fn => fn());
      }
    };
    
    const reject = (reason) => {
      if (this.status === PENDING) {
        this.status = REJECTED;
        this.reason = reason;
        this.onRejectedCallbacks.forEach(fn => fn());
      }
    };
    
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }
  
  then(onFulfilled, onRejected) {
    const promise2 = new Promise((resolve, reject) => {
      if (this.status === FULFILLED) {
        setTimeout(() => {
          try {
            const x = onFulfilled(this.value);
            resolve(x);
          } catch (error) {
            reject(error);
          }
        }, 0);
      }
      
      if (this.status === REJECTED) {
        setTimeout(() => {
          try {
            const x = onRejected(this.reason);
            resolve(x);
          } catch (error) {
            reject(error);
          }
        }, 0);
      }
      
      if (this.status === PENDING) {
        this.onFulfilledCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onFulfilled(this.value);
              resolve(x);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
        
        this.onRejectedCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onRejected(this.reason);
              resolve(x);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
      }
    });
    
    return promise2;
  }
}
```

### 完整版本（符合Promise/A+）

```javascript
// 完整的Promise实现
const PENDING = 'pending';
const FULFILLED = 'fulfilled';
const REJECTED = 'rejected';

class MyPromise {
  constructor(executor) {
    this.status = PENDING;
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];
    
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.status = FULFILLED;
        this.value = value;
        this.onFulfilledCallbacks.forEach(callback => {
          callback();
        });
      }
    };
    
    const reject = (reason) => {
      if (this.status === PENDING) {
        this.status = REJECTED;
        this.reason = reason;
        this.onRejectedCallbacks.forEach(callback => {
          callback();
        });
      }
    };
    
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }
  
  then(onFulfilled, onRejected) {
    // 参数可选
    onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : value => value;
    onRejected = typeof onRejected === 'function' ? onRejected : reason => { throw reason; };
    
    const promise2 = new MyPromise((resolve, reject) => {
      if (this.status === FULFILLED) {
        setTimeout(() => {
          try {
            const x = onFulfilled(this.value);
            resolvePromise(promise2, x, resolve, reject);
          } catch (error) {
            reject(error);
          }
        }, 0);
      }
      
      if (this.status === REJECTED) {
        setTimeout(() => {
          try {
            const x = onRejected(this.reason);
            resolvePromise(promise2, x, resolve, reject);
          } catch (error) {
            reject(error);
          }
        }, 0);
      }
      
      if (this.status === PENDING) {
        this.onFulfilledCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onFulfilled(this.value);
              resolvePromise(promise2, x, resolve, reject);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
        
        this.onRejectedCallbacks.push(() => {
          setTimeout(() => {
            try {
              const x = onRejected(this.reason);
              resolvePromise(promise2, x, resolve, reject);
            } catch (error) {
              reject(error);
            }
          }, 0);
        });
      }
    });
    
    return promise2;
  }
  
  catch(onRejected) {
    return this.then(null, onRejected);
  }
  
  finally(onFinally) {
    return this.then(
      value => MyPromise.resolve(onFinally()).then(() => value),
      reason => MyPromise.resolve(onFinally()).then(() => { throw reason; })
    );
  }
  
  static resolve(value) {
    if (value instanceof MyPromise) {
      return value;
    }
    return new MyPromise(resolve => resolve(value));
  }
  
  static reject(reason) {
    return new MyPromise((resolve, reject) => reject(reason));
  }
  
  static all(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      const results = [];
      let count = 0;
      
      if (promises.length === 0) {
        return resolve(results);
      }
      
      promises.forEach((promise, index) => {
        MyPromise.resolve(promise).then(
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
  }
  
  static race(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      promises.forEach(promise => {
        MyPromise.resolve(promise).then(
          value => resolve(value),
          reason => reject(reason)
        );
      });
    });
  }
  
  static allSettled(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      const results = [];
      let count = 0;
      
      if (promises.length === 0) {
        return resolve(results);
      }
      
      promises.forEach((promise, index) => {
        MyPromise.resolve(promise).then(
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
  }
  
  static any(promises) {
    return new MyPromise((resolve, reject) => {
      if (!Array.isArray(promises)) {
        return reject(new TypeError('Argument must be an array'));
      }
      
      const errors = [];
      let count = 0;
      
      if (promises.length === 0) {
        return reject(new AggregateError('All promises were rejected'));
      }
      
      promises.forEach((promise, index) => {
        MyPromise.resolve(promise).then(
          value => {
            resolve(value);
          },
          reason => {
            errors[index] = reason;
            count++;
            if (count === promises.length) {
              reject(new AggregateError(errors));
            }
          }
        );
      });
    });
  }
}

// 处理then方法的返回值
function resolvePromise(promise2, x, resolve, reject) {
  // 循环引用
  if (promise2 === x) {
    return reject(new TypeError('Chaining cycle detected for promise'));
  }
  
  // Promise对象
  if (x instanceof MyPromise) {
    x.then(
      value => resolvePromise(promise2, value, resolve, reject),
      reason => reject(reason)
    );
  } else if (x !== null && (typeof x === 'object' || typeof x === 'function')) {
    let then;
    try {
      then = x.then;
    } catch (error) {
      return reject(error);
    }
    
    if (typeof then === 'function') {
      let called = false;
      try {
        then.call(
          x,
          value => {
            if (called) return;
            called = true;
            resolvePromise(promise2, value, resolve, reject);
          },
          reason => {
            if (called) return;
            called = true;
            reject(reason);
          }
        );
      } catch (error) {
        if (called) return;
        reject(error);
      }
    } else {
      resolve(x);
    }
  } else {
    resolve(x);
  }
}
```

### 测试用例

```javascript
// 测试函数
function testPromise() {
  // 基础测试
  console.log('=== 基础测试 ===');
  const promise1 = new MyPromise((resolve, reject) => {
    resolve('success');
  });
  
  promise1.then(value => {
    console.log('基础测试 - 成功:', value);
  });
  
  const promise2 = new MyPromise((resolve, reject) => {
    reject('error');
  });
  
  promise2.catch(error => {
    console.log('基础测试 - 失败:', error);
  });
  
  // 异步测试
  console.log('=== 异步测试 ===');
  const promise3 = new MyPromise((resolve, reject) => {
    setTimeout(() => {
      resolve('async success');
    }, 100);
  });
  
  promise3.then(value => {
    console.log('异步测试:', value);
  });
  
  // 链式调用测试
  console.log('=== 链式调用测试 ===');
  new MyPromise(resolve => resolve(1))
    .then(value => {
      console.log('链式调用1:', value);
      return value + 1;
    })
    .then(value => {
      console.log('链式调用2:', value);
      return value + 1;
    })
    .then(value => {
      console.log('链式调用3:', value);
    });
  
  // 错误处理测试
  console.log('=== 错误处理测试 ===');
  new MyPromise((resolve, reject) => {
    throw new Error('throw error');
  }).catch(error => {
    console.log('错误处理:', error.message);
  });
  
  // Promise.all测试
  console.log('=== Promise.all测试 ===');
  MyPromise.all([
    MyPromise.resolve(1),
    MyPromise.resolve(2),
    MyPromise.resolve(3)
  ]).then(results => {
    console.log('Promise.all结果:', results);
  });
  
  // Promise.race测试
  console.log('=== Promise.race测试 ===');
  MyPromise.race([
    new MyPromise(resolve => setTimeout(() => resolve(1), 100)),
    new MyPromise(resolve => setTimeout(() => resolve(2), 50)),
    new MyPromise(resolve => setTimeout(() => resolve(3), 200))
  ]).then(result => {
    console.log('Promise.race结果:', result);
  });
  
  // finally测试
  console.log('=== finally测试 ===');
  new MyPromise(resolve => resolve('success'))
    .then(value => {
      console.log('then:', value);
      return value;
    })
    .finally(() => {
      console.log('finally执行');
    });
}

testPromise();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 10000;
  
  // 测试原生Promise
  console.time('原生Promise');
  for (let i = 0; i < iterations; i++) {
    new Promise(resolve => resolve(i)).then(value => value);
  }
  console.timeEnd('原生Promise');
  
  // 测试手写Promise
  console.time('手写Promise');
  for (let i = 0; i < iterations; i++) {
    new MyPromise(resolve => resolve(i)).then(value => value);
  }
  console.timeEnd('手写Promise');
}
```

## 扩展问题

### 追问1：Promise的优缺点？

优点：解决回调地狱、更好的错误处理、支持链式调用。缺点：一旦执行无法取消、错误需要通过回调捕获。

### 追问2：Promise如何实现链式调用？

then方法返回一个新的Promise，通过resolvePromise处理返回值。

### 追问3：Promise和async/await的关系？

async/await是Promise的语法糖，让异步代码看起来像同步代码。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 状态可逆 | Promise状态一旦改变不可逆 |
| 同步执行then | then必须异步执行 |
| 循环引用 | 需要检测then返回的Promise与当前Promise是否相同 |
| 错误吞噬 | 错误需要正确传递到后续catch |
| 参数类型 | 需要处理非Promise类型的参数 |

## 相关题目

- Promise.all实现
- Promise.race实现
- async/await原理
- 事件循环机制

## 适用场景

Promise常见于：

1. **异步操作**：网络请求、文件操作、定时器
2. **流程控制**：串行执行、并行执行
3. **错误处理**：统一处理异步错误
4. **数据流**：处理异步数据流
5. **框架底层**：Vue、React等框架的异步处理

## 注意事项

1. **状态不可逆**：Promise状态一旦改变就不能再变
2. **异步执行**：then的回调总是异步执行
3. **错误冒泡**：错误会一直传递到catch
4. **值穿透**：没有回调时值会穿透到下一个then
5. **循环引用**：需要检测和处理循环引用

## 总结

手写Promise的核心要点：

1. **状态管理**：正确管理三种状态的转换
2. **异步执行**：使用setTimeout确保异步执行
3. **链式调用**：实现then返回新Promise的机制
4. **错误处理**：正确处理和传递错误
5. **规范遵循**：符合Promise/A+规范要求

Promise是JavaScript异步编程的基石，掌握其实现原理有助于深入理解异步编程、事件循环等核心概念，是前端面试的必备知识点。

