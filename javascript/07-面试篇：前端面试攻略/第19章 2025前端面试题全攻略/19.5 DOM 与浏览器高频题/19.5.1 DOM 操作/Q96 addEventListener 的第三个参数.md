# addEventListener 的第三个参数？

## 概述

addEventListener的第三个参数控制事件监听器在事件流的哪个阶段触发。这个参数可以是布尔值（表示是否在捕获阶段触发）或对象（提供更多配置选项）。理解这个参数对于精确控制事件处理时机、实现复杂交互逻辑和优化性能至关重要。

## 考察分析

| 考察点 | 说明 |
|-------|------|
| useCapture | 布尔值，控制捕获阶段 |
| options对象 | 新的配置方式 |
| capture | 是否在捕获阶段 |
| once | 只触发一次 |
| passive | 提升滚动性能 |
| signal | 用于取消监听 |
| 优先级 | 捕获阶段优先于冒泡阶段 |
| 兼容性 | options对象较新 |

## 题目

请详细说明addEventListener第三个参数的各种用法。

```javascript
element.addEventListener('click', handler, true);
element.addEventListener('click', handler, { capture: true });
element.addEventListener('click', handler, { once: true });
element.addEventListener('click', handler, { passive: true });

// 这些写法有什么区别？
```

## 标准答案

第三个参数的两种形式：

1. **布尔值形式**：
   - true：在捕获阶段触发
   - false（默认）：在冒泡阶段触发

2. **对象形式**：
   - capture：是否在捕获阶段
   - once：是否只触发一次
   - passive：是否为被动监听器
   - signal：用于AbortController取消监听

## 答题思路

### 第一步：理解参数演变

从布尔值到对象的历史演变。

### 第二步：掌握布尔值用法

理解capture参数的作用。

### 第三步：学习对象配置

掌握各个配置选项。

### 第四步：实际应用场景

展示不同配置的用途。

### 第五步：最佳实践

给出使用建议。

## 代码实现

### 布尔值参数详解

```javascript
// HTML结构示例
/*
<div id="outer">
  <div id="middle">
    <div id="inner">点击我</div>
  </div>
</div>
*/

const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');

// 1. 默认情况（冒泡阶段）
function bubblePhaseDemo() {
  outer.addEventListener('click', () => {
    console.log('Outer - 冒泡阶段');
  });
  
  middle.addEventListener('click', () => {
    console.log('Middle - 冒泡阶段');
  });
  
  inner.addEventListener('click', () => {
    console.log('Inner - 冒泡阶段');
  });
  
  // 点击inner输出顺序：
  // Inner - 冒泡阶段
  // Middle - 冒泡阶段
  // Outer - 冒泡阶段
}

// 2. 捕获阶段
function capturePhaseDemo() {
  outer.addEventListener('click', () => {
    console.log('Outer - 捕获阶段');
  }, true);
  
  middle.addEventListener('click', () => {
    console.log('Middle - 捕获阶段');
  }, true);
  
  inner.addEventListener('click', () => {
    console.log('Inner - 捕获阶段');
  }, true);
  
  // 点击inner输出顺序：
  // Outer - 捕获阶段
  // Middle - 捕获阶段
  // Inner - 捕获阶段
}

// 3. 混合使用
function mixedPhaseDemo() {
  // 捕获阶段
  outer.addEventListener('click', () => {
    console.log('1. Outer - 捕获阶段');
  }, true);
  
  middle.addEventListener('click', () => {
    console.log('2. Middle - 捕获阶段');
  }, true);
  
  // 目标阶段（默认）
  inner.addEventListener('click', () => {
    console.log('3. Inner - 目标阶段');
  });
  
  // 冒泡阶段
  inner.addEventListener('click', () => {
    console.log('4. Inner - 目标阶段（第二个）');
  });
  
  middle.addEventListener('click', () => {
    console.log('5. Middle - 冒泡阶段');
  });
  
  outer.addEventListener('click', () => {
    console.log('6. Outer - 冒泡阶段');
  });
}

// 4. 实际应用：优先处理
function priorityHandling() {
  // 父元素先处理，决定是否允许子元素处理
  document.addEventListener('click', (e) => {
    if (e.target.matches('.disabled')) {
      e.stopPropagation();
      console.log('元素被禁用，阻止操作');
    }
  }, true);
  
  // 子元素后处理
  document.addEventListener('click', (e) => {
    if (e.target.matches('.button')) {
      console.log('按钮被点击');
    }
  });
}

// 5. 事件拦截
function eventInterception() {
  // 在捕获阶段拦截所有点击
  document.addEventListener('click', (e) => {
    if (e.target.matches('.intercept')) {
      console.log('在捕获阶段拦截');
      e.stopPropagation();
    }
  }, true);
  
  // 这个不会被执行
  document.addEventListener('click', (e) => {
    if (e.target.matches('.intercept')) {
      console.log('不会执行');
    }
  });
}
```

