# Promise 方法速查

## 概述

Promise是JavaScript中处理异步操作的核心机制，提供了优雅的异步编程解决方案。Promise对象代表了一个异步操作的最终完成或失败，以及其结果值。ES6引入了Promise，后续版本不断添加新的方法，使得异步编程更加便捷和强大。

## 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `Promise.all()` | 全部成功 | ES2015 |
| `Promise.race()` | 最快返回 | ES2015 |
| `Promise.allSettled()` | 全部完成 | ES2020 |
| `Promise.any()` | 任一成功 | ES2021 |
| `Promise.withResolvers()` | 外部控制 | ES2024 |
| `Promise.try()` | 统一处理 | ES2025 ⭐ |
| `Promise.resolve()` | 创建成功的Promise | ES2015 |
| `Promise.reject()` | 创建失败的Promise | ES2015 |
| `then()` | 添加成功/失败回调 | ES2015 |
| `catch()` | 添加失败回调 | ES2015 |
| `finally()` | 添加完成回调 | ES2018 |
| `constructor()` | 创建Promise | ES2015 |

## 详细说明

### Promise 基础方法

```javascript
// Promise.resolve() - 创建成功的Promise
const resolved = Promise.resolve('Success');
resolved.then(value => console.log(value)); // 'Success'

// 传入Promise会原样返回
const promise = new Promise(resolve => resolve('Hello'));
const samePromise = Promise.resolve(promise);
console.log(samePromise === promise); // true

// thenable对象会被转换为Promise
const thenable = {
  then: (resolve) => resolve('Thenable')
};
Promise.resolve(thenable).then(console.log); // 'Thenable'

// Promise.reject() - 创建失败的Promise
const rejected = Promise.reject('Error');
rejected.catch(error => console.log(error)); // 'Error'

// constructor - 创建Promise
const promise = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    if (Math.random() > 0.5) {
      resolve('Success');
    } else {
      reject('Error');
    }
  }, 1000);
});

promise
  .then(value => console.log(value))
  .catch(error => console.log(error));
```

### Promise 链式调用

```javascript
// then() - 添加成功/失败回调
const promise = new Promise(resolve => resolve(1));

promise
  .then(value => {
    console.log(value); // 1
    return value * 2;
  })
  .then(value => {
    console.log(value); // 2
    return value * 3;
  })
  .then(value => {
    console.log(value); // 6
  });

// then() 可以接收两个参数
promise.then(
  value => console.log('Success:', value),
  error => console.log('Error:', error)
);

// catch() - 添加失败回调（语法糖）
promise
  .then(value => value * 2)
  .then(value => {
    throw new Error('Something went wrong');
  })
  .catch(error => {
    console.log('Caught:', error.message);
  });

// finally() - 无论成功失败都会执行
promise
  .then(value => value * 2)
  .catch(error => console.log('Error'))
  .finally(() => {
    console.log('Cleanup');
  });

// 实际应用：文件操作
function readFile(filename) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (filename) {
        resolve(`Content of ${filename}`);
      } else {
        reject(new Error('Filename required'));
      }
    }, 1000);
  });
}

readFile('data.txt')
  .then(content => {
    console.log(content);
    return content.toUpperCase();
  })
  .then(upperContent => {
    console.log(upperContent);
  })
  .catch(error => {
    console.error('Error:', error.message);
  })
  .finally(() => {
    console.log('File operation complete');
  });
```

### Promise.all()

Promise.all()接收一个Promise数组，当所有Promise都成功时返回结果数组，任一失败则立即失败。

