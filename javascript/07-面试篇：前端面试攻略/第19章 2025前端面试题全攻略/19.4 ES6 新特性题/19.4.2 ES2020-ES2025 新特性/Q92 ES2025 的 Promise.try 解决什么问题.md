# ES2025 的 `Promise.try()` 解决什么问题？

## 概述

Promise.try()是ES2025引入的新方法，用于统一处理同步和异步函数。它提供了一个简洁的方式来包装可能返回Promise或抛出同步异常的函数，确保结果总是一个Promise。这个方法解决了Promise.resolve().then()和new Promise()在处理同步异常时的不一致性，提供了更优雅的错误处理机制。

## 考察分析

| 考察点 | 说明 |
|-------|------|
| 统一接口 | 统一处理同步和异步函数 |
| 错误处理 | 同步异常转换为rejected Promise |
| 性能优化 | 避免不必要的微任务 |
| 链式调用 | 支持Promise链 |
| 与Promise.resolve区别 | 处理同步异常的方式不同 |
| 实际应用 | 包装第三方API、统一错误处理 |

## 题目

请详细说明Promise.try()的作用和解决的问题。

```javascript
// 传统方式的问题
function mightThrow() {
  if (Math.random() > 0.5) {
    throw new Error('同步错误');
  }
  return 'success';
}

// Promise.resolve()的问题
Promise.resolve().then(() => mightThrow())
  .catch(error => console.log('捕获:', error));
// 同步错误被异步捕获，增加了不必要的延迟

// Promise.try()的解决方案
Promise.try(mightThrow)
  .catch(error => console.log('捕获:', error));
// 同步错误立即被捕获
```

## 标准答案

Promise.try()的核心价值：

1. **统一处理**：
   - 同步函数和异步函数统一处理
   - 返回值总是Promise

2. **错误处理**：
   - 同步异常立即转换为rejected Promise
   - 避免不必要的微任务延迟

3. **语法简洁**：
   - 比Promise.resolve().then()更简洁
   - 比new Promise()更直观

4. **性能优势**：
   - 同步错误不经过事件循环
   - 减少不必要的异步开销

## 答题思路

### 第一步：理解现有问题

了解Promise.resolve().then()的问题。

### 第二步：掌握Promise.try()语法

学习Promise.try()的基本用法。

### 第三步：对比不同方案

对比Promise.try与其他方式的区别。

### 第四步：分析应用场景

了解实际使用场景。

### 第五步：性能和最佳实践

了解性能考虑和使用建议。

## 代码实现

### 基础用法

```javascript
// 1. 处理同步函数
function syncFunction(value) {
  if (value < 0) {
    throw new Error('值不能为负数');
  }
  return value * 2;
}

Promise.try(() => syncFunction(5))
  .then(result => console.log('结果:', result)) // 10
  .catch(error => console.log('错误:', error));

Promise.try(() => syncFunction(-1))
  .then(result => console.log('结果:', result))
  .catch(error => console.log('错误:', error)); // 值不能为负数

// 2. 处理异步函数
async function asyncFunction(value) {
  if (value > 100) {
    throw new Error('值太大');
  }
  await new Promise(resolve => setTimeout(resolve, 100));
  return value / 2;
}

Promise.try(() => asyncFunction(50))
  .then(result => console.log('异步结果:', result)) // 25
  .catch(error => console.log('异步错误:', error));

// 3. 处理可能同步或异步的函数
function maybeAsync(value) {
  if (value % 2 === 0) {
    return Promise.resolve(value * 2);
  } else {
    return value * 3;
  }
}

Promise.try(() => maybeAsync(4))
  .then(result => console.log('偶数结果:', result)); // 8

Promise.try(() => maybeAsync(5))
  .then(result => console.log('奇数结果:', result)); // 15

// 4. 带参数的函数
function processData(data, options = {}) {
  if (!data) {
    throw new Error('数据不能为空');
  }
  
  if (options.async) {
    return Promise.resolve(data.toUpperCase());
  }
  
  return data.toLowerCase();
}

Promise.try(() => processData('Hello', { async: true }))
  .then(result => console.log('处理结果:', result)); // HELLO

// 5. 错误处理对比
function testErrorHandling() {
  // Promise.resolve().then()方式
  console.log('--- Promise.resolve().then() ---');
  const start1 = performance.now();
  Promise.resolve().then(() => {
    throw new Error('同步错误');
  }).catch(error => {
    console.log('捕获错误:', error.message);
    console.log('延迟:', performance.now() - start1);
  });
  
  // Promise.try()方式
  console.log('--- Promise.try() ---');
  const start2 = performance.now();
  Promise.try(() => {
    throw new Error('同步错误');
  }).catch(error => {
    console.log('捕获错误:', error.message);
    console.log('延迟:', performance.now() - start2);
  });
}

testErrorHandling();
```

