# 手写节流函数 throttle

## 概述

节流函数是一种控制函数执行频率的技术，它确保函数在一定时间间隔内最多执行一次。与防抖不同，节流会定期执行函数，而不是等待停止触发。这是前端性能优化的重要手段，手写节流函数是面试中的高频题，主要考察对时间戳、定时器、函数执行时机等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 时间戳实现 | 使用时间戳判断执行时机 |
| 定时器实现 | 使用定时器延迟执行 |
| 首尾执行 | 控制第一次和最后一次是否执行 |
| this绑定 | 正确处理函数的this指向 |
| 参数传递 | 保存和传递函数参数 |

## 题目

手写一个节流函数throttle，实现时间戳版、定时器版以及完整版本。

```javascript
// 使用示例
const throttledFn = throttle(function() {
  console.log('执行了');
}, 500);

// 连续触发
setInterval(throttledFn, 100);
// 每500ms执行一次，输出：执行了

// 滚动事件应用
window.addEventListener('scroll', throttle(function() {
  console.log('滚动处理');
}, 100));
```

## 标准答案

```javascript
// 时间戳版本
function throttleTimestamp(func, wait) {
  let previous = 0;
  
  return function(...args) {
    const context = this;
    const now = Date.now();
    
    if (now - previous > wait) {
      func.apply(context, args);
      previous = now;
    }
  };
}

// 定时器版本
function throttleTimer(func, wait) {
  let timeout = null;
  
  return function(...args) {
    const context = this;
    
    if (!timeout) {
      timeout = setTimeout(() => {
        func.apply(context, args);
        timeout = null;
      }, wait);
    }
  };
}

// 完整版本
function throttle(func, wait, options = {}) {
  let timeout = null;
  let previous = 0;
  const { leading = true, trailing = true } = options;
  
  const throttled = function(...args) {
    const context = this;
    const now = Date.now();
    
    if (!previous && !leading) previous = now;
    
    const remaining = wait - (now - previous);
    
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(context, args);
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        previous = leading ? Date.now() : 0;
        timeout = null;
        func.apply(context, args);
      }, remaining);
    }
  };
  
  throttled.cancel = function() {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
    previous = 0;
  };
  
  return throttled;
}
```

## 答题思路

### 第一步：理解节流原理

节流的核心是在固定时间间隔内只执行一次函数。

### 第二步：时间戳实现

使用时间戳判断距离上次执行是否超过等待时间。

### 第三步：定时器实现

使用定时器确保函数在时间间隔后执行。

### 第四步：合并实现

结合时间戳和定时器的优点，支持首尾执行控制。

### 第五步：添加额外功能

实现cancel方法，支持取消节流。

## 代码实现

### 时间戳版本

```javascript
// 时间戳实现的节流
function throttleTimestamp(func, wait) {
  let previous = 0;
  
  return function(...args) {
    const context = this;
    const now = Date.now();
    
    // 如果距离上次执行时间超过等待时间
    if (now - previous > wait) {
      func.apply(context, args);
      previous = now;
    }
  };
}

// 使用示例
const timestampThrottle = throttleTimestamp(() => {
  console.log('时间戳版节流');
}, 100);

// 测试
setInterval(timestampThrottle, 10);
// 每100ms执行一次
```

### 定时器版本

```javascript
// 定时器实现的节流
function throttleTimer(func, wait) {
  let timeout = null;
  
  return function(...args) {
    const context = this;
    
    // 如果没有定时器，设置新的定时器
    if (!timeout) {
      timeout = setTimeout(() => {
        func.apply(context, args);
        timeout = null;
      }, wait);
    }
  };
}

// 使用示例
const timerThrottle = throttleTimer(() => {
  console.log('定时器版节流');
}, 100);

// 测试
setInterval(timerThrottle, 10);
// 第一次调用后100ms执行，之后每100ms执行一次
```

### 完整版本

