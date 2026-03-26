# 手写 Promise 并发控制器

## 概述

Promise并发控制器是一种限制同时执行的Promise数量的工具，用于管理大量异步任务的并发执行。它可以控制并发数量，避免同时发起过多请求导致资源耗尽或性能问题。这是实际项目中的重要工具，手写并发控制器是面试中的高频题，主要考察对队列管理、任务调度、资源控制等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 并发限制 | 控制同时执行的Promise数量 |
| 队列管理 | 管理等待执行的任务队列 |
| 任务调度 | 调度任务的执行时机 |
| 资源释放 | 任务完成后释放并发槽位 |
| 结果收集 | 收集并返回所有任务结果 |

## 题目

手写一个Promise并发控制器，支持限制并发数量、动态添加任务、获取执行状态等功能。

```javascript
// 使用示例
const urls = [
  'https://api.example.com/1',
  'https://api.example.com/2',
  'https://api.example.com/3',
  // ... 更多URL
];

const concurrency = 3;
const pool = new PromisePool(concurrency);

// 添加任务
urls.forEach(url => {
  pool.add(() => fetch(url));
});

// 等待所有任务完成
pool.run().then(results => {
  console.log(results);
});
```

## 标准答案

```javascript
class PromisePool {
  constructor(maxConcurrency = 3) {
    this.maxConcurrency = maxConcurrency;
    this.runningCount = 0;
    this.taskQueue = [];
    this.results = [];
  }
  
  add(promiseCreator) {
    this.taskQueue.push(promiseCreator);
  }
  
  run() {
    return new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        this._next();
      }
    });
  }
  
  _next() {
    if (this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
      if (this.runningCount === 0 && this.taskQueue.length === 0) {
        this.resolve(this.results);
      }
      return;
    }
    
    this.runningCount++;
    const task = this.taskQueue.shift();
    
    Promise.resolve(task()).then(
      result => {
        this.results.push(result);
        this.runningCount--;
        this._next();
      },
      error => {
        this.results.push({ error });
        this.runningCount--;
        this._next();
      }
    );
  }
}
```

## 答题思路

### 第一步：理解并发控制原理

通过计数器跟踪正在执行的任务数量，达到上限时将任务加入队列等待。

### 第二步：设计数据结构

使用队列管理待执行任务，使用计数器跟踪执行状态。

### 第三步：实现任务调度

任务完成时从队列中取出下一个任务执行。

### 第四步：处理结果收集

收集所有任务的执行结果，包括成功和失败。

### 第五步：支持动态操作

支持动态添加任务、获取状态等高级功能。

## 代码实现

### 基础版本

```javascript
// 基础Promise并发控制器
class PromisePool {
  constructor(maxConcurrency = 3) {
    this.maxConcurrency = maxConcurrency;
    this.runningCount = 0;
    this.taskQueue = [];
  }
  
  add(promiseCreator) {
    this.taskQueue.push(promiseCreator);
  }
  
  run() {
    return new Promise((resolve, reject) => {
      const results = [];
      
      const next = () => {
        if (this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
          if (this.runningCount === 0 && this.taskQueue.length === 0) {
            resolve(results);
          }
          return;
        }
        
        this.runningCount++;
        const task = this.taskQueue.shift();
        
        Promise.resolve(task()).then(
          result => {
            results.push(result);
            this.runningCount--;
            next();
          },
          error => {
            results.push({ error });
            this.runningCount--;
            next();
          }
        );
      };
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        next();
      }
    });
  }
}
```

### 带优先级的版本

```javascript
// 带优先级的Promise并发控制器
class PriorityPromisePool {
  constructor(maxConcurrency = 3) {
    this.maxConcurrency = maxConcurrency;
    this.runningCount = 0;
    this.taskQueue = [];
  }
  
  add(promiseCreator, priority = 0) {
    this.taskQueue.push({ promiseCreator, priority });
    // 按优先级排序（数字越大优先级越高）
    this.taskQueue.sort((a, b) => b.priority - a.priority);
  }
  
  run() {
    return new Promise((resolve, reject) => {
      const results = [];
      
      const next = () => {
        if (this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
          if (this.runningCount === 0 && this.taskQueue.length === 0) {
            resolve(results);
          }
          return;
        }
        
        this.runningCount++;
        const { promiseCreator } = this.taskQueue.shift();
        
        Promise.resolve(promiseCreator()).then(
          result => {
            results.push(result);
            this.runningCount--;
            next();
          },
          error => {
            results.push({ error });
            this.runningCount--;
            next();
          }
        );
      };
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        next();
      }
    });
  }
}
```