### 实际应用场景

```javascript
// 1. API调用包装
class APIClient {
  static async fetch(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP错误: ${response.status}`);
    }
    return response.json();
  }
  
  // 使用Promise.try包装
  static safeFetch(url, options) {
    return Promise.try(() => {
      if (!url) {
        throw new Error('URL不能为空');
      }
      return this.fetch(url, options);
    });
  }
}

// 使用示例
APIClient.safeFetch('/api/users')
  .then(data => console.log('用户数据:', data))
  .catch(error => console.log('请求失败:', error.message));

// 2. 数据验证和处理
class DataProcessor {
  static validate(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('数据必须是对象');
    }
    
    if (!data.id) {
      throw new Error('缺少ID字段');
    }
    
    return data;
  }
  
  static process(data) {
    return Promise.try(() => this.validate(data))
      .then(validated => {
        // 处理验证后的数据
        return { ...validated, processed: true, timestamp: Date.now() };
      });
  }
}

// 使用示例
DataProcessor.process({ id: 1, name: 'Alice' })
  .then(result => console.log('处理结果:', result))
  .catch(error => console.log('验证失败:', error.message));

// 3. 第三方库适配
class LibraryAdapter {
  static wrapLegacyFunction(fn) {
    return (...args) => {
      return Promise.try(() => fn(...args));
    };
  }
  
  static wrapAsyncFunction(fn) {
    return (...args) => {
      return Promise.try(() => fn(...args));
    };
  }
}

// 适配不同的第三方API
const legacyAPI = LibraryAdapter.wrapLegacyFunction((data) => {
  if (data.length > 100) {
    throw new Error('数据太大');
  }
  return data.slice(0, 10);
});

const modernAPI = LibraryAdapter.wrapAsyncFunction(async (data) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return data.map(item => ({ ...item, enhanced: true }));
});

// 4. 统一错误处理
class ErrorHandler {
  static handle(fn, context = 'Unknown') {
    return Promise.try(() => fn())
      .catch(error => {
        console.error(`[${context}] 错误:`, error.message);
        // 可以添加错误上报逻辑
        return { error: true, message: error.message, context };
      });
  }
  
  static async handleWithRetry(fn, maxRetries = 3, delay = 1000) {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await Promise.try(fn);
      } catch (error) {
        lastError = error;
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError;
  }
}

// 使用示例
const riskyOperation = () => {
  if (Math.random() > 0.7) {
    throw new Error('随机失败');
  }
  return '成功';
};

ErrorHandler.handle(riskyOperation, '测试操作')
  .then(result => console.log('结果:', result));

// 5. 中间件模式
class Middleware {
  constructor() {
    this.middlewares = [];
  }
  
  use(middleware) {
    this.middlewares.push(middleware);
  }
  
  execute(context) {
    const executeNext = (index) => {
      if (index >= this.middlewares.length) {
        return Promise.resolve(context);
      }
      
      const middleware = this.middlewares[index];
      return Promise.try(() => middleware(context, () => executeNext(index + 1)));
    };
    
    return executeNext(0);
  }
}

// 使用示例
const app = new Middleware();

app.use((ctx, next) => {
  console.log('中间件1');
  ctx.step1 = true;
  return next();
});

app.use((ctx, next) => {
  console.log('中间件2');
  if (ctx.step1) {
    ctx.step2 = true;
  }
  return next();
});

