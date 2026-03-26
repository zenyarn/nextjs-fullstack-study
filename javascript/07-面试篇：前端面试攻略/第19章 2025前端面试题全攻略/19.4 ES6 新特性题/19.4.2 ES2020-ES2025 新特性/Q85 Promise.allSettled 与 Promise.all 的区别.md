# Promise.allSettled 与 Promise.all 的区别

## 概述

Promise.all和Promise.allSettled都是ES6引入的用于处理多个Promise的方法，但它们的行为和适用场景有本质区别。Promise.all要求所有Promise都成功才会resolve，任何一个失败就会reject；而Promise.allSettled会等待所有Promise完成（无论成功或失败），并返回每个Promise的结果状态。理解它们的区别对于处理并发异步操作至关重要。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 行为差异 | all要求全部成功，settled等待全部完成 |
| 返回值格式 | all返回结果数组，settled返回状态对象数组 |
| 错误处理 | all快速失败，settled收集所有结果 |
| 使用场景 | all适用于全部必须成功，settled适用于独立任务 |
| 性能特点 | all可能提前结束，settled总是等待全部 |
| 兼容性 | all是ES6，settled是ES2020 |
| 替代方案 | 手动实现allSettled的方法 |

## 题目

请详细说明Promise.allSettled和Promise.all的区别和使用场景。

```javascript
// Promise.all示例
const promises1 = [
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
];
Promise.all(promises1).then(results => console.log(results)); // [1, 2, 3]

// Promise.allSettled示例
const promises2 = [
  Promise.resolve(1),
  Promise.reject('error'),
  Promise.resolve(3)
];
Promise.allSettled(promises2).then(results => console.log(results));
// [{status: 'fulfilled', value: 1}, {status: 'rejected', reason: 'error'}, {status: 'fulfilled', value: 3}]
```

## 标准答案

两者的核心区别：

1. **Promise.all**：
   - 所有Promise成功才resolve
   - 任何一个失败就立即reject
   - 返回成功结果的数组
   - 快速失败机制

2. **Promise.allSettled**：
   - 等待所有Promise完成（成功或失败）
   - 不会reject，总是resolve
   - 返回包含状态和结果的对象数组
   - 收集所有结果

## 答题思路

### 第一步：理解基本行为

掌握两者的基本行为差异。

### 第二步：分析返回值格式

了解返回值结构的不同。

### 第三步：对比错误处理

理解错误处理机制的区别。

### 第四步：分析使用场景

根据需求选择合适的方法。

### 第五步：实现替代方案

了解如何手动实现allSettled。

## 代码实现

### 基础行为对比

```javascript
// 1. Promise.all - 全部成功
const successPromises = [
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
];

Promise.all(successPromises)
  .then(results => {
    console.log('all成功:', results); // [1, 2, 3]
  })
  .catch(error => {
    console.log('all失败:', error);
  });

// 2. Promise.all - 有失败
const mixedPromises = [
  Promise.resolve(1),
  Promise.reject('error'),
  Promise.resolve(3)
];

Promise.all(mixedPromises)
  .then(results => {
    console.log('all成功:', results);
  })
  .catch(error => {
    console.log('all失败:', error); // 'error' (立即失败)
  });

// 3. Promise.allSettled - 全部成功
Promise.allSettled(successPromises)
  .then(results => {
    console.log('allSettled结果:', results);
    // [
    //   {status: 'fulfilled', value: 1},
    //   {status: 'fulfilled', value: 2},
    //   {status: 'fulfilled', value: 3}
    // ]
  });

// 4. Promise.allSettled - 有失败
Promise.allSettled(mixedPromises)
  .then(results => {
    console.log('allSettled混合结果:', results);
    // [
    //   {status: 'fulfilled', value: 1},
    //   {status: 'rejected', reason: 'error'},
    //   {status: 'fulfilled', value: 3}
    // ]
  });
```

### 实际应用场景

