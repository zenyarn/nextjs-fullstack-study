# 手写偏函数 partial

## 概述

偏函数（Partial）是一种固定函数的部分参数，返回一个接受剩余参数的新函数的技术。这是函数式编程的重要概念，手写偏函数是面试中的高频题，主要考察对闭包、参数绑定、函数预设、this绑定等核心概念的理解。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 闭包应用 | 使用闭包保存预设参数 |
| 参数绑定 | 固定部分参数，返回新函数 |
| this绑定 | 正确处理函数的this指向 |
| 占位符支持 | 支持占位符的高级特性 |
| 参数顺序 | 保持参数的正确顺序 |

## 题目

手写一个偏函数partial，支持固定参数和占位符功能。

```javascript
// 使用示例
function add(a, b, c) {
  return a + b + c;
}

const partialAdd = partial(add, 1);
console.log(partialAdd(2, 3)); // 6

const partialAdd2 = partial(add, 1, 2);
console.log(partialAdd2(3)); // 6

// 支持占位符
const _ = partial.placeholder;
const partialAdd3 = partial(add, _, 2, _);
console.log(partialAdd3(1, 3)); // 6
```

## 标准答案

```javascript
// 基础版本
function partial(func, ...presetArgs) {
  return function(...args) {
    return func.apply(this, [...presetArgs, ...args]);
  };
}

// 带占位符的版本
partial.placeholder = Symbol('placeholder');

function partialWithPlaceholder(func, ...presetArgs) {
  const placeholder = partial.placeholder;
  
  return function(...args) {
    const finalArgs = [];
    let argIndex = 0;
    
    // 处理预设参数
    for (const presetArg of presetArgs) {
      if (presetArg === placeholder) {
        // 使用传入的参数
        if (argIndex < args.length) {
          finalArgs.push(args[argIndex++]);
        }
      } else {
        // 使用预设参数
        finalArgs.push(presetArg);
      }
    }
    
    // 添加剩余参数
    while (argIndex < args.length) {
      finalArgs.push(args[argIndex++]);
    }
    
    return func.apply(this, finalArgs);
  };
}
```

## 答题思路

### 第一步：理解偏函数原理

偏函数是固定函数的部分参数，返回接受剩余参数的新函数。

### 第二步：参数预设

使用闭包保存预设的参数值。

### 第三步：参数合并

将预设参数和新传入的参数合并。

### 第四步：执行函数

使用合并后的参数执行原函数。

### 第五步：支持占位符

实现占位符功能，允许参数位置灵活填充。

## 代码实现

### 基础版本

```javascript
// 基础偏函数实现
function partial(func, ...presetArgs) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  return function(...args) {
    // 合并预设参数和新参数
    const allArgs = [...presetArgs, ...args];
    // 执行原函数
    return func.apply(this, allArgs);
  };
}

// 使用示例
function greet(greeting, name) {
  return `${greeting}, ${name}!`;
}

const sayHello = partial(greet, 'Hello');
console.log(sayHello('Alice')); // 'Hello, Alice!'
console.log(sayHello('Bob')); // 'Hello, Bob!'

const greetFormal = partial(greet, 'Good morning');
console.log(greetFormal('Mr. Smith')); // 'Good morning, Mr. Smith!'
```

### 带this绑定的版本

```javascript
// 带this绑定的偏函数
function partialWithContext(func, ...presetArgs) {
  return function(...args) {
    // 保持this绑定
    return func.apply(this, [...presetArgs, ...args]);
  };
}

// 使用示例
const obj = {
  prefix: 'Mr.',
  greet: function(title, name) {
    return `${title} ${this.prefix} ${name}`;
  }
};

const greetMr = partialWithContext(obj.greet, 'Hello');
console.log(greetMr.call(obj, 'John')); // 'Hello Mr. John'
```

### 支持占位符的版本

```javascript
// 支持占位符的偏函数
function partialWithPlaceholder(func, ...presetArgs) {
  const placeholder = partialWithPlaceholder.placeholder;
  
  return function(...args) {
    const finalArgs = [];
    let argIndex = 0;
    
    // 处理预设参数
    for (const presetArg of presetArgs) {
      if (presetArg === placeholder) {
        // 使用传入的参数
        if (argIndex < args.length) {
          finalArgs.push(args[argIndex++]);
        }
      } else {
        // 使用预设参数
        finalArgs.push(presetArg);
      }
    }
    
    // 添加剩余参数
    while (argIndex < args.length) {
      finalArgs.push(args[argIndex++]);
    }
    
    return func.apply(this, finalArgs);
  };
}

// 设置占位符
partialWithPlaceholder.placeholder = Symbol('placeholder');

// 使用示例
function multiply(a, b, c) {
  return a * b * c;
}

const _ = partialWithPlaceholder.placeholder;
const partialMultiply = partialWithPlaceholder(multiply, _, 5, _);

console.log(partialMultiply(2, 3)); // 2 * 5 * 3 = 30
console.log(partialMultiply(4, 6)); // 4 * 5 * 6 = 120
```