```javascript
// 基本用法
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(values => {
    console.log(values); // [1, 2, 3]
  });

// 异步操作
const fetchUser = () => Promise.resolve({ id: 1, name: 'John' });
const fetchPosts = () => Promise.resolve(['Post 1', 'Post 2']);
const fetchComments = () => Promise.resolve(['Comment 1', 'Comment 2']);

Promise.all([fetchUser(), fetchPosts(), fetchComments()])
  .then(([user, posts, comments]) => {
    console.log('User:', user);
    console.log('Posts:', posts);
    console.log('Comments:', comments);
  });

// 处理失败
const success = Promise.resolve('Success');
const failure = Promise.reject('Failure');

Promise.all([success, failure])
  .then(values => console.log(values))
  .catch(error => console.log('Error:', error)); // 'Error: Failure'

// 实际应用：并行请求
async function loadDashboard() {
  try {
    const [userData, notifications, messages] = await Promise.all([
      fetch('/api/user'),
      fetch('/api/notifications'),
      fetch('/api/messages')
    ].map(url => fetch(url).then(r => r.json())));
    
    return {
      user: userData,
      notifications,
      messages
    };
  } catch (error) {
    console.error('Failed to load dashboard:', error);
    throw error;
  }
}

// 带超处理的Promise.all
function promiseAllWithTimeout(promises, timeout = 5000) {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout')), timeout);
  });
  
  return Promise.race([
    Promise.all(promises),
    timeoutPromise
  ]);
}
```

### Promise.race()

Promise.race()接收一个Promise数组，返回最先完成（成功或失败）的Promise结果。

```javascript
// 基本用法
const promise1 = new Promise(resolve => 
  setTimeout(() => resolve('First'), 100)
);
const promise2 = new Promise(resolve => 
  setTimeout(() => resolve('Second'), 200)
);

Promise.race([promise1, promise2])
  .then(value => console.log(value)); // 'First'

// 失败的情况
const success = new Promise(resolve => 
  setTimeout(() => resolve('Success'), 200)
);
const failure = new Promise((_, reject) => 
  setTimeout(() => reject('Failure'), 100)
);

Promise.race([success, failure])
  .then(value => console.log(value))
  .catch(error => console.log(error)); // 'Failure'

// 实际应用：超时控制
function fetchWithTimeout(url, timeout = 5000) {
  const fetchPromise = fetch(url);
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Request timeout')), timeout);
  });
  
  return Promise.race([fetchPromise, timeoutPromise]);
}

// 使用示例
fetchWithTimeout('/api/data')
  .then(response => response.json())
  .catch(error => {
    if (error.message === 'Request timeout') {
      console.log('请求超时，使用缓存数据');
    }
  });

// 多个数据源竞争
function fetchFromMultipleSources(sources) {
  const promises = sources.map(source => 
    fetch(source).catch(() => null)
  );
  
  return Promise.race(promises);
}

const sources = [
  'https://api1.example.com/data',
  'https://api2.example.com/data',
  'https://api3.example.com/data'
];

fetchFromMultipleSources(sources)
  .then(response => {
    if (response) {
      console.log('Got data from fastest source');
    }
  });
```

### Promise.allSettled()

Promise.allSettled()接收一个Promise数组，等待所有Promise完成（无论成功或失败），返回包含状态和结果的数组。

```javascript
// 基本用法
const promises = [
  Promise.resolve(1),
  Promise.reject('Error'),
  Promise.resolve(3)
];

Promise.allSettled(promises)
  .then(results => {
    console.log(results);
    // [
    //   { status: 'fulfilled', value: 1 },
    //   { status: 'rejected', reason: 'Error' },
    //   { status: 'fulfilled', value: 3 }
    // ]
  });

// 分离成功和失败的结果
function separateResults(results) {
  const fulfilled = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
  
  const rejected = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);
  
  return { fulfilled, rejected };
}

Promise.allSettled(promises)
  .then(separateResults)
  .then(({ fulfilled, rejected }) => {
    console.log('Success:', fulfilled); // [1, 3]
    console.log('Failed:', rejected); // ['Error']
  });

// 实际应用：批量操作
async function uploadFiles(files) {
  const uploadPromises = files.map(file => 
    uploadFile(file).catch(error => ({ error, file }))
  );
  
  const results = await Promise.allSettled(uploadPromises);
  
  const successful = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
  
  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);
  
  return {
    uploaded: successful,
    failed: failed
  };
}

// 验证多个条件
async function validateAll(validators, data) {
  const promises = validators.map(validator => {
    try {
      const result = validator(data);
      return Promise.resolve(result);
    } catch (error) {
      return Promise.reject(error);
    }
  });
  
  const results = await Promise.allSettled(promises);
  
  const errors = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
```

