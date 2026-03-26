# 手写函数记忆化 memoize

## 概述

函数记忆化（Memoization）是一种优化技术，通过缓存函数的计算结果，在相同参数再次调用时直接返回缓存的结果，避免重复计算。这是性能优化的重要手段，手写memoize函数是面试中的高频题，主要考察对闭包、缓存机制、参数序列化、缓存策略等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 闭包应用 | 使用闭包保存缓存对象 |
| 参数序列化 | 将参数转换为唯一的缓存键 |
| 缓存策略 | 实现不同的缓存策略（LRU、FIFO等） |
| 对象参数处理 | 处理复杂对象参数的缓存 |
| 缓存管理 | 支持缓存的清除、大小限制等 |

## 题目

手写一个函数记忆化memoize，支持多种缓存策略和对象参数。

```javascript
// 使用示例
function fibonacci(n) {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoizedFib = memoize(fibonacci);
console.log(memoizedFib(40)); // 快速计算

// 支持对象参数
function expensiveCalculation(obj) {
  return obj.a * obj.b;
}

const memoizedCalc = memoize(expensiveCalculation);
console.log(memoizedCalc({ a: 2, b: 3 })); // 6
```

## 标准答案

```javascript
// 基础版本
function memoize(func, resolver) {
  const cache = new Map();
  
  return function(...args) {
    const key = resolver ? resolver(...args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// 带LRU缓存的版本
function memoizeLRU(func, maxSize = 100) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      // 移到最后（LRU）
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      return value;
    }
    
    const result = func.apply(this, args);
    
    // 如果缓存已满，删除最旧的
    if (cache.size >= maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    cache.set(key, result);
    return result;
  };
}
```

## 答题思路

### 第一步：理解记忆化原理

记忆化通过缓存函数结果，避免重复计算相同参数的函数。

### 第二步：参数序列化

将函数参数转换为唯一的键，用于缓存查找。

### 第三步：缓存存储

使用Map或其他数据结构存储缓存。

### 第四步：缓存策略

实现不同的缓存策略（LRU、FIFO、TTL等）。

### 第五步：缓存管理

提供缓存清除、大小限制等管理功能。

## 代码实现

### 基础版本

```javascript
// 基础记忆化实现
function memoize(func, resolver) {
  const cache = new Map();
  
  return function(...args) {
    // 生成缓存键
    const key = resolver ? resolver(...args) : JSON.stringify(args);
    
    // 检查缓存
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    // 计算并缓存结果
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// 使用示例
function add(a, b) {
  console.log('Computing...');
  return a + b;
}

const memoizedAdd = memoize(add);
console.log(memoizedAdd(1, 2)); // Computing... 3
console.log(memoizedAdd(1, 2)); // 3 (从缓存)
console.log(memoizedAdd(2, 3)); // Computing... 5
```

### 带自定义解析器的版本

```javascript
// 带自定义解析器的记忆化
function memoizeWithResolver(func, resolver) {
  const cache = new Map();
  
  return function(...args) {
    // 使用自定义解析器生成键
    const key = resolver ? resolver.apply(this, args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// 使用示例
function getUser(id, field) {
  console.log(`Fetching user ${id} field ${field}`);
  return { id, name: `User${id}`, email: `user${id}@example.com` }[field];
}

const memoizedGetUser = memoizeWithResolver(getUser, (id, field) => `${id}-${field}`);
console.log(memoizedGetUser(1, 'name')); // Fetching... User1
console.log(memoizedGetUser(1, 'name')); // User1 (从缓存)
console.log(memoizedGetUser(1, 'email')); // Fetching... user1@example.com
```

### LRU缓存版本

```javascript
// LRU缓存实现
function memoizeLRU(func, maxSize = 100) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      // 移到最后（最近使用）
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      return value;
    }
    
    const result = func.apply(this, args);
    
    // 如果缓存已满，删除最旧的
    if (cache.size >= maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    cache.set(key, result);
    return result;
  };
}

// 使用示例
const memoizedLRU = memoizeLRU(add, 3);
console.log(memoizedLRU(1, 2)); // Computing... 3
console.log(memoizedLRU(2, 3)); // Computing... 5
console.log(memoizedLRU(3, 4)); // Computing... 7
console.log(memoizedLRU(4, 5)); // Computing... 9 (删除了(1,2)的缓存)
console.log(memoizedLRU(2, 3)); // 5 (从缓存)
```