### 完整版本

```javascript
// 完整的偏函数实现
function partial(func, ...presetArgs) {
  // 参数验证
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }
  
  // 获取占位符
  const placeholder = partial.placeholder;
  
  return function(...args) {
    // 如果没有占位符，简单合并参数
    if (!presetArgs.includes(placeholder)) {
      return func.apply(this, [...presetArgs, ...args]);
    }
    
    // 处理占位符
    const finalArgs = [];
    let argIndex = 0;
    
    for (const presetArg of presetArgs) {
      if (presetArg === placeholder) {
        // 使用传入的参数
        if (argIndex < args.length) {
          finalArgs.push(args[argIndex++]);
        }
      } else {
        // 使用预设参数
        finalArgs.push(presetArg);
      }
    }
    
    // 添加剩余参数
    while (argIndex < args.length) {
      finalArgs.push(args[argIndex++]);
    }
    
    return func.apply(this, finalArgs);
  };
}

// 设置占位符
partial.placeholder = Symbol('placeholder');

// 带配置的偏函数
function createPartial(options = {}) {
  const {
    placeholder = Symbol('placeholder'),
    validateArgs = true
  } = options;
  
  return function partial(func, ...presetArgs) {
    if (validateArgs && typeof func !== 'function') {
      throw new TypeError('Expected a function');
    }
    
    return function(...args) {
      // 处理占位符
      const finalArgs = [];
      let argIndex = 0;
      
      for (const presetArg of presetArgs) {
        if (presetArg === placeholder) {
          if (argIndex < args.length) {
            finalArgs.push(args[argIndex++]);
          }
        } else {
          finalArgs.push(presetArg);
        }
      }
      
      while (argIndex < args.length) {
        finalArgs.push(args[argIndex++]);
      }
      
      return func.apply(this, finalArgs);
    };
  };
}
```

### 右偏函数

```javascript
// 右偏函数 - 从右开始预设参数
function partialRight(func, ...presetArgs) {
  return function(...args) {
    // 计算需要的参数个数
    const neededArgs = Math.max(func.length - presetArgs.length, 0);
    const actualArgs = args.slice(0, neededArgs);
    const allArgs = [...actualArgs, ...presetArgs];
    return func.apply(this, allArgs);
  };
}

// 使用示例
function greet(greeting, name, punctuation) {
  return `${greeting}, ${name}${punctuation}`;
}

const greetWithExclamation = partialRight(greet, '!');
console.log(greetWithExclamation('Hello', 'Alice')); // 'Hello, Alice!'

const greetFormal = partialRight(greet, '!', 'Dr.');
console.log(greetFormal('Hello')); // 'Hello, Dr.!'
```

### 柯里化偏函数

```javascript
// 柯里化偏函数
function partialCurry(func, ...presetArgs) {
  const curry = (fn, ...args) => {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...moreArgs) => curry.call(this, fn, ...args, ...moreArgs);
  };
  
  return curry(func, ...presetArgs);
}

// 使用示例
function add(a, b, c, d) {
  return a + b + c + d;
}

const curriedPartial = partialCurry(add, 1, 2);
console.log(curriedPartial(3)(4)); // 10
console.log(curriedPartial(3, 4)); // 10
```

### 带缓存的偏函数

```javascript
// 带缓存的偏函数
function partialWithCache(func, ...presetArgs) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify([...presetArgs, ...args]);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func.apply(this, [...presetArgs, ...args]);
    cache.set(key, result);
    return result;
  };
}

// 使用示例
function expensiveCalculation(x, y, z) {
  console.log('Performing expensive calculation...');
  return x * y * z;
}

const cachedPartial = partialWithCache(expensiveCalculation, 2, 3);
console.log(cachedPartial(4)); // 执行计算并输出 24
console.log(cachedPartial(4)); // 从缓存获取 24
```

### 测试用例