### Promise.any()

Promise.any()接收一个Promise数组，返回第一个成功的Promise，如果全部失败则返回AggregateError。

```javascript
// 基本用法
const promises = [
  Promise.reject('Error 1'),
  Promise.reject('Error 2'),
  Promise.resolve('Success')
];

Promise.any(promises)
  .then(value => console.log(value)) // 'Success'
  .catch(error => console.log(error));

// 全部失败的情况
const failures = [
  Promise.reject('Error 1'),
  Promise.reject('Error 2'),
  Promise.reject('Error 3')
];

Promise.any(failures)
  .catch(error => {
    console.log(error instanceof AggregateError); // true
    console.log(error.errors); // ['Error 1', 'Error 2', 'Error 3']
  });

// 实际应用：尝试多个数据源
async function fetchFromAnySource(sources) {
  const promises = sources.map(source => 
    fetch(source)
      .then(response => {
        if (!response.ok) throw new Error('Not ok');
        return response.json();
      })
  );
  
  try {
    const data = await Promise.any(promises);
    return data;
  } catch (error) {
    console.error('All sources failed:', error.errors);
    throw error;
  }
}

// 使用示例
const dataSources = [
  'https://primary-api.com/data',
  'https://backup-api.com/data',
  'https://cache-api.com/data'
];

fetchFromAnySource(dataSources)
  .then(data => console.log('Got data:', data))
  .catch(() => console.log('All sources unavailable'));

// 快速失败检测
async function quickCheck(checks) {
  const promises = checks.map(check => 
    check().then(result => ({ result, passed: true }))
  );
  
  try {
    const { result } = await Promise.any(promises);
    return result;
  } catch (error) {
    throw new Error('All checks failed');
  }
}
```

### Promise.withResolvers()

Promise.withResolvers()创建一个Promise和对应的resolve、reject函数，可以在外部控制Promise的状态。

```javascript
// 基本用法
const { promise, resolve, reject } = Promise.withResolvers();

// 在其他地方控制Promise
setTimeout(() => {
  resolve('Resolved after 1 second');
}, 1000);

promise.then(console.log); // 'Resolved after 1 second'

// 实际应用：事件驱动
function createEventPromise(event, target = document) {
  const { promise, resolve, reject } = Promise.withResolvers();
  
  target.addEventListener(event, resolve, { once: true });
  
  // 可选：添加超时
  const timeout = setTimeout(() => {
    reject(new Error(`Event ${event} timeout`));
    target.removeEventListener(event, resolve);
  }, 5000);
  
  promise.finally(() => clearTimeout(timeout));
  
  return promise;
}

// 使用示例
createEventPromise('click')
  .then(event => {
    console.log('Clicked at:', event.clientX, event.clientY);
  });

// 可取消的操作
function createCancellableOperation() {
  const { promise, resolve, reject } = Promise.withResolvers();
  let cancelled = false;
  
  const operation = {
    promise,
    cancel: () => {
      if (!cancelled) {
        cancelled = true;
        reject(new Error('Operation cancelled'));
      }
    },
    isCancelled: () => cancelled
  };
  
  // 模拟异步操作
  setTimeout(() => {
    if (!cancelled) {
      resolve('Operation complete');
    }
  }, 2000);
  
  return operation;
}

const op = createCancellableOperation();
op.promise.then(console.log).catch(console.error);

// 取消操作
// setTimeout(() => op.cancel(), 1000);

// 流式数据处理
function createStreamProcessor() {
  const { promise, resolve, reject } = Promise.withResolvers();
  const chunks = [];
  
  return {
    promise,
    addChunk: (chunk) => {
      chunks.push(chunk);
    },
    finish: () => {
      resolve(chunks);
    },
    error: (error) => {
      reject(error);
    }
  };
}

const processor = createStreamProcessor();

processor.addChunk('Chunk 1');
processor.addChunk('Chunk 2');
processor.addChunk('Chunk 3');

processor.finish();
processor.promise.then(chunks => console.log(chunks));
```

### Promise.try()

Promise.try()统一处理同步和异步函数，捕获同步抛出的错误。