### 支持暂停和恢复的版本

```javascript
// 支持暂停和恢复的Promise并发控制器
class PausablePromisePool {
  constructor(maxConcurrency = 3) {
    this.maxConcurrency = maxConcurrency;
    this.runningCount = 0;
    this.taskQueue = [];
    this.results = [];
    this.paused = false;
    this.resolve = null;
    this.reject = null;
  }
  
  add(promiseCreator) {
    this.taskQueue.push(promiseCreator);
  }
  
  pause() {
    this.paused = true;
  }
  
  resume() {
    this.paused = false;
    this._next();
  }
  
  run() {
    return new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        this._next();
      }
    });
  }
  
  _next() {
    if (this.paused || this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
      if (this.runningCount === 0 && this.taskQueue.length === 0) {
        this.resolve(this.results);
      }
      return;
    }
    
    this.runningCount++;
    const task = this.taskQueue.shift();
    
    Promise.resolve(task()).then(
      result => {
        this.results.push(result);
        this.runningCount--;
        this._next();
      },
      error => {
        this.results.push({ error });
        this.runningCount--;
        this._next();
      }
    );
  }
}
```

### 带超时控制的版本

```javascript
// 带超时控制的Promise并发控制器
class TimeoutPromisePool {
  constructor(maxConcurrency = 3, timeout = 5000) {
    this.maxConcurrency = maxConcurrency;
    this.timeout = timeout;
    this.runningCount = 0;
    this.taskQueue = [];
    this.results = [];
  }
  
  add(promiseCreator, taskTimeout) {
    this.taskQueue.push({ promiseCreator, timeout: taskTimeout || this.timeout });
  }
  
  run() {
    return new Promise((resolve, reject) => {
      const next = () => {
        if (this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
          if (this.runningCount === 0 && this.taskQueue.length === 0) {
            resolve(this.results);
          }
          return;
        }
        
        this.runningCount++;
        const { promiseCreator, timeout } = this.taskQueue.shift();
        
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Task timeout')), timeout);
        });
        
        Promise.race([
          Promise.resolve(promiseCreator()),
          timeoutPromise
        ]).then(
          result => {
            this.results.push(result);
            this.runningCount--;
            next();
          },
          error => {
            this.results.push({ error });
            this.runningCount--;
            next();
          }
        );
      };
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        next();
      }
    });
  }
}
```

### 完整版本