```javascript
// 完整的节流实现
function throttle(func, wait, options = {}) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  if (typeof wait !== 'number' || wait < 0) {
    throw new TypeError('Expected wait to be a non-negative number');
  }
  
  let timeout = null;
  let previous = 0;
  let lastArgs = null;
  let lastThis = null;
  let result = undefined;
  
  const { leading = true, trailing = true } = options;
  
  const invokeFunc = function(time) {
    const args = lastArgs;
    const thisArg = lastThis;
    
    lastArgs = lastThis = undefined;
    previous = time;
    result = func.apply(thisArg, args);
    return result;
  };
  
  const leadingEdge = function(time) {
    // 重置最后一次调用时间
    previous = time;
    
    // 启动定时器用于尾调用
    timeout = setTimeout(timerExpired, wait);
    
    // 如果leading为true，立即执行
    return leading ? invokeFunc(time) : result;
  };
  
  const remainingWait = function(time) {
    const timeSinceLastCall = time - previous;
    const timeWaiting = wait - timeSinceLastCall;
    
    return timeWaiting;
  };
  
  const timerExpired = function() {
    const time = Date.now();
    
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    
    timeout = null;
  };
  
  const trailingEdge = function(time) {
    timeout = null;
    
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    
    lastArgs = lastThis = undefined;
    return result;
  };
  
  const throttled = function(...args) {
    const time = Date.now();
    const isInvoking = !previous || time - previous >= wait;
    
    lastArgs = args;
    lastThis = this;
    
    if (isInvoking) {
      if (timeout === null) {
        return leadingEdge(time);
      }
      
      // 处理系统时间改变的情况
      if (time - previous >= wait) {
        return invokeFunc(time);
      }
    }
    
    if (timeout === null) {
      timeout = setTimeout(timerExpired, wait);
    }
    
    return result;
  };
  
  // 取消函数
  throttled.cancel = function() {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    
    previous = 0;
    timeout = null;
    lastArgs = lastThis = undefined;
  };
  
  // 立即执行
  throttled.flush = function() {
    return timeout === null ? result : trailingEdge(Date.now());
  };
  
  // 是否有等待的调用
  throttled.pending = function() {
    return timeout !== null;
  };
  
  return throttled;
}
```

### 使用requestAnimationFrame的版本

```javascript
// 使用requestAnimationFrame的节流
function throttleRAF(func) {
  let ticking = false;
  
  return function(...args) {
    if (!ticking) {
      requestAnimationFrame(() => {
        func.apply(this, args);
        ticking = false;
      });
      ticking = true;
    }
  };
}

// 使用示例
const rafThrottle = throttleRAF(() => {
  console.log('RAF节流');
});

// 适用于动画相关场景
window.addEventListener('scroll', rafThrottle);
```

### 带最大等待时间的版本

```javascript
// 带最大等待时间的节流
function throttleWithMaxWait(func, wait, maxWait) {
  let timeout = null;
  let maxTimeout = null;
  let previous = 0;
  let lastArgs = null;
  let lastThis = null;
  let result = undefined;
  
  const invokeFunc = function(time) {
    const args = lastArgs;
    const thisArg = lastThis;
    
    lastArgs = lastThis = undefined;
    previous = time;
    result = func.apply(thisArg, args);
    return result;
  };
  
  const startTimer = function(pendingFunc, wait) {
    return setTimeout(pendingFunc, wait);
  };
  
  const shouldInvoke = function(time) {
    const timeSinceLastCall = time - previous;
    
    return (
      previous === 0 ||
      timeSinceLastCall >= wait ||
      timeSinceLastCall < 0 ||
      (maxWait && timeSinceLastCall >= maxWait)
    );
  };
  
  const trailingEdge = function(time) {
    timeout = null;
    
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    
    lastArgs = lastThis = undefined;
    return result;
  };
  
  const timerExpired = function() {
    const time = Date.now();
    
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    
    // 重新启动定时器
    const remaining = wait - (time - previous);
    timeout = startTimer(timerExpired, remaining);
  };
  
  const throttled = function(...args) {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);
    
    lastArgs = args;
    lastThis = this;
    
    if (isInvoking) {
      if (timeout === null) {
        previous = time;
        
        // 设置最大等待定时器
        if (maxWait) {
          maxTimeout = startTimer(() => {
            if (lastArgs) {
              invokeFunc(Date.now());
            }
          }, maxWait);
        }
        
        return invokeFunc(time);
      }
      
      if (maxWait) {
        timeout = startTimer(timerExpired, wait);
        return invokeFunc(time);
      }
    }
    
    if (timeout === null) {
      timeout = startTimer(timerExpired, wait);
    }
    
    return result;
  };
  
  throttled.cancel = function() {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    if (maxTimeout !== null) {
      clearTimeout(maxTimeout);
    }
    
    previous = 0;
    timeout = maxTimeout = null;
    lastArgs = lastThis = undefined;
  };
  
  return throttled;
}
```

### 测试用例