```javascript
// 基本用法
function syncFunction() {
  return 'Sync result';
}

function asyncFunction() {
  return Promise.resolve('Async result');
}

function throwingFunction() {
  throw new Error('Sync error');
}

Promise.try(syncFunction).then(console.log); // 'Sync result'
Promise.try(asyncFunction).then(console.log); // 'Async result'
Promise.try(throwingFunction).catch(console.error); // 'Sync error'

// 与Promise.resolve().then()的区别
Promise.resolve().then(() => throwingFunction())
  .catch(console.error); // 'UnhandledPromiseRejectionWarning'

Promise.try(() => throwingFunction())
  .catch(console.error); // 正确捕获错误

// 实际应用：统一处理函数
function safeExecute(fn, ...args) {
  return Promise.try(() => fn(...args));
}

// 可以处理任何函数
const functions = [
  () => 'Sync',
  () => Promise.resolve('Async'),
  () => { throw new Error('Error'); }
];

functions.forEach(fn => {
  safeExecute(fn)
    .then(result => console.log('Success:', result))
    .catch(error => console.log('Error:', error.message));
});

// 中间件实现
function createMiddleware(handler) {
  return (req, res) => {
    Promise.try(() => handler(req, res))
      .catch(error => {
        res.status(500).json({ error: error.message });
      });
  };
}

const middleware = createMiddleware(async (req, res) => {
  // 可能抛出同步错误的代码
  const user = getUser(req.headers.authorization);
  
  // 异步操作
  const data = await fetchData(user.id);
  
  res.json(data);
});

// 错误边界
class ErrorBoundary {
  constructor() {
    this.handlers = [];
  }
  
  addHandler(handler) {
    this.handlers.push(handler);
  }
  
  execute(fn) {
    return Promise.try(fn).catch(error => {
      this.handlers.forEach(handler => handler(error));
      throw error;
    });
  }
}

const boundary = new ErrorBoundary();
boundary.addHandler(error => console.error('Caught:', error));

boundary.execute(() => {
  // 可能出错的代码
});
```

## 实际应用示例

### 串行和并行执行

```javascript
// 串行执行
async function series(tasks) {
  const results = [];
  
  for (const task of tasks) {
    const result = await task();
    results.push(result);
  }
  
  return results;
}

// 并行执行
async function parallel(tasks) {
  return Promise.all(tasks.map(task => task()));
}

// 限制并发数
async function limitConcurrency(tasks, limit = 3) {
  const results = [];
  const executing = [];
  
  for (const task of tasks) {
    const promise = task().then(result => {
      results.push(result);
      executing.splice(executing.indexOf(promise), 1);
    });
    
    executing.push(promise);
    
    if (executing.length >= limit) {
      await Promise.race(executing);
    }
  }
  
  await Promise.all(executing);
  return results;
}

// 使用示例
const tasks = [
  () => delay(1000).then(() => 'Task 1'),
  () => delay(2000).then(() => 'Task 2'),
  () => delay(1500).then(() => 'Task 3'),
  () => delay(800).then(() => 'Task 4'),
  () => delay(1200).then(() => 'Task 5')
];

series(tasks).then(console.log);
parallel(tasks).then(console.log);
limitConcurrency(tasks, 2).then(console.log);

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### 重试机制

```javascript
// 带重试的Promise
function retry(fn, maxAttempts = 3, delay = 1000) {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    
    const attempt = () => {
      attempts++;
      
      Promise.resolve()
        .then(() => fn())
        .then(resolve)
        .catch(error => {
          if (attempts >= maxAttempts) {
            reject(error);
          } else {
            setTimeout(attempt, delay * attempts);
          }
        });
    };
    
    attempt();
  });
}

// 指数退避重试
function exponentialBackoff(fn, maxAttempts = 3) {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    
    const attempt = () => {
      attempts++;
      
      Promise.resolve()
        .then(() => fn())
        .then(resolve)
        .catch(error => {
          if (attempts >= maxAttempts) {
            reject(error);
          } else {
            const delay = Math.pow(2, attempts) * 1000;
            setTimeout(attempt, delay);
          }
        });
    };
    
    attempt();
  });
}