```javascript
// 完整的Promise并发控制器
class PromisePool {
  constructor(options = {}) {
    const {
      maxConcurrency = 3,
      timeout = 0,
      retry = 0,
      onTaskStart = null,
      onTaskComplete = null,
      onTaskError = null
    } = options;
    
    this.maxConcurrency = maxConcurrency;
    this.timeout = timeout;
    this.retry = retry;
    this.onTaskStart = onTaskStart;
    this.onTaskComplete = onTaskComplete;
    this.onTaskError = onTaskError;
    
    this.runningCount = 0;
    this.taskQueue = [];
    this.results = [];
    this.errors = [];
    this.paused = false;
    this.stopped = false;
  }
  
  add(promiseCreator, options = {}) {
    const task = {
      promiseCreator,
      retryCount: 0,
      maxRetry: options.retry || this.retry,
      timeout: options.timeout || this.timeout,
      priority: options.priority || 0,
      id: options.id || Date.now() + Math.random()
    };
    
    this.taskQueue.push(task);
    // 按优先级排序
    this.taskQueue.sort((a, b) => b.priority - a.priority);
    
    return task.id;
  }
  
  remove(taskId) {
    this.taskQueue = this.taskQueue.filter(task => task.id !== taskId);
  }
  
  pause() {
    this.paused = true;
  }
  
  resume() {
    this.paused = false;
    this._next();
  }
  
  stop() {
    this.stopped = true;
    this.taskQueue = [];
  }
  
  getStatus() {
    return {
      running: this.runningCount,
      pending: this.taskQueue.length,
      completed: this.results.length,
      errors: this.errors.length
    };
  }
  
  run() {
    return new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
      
      // 启动任务
      for (let i = 0; i < this.maxConcurrency; i++) {
        this._next();
      }
    });
  }
  
  _next() {
    if (this.stopped || this.paused || this.runningCount >= this.maxConcurrency || this.taskQueue.length === 0) {
      if (this.runningCount === 0 && this.taskQueue.length === 0) {
        this.resolve({
          results: this.results,
          errors: this.errors
        });
      }
      return;
    }
    
    this.runningCount++;
    const task = this.taskQueue.shift();
    
    if (this.onTaskStart) {
      this.onTaskStart(task);
    }
    
    this._executeTask(task);
  }
  
  _executeTask(task) {
    let promise = Promise.resolve(task.promiseCreator());
    
    // 添加超时控制
    if (task.timeout > 0) {
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Task timeout')), task.timeout);
      });
      promise = Promise.race([promise, timeoutPromise]);
    }
    
    promise.then(
      result => {
        this.results.push({ task, result });
        this.runningCount--;
        
        if (this.onTaskComplete) {
          this.onTaskComplete(task, result);
        }
        
        this._next();
      },
      error => {
        // 重试机制
        if (task.retryCount < task.maxRetry) {
          task.retryCount++;
          this.taskQueue.unshift(task);
        } else {
          this.errors.push({ task, error });
          
          if (this.onTaskError) {
            this.onTaskError(task, error);
          }
        }
        
        this.runningCount--;
        this._next();
      }
    );
  }
}

// 增强版本 - 支持动态调整并发数
class DynamicPromisePool extends PromisePool {
  constructor(options = {}) {
    super(options);
    this.targetConcurrency = this.maxConcurrency;
  }
  
  setConcurrency(newConcurrency) {
    this.targetConcurrency = newConcurrency;
    
    if (newConcurrency > this.maxConcurrency) {
      // 增加并发数，启动新任务
      const diff = newConcurrency - this.maxConcurrency;
      this.maxConcurrency = newConcurrency;
      
      for (let i = 0; i < diff; i++) {
        this._next();
      }
    } else {
      // 减少并发数，等待当前任务完成
      this.maxConcurrency = newConcurrency;
    }
  }
  
  _next() {
    if (this.stopped || this.paused || this.runningCount >= this.targetConcurrency || this.taskQueue.length === 0) {
      if (this.runningCount === 0 && this.taskQueue.length === 0) {
        this.resolve({
          results: this.results,
          errors: this.errors
        });
      }
      return;
    }
    
    this.runningCount++;
    const task = this.taskQueue.shift();
    
    if (this.onTaskStart) {
      this.onTaskStart(task);
    }
    
    this._executeTask(task);
  }
}
```

### 测试用例