```javascript
// 测试函数
function testThrottle() {
  // 时间戳版本测试
  let timestampCount = 0;
  const timestampThrottle = throttleTimestamp(() => {
    timestampCount++;
    console.log('时间戳版执行:', timestampCount);
  }, 100);
  
  // 快速连续调用
  const interval1 = setInterval(timestampThrottle, 10);
  
  setTimeout(() => {
    clearInterval(interval1);
    console.log('时间戳版测试完成，执行次数:', timestampCount);
  }, 500);
  
  // 定时器版本测试
  let timerCount = 0;
  const timerThrottle = throttleTimer(() => {
    timerCount++;
    console.log('定时器版执行:', timerCount);
  }, 100);
  
  const interval2 = setInterval(timerThrottle, 10);
  
  setTimeout(() => {
    clearInterval(interval2);
    console.log('定时器版测试完成，执行次数:', timerCount);
  }, 500);
  
  // 完整版本测试
  let fullCount = 0;
  const fullThrottle = throttle(() => {
    fullCount++;
    console.log('完整版执行:', fullCount);
  }, 100, { leading: true, trailing: true });
  
  const interval3 = setInterval(fullThrottle, 10);
  
  setTimeout(() => {
    clearInterval(interval3);
    console.log('完整版测试完成，执行次数:', fullCount);
  }, 500);
  
  // leading和trailing测试
  console.log('\nleading和trailing测试:');
  
  // leading: false, trailing: true
  const noLeading = throttle(() => {
    console.log('noLeading执行');
  }, 100, { leading: false });
  
  noLeading();
  noLeading();
  noLeading();
  
  // leading: true, trailing: false
  const noTrailing = throttle(() => {
    console.log('noTrailing执行');
  }, 100, { trailing: false });
  
  noTrailing();
  noTrailing();
  noTrailing();
  
  // cancel测试
  let cancelCount = 0;
  const throttleWithCancel = throttle(() => {
    cancelCount++;
  }, 100);
  
  throttleWithCancel();
  throttleWithCancel();
  throttleWithCancel.cancel();
  
  setTimeout(() => {
    console.log('cancel测试 - count应为0:', cancelCount === 0);
  }, 200);
  
  // this绑定测试
  const obj = {
    value: 0,
    increment: throttle(function() {
      this.value++;
    }, 50)
  };
  
  obj.increment();
  obj.increment();
  
  setTimeout(() => {
    console.log('this绑定测试 - value应为1:', obj.value === 1);
  }, 100);
}

testThrottle();
```

### 性能对比

```javascript
// 性能对比测试
function performanceComparison() {
  const iterations = 100000;
  const func = () => {};
  const wait = 100;
  
  // 时间戳版本
  console.time('时间戳版本');
  const timestampThrottle = throttleTimestamp(func, wait);
  for (let i = 0; i < iterations; i++) {
    timestampThrottle();
  }
  console.timeEnd('时间戳版本');
  
  // 定时器版本
  console.time('定时器版本');
  const timerThrottle = throttleTimer(func, wait);
  for (let i = 0; i < iterations; i++) {
    timerThrottle();
  }
  console.timeEnd('定时器版本');
  
  // 完整版本
  console.time('完整版本');
  const fullThrottle = throttle(func, wait);
  for (let i = 0; i < iterations; i++) {
    fullThrottle();
  }
  console.timeEnd('完整版本');
}
```

## 扩展问题

### 追问1：时间戳版和定时器版的区别？

时间戳版立即执行第一次，定时器版延迟执行第一次；时间戳版不保证最后一次执行，定时器版保证最后一次执行。

### 追问2：如何实现一个同时支持leading和trailing的节流？

结合时间戳和定时器，根据配置控制首尾执行。

### 追问3：节流和防抖的选择标准？

节流适合持续触发的事件（如滚动），防抖适合触发后停止的事件（如输入）。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 时间计算错误 | 使用Date.now()获取准确时间 |
| 忽略leading控制 | 正确处理第一次执行时机 |
| 忽略trailing控制 | 确保最后一次执行的处理 |
| this丢失 | 使用apply或call绑定this |
| 参数丢失 | 使用剩余参数保存args |

## 相关题目

- 手写防抖函数
- requestAnimationFrame原理
- 函数柯里化
- 事件循环机制

## 适用场景

节流函数常见于：

1. **滚动事件**：页面滚动时的性能优化
2. **鼠标移动**：mousemove事件的节流处理
3. **窗口调整**：resize事件的节流处理
4. **按钮点击**：限制点击频率
5. **动画渲染**：控制动画帧率

## 注意事项

1. **执行时机**：理解leading和trailing的作用
2. **时间精度**：注意系统时间可能被调整
3. **内存管理**：提供cancel方法清理定时器
4. **性能考虑**：根据场景选择合适的实现方式
5. **边界情况**：处理wait为0或负数的情况

## 总结

手写节流函数的核心要点：

1. **时间控制**：通过时间戳或定时器控制执行频率
2. **首尾执行**：支持leading和trailing配置
3. **this和参数**：确保执行时上下文正确
4. **多种实现**：理解不同实现方式的优缺点
5. **额外功能**：提供cancel、flush等实用方法

节流函数是前端性能优化的重要工具，掌握其实现有助于理解事件处理和性能优化的核心概念。