```javascript
// 测试函数
function testPartial() {
  // 基础测试
  function add(a, b, c) {
    return a + b + c;
  }
  
  const partialAdd = partial(add, 1);
  console.log('基础测试:', partialAdd(2, 3)); // 6
  
  // 多参数预设测试
  const partialAdd2 = partial(add, 1, 2);
  console.log('多参数预设测试:', partialAdd2(3)); // 6
  
  // 无预设参数测试
  const noPreset = partial(add);
  console.log('无预设参数测试:', noPreset(1, 2, 3)); // 6
  
  // 占位符测试
  const _ = partial.placeholder;
  const partialWithPlaceholder = partial(add, _, 2, _);
  console.log('占位符测试1:', partialWithPlaceholder(1, 3)); // 6
  console.log('占位符测试2:', partialWithPlaceholder(5, 10)); // 17
  
  // 复杂占位符测试
  const complexPartial = partial(add, _, _, _);
  console.log('复杂占位符测试:', complexPartial(1, 2, 3)); // 6
  
  // this绑定测试
  const obj = {
    multiplier: 10,
    multiply: function(a, b) {
      return this.multiplier * a * b;
    }
  };
  
  const partialMultiply = partial(obj.multiply, 2);
  console.log('this绑定测试:', partialMultiply.call(obj, 3)); // 60
  
  // 右偏函数测试
  function greet(greeting, name, punctuation) {
    return `${greeting}, ${name}${punctuation}`;
  }
  
  const greetRight = partialRight(greet, '!');
  console.log('右偏函数测试:', greetRight('Hello', 'Alice')); // 'Hello, Alice!'
  
  // 实际应用测试
  const fetch = partial(fetch, 'https://api.example.com/users');
  // fetch().then(...);
  
  // 数组操作测试
  const map = partial(Array.prototype.map, Array.prototype);
  const double = map(x => x * 2);
  console.log('数组操作测试:', double.call([1, 2, 3])); // [2, 4, 6]
  
  // 事件处理测试
  const addEventListener = partial(document.addEventListener, 'click');
  // addEventListener(handler);
  
  // 缓存测试
  let count = 0;
  const countFunction = (x, y) => {
    count++;
    return x + y;
  };
  
  const cachedPartial = partialWithCache(countFunction, 5);
  console.log('缓存测试1:', cachedPartial(10), count); // 15, 1
  console.log('缓存测试2:', cachedPartial(10), count); // 15, 1
}

testPartial();
```

### 性能测试

```javascript
// 性能测试
function performanceTest() {
  const iterations = 100000;
  
  function add(a, b, c) {
    return a + b + c;
  }
  
  // 测试偏函数
  console.time('偏函数');
  const partialAdd = partial(add, 1);
  for (let i = 0; i < iterations; i++) {
    partialAdd(2, 3);
  }
  console.timeEnd('偏函数');
  
  // 测试直接调用
  console.time('直接调用');
  for (let i = 0; i < iterations; i++) {
    add(1, 2, 3);
  }
  console.timeEnd('直接调用');
  
  // 测试bind
  console.time('bind');
  const bindAdd = add.bind(null, 1);
  for (let i = 0; i < iterations; i++) {
    bindAdd(2, 3);
  }
  console.timeEnd('bind');
}
```

## 扩展问题

### 追问1：偏函数和柯里化的区别？

偏函数固定部分参数返回新函数，柯里化将多参数函数转换为单参数函数序列。

### 追问2：偏函数和bind的区别？

偏函数更灵活，支持占位符；bind固定this和部分参数，不支持占位符。

### 追问3：偏函数的应用场景？

参数预设、函数复用、配置默认值、事件处理等。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 参数顺序错误 | 正确处理预设参数和新参数的顺序 |
| this丢失 | 使用apply或call绑定this |
| 占位符处理错误 | 正确替换占位符位置 |
| 参数长度判断错误 | 不依赖函数的length属性 |
| 性能考虑不足 | 避免过度使用偏函数 |

## 相关题目

- 函数柯里化
- 函数组合
- bind方法实现
- 高阶函数应用

## 适用场景

偏函数常见于：

1. **参数预设**：固定函数的部分参数
2. **配置默认值**：设置函数的默认配置
3. **事件处理**：预设事件处理器参数
4. **API调用**：固定API的部分参数
5. **函数复用**：创建可复用的函数变体

## 注意事项

1. **参数顺序**：注意参数的顺序和位置
2. **this绑定**：确保执行时this正确
3. **占位符**：占位符实现相对复杂
4. **性能考虑**：偏函数会有一定的性能开销
5. **调试困难**：偏函数后的调试较困难

## 总结

手写偏函数的核心要点：

1. **参数预设**：固定函数的部分参数
2. **闭包应用**：使用闭包保存预设参数
3. **参数合并**：正确合并预设和新传入的参数
4. **占位符支持**：实现灵活的参数填充
5. **this绑定**：确保函数执行时this正确

偏函数是函数式编程的重要技术，掌握其实现有助于理解高阶函数、闭包等JavaScript核心概念，提升代码的复用性和灵活性。

