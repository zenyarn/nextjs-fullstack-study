# 手写防抖函数 debounce

## 概述

防抖函数是一种控制函数执行频率的技术，它在事件被触发n秒后再执行回调，如果在这n秒内又被触发，则重新计时。这是前端性能优化的重要手段，手写防抖函数是面试中的高频题，主要考察对闭包、定时器、this绑定、参数传递等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 闭包应用 | 使用闭包保存定时器ID和参数 |
| 定时器管理 | setTimeout和clearTimeout的使用 |
| this绑定 | 正确处理函数的this指向 |
| 参数传递 | 保存和传递函数参数 |
| 立即执行 | 支持立即执行和取消功能 |

## 题目

手写一个防抖函数debounce，支持立即执行、取消功能等高级特性。

```javascript
// 使用示例
const debouncedFn = debounce(function() {
  console.log('执行了');
}, 500);

// 连续触发
debouncedFn();
debouncedFn();
debouncedFn();
// 500ms后输出：执行了

// 立即执行版本
const debouncedImmediate = debounce(function() {
  console.log('立即执行');
}, 500, true);

debouncedImmediate(); // 立即输出：立即执行
```

## 标准答案

```javascript
function debounce(func, wait, immediate = false) {
  let timeout = null;
  
  const debounced = function(...args) {
    const context = this;
    
    // 清除之前的定时器
    if (timeout) clearTimeout(timeout);
    
    // 立即执行
    if (immediate) {
      const callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = null;
      }, wait);
      
      if (callNow) {
        func.apply(context, args);
      }
    } else {
      // 延迟执行
      timeout = setTimeout(() => {
        func.apply(context, args);
      }, wait);
    }
  };
  
  // 取消函数
  debounced.cancel = function() {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };
  
  // 立即执行
  debounced.flush = function() {
    if (timeout) {
      clearTimeout(timeout);
      func.apply(this, arguments);
    }
  };
  
  // 是否有等待的调用
  debounced.pending = function() {
    return timeout !== null;
  };
  
  return debounced;
}
```

## 答题思路

### 第一步：理解防抖原理

防抖的核心是延迟执行，如果在延迟时间内再次触发，则重新计时。

### 第二步：使用闭包保存状态

使用闭包保存定时器ID，确保状态不被销毁。

### 第三步：处理this和参数

正确保存this指向和函数参数，确保执行时正确。

### 第四步：实现立即执行

支持immediate参数，控制是否立即执行第一次调用。

### 第五步：添加额外功能

实现cancel、flush、pending等实用方法。

## 代码实现

### 基础版本

```javascript
// 基础防抖实现
function debounceBasic(func, wait) {
  let timeout = null;
  
  return function(...args) {
    const context = this;
    
    // 清除之前的定时器
    clearTimeout(timeout);
    
    // 设置新的定时器
    timeout = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}
```

### 支持立即执行版本

```javascript
// 支持立即执行的防抖
function debounceImmediate(func, wait, immediate = false) {
  let timeout = null;
  
  return function(...args) {
    const context = this;
    
    // 清除之前的定时器
    clearTimeout(timeout);
    
    if (immediate) {
      // 立即执行模式
      const callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = null;
      }, wait);
      
      if (callNow) {
        func.apply(context, args);
      }
    } else {
      // 延迟执行模式
      timeout = setTimeout(() => {
        func.apply(context, args);
      }, wait);
    }
  };
}
```

### 完整版本

```javascript
// 完整的防抖实现
function debounce(func, wait, immediate = false) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  if (typeof wait !== 'number' || wait < 0) {
    throw new TypeError('Expected wait to be a non-negative number');
  }
  
  let timeout = null;
  let lastArgs = null;
  let lastThis = null;
  let result = undefined;
  
  const debounced = function(...args) {
    const context = this;
    lastArgs = args;
    lastThis = context;
    
    // 清除之前的定时器
    if (timeout) clearTimeout(timeout);
    
    if (immediate) {
      // 立即执行模式
      const callNow = !timeout;
      timeout = setTimeout(() => {
        timeout = null;
        // 如果有新的调用，不执行
        if (lastArgs) {
          debounced.apply(lastThis, lastArgs);
        }
      }, wait);
      
      if (callNow) {
        result = func.apply(context, args);
      }
    } else {
      // 延迟执行模式
      timeout = setTimeout(() => {
        timeout = null;
        func.apply(context, args);
      }, wait);
    }
    
    return result;
  };
  
  // 取消函数
  debounced.cancel = function() {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
      lastArgs = null;
      lastThis = null;
    }
  };
  
  // 立即执行
  debounced.flush = function() {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
      result = func.apply(lastThis, lastArgs);
      lastArgs = null;
      lastThis = null;
      return result;
    }
  };
  
  // 是否有等待的调用
  debounced.pending = function() {
    return timeout !== null;
  };
  
  return debounced;
}
```