```javascript
// 测试函数
function testPromisePool() {
  // 基础测试
  console.log('=== 基础测试 ===');
  const pool = new PromisePool(2);
  
  // 添加任务
  for (let i = 0; i < 5; i++) {
    pool.add(() => {
      return new Promise(resolve => {
        setTimeout(() => {
          console.log(`任务 ${i} 完成`);
          resolve(i);
        }, Math.random() * 1000);
      });
    });
  }
  
  pool.run().then(({ results, errors }) => {
    console.log('基础测试 - 结果:', results);
    console.log('基础测试 - 错误:', errors);
  });
  
  // 优先级测试
  console.log('=== 优先级测试 ===');
  const priorityPool = new PriorityPromisePool(2);
  
  // 添加不同优先级的任务
  priorityPool.add(() => Promise.resolve('低优先级'), 1);
  priorityPool.add(() => Promise.resolve('高优先级'), 10);
  priorityPool.add(() => Promise.resolve('中优先级'), 5);
  
  priorityPool.run().then(results => {
    console.log('优先级测试:', results);
  });
  
  // 超时测试
  console.log('=== 超时测试 ===');
  const timeoutPool = new TimeoutPromisePool(2, 500);
  
  timeoutPool.add(() => {
    return new Promise(resolve => setTimeout(() => resolve('成功'), 200));
  });
  
  timeoutPool.add(() => {
    return new Promise(resolve => setTimeout(() => resolve('成功'), 1000));
  }, 500);
  
  timeoutPool.run().then(results => {
    console.log('超时测试:', results);
  });
  
  // 状态监控测试
  console.log('=== 状态监控测试 ===');
  const statusPool = new PromisePool(2, {
    onTaskStart: (task) => console.log('任务开始:', task.id),
    onTaskComplete: (task, result) => console.log('任务完成:', task.id, result),
    onTaskError: (task, error) => console.log('任务错误:', task.id, error.message)
  });
  
  for (let i = 0; i < 4; i++) {
    statusPool.add(() => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (Math.random() > 0.5) {
            resolve(i);
          } else {
            reject(new Error(`错误 ${i}`));
          }
        }, Math.random() * 1000);
      });
    }, { id: `task-${i}` });
  }
  
  // 定期输出状态
  const statusInterval = setInterval(() => {
    const status = statusPool.getStatus();
    console.log('当前状态:', status);
    
    if (status.pending === 0 && status.running === 0) {
      clearInterval(statusInterval);
    }
  }, 500);
  
  statusPool.run().then(({ results, errors }) => {
    console.log('状态监控测试完成');
    console.log('成功:', results.length);
    console.log('失败:', errors.length);
  });
  
  // 动态调整测试
  console.log('=== 动态调整测试 ===');
  const dynamicPool = new DynamicPromisePool({ maxConcurrency: 1 });
  
  for (let i = 0; i < 6; i++) {
    dynamicPool.add(() => {
      return new Promise(resolve => {
        setTimeout(() => {
          console.log(`动态任务 ${i} 完成`);
          resolve(i);
        }, 500);
      });
    });
  }
  
  // 2秒后增加并发数
  setTimeout(() => {
    console.log('增加并发数到3');
    dynamicPool.setConcurrency(3);
  }, 2000);
  
  dynamicPool.run().then(({ results, errors }) => {
    console.log('动态调整测试完成');
  });
}

testPromisePool();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const taskCount = 100;
  const concurrency = 10;
  
  // 创建任务
  const tasks = Array(taskCount).fill(0).map((_, i) => () => {
    return new Promise(resolve => {
      setTimeout(() => resolve(i), Math.random() * 100);
    });
  });
  
  // 测试并发控制器
  console.time('PromisePool');
  const pool = new PromisePool(concurrency);
  tasks.forEach(task => pool.add(task));
  
  pool.run().then(() => {
    console.timeEnd('PromisePool');
  });
  
  // 测试Promise.all
  console.time('Promise.all');
  Promise.all(tasks.map(task => task())).then(() => {
    console.timeEnd('Promise.all');
  });
}
```

## 扩展问题

### 追问1：如何实现任务的优先级？

使用优先队列管理任务，按优先级排序执行。

### 追问2：如何处理任务失败？

支持重试机制，失败后可以选择重试或记录错误。

### 追问3：如何动态调整并发数？

通过修改最大并发数并触发任务调度实现动态调整。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 并发数控制失效 | 正确维护运行计数器 |
| 任务队列管理混乱 | 使用队列先进先出原则 |
| 资源泄漏 | 确保任务完成后释放资源 |
| 错误处理不完整 | 收集所有错误信息 |
| 状态同步问题 | 使用原子操作或锁机制 |

## 相关题目

- Promise.all实现
- Promise.race实现
- 队列数据结构
- 并发编程模式

## 适用场景

Promise并发控制器常见于：

1. **批量请求**：控制API请求的并发数量
2. **文件处理**：批量处理文件时限制并发
3. **爬虫系统**：控制爬虫的并发请求数
4. **资源加载**：加载大量资源时的并发控制
5. **任务调度**：管理大量异步任务的执行

## 注意事项

1. **内存管理**：大量任务时注意内存占用
2. **错误处理**：妥善处理任务失败情况
3. **超时控制**：避免任务无限等待
4. **优先级**：合理设置任务优先级
5. **监控调试**：提供状态监控便于调试

## 总结

手写Promise并发控制器的核心要点：

1. **并发限制**：通过计数器控制同时执行的任务数
2. **队列管理**：使用队列管理待执行任务
3. **任务调度**：任务完成后调度下一个任务
4. **资源控制**：合理分配和释放系统资源
5. **扩展功能**：支持优先级、超时、重试等高级特性

Promise并发控制器是处理大量异步任务的重要工具，掌握其实现有助于理解并发编程、资源管理等核心概念。