app.execute({}).then(ctx => console.log('最终结果:', ctx));
```

### 高级应用模式

```javascript
// 1. Promise.try装饰器
function tryCatch(decorator) {
  return function(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    
    descriptor.value = function(...args) {
      return Promise.try(() => originalMethod.apply(this, args))
        .catch(error => decorator.call(this, error, args));
    };
    
    return descriptor;
  };
}

class UserService {
  @tryCatch(function(error, args) {
    console.error('用户操作失败:', error.message);
    return { error: error.message, userId: args[0] };
  })
  async getUser(id) {
    if (!id) {
      throw new Error('用户ID不能为空');
    }
    // 模拟数据库查询
    return { id, name: `User${id}` };
  }
}

// 2. 条件执行
class ConditionalPromise {
  static tryIf(condition, fn) {
    return Promise.try(() => {
      if (condition()) {
        return fn();
      }
      return null;
    });
  }
  
  static tryOrElse(fn, fallback) {
    return Promise.try(fn)
      .catch(() => fallback());
  }
  
  static tryMap(items, mapper) {
    return Promise.all(
      items.map(item => Promise.try(() => mapper(item)))
    );
  }
}

// 使用示例
ConditionalPromise.tryIf(
  () => process.env.NODE_ENV === 'production',
  () => connectToProductionDB()
).then(connection => {
  if (connection) {
    console.log('已连接到生产数据库');
  }
});

// 3. 资源管理结合
class ResourceWithPromise {
  constructor(resource) {
    this.resource = resource;
  }
  
  async use(fn) {
    return Promise.try(async () => {
      const result = await fn(this.resource);
      return result;
    }).finally(() => {
      this.resource[Symbol.dispose]();
    });
  }
}

// 4. 批量操作
class BatchProcessor {
  static async processBatch(items, processor, options = {}) {
    const {
      batchSize = 10,
      stopOnError = true,
      concurrency = 1
    } = options;
    
    const results = [];
    const errors = [];
    
    for (let i = 0; i < items.length; i += batchSize) {
      const batch = items.slice(i, i + batchSize);
      
      const batchResults = await Promise.allSettled(
        batch.map(item => Promise.try(() => processor(item)))
      );
      
      for (const result of batchResults) {
        if (result.status === 'fulfilled') {
          results.push(result.value);
        } else {
          errors.push(result.reason);
          if (stopOnError) {
            throw new Error(`批量处理失败: ${errors.length}个错误`);
          }
        }
      }
    }
    
    return { results, errors };
  }
}

// 5. 类型安全的Promise.try
class TypedPromise {
  static try(fn) {
    return Promise.try(fn);
  }
  
  static map(promise, mapper) {
    return promise.then(mapper);
  }
  
  static flatMap(promise, mapper) {
    return promise.then(mapper);
  }
  
  static filter(promise, predicate) {
    return promise.then(value => predicate(value) ? value : undefined);
  }
}

// 使用示例
const userPromise = TypedPromise.try(() => ({ id: 1, name: 'Alice' }));
const userName = TypedPromise.map(userPromise, user => user.name);
```

### 对比其他方案

```javascript
// 1. 与Promise.resolve().then()对比
function compareApproaches() {
  const syncError = () => {
    throw new Error('同步错误');
  };
  
  const asyncError = async () => {
    throw new Error('异步错误');
  };
  
  console.log('--- Promise.resolve().then() 同步错误 ---');
  const start1 = performance.now();
  Promise.resolve().then(syncError)
    .catch(error => {
      console.log('捕获:', error.message);
      console.log('耗时:', performance.now() - start1);
    });
  
  console.log('--- Promise.try() 同步错误 ---');
  const start2 = performance.now();
  Promise.try(syncError)
    .catch(error => {
      console.log('捕获:', error.message);
      console.log('耗时:', performance.now() - start2);
    });
  
  console.log('--- Promise.resolve().then() 异步错误 ---');
  const start3 = performance.now();
  Promise.resolve().then(asyncError)
    .catch(error => {
      console.log('捕获:', error.message);
      console.log('耗时:', performance.now() - start3);
    });
  
  console.log('--- Promise.try() 异步错误 ---');
  const start4 = performance.now();
  Promise.try(asyncError)
    .catch(error => {
      console.log('捕获:', error.message);
      console.log('耗时:', performance.now() - start4);
    });
}