```javascript
// 1. Promise.all - 必须全部成功的场景
async function loadUserData(userId) {
  try {
    const [user, profile, permissions] = await Promise.all([
      fetch(`/api/users/${userId}`),
      fetch(`/api/users/${userId}/profile`),
      fetch(`/api/users/${userId}/permissions`)
    ]);
    
    return {
      user: await user.json(),
      profile: await profile.json(),
      permissions: await permissions.json()
    };
  } catch (error) {
    console.error('加载用户数据失败:', error);
    throw error;
  }
}

// 2. Promise.allSettled - 独立任务场景
async function checkServicesStatus(services) {
  const results = await Promise.allSettled(
    services.map(service => fetch(service.url))
  );
  
  return results.map((result, index) => ({
    service: services[index].name,
    status: result.status,
    data: result.status === 'fulfilled' ? 'online' : 'offline',
    error: result.status === 'rejected' ? result.reason.message : null
  }));
}

const services = [
  { name: 'API', url: '/api/health' },
  { name: 'Database', url: '/db/health' },
  { name: 'Cache', url: '/cache/health' }
];

checkServicesStatus(services).then(statuses => {
  console.log('服务状态:', statuses);
});

// 3. 图片加载场景
class ImageLoader {
  static loadAll(urls) {
    const promises = urls.map(url => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${url}`));
        img.src = url;
      });
    });
    
    return Promise.all(promises); // 必须全部加载成功
  }
  
  static loadAllWithStatus(urls) {
    const promises = urls.map(url => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${url}`));
        img.src = url;
      });
    });
    
    return Promise.allSettled(promises); // 获取每个图片的加载状态
  }
}

// 4. 批量数据处理
async function processDataBatch(items) {
  // 使用Promise.all - 必须全部处理成功
  const results = await Promise.all(
    items.map(item => processItem(item))
  );
  
  return results;
}

async function processDataBatchWithReport(items) {
  // 使用Promise.allSettled - 生成处理报告
  const results = await Promise.allSettled(
    items.map(item => processItem(item))
  );
  
  const successful = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
  
  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason);
  
  return {
    successful,
    failed,
    summary: {
      total: items.length,
      success: successful.length,
      failure: failed.length
    }
  };
}
```

### 手动实现Promise.allSettled

```javascript
// ES2020之前的实现方式
function promiseAllSettled(promises) {
  return Promise.all(
    promises.map(promise =>
      Promise.resolve(promise)
        .then(
          value => ({ status: 'fulfilled', value }),
          reason => ({ status: 'rejected', reason })
        )
    )
  );
}

// 使用自定义实现
const testPromises = [
  Promise.resolve(1),
  Promise.reject('error'),
  Promise.resolve(3)
];

promiseAllSettled(testPromises).then(results => {
  console.log('自定义实现结果:', results);
});

// 带进度回调的实现
function promiseAllSettledWithProgress(promises, onProgress) {
  let settled = 0;
  const total = promises.length;
  
  return Promise.all(
    promises.map((promise, index) =>
      Promise.resolve(promise)
        .then(
          value => {
            settled++;
            if (onProgress) onProgress(settled, total, index, 'fulfilled', value);
            return { status: 'fulfilled', value };
          },
          reason => {
            settled++;
            if (onProgress) onProgress(settled, total, index, 'rejected', reason);
            return { status: 'rejected', reason };
          }
        )
    )
  );
}

// 使用进度回调
promiseAllSettledWithProgress(
  testPromises,
  (settled, total, index, status, result) => {
    console.log(`进度: ${settled}/${total}, 索引${index}: ${status}`);
  }
).then(results => {
  console.log('全部完成:', results);
});
```

### 高级应用模式

```javascript
// 1. 带超时的Promise.all
function promiseAllWithTimeout(promises, timeout) {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('操作超时')), timeout);
  });
  
  return Promise.race([
    Promise.all(promises),
    timeoutPromise
  ]);
}

// 2. 带重试的Promise.allSettled
async function promiseAllSettledWithRetry(promises, maxRetries = 3) {
  const results = [];
  
  for (let promise of promises) {
    let retries = 0;
    let result = null;
    
    while (retries <= maxRetries) {
      try {
        result = await promise;
        result = { status: 'fulfilled', value: result };
        break;
      } catch (error) {
        if (retries === maxRetries) {
          result = { status: 'rejected', reason: error };
          break;
        }
        retries++;
        // 指数退避
        await new Promise(resolve => 
          setTimeout(resolve, Math.pow(2, retries) * 100)
        );
      }
    }
    
    results.push(result);
  }
  
  return results;
}

// 3. 分批处理
async function batchPromises(promises, batchSize = 5) {
  const results = [];
  
  for (let i = 0; i < promises.length; i += batchSize) {
    const batch = promises.slice(i, i + batchSize);
    const batchResults = await Promise.allSettled(batch);
    results.push(...batchResults);
  }
  
  return results;
}

// 4. 条件Promise.all
async function conditionalPromiseAll(promises, condition) {
  const filteredPromises = promises.filter(condition);
  return Promise.all(filteredPromises);
}

// 5. Promise.all的降级策略
async function promiseAllWithFallback(promises, fallbackValues) {
  try {
    return await Promise.all(promises);
  } catch (error) {
    console.warn('Promise.all失败，使用降级策略:', error);
    return fallbackValues;
  }
}

// 6. 结果分析工具
class PromiseResultAnalyzer {
  static analyze(results) {
    const fulfilled = results.filter(r => r.status === 'fulfilled');
    const rejected = results.filter(r => r.status === 'rejected');
    
    return {
      total: results.length,
      fulfilled: fulfilled.length,
      rejected: rejected.length,
      successRate: (fulfilled.length / results.length * 100).toFixed(2) + '%',
      errors: rejected.map(r => r.reason),
      values: fulfilled.map(r => r.value)
    };
  }
  
  static filterSuccessful(results) {
    return results
      .filter(r => r.status === 'fulfilled')
      .map(r => r.value);
  }
  
  static filterErrors(results) {
    return results
      .filter(r => r.status === 'rejected')
      .map(r => r.reason);
  }
}

// 使用分析工具
const testResults = [
  { status: 'fulfilled', value: 1 },
  { status: 'rejected', reason: 'error1' },
  { status: 'fulfilled', value: 2 },
  { status: 'rejected', reason: 'error2' }
];

const analysis = PromiseResultAnalyzer.analyze(testResults);
console.log('结果分析:', analysis);
```

### 性能和最佳实践

```javascript
// 1. 性能对比
function performanceComparison() {
  const promises = Array(1000).fill(0).map((_, i) => 
    Promise.resolve(i)
  );
  
  // Promise.all
  console.time('Promise.all');
  Promise.all(promises).then(() => {
    console.timeEnd('Promise.all');
  });
  
  // Promise.allSettled
  console.time('Promise.allSettled');
  Promise.allSettled(promises).then(() => {
    console.timeEnd('Promise.allSettled');
  });
}

// 2. 内存管理
function memoryEfficientBatch(promises, batchSize = 100) {
  return new Promise((resolve) => {
    const results = [];
    let index = 0;
    
    function processBatch() {
      const batch = promises.slice(index, index + batchSize);
      
      if (batch.length === 0) {
        resolve(results);
        return;
      }
      
      Promise.allSettled(batch).then(batchResults => {
        results.push(...batchResults);
        index += batchSize;
        
        // 使用setTimeout避免阻塞主线程
        setTimeout(processBatch, 0);
      });
    }
    
    processBatch();
  });
}

// 3. 错误聚合
class AggregatedError extends Error {
  constructor(errors) {
    super('多个Promise失败');
    this.name = 'AggregatedError';
    this.errors = errors;
  }
}

function promiseAllWithAggregatedError(promises) {
  return Promise.allSettled(promises).then(results => {
    const errors = results
      .filter(r => r.status === 'rejected')
      .map(r => r.reason);
    
    if (errors.length > 0) {
      throw new AggregatedError(errors);
    }
    
    return results.map(r => r.value);
  });
}

// 4. 取消支持
class CancellablePromise {
  constructor(promise, onCancel) {
    this.promise = promise;
    this.onCancel = onCancel;
    this.cancelled = false;
  }
  
  cancel() {
    this.cancelled = true;
    if (this.onCancel) {
      this.onCancel();
    }
  }
  
  static all(cancellablePromises) {
    return Promise.all(
      cancellablePromises.map(cp => cp.promise)
    );
  }
  
  static allSettled(cancellablePromises) {
    return Promise.allSettled(
      cancellablePromises.map(cp => cp.promise)
    );
  }
}
```

## 扩展问题

### 追问1：如何实现一个带超时的Promise.all？

使用Promise.race结合setTimeout实现超时控制。

### 追问2：Promise.allSettled在ES2020之前如何实现？

使用Promise.all包装每个Promise，将结果转换为统一格式。

### 追问3：什么时候应该使用Promise.race？

当只需要最快的结果时使用，如超时控制或竞态条件。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 混淆返回值格式 | all返回值数组，settled返回状态对象数组 |
| 忽略错误处理 | all需要catch，settled需要检查status |
| 滥用Promise.all | 不是所有场景都需要全部成功 |
| 忽略性能影响 | 大量Promise时考虑分批处理 |
| 忘记处理pending状态 | 确保所有Promise都会settled |

## 相关题目

- Promise原理
- 异步编程
- 错误处理
- 并发控制

## 适用场景

**Promise.all适用于**：
- 多个依赖的异步操作
- 必须全部成功的批量操作
- 需要快速失败的场景
- 资源加载（所有资源必须加载成功）

**Promise.allSettled适用于**：
- 独立的异步任务
- 需要全部结果的场景
- 错误报告和统计
- 容错性要求高的操作

## 注意事项

1. **错误处理**：all使用catch，settled检查每个结果
2. **性能考虑**：大量Promise时考虑分批处理
3. **内存使用**：allSettled会保存所有结果
4. **取消机制**：原生不支持，需要自己实现
5. **浏览器兼容**：allSettled是ES2020特性

## 总结

选择指南：

| 特性 | Promise.all | Promise.allSettled |
|------|------------|-------------------|
| 失败处理 | 快速失败 | 等待全部完成 |
| 返回格式 | 值数组 | 状态对象数组 |
| 使用场景 | 全部必须成功 | 独立任务处理 |
| 性能 | 可能提前结束 | 总是等待全部 |
| 错误信息 | 只有第一个错误 | 所有错误信息 |

根据实际需求选择合适的方法：需要全部成功时用Promise.all，需要知道每个结果时用Promise.allSettled。