### 使用Promise的版本

```javascript
// 返回Promise的防抖函数
function debouncePromise(func, wait, immediate = false) {
  let timeout = null;
  let resolveList = [];
  let rejectList = [];
  
  return function(...args) {
    const context = this;
    
    // 清除之前的定时器
    if (timeout) {
      clearTimeout(timeout);
      // 拒绝所有等待的Promise
      rejectList.forEach(reject => reject(new Error('Debounced')));
      resolveList = [];
      rejectList = [];
    }
    
    return new Promise((resolve, reject) => {
      resolveList.push(resolve);
      rejectList.push(reject);
      
      const execute = () => {
        try {
          const result = func.apply(context, args);
          resolveList.forEach(r => r(result));
        } catch (error) {
          rejectList.forEach(r => r(error));
        }
        resolveList = [];
        rejectList = [];
      };
      
      if (immediate && !timeout) {
        execute();
      } else {
        timeout = setTimeout(execute, wait);
      }
    });
  };
}
```

### 带最大等待时间的版本

```javascript
// 带最大等待时间的防抖
function debounceWithMaxWait(func, wait, maxWait, immediate = false) {
  let timeout = null;
  let maxTimeout = null;
  let lastCallTime = 0;
  let lastInvokeTime = 0;
  let lastArgs = null;
  let lastThis = null;
  let result = undefined;
  
  function invokeFunc(time) {
    const args = lastArgs;
    const thisArg = lastThis;
    
    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }
  
  function shouldInvoke(time) {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;
    
    return (
      lastCallTime === 0 ||
      timeSinceLastCall >= wait ||
      timeSinceLastCall < 0 ||
      (maxWait && timeSinceLastInvoke >= maxWait)
    );
  }
  
  function startTimer(pendingFunc, wait) {
    return setTimeout(pendingFunc, wait);
  }
  
  function trailingEdge(time) {
    timeout = null;
    
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined;
    return result;
  }
  
  function timerExpired() {
    const time = Date.now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    
    // 重新启动定时器
    const remainingWait = wait - (time - lastCallTime);
    timeout = startTimer(timerExpired, remainingWait);
  }
  
  function leadingEdge(time) {
    lastInvokeTime = time;
    timeout = startTimer(timerExpired, wait);
    return immediate ? invokeFunc(time) : result;
  }
  
  const debounced = function(...args) {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);
    
    lastArgs = args;
    lastThis = this;
    lastCallTime = time;
    
    if (isInvoking) {
      if (timeout === null) {
        return leadingEdge(lastCallTime);
      }
      if (maxWait) {
        timeout = startTimer(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    
    if (timeout === null) {
      timeout = startTimer(timerExpired, wait);
    }
    
    return result;
  };
  
  debounced.cancel = function() {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    if (maxTimeout !== null) {
      clearTimeout(maxTimeout);
    }
    
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timeout = maxTimeout = undefined;
  };
  
  debounced.flush = function() {
    return timeout === null ? result : trailingEdge(Date.now());
  };
  
  debounced.pending = function() {
    return timeout !== null;
  };
  
  return debounced;
}
```

### 测试用例