// 2. 与new Promise()对比
function newPromiseApproach(fn) {
  return new Promise((resolve, reject) => {
    try {
      const result = fn();
      if (result && typeof result.then === 'function') {
        result.then(resolve).catch(reject);
      } else {
        resolve(result);
      }
    } catch (error) {
      reject(error);
    }
  });
}

// 测试对比
const testFn = () => Math.random() > 0.5 ? 'success' : Promise.reject('fail');

console.log('--- new Promise方式 ---');
newPromiseApproach(testFn)
  .then(result => console.log('结果:', result))
  .catch(error => console.log('错误:', error));

console.log('--- Promise.try方式 ---');
Promise.try(testFn)
  .then(result => console.log('结果:', result))
  .catch(error => console.log('错误:', error));

// 3. 手动实现Promise.try
if (!Promise.try) {
  Promise.try = function(fn) {
    return new Promise((resolve, reject) => {
      try {
        const result = fn();
        if (result && typeof result.then === 'function') {
          result.then(resolve).catch(reject);
        } else {
          resolve(result);
        }
      } catch (error) {
        reject(error);
      }
    });
  };
}

// 4. 性能测试
function performanceTest() {
  const iterations = 100000;
  const syncFn = () => 'result';
  const asyncFn = () => Promise.resolve('result');
  
  // 测试同步函数
  console.time('Promise.try 同步');
  for (let i = 0; i < iterations; i++) {
    Promise.try(syncFn);
  }
  console.timeEnd('Promise.try 同步');
  
  console.time('Promise.resolve.then 同步');
  for (let i = 0; i < iterations; i++) {
    Promise.resolve().then(syncFn);
  }
  console.timeEnd('Promise.resolve.then 同步');
  
  // 测试异步函数
  console.time('Promise.try 异步');
  for (let i = 0; i < iterations; i++) {
    Promise.try(asyncFn);
  }
  console.timeEnd('Promise.try 异步');
}
```

## 扩展问题

### 追问1：Promise.try()和Promise.resolve()的主要区别？

Promise.try()立即捕获同步错误，Promise.resolve()将同步错误转换为异步。

### 追问2：什么时候应该使用Promise.try()？

需要统一处理同步和异步函数时，特别是包装第三方API。

### 追问3：Promise.try()的性能优势？

同步错误不经过事件循环，减少微任务开销。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 混淆Promise.try和Promise.resolve | 理解错误处理的差异 |
| 忽略返回值检查 | Promise.try总是返回Promise |
| 过度使用 | 简单场景可能不需要 |
| 忽略polyfill | 旧环境需要polyfill |
| 错误的参数传递 | 传入函数而不是函数结果 |

## 相关题目

- ES2025新特性
- Promise原理
- 异步编程
- 错误处理

## 适用场景

Promise.try()适用于：

1. **API包装**：统一包装第三方API
2. **错误处理**：统一错误处理机制
3. **中间件**：异步中间件实现
4. **函数组合**：组合同步和异步函数
5. **库开发**：提供统一的Promise接口

## 注意事项

1. **浏览器兼容**：ES2025特性，需要polyfill
2. **性能考虑**：简单同步操作可能不需要
3. **错误处理**：确保错误被正确捕获
4. **类型检查**：TypeScript支持
5. **调试友好**：保持调用栈信息

## 总结

Promise.try()的价值：

1. **统一接口**：同步异步统一处理
2. **错误处理**：立即捕获同步错误
3. **性能优化**：减少不必要的微任务
4. **代码简洁**：比其他方案更简洁
5. **标准化**：提供标准的解决方案

Promise.try()是JavaScript异步编程的重要改进，解决了长期存在的统一处理问题，让异步代码更加可靠和一致。