// 使用示例
async function unstableOperation() {
  if (Math.random() > 0.7) {
    return 'Success';
  }
  throw new Error('Failed');
}

retry(unstableOperation)
  .then(console.log)
  .catch(console.error);

exponentialBackoff(unstableOperation)
  .then(console.log)
  .catch(console.error);
```

### 缓存机制

```javascript
// Promise缓存
class PromiseCache {
  constructor() {
    this.cache = new Map();
  }
  
  get(key, factory) {
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }
    
    const promise = Promise.resolve()
      .then(() => factory())
      .then(result => {
        this.cache.set(key, Promise.resolve(result));
        return result;
      })
      .catch(error => {
        this.cache.delete(key);
        throw error;
      });
    
    this.cache.set(key, promise);
    return promise;
  }
  
  clear() {
    this.cache.clear();
  }
  
  delete(key) {
    return this.cache.delete(key);
  }
}

// 使用示例
const cache = new PromiseCache();

function fetchUser(id) {
  return cache.get(`user:${id}`, () => {
    return fetch(`/api/users/${id}`).then(r => r.json());
  });
}

// 第一次请求
fetchUser(1).then(user => console.log(user));

// 第二次请求使用缓存
fetchUser(1).then(user => console.log(user));
```

### 超时控制

```javascript
// 带超时的Promise
function withTimeout(promise, timeout) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Timeout')), timeout);
    })
  ]);
}

// 可取消的Promise
function cancellable(promise) {
  let isCancelled = false;
  
  const wrappedPromise = new Promise((resolve, reject) => {
    promise
      .then(value => {
        if (isCancelled) {
          reject(new Error('Cancelled'));
        } else {
          resolve(value);
        }
      })
      .catch(error => {
        if (isCancelled) {
          reject(new Error('Cancelled'));
        } else {
          reject(error);
        }
      });
  });
  
  wrappedPromise.cancel = () => {
    isCancelled = true;
  };
  
  return wrappedPromise;
}

// 使用示例
const request = fetch('/api/data');
const timeoutRequest = withTimeout(request, 5000);

timeoutRequest
  .then(response => console.log('Success'))
  .catch(error => {
    if (error.message === 'Timeout') {
      console.log('Request timed out');
    }
  });

const cancellableRequest = cancellable(fetch('/api/data'));
cancellableRequest
  .then(response => console.log('Success'))
  .catch(error => console.log(error));

// 取消请求
// cancellableRequest.cancel();
```

## 常见问题

### 问题1：如何避免回调地狱？

使用Promise的链式调用或async/await语法。

### 问题2：Promise.all和Promise.allSettled的区别？

Promise.all在任一失败时立即失败，allSettled等待所有完成。

### 问题3：如何处理未捕获的Promise错误？

使用catch()或在全局添加unhandledrejection事件监听。

### 问题4：Promise和async/await的关系？

async/await是Promise的语法糖，让异步代码看起来像同步。

### 问题5：如何实现Promise的重试机制？

使用递归或循环，在catch中重新执行Promise。

## 适用场景

Promise方法适用于：

1. **异步操作**：网络请求、文件操作、定时器
2. **流程控制**：串行、并行、条件执行
3. **错误处理**：统一错误处理机制
4. **资源管理**：超时控制、取消操作
5. **状态管理**：异步状态更新和同步

## 注意事项

1. **错误处理**：始终添加catch或try/catch处理错误
2. **内存泄漏**：避免创建永不解决的Promise
3. **性能考虑**：避免创建过多的Promise链
4. **兼容性**：新方法可能需要polyfill
5. **调试**：Promise错误堆栈可能不够清晰

## 总结

Promise方法提供了强大的异步编程能力：

1. **基础方法**：resolve、reject、then、catch、finally
2. **组合方法**：all、race、allSettled、any
3. **控制方法**：withResolvers、try
4. **实用模式**：重试、缓存、超时、取消
5. **最佳实践**：错误处理、性能优化、代码组织

掌握Promise方法是现代JavaScript开发的必备技能，能够帮助开发者优雅地处理各种异步场景。