### 带TTL的版本

```javascript
// 带TTL（生存时间）的记忆化
function memoizeTTL(func, ttl = 60000) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    const now = Date.now();
    
    if (cache.has(key)) {
      const { value, timestamp } = cache.get(key);
      
      // 检查是否过期
      if (now - timestamp < ttl) {
        return value;
      }
      
      // 过期则删除
      cache.delete(key);
    }
    
    const result = func.apply(this, args);
    cache.set(key, {
      value: result,
      timestamp: now
    });
    
    return result;
  };
}

// 使用示例
const memoizedWithTTL = memoizeTTL(add, 1000); // 1秒过期
console.log(memoizedWithTTL(1, 2)); // Computing... 3
setTimeout(() => {
  console.log(memoizedWithTTL(1, 2)); // Computing... 3 (已过期)
}, 1500);
```

### 处理对象参数的版本

```javascript
// 处理对象参数的记忆化
function memoizeDeep(func) {
  const cache = new WeakMap();
  const primitiveCache = new Map();
  
  function getCacheKey(args) {
    // 如果参数都是基本类型，使用JSON.stringify
    if (args.every(arg => arg === null || typeof arg !== 'object')) {
      return JSON.stringify(args);
    }
    
    // 对于对象参数，使用WeakMap
    return args;
  }
  
  return function(...args) {
    const key = getCacheKey(args);
    
    // 处理基本类型参数
    if (typeof key === 'string') {
      if (primitiveCache.has(key)) {
        return primitiveCache.get(key);
      }
      
      const result = func.apply(this, args);
      primitiveCache.set(key, result);
      return result;
    }
    
    // 处理对象参数
    let currentCache = cache;
    
    for (const arg of args) {
      if (typeof arg !== 'object' || arg === null) {
        // 混合参数，回退到JSON.stringify
        const stringKey = JSON.stringify(args);
        if (primitiveCache.has(stringKey)) {
          return primitiveCache.get(stringKey);
        }
        
        const result = func.apply(this, args);
        primitiveCache.set(stringKey, result);
        return result;
      }
      
      if (!currentCache.has(arg)) {
        currentCache.set(arg, new WeakMap());
      }
      currentCache = currentCache.get(arg);
    }
    
    // 检查最终缓存
    if (currentCache.has('result')) {
      return currentCache.get('result');
    }
    
    const result = func.apply(this, args);
    currentCache.set('result', result);
    return result;
  };
}

// 使用示例
function processObject(obj) {
  console.log('Processing object...');
  return { ...obj, processed: true };
}

const memoizedProcess = memoizeDeep(processObject);
const obj1 = { a: 1, b: 2 };
const obj2 = { a: 1, b: 2 };

console.log(memoizedProcess(obj1)); // Processing... {a:1,b:2,processed:true}
console.log(memoizedProcess(obj1)); // {a:1,b:2,processed:true} (从缓存)
console.log(memoizedProcess(obj2)); // Processing... {a:1,b:2,processed:true} (不同对象)
```

### 完整版本