### 对象参数详解

```javascript
// 1. capture 选项
function captureOptionDemo() {
  const button = document.getElementById('button');
  
  // 等同于 addEventListener('click', handler, true)
  button.addEventListener('click', () => {
    console.log('捕获阶段触发');
  }, { capture: true });
  
  // 等同于 addEventListener('click', handler, false)
  button.addEventListener('click', () => {
    console.log('冒泡阶段触发');
  }, { capture: false });
}

// 2. once 选项
function onceOptionDemo() {
  const button = document.getElementById('button');
  
  button.addEventListener('click', () => {
    console.log('只会触发一次');
  }, { once: true });
  
  // 第二次点击不会触发
  // 自动移除监听器
}

// 3. passive 选项
function passiveOptionDemo() {
  // 滚动事件使用passive提升性能
  document.addEventListener('touchstart', (e) => {
    // 不能调用 preventDefault()
    console.log('触摸开始');
  }, { passive: true });
  
  // 滚动事件
  window.addEventListener('wheel', (e) => {
    // 不能阻止默认滚动行为
    console.log('滚轮滚动');
  }, { passive: true });
  
  // 检查passive支持
  function supportsPassive() {
    let passiveSupported = false;
    
    try {
      const options = Object.defineProperty({}, 'passive', {
        get: () => {
          passiveSupported = true;
          return false;
        }
      });
      
      window.addEventListener('test', null, options);
    } catch (err) {
      passiveSupported = false;
    }
    
    return passiveSupported;
  }
  
  console.log('支持passive:', supportsPassive());
}

// 4. signal 选项
function signalOptionDemo() {
  const button = document.getElementById('button');
  const controller = new AbortController();
  const signal = controller.signal;
  
  button.addEventListener('click', () => {
    console.log('点击事件');
  }, { signal });
  
  // 5秒后移除监听器
  setTimeout(() => {
    controller.abort();
    console.log('事件监听器已移除');
  }, 5000);
  
  // 也可以手动移除
  // button.removeEventListener('click', handler, { signal });
}

// 5. 组合选项
function combinedOptionsDemo() {
  const element = document.getElementById('element');
  
  element.addEventListener('click', (e) => {
    console.log('捕获阶段，只触发一次，不能阻止默认行为');
  }, {
    capture: true,
    once: true,
    passive: true
  });
}
```

### 实际应用示例