```javascript
// 测试函数
function testDebounce() {
  // 基础测试
  let count = 0;
  const increment = debounce(() => {
    count++;
    console.log('count:', count);
  }, 100);
  
  // 快速连续调用
  increment();
  increment();
  increment();
  
  // 等待执行
  setTimeout(() => {
    console.log('基础测试 - count应为1:', count === 1);
  }, 150);
  
  // 立即执行测试
  let immediateCount = 0;
  const incrementImmediate = debounce(() => {
    immediateCount++;
    console.log('immediate count:', immediateCount);
  }, 100, true);
  
  incrementImmediate(); // 立即执行
  incrementImmediate(); // 不会执行
  
  setTimeout(() => {
    console.log('立即执行测试 - immediateCount应为1:', immediateCount === 1);
  }, 150);
  
  // cancel测试
  let cancelCount = 0;
  const incrementWithCancel = debounce(() => {
    cancelCount++;
  }, 100);
  
  incrementWithCancel();
  incrementWithCancel.cancel();
  
  setTimeout(() => {
    console.log('cancel测试 - cancelCount应为0:', cancelCount === 0);
  }, 150);
  
  // flush测试
  let flushCount = 0;
  const incrementWithFlush = debounce(() => {
    flushCount++;
  }, 100);
  
  incrementWithFlush();
  incrementWithFlush.flush(); // 立即执行
  
  console.log('flush测试 - flushCount应为1:', flushCount === 1);
  
  // pending测试
  const pendingDebounce = debounce(() => {}, 100);
  console.log('pending测试 - 初始应为false:', pendingDebounce.pending() === false);
  
  pendingDebounce();
  console.log('pending测试 - 调用后应为true:', pendingDebounce.pending() === true);
  
  setTimeout(() => {
    console.log('pending测试 - 执行后应为false:', pendingDebounce.pending() === false);
  }, 150);
  
  // this绑定测试
  const obj = {
    value: 0,
    increment: debounce(function() {
      this.value++;
    }, 50)
  };
  
  obj.increment();
  obj.increment();
  
  setTimeout(() => {
    console.log('this绑定测试 - value应为1:', obj.value === 1);
  }, 100);
}

testDebounce();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 10000;
  const func = () => {};
  
  // 测试原生防抖
  console.time('原生防抖');
  const debounced = debounce(func, 100);
  for (let i = 0; i < iterations; i++) {
    debounced();
  }
  console.timeEnd('原生防抖');
  
  // 测试立即执行版本
  console.time('立即执行防抖');
  const debouncedImmediate = debounce(func, 100, true);
  for (let i = 0; i < iterations; i++) {
    debouncedImmediate();
  }
  console.timeEnd('立即执行防抖');
}
```

## 扩展问题

### 追问1：防抖和节流的区别？

防抖是在事件停止触发后执行一次，节流是在固定时间间隔执行一次。

### 追问2：如何实现一个防抖的Promise版本？

返回Promise，resolve时传递函数执行结果，reject时在取消时拒绝。

### 追问3：防抖在实际项目中的应用场景？

搜索框输入、按钮防重复点击、窗口resize事件等。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| this丢失 | 使用箭头函数或保存this | 
| 参数丢失 | 使用剩余参数保存args |
| 立即执行逻辑错误 | 正确判断是否第一次调用 |
| 内存泄漏 | 提供cancel方法清理定时器 |
| 重复创建定时器 | 每次调用前清除旧定时器 |

## 相关题目

- 手写节流函数
- 函数柯里化
- this指向问题
- 闭包应用

## 适用场景

防抖函数常见于：

1. **搜索框输入**：用户输入停止后才发送请求
2. **按钮点击**：防止用户快速重复点击
3. **窗口调整**：窗口resize停止后才重新计算
4. **表单验证**：输入停止后才进行验证
5. **自动保存**：用户停止编辑后自动保存

## 注意事项

1. **内存管理**：及时清理定时器避免内存泄漏
2. **this绑定**：确保函数执行时的this正确
3. **参数传递**：正确保存和传递函数参数
4. **立即执行**：理解immediate参数的作用
5. **取消功能**：提供cancel方法增强控制能力

## 总结

手写防抖函数的核心要点：

1. **闭包应用**：使用闭包保存定时器和状态
2. **定时器管理**：正确设置和清除定时器
3. **this和参数**：确保执行时上下文正确
4. **立即执行**：支持immediate模式
5. **额外功能**：提供cancel、flush等实用方法

防抖函数是前端性能优化的重要工具，掌握其实现原理有助于理解事件处理和性能优化的核心概念。