```javascript
// 完整的记忆化实现
function memoize(func, options = {}) {
  const {
    resolver = null,
    maxSize = Infinity,
    ttl = null,
    cacheType = 'map' // 'map', 'weakmap', 'lru'
  } = options;
  
  // 创建缓存
  let cache;
  let accessOrder = []; // 用于LRU
  
  if (cacheType === 'weakmap') {
    cache = new WeakMap();
  } else {
    cache = new Map();
  }
  
  // 生成键
  const generateKey = (args) => {
    if (resolver) {
      return resolver.apply(this, args);
    }
    
    // 处理对象参数
    if (args.some(arg => arg && typeof arg === 'object')) {
      try {
        return JSON.stringify(args, (key, value) => {
          if (typeof value === 'object' && value !== null) {
            if (value.constructor === Object || Array.isArray(value)) {
              return value;
            }
            return '[Object]';
          }
          return value;
        });
      } catch {
        // 无法序列化，使用toString
        return args.map(arg => String(arg)).join('|');
      }
    }
    
    return JSON.stringify(args);
  };
  
  // 检查缓存是否有效
  const isCacheValid = (entry) => {
    if (!ttl) return true;
    return Date.now() - entry.timestamp < ttl;
  };
  
  // 清理过期缓存
  const cleanup = () => {
    if (!ttl || cacheType === 'weakmap') return;
    
    for (const [key, entry] of cache.entries()) {
      if (!isCacheValid(entry)) {
        cache.delete(key);
      }
    }
  };
  
  // 定期清理
  if (ttl) {
    setInterval(cleanup, ttl);
  }
  
  return function(...args) {
    const key = generateKey(args);
    
    // WeakMap特殊处理
    if (cacheType === 'weakmap') {
      if (args.length === 1 && typeof args[0] === 'object') {
        if (cache.has(args[0])) {
          return cache.get(args[0]);
        }
        const result = func.apply(this, args);
        cache.set(args[0], result);
        return result;
      }
      // 回退到普通缓存
      return memoize(func, { ...options, cacheType: 'map' }).apply(this, args);
    }
    
    // 检查缓存
    if (cache.has(key)) {
      const entry = cache.get(key);
      
      if (isCacheValid(entry)) {
        // LRU更新访问顺序
        if (cacheType === 'lru') {
          accessOrder = accessOrder.filter(k => k !== key);
          accessOrder.push(key);
        }
        return entry.value;
      }
      
      // 过期删除
      cache.delete(key);
      if (cacheType === 'lru') {
        accessOrder = accessOrder.filter(k => k !== key);
      }
    }
    
    // 计算新结果
    const result = func.apply(this, args);
    
    // 检查缓存大小
    if (cache.size >= maxSize) {
      if (cacheType === 'lru' && accessOrder.length > 0) {
        // 删除最久未使用的
        const oldestKey = accessOrder.shift();
        cache.delete(oldestKey);
      } else {
        // 删除第一个
        const firstKey = cache.keys().next().value;
        cache.delete(firstKey);
      }
    }
    
    // 存储到缓存
    const entry = {
      value: result,
      timestamp: Date.now()
    };
    
    cache.set(key, entry);
    
    if (cacheType === 'lru') {
      accessOrder.push(key);
    }
    
    return result;
  };
}

// 添加缓存管理方法
memoize.clear = function(memoizedFunc) {
  // 清除特定函数的缓存
  memoizedFunc._cache = memoizedFunc._cache || new Map();
  memoizedFunc._cache.clear();
};

memoize.size = function(memoizedFunc) {
  // 获取缓存大小
  return memoizedFunc._cache ? memoizedFunc._cache.size : 0;
};

memoize.delete = function(memoizedFunc, ...args) {
  // 删除特定参数的缓存
  if (!memoizedFunc._cache) return false;
  const key = JSON.stringify(args);
  return memoizedFunc._cache.delete(key);
};
```

### 异步函数记忆化

```javascript
// 异步函数记忆化
function memoizeAsync(func, options = {}) {
  const cache = new Map();
  const pending = new Map(); // 存储进行中的请求
  
  return async function(...args) {
    const key = JSON.stringify(args);
    
    // 检查缓存
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    // 检查是否有进行中的请求
    if (pending.has(key)) {
      return pending.get(key);
    }
    
    // 创建新请求
    const promise = func.apply(this, args).then(result => {
      cache.set(key, result);
      pending.delete(key);
      return result;
    }).catch(error => {
      pending.delete(key);
      throw error;
    });
    
    pending.set(key, promise);
    return promise;
  };
}

// 使用示例
async function fetchUser(id) {
  console.log(`Fetching user ${id}...`);
  await new Promise(resolve => setTimeout(resolve, 100));
  return { id, name: `User${id}` };
}

const memoizedFetch = memoizeAsync(fetchUser);
memoizedFetch(1).then(console.log); // Fetching... {id:1,name:'User1'}
memoizedFetch(1).then(console.log); // {id:1,name:'User1'} (从缓存)
```