```javascript
// 1. 智能滚动处理
class ScrollHandler {
  constructor() {
    this.isScrolling = false;
    this.scrollTimeout = null;
    this.init();
  }
  
  init() {
    // 使用passive提升滚动性能
    window.addEventListener('wheel', this.handleWheel.bind(this), {
      passive: true
    });
    
    // 触摸设备
    window.addEventListener('touchmove', this.handleTouchMove.bind(this), {
      passive: true
    });
    
    // 需要阻止默认行为的滚动
    document.addEventListener('wheel', this.handlePreventableWheel.bind(this), {
      passive: false,
      capture: true
    });
  }
  
  handleWheel(e) {
    if (!this.isScrolling) {
      this.isScrolling = true;
      document.body.classList.add('scrolling');
    }
    
    clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
      document.body.classList.remove('scrolling');
    }, 100);
  }
  
  handleTouchMove(e) {
    // 处理触摸滚动
    console.log('触摸滚动中');
  }
  
  handlePreventableWheel(e) {
    // 检查是否需要阻止默认滚动
    if (e.target.closest('.no-scroll')) {
      e.preventDefault();
    }
  }
}

// 2. 一次性事件管理
class OneTimeEventManager {
  constructor() {
    this.listeners = new Map();
  }
  
  once(element, type, handler, options = {}) {
    const wrappedHandler = (e) => {
      handler(e);
      cleanup();
    };
    
    const cleanup = () => {
      element.removeEventListener(type, wrappedHandler, options);
      this.listeners.delete(wrappedHandler);
    };
    
    element.addEventListener(type, wrappedHandler, {
      ...options,
      once: false // 手动管理
    });
    
    this.listeners.set(wrappedHandler, cleanup);
    
    return cleanup;
  }
  
  onceWithTimeout(element, type, handler, timeout = 5000) {
    const cleanup = this.once(element, type, handler);
    
    setTimeout(() => {
      cleanup();
      console.log('事件超时，自动移除');
    }, timeout);
  }
}

// 3. 可取消的事件监听器
class CancellableEventListener {
  constructor() {
    this.controllers = new Map();
  }
  
  add(element, type, handler, options = {}) {
    const controller = new AbortController();
    const signal = controller.signal;
    
    element.addEventListener(type, handler, {
      ...options,
      signal
    });
    
    const key = `${element.tagName}_${type}`;
    this.controllers.set(key, controller);
    
    return () => controller.abort();
  }
  
  remove(element, type) {
    const key = `${element.tagName}_${type}`;
    const controller = this.controllers.get(key);
    
    if (controller) {
      controller.abort();
      this.controllers.delete(key);
    }
  }
  
  removeAll() {
    for (const controller of this.controllers.values()) {
      controller.abort();
    }
    this.controllers.clear();
  }
}

// 4. 事件优先级系统
class PriorityEventManager {
  constructor() {
    this.handlers = new Map();
  }
  
  add(element, type, handler, priority = 0, options = {}) {
    const key = `${element.tagName}_${type}`;
    
    if (!this.handlers.has(key)) {
      this.handlers.set(key, []);
      
      // 创建统一处理器
      element.addEventListener(type, (e) => {
        const handlers = this.handlers.get(key);
        const sortedHandlers = [...handlers]
          .sort((a, b) => b.priority - a.priority);
        
        for (const { handler, options } of sortedHandlers) {
          if (options.capture && e.eventPhase !== Event.CAPTURING_PHASE) {
            continue;
          }
          
          if (!options.capture && e.eventPhase === Event.CAPTURING_PHASE) {
            continue;
          }
          
          handler(e);
          
          if (options.stopImmediate) {
            break;
          }
        }
      }, { capture: true });
    }
    
    this.handlers.get(key).push({ handler, priority, options });
  }
  
  remove(element, type, handler) {
    const key = `${element.tagName}_${type}`;
    const handlers = this.handlers.get(key);
    
    if (handlers) {
      const index = handlers.findIndex(h => h.handler === handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }
}

// 5. 性能监控的事件监听器
class PerformanceAwareListener {
  constructor() {
    this.metrics = new Map();
    this.threshold = 16; // 60fps
  }
  
  add(element, type, handler, options = {}) {
    const wrappedHandler = (e) => {
      const start = performance.now();
      
      handler(e);
      
      const duration = performance.now() - start;
      
      if (duration > this.threshold) {
        console.warn(`事件处理耗时 ${duration.toFixed(2)}ms，超过阈值 ${this.threshold}ms`);
        this.recordMetric(type, duration);
      }
    };
    
    element.addEventListener(type, wrappedHandler, options);
    
    return wrappedHandler;
  }
  
  recordMetric(type, duration) {
    if (!this.metrics.has(type)) {
      this.metrics.set(type, {
        count: 0,
        totalDuration: 0,
        maxDuration: 0
      });
    }
    
    const metric = this.metrics.get(type);
    metric.count++;
    metric.totalDuration += duration;
    metric.maxDuration = Math.max(metric.maxDuration, duration);
  }
  
  getMetrics() {
    const result = {};
    
    for (const [type, metric] of this.metrics) {
      result[type] = {
        count: metric.count,
        averageDuration: metric.totalDuration / metric.count,
        maxDuration: metric.maxDuration
      };
    }
    
    return result;
  }
}
```

### 高级应用模式

```javascript
// 1. 条件性事件监听
class ConditionalListener {
  constructor() {
    this.conditions = new Map();
  }
  
  add(element, type, condition, handler, options = {}) {
    const wrappedHandler = (e) => {
      if (condition(e)) {
        handler(e);
      }
    };
    
    element.addEventListener(type, wrappedHandler, options);
    
    return wrappedHandler;
  }
  
  addWithDebounce(element, type, condition, handler, delay = 300) {
    let timeoutId;
    
    return this.add(element, type, condition, (e) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => handler(e), delay);
    });
  }
  
  addWithThrottle(element, type, condition, handler, delay = 100) {
    let lastCall = 0;
    
    return this.add(element, type, condition, (e) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        handler(e);
      }
    });
  }
}

// 2. 事件监听器池
class ListenerPool {
  constructor() {
    this.pool = new Map();
    this.active = new Set();
  }
  
  acquire(element, type, handler, options = {}) {
    const key = this.createKey(element, type, options);
    
    let listener = this.pool.get(key);
    
    if (!listener) {
      listener = {
        element,
        type,
        handler,
        options,
        ref: null,
        inUse: false
      };
      
      this.pool.set(key, listener);
    }
    
    if (!listener.inUse) {
      listener.ref = element.addEventListener(type, handler, options);
      listener.inUse = true;
      this.active.add(listener);
    }
    
    return listener;
  }
  
  release(listener) {
    if (listener.inUse) {
      listener.element.removeEventListener(
        listener.type,
        listener.handler,
        listener.options
      );
      
      listener.inUse = false;
      listener.ref = null;
      this.active.delete(listener);
    }
  }
  
  createKey(element, type, options) {
    return `${element.tagName}_${type}_${JSON.stringify(options)}`;
  }
}

// 3. 事件监听器调试器
class ListenerDebugger {
  constructor() {
    this.listeners = new Map();
    this.originalAdd = EventTarget.prototype.addEventListener;
    this.originalRemove = EventTarget.prototype.removeEventListener;
    this.enabled = false;
  }
  
  enable() {
    if (this.enabled) return;
    
    this.enabled = true;
    const self = this;
    
    EventTarget.prototype.addEventListener = function(type, listener, options) {
      const info = {
        element: this,
        type,
        listener,
        options,
        addedAt: Date.now(),
        stack: new Error().stack
      };
      
      const key = self.generateKey(this, type, options);
      
      if (!self.listeners.has(key)) {
        self.listeners.set(key, []);
      }
      
      self.listeners.get(key).push(info);
      
      if (self.enabled) {
        console.log('addEventListener:', info);
      }
      
      return self.originalAdd.call(this, type, listener, options);
    };
    
    EventTarget.prototype.removeEventListener = function(type, listener, options) {
      const key = self.generateKey(this, type, options);
      const listeners = self.listeners.get(key);
      
      if (listeners) {
        const index = listeners.findIndex(l => l.listener === listener);
        if (index > -1) {
          const removed = listeners.splice(index, 1)[0];
          
          if (self.enabled) {
            console.log('removeEventListener:', removed);
          }
        }
      }
      
      return self.originalRemove.call(this, type, listener, options);
    };
  }
  
  disable() {
    if (!this.enabled) return;
    
    this.enabled = false;
    EventTarget.prototype.addEventListener = this.originalAdd;
    EventTarget.prototype.removeEventListener = this.originalRemove;
  }
  
  generateKey(element, type, options) {
    return `${element.tagName}_${type}_${JSON.stringify(options)}`;
  }
  
  getListeners(element, type) {
    const result = [];
    
    for (const [key, listeners] of this.listeners) {
      for (const listener of listeners) {
        if (listener.element === element && listener.type === type) {
          result.push(listener);
        }
      }
    }
    
    return result;
  }
  
  getAllListeners() {
    const result = {};
    
    for (const [key, listeners] of this.listeners) {
      result[key] = listeners;
    }
    
    return result;
  }
}

// 4. 响应式事件监听
class ResponsiveListener {
  constructor() {
    this.mediaQueries = new Map();
    this.listeners = new Map();
  }
  
  add(mediaQuery, element, type, handler, options = {}) {
    const mq = window.matchMedia(mediaQuery);
    
    const handleChange = (e) => {
      if (e.matches) {
        element.addEventListener(type, handler, options);
      } else {
        element.removeEventListener(type, handler, options);
      }
    };
    
    mq.addListener(handleChange);
    handleChange({ matches: mq.matches });
    
    const key = `${mediaQuery}_${element.tagName}_${type}`;
    
    this.mediaQueries.set(key, {
      mq,
      handleChange
    });
    
    this.listeners.set(key, {
      element,
      type,
      handler,
      options
    });
  }
  
  remove(mediaQuery, element, type) {
    const key = `${mediaQuery}_${element.tagName}_${type}`;
    
    const mqData = this.mediaQueries.get(key);
    if (mqData) {
      mqData.mq.removeListener(mqData.handleChange);
      this.mediaQueries.delete(key);
    }
    
    const listener = this.listeners.get(key);
    if (listener) {
      listener.element.removeEventListener(
        listener.type,
        listener.handler,
        listener.options
      );
      this.listeners.delete(key);
    }
  }
}
```