### 测试用例

```javascript
// 测试函数
function testMemoize() {
  // 基础测试
  let computeCount = 0;
  function expensiveCalculation(x, y) {
    computeCount++;
    return x * y;
  }
  
  const memoized = memoize(expensiveCalculation);
  console.log(memoized(2, 3)); // 6
  console.log(memoized(2, 3)); // 6 (从缓存)
  console.log(memoized(3, 4)); // 12
  console.log('计算次数:', computeCount); // 2
  
  // LRU测试
  const memoizedLRU = memoize(expensiveCalculation, { maxSize: 2, cacheType: 'lru' });
  memoizedLRU(1, 2);
  memoizedLRU(2, 3);
  memoizedLRU(3, 4); // 删除(1,2)的缓存
  console.log('LRU缓存大小:', memoize.size(memoizedLRU)); // 2
  
  // TTL测试
  const memoizedTTL = memoize(expensiveCalculation, { ttl: 100 });
  memoizedTTL(1, 1);
  setTimeout(() => {
    memoizedTTL(1, 1); // 应该重新计算
  }, 200);
  
  // 对象参数测试
  function process(data) {
    computeCount++;
    return data.value * 2;
  }
  
  const memoizedDeep = memoize(process);
  const obj = { value: 10 };
  console.log(memoizedDeep(obj)); // 20
  console.log(memoizedDeep(obj)); // 20 (从缓存)
  
  // 异步测试
  async function asyncTest() {
    const memoizedAsync = memoizeAsync(fetchUser);
    const user1 = await memoizedAsync(1);
    const user2 = await memoizedAsync(1); // 从缓存
    console.log('异步测试:', user1 === user2); // true
  }
  
  asyncTest();
}

testMemoize();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 10000;
  
  function fibonacci(n) {
    if (n < 2) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  
  // 测试普通函数
  console.time('普通函数');
  console.log(fibonacci(30));
  console.timeEnd('普通函数');
  
  // 测试记忆化函数
  console.time('记忆化函数');
  const memoizedFib = memoize(fibonacci);
  console.log(memoizedFib(30));
  console.timeEnd('记忆化函数');
}
```

## 扩展问题

### 追问1：记忆化和缓存的区别？

记忆化是针对函数结果的缓存，缓存是更通用的数据存储概念。

### 追问2：如何处理对象参数的缓存？

使用WeakMap或深序列化，注意对象的引用相等性。

### 追问3：记忆化的适用场景？

递归计算（如斐波那契）、昂贵计算、API调用、纯函数等。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 参数序列化错误 | 正确处理对象和函数参数 |
| 内存泄漏 | 提供缓存清理机制 |
| 缓存键冲突 | 使用唯一且稳定的键生成策略 |
| 异步处理错误 | 正确处理Promise并发 |
| this绑定错误 | 使用apply绑定正确的this |

## 相关题目

- 函数柯里化
- LRU缓存实现
- 高阶函数应用
- 性能优化技巧

## 适用场景

记忆化函数常见于：

1. **递归优化**：优化递归算法（如斐波那契）
2. **昂贵计算**：缓存计算密集型操作
3. **API调用**：缓存网络请求结果
4. **数据处理**：缓存复杂的数据转换
5. **动态规划**：存储子问题解

## 注意事项

1. **内存管理**：注意缓存大小，避免内存泄漏
2. **纯函数**：只适用于纯函数（相同输入产生相同输出）
3. **参数序列化**：正确处理复杂参数的序列化
4. **缓存失效**：合理设置缓存失效策略
5. **并发安全**：处理并发访问的情况

## 总结

手写函数记忆化的核心要点：

1. **缓存机制**：使用合适的数据结构存储缓存
2. **参数处理**：正确生成和管理缓存键
3. **缓存策略**：实现LRU、TTL等缓存策略
4. **性能优化**：避免重复计算提升性能
5. **缓存管理**：提供缓存的清理和管理功能

记忆化是性能优化的重要技术，掌握其实现有助于理解缓存机制、闭包等JavaScript核心概念，在处理昂贵计算和递归问题时特别有用。