## 扩展问题

### 追问1：passive选项为什么能提升性能？

告诉浏览器不会调用preventDefault，浏览器可以优化滚动。

### 追问2：once选项和手动removeEventListener的区别？

once自动移除，更简洁；手动移除更灵活。

### 追问3：signal选项的优势？

可以批量取消监听器，更方便的管理。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 混淆布尔值和对象 | 理解两种形式的区别 |
| 忽略浏览器兼容性 | 检查新特性支持 |
| 过度使用passive | 需要preventDefault时不能用 |
| 忘记清理监听器 | 使用once或signal自动管理 |
| 错误的捕获时机 | 理解事件流的阶段顺序 |

## 相关题目

- 事件流机制
- 事件委托原理
- 性能优化技巧
- 事件对象详解

## 适用场景

addEventListener参数配置适用于：

1. **性能优化**：passive提升滚动性能
2. **一次性操作**：once用于初始化等
3. **事件拦截**：capture提前处理
4. **资源管理**：signal批量清理
5. **移动端优化**：触摸事件优化

## 注意事项

1. **浏览器兼容**：新选项需要polyfill
2. **性能考虑**：合理使用passive选项
3. **内存管理**：及时移除不需要的监听器
4. **调试困难**：复杂配置可能增加调试难度
5. **优先级理解**：捕获阶段优先于冒泡阶段

## 总结

addEventListener第三个参数的重要性：

1. **精确控制**：控制事件触发时机
2. **性能优化**：passive提升滚动性能
3. **生命周期管理**：once自动清理
4. **资源管理**：signal批量控制
5. **功能增强**：提供更多配置选项

深入理解这些参数能够帮助开发者编写更高效、更可控的事件处理代码。

