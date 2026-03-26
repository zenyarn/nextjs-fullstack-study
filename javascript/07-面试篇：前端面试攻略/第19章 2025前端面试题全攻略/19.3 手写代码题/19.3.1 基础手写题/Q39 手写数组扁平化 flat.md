# 手写数组扁平化 flat

## 概述

数组扁平化是指将多维数组转换为一维数组的过程。这是JavaScript中的经典面试题，主要考察对数组操作、递归、迭代、边界处理等核心概念的理解。数组扁平化在实际开发中应用广泛，如数据处理、树结构转换、配置合并等场景。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 递归实现 | 使用递归处理嵌套数组 |
| 迭代实现 | 使用循环和栈处理嵌套数组 |
| 深度控制 | 控制扁平化的深度 |
| 类型判断 | 准确判断数组类型 |
| 性能优化 | 避免不必要的数组操作 |

## 题目

手写一个数组扁平化函数，实现类似Array.prototype.flat的功能。

```javascript
// 测试用例
const arr = [1, [2, [3, [4, 5]]], 6];
console.log(flat(arr)); // [1, 2, 3, [4, 5], 6] (默认深度1)
console.log(flat(arr, 2)); // [1, 2, 3, 4, 5, 6] (深度2)
console.log(flat(arr, Infinity)); // [1, 2, 3, 4, 5, 6] (完全扁平)
```

## 标准答案

```javascript
function flat(arr, depth = 1) {
  const result = [];
  
  function flatten(array, currentDepth) {
    for (const item of array) {
      if (Array.isArray(item) && currentDepth < depth) {
        flatten(item, currentDepth + 1);
      } else {
        result.push(item);
      }
    }
  }
  
  flatten(arr, 0);
  return result;
}
```

## 答题思路

### 第一步：理解需求

将嵌套数组按照指定深度展开成一维数组。

### 第二步：递归实现

使用递归遍历数组，遇到数组则递归处理。

### 第三步：深度控制

根据深度参数决定是否继续展开嵌套数组。

### 第四步：迭代实现

使用栈或队列实现非递归版本。

### 第五步：边界处理

处理空数组、非数组输入、无限深度等情况。

## 代码实现

### 基础递归版本

```javascript
// 基础递归实现（完全扁平）
function flatBasic(arr) {
  const result = [];
  
  function flatten(array) {
    for (const item of array) {
      if (Array.isArray(item)) {
        flatten(item);
      } else {
        result.push(item);
      }
    }
  }
  
  flatten(arr);
  return result;
}
```

### 带深度控制的递归版本

```javascript
// 带深度控制的递归实现
function flat(arr, depth = 1) {
  const result = [];
  
  if (depth <= 0) {
    return arr.slice();
  }
  
  function flatten(array, currentDepth) {
    for (const item of array) {
      if (Array.isArray(item) && currentDepth < depth) {
        flatten(item, currentDepth + 1);
      } else {
        result.push(item);
      }
    }
  }
  
  flatten(arr, 0);
  return result;
}
```

### 迭代版本（使用栈）

```javascript
// 迭代实现（使用栈）
function flatIterative(arr, depth = 1) {
  const result = [];
  const stack = [];
  
  // 初始化栈
  for (let i = arr.length - 1; i >= 0; i--) {
    stack.push({ item: arr[i], depth: 0 });
  }
  
  while (stack.length > 0) {
    const { item, depth: currentDepth } = stack.pop();
    
    if (Array.isArray(item) && currentDepth < depth) {
      // 逆序压入栈，保持原顺序
      for (let i = item.length - 1; i >= 0; i--) {
        stack.push({ item: item[i], depth: currentDepth + 1 });
      }
    } else {
      result.push(item);
    }
  }
  
  return result;
}
```

### 使用reduce实现

```javascript
// 使用reduce实现
function flatWithReduce(arr, depth = 1) {
  if (depth <= 0) {
    return arr.slice();
  }
  
  return arr.reduce((acc, item) => {
    if (Array.isArray(item)) {
      return acc.concat(flatWithReduce(item, depth - 1));
    } else {
      return acc.concat(item);
    }
  }, []);
}
```

### 使用Generator实现

```javascript
// 使用Generator实现
function* flatGenerator(arr, depth = 1) {
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      yield* flatGenerator(item, depth - 1);
    } else {
      yield item;
    }
  }
}

function flatWithGenerator(arr, depth = 1) {
  return Array.from(flatGenerator(arr, depth));
}
```

### 完整版本（支持所有特性）

```javascript
// 完整实现，支持所有Array.prototype.flat的特性
function flatComplete(arr, depth = 1) {
  // 参数验证
  if (!Array.isArray(arr)) {
    throw new TypeError('arr must be an array');
  }
  
  // 处理depth
  const maxDepth = depth === Infinity ? Number.MAX_SAFE_INTEGER : Math.floor(depth);
  
  if (maxDepth <= 0) {
    return arr.slice();
  }
  
  const result = [];
  
  function flatten(array, currentDepth) {
    for (let i = 0; i < array.length; i++) {
      const item = array[i];
      
      // 检查是否是数组
      if (Array.isArray(item) && currentDepth < maxDepth) {
        flatten(item, currentDepth + 1);
      } else {
        // 使用push添加元素，保持稀疏数组
        if (i in array) {
          result.push(item);
        }
      }
    }
  }
  
  flatten(arr, 0);
  return result;
}
```

### 性能优化版本

```javascript
// 性能优化版本
function flatOptimized(arr, depth = 1) {
  if (depth <= 0) return arr.slice();
  
  const result = [];
  const stack = [{ array: arr, index: 0, depth: 0 }];
  
  while (stack.length) {
    const { array, index, depth: currentDepth } = stack[stack.length - 1];
    
    if (index >= array.length) {
      stack.pop();
      continue;
    }
    
    const item = array[index];
    stack[stack.length - 1].index++;
    
    if (Array.isArray(item) && currentDepth < depth) {
      stack.push({ array: item, index: 0, depth: currentDepth + 1 });
    } else {
      result.push(item);
    }
  }
  
  return result;
}
```

### 测试用例

```javascript
// 测试函数
function testFlat() {
  // 基础测试
  const arr1 = [1, [2, [3, [4, 5]]], 6];
  console.log(flat(arr1)); // [1, 2, [3, [4, 5]], 6]
  console.log(flat(arr1, 2)); // [1, 2, 3, [4, 5], 6]
  console.log(flat(arr1, 3)); // [1, 2, 3, 4, 5, 6]
  console.log(flat(arr1, Infinity)); // [1, 2, 3, 4, 5, 6]
  
  // 空数组测试
  console.log(flat([])); // []
  console.log(flat([[], [[]]])); // []
  
  // 混合类型测试
  const arr2 = [1, 'a', [true, [null, [undefined]]]];
  console.log(flat(arr2, Infinity)); // [1, 'a', true, null, undefined]
  
  // 稀疏数组测试
  const arr3 = [1, , [3, , [5]]];
  console.log(flat(arr3, Infinity)); // [1, 3, 5]
  
  // 对象数组测试
  const arr4 = [{ a: 1 }, [{ b: 2 }, [{ c: 3 }]]];
  console.log(flat(arr4, Infinity)); // [{ a: 1 }, { b: 2 }, { c: 3 }]
  
  // 性能测试
  const largeArr = Array(1000).fill(0).map((_, i) => 
    i % 10 === 0 ? [i, [i + 1]] : i
  );
  
  console.time('flat');
  const result = flat(largeArr, Infinity);
  console.timeEnd('flat');
  console.log(result.length);
}

testFlat();
```

### 多种实现方式对比

```javascript
// 方式对比
const implementations = {
  recursive: flat,
  iterative: flatIterative,
  reduce: flatWithReduce,
  generator: flatWithGenerator,
  optimized: flatOptimized
};

// 性能对比测试
function performanceComparison() {
  const testArr = Array(100).fill(0).map((_, i) => 
    i % 5 === 0 ? [i, [i + 1, [i + 2]]] : i
  );
  
  Object.entries(implementations).forEach(([name, fn]) => {
    console.time(name);
    for (let i = 0; i < 1000; i++) {
      fn(testArr, Infinity);
    }
    console.timeEnd(name);
  });
}

// 功能对比测试
function featureComparison() {
  const testCases = [
    { arr: [1, [2, [3]]], depth: 1 },
    { arr: [1, [2, [3]]], depth: 2 },
    { arr: [1, [2, [3]]], depth: Infinity },
    { arr: [1, , [3, , [5]]], depth: Infinity },
    { arr: [], depth: 1 }
  ];
  
  testCases.forEach(({ arr, depth }, index) => {
    console.log(`\n测试用例 ${index + 1}:`, arr, 'depth:', depth);
    
    Object.entries(implementations).forEach(([name, fn]) => {
      try {
        const result = fn(arr, depth);
        console.log(`${name}:`, result);
      } catch (e) {
        console.log(`${name}: Error - ${e.message}`);
      }
    });
  });
}
```

### 处理特殊情况

```javascript
// 处理类数组对象
function flatArrayLike(arrayLike, depth = 1) {
  const arr = Array.from(arrayLike);
  return flat(arr, depth);
}

// 处理TypedArray
function flatTypedArray(typedArray, depth = 1) {
  const arr = Array.from(typedArray);
  return flat(arr, depth);
}

// 自定义扁平化规则
function flatWithCondition(arr, condition, depth = 1) {
  const result = [];
  
  function flatten(array, currentDepth) {
    for (const item of array) {
      if (condition(item) && currentDepth < depth) {
        flatten(item, currentDepth + 1);
      } else {
        result.push(item);
      }
    }
  }
  
  flatten(arr, 0);
  return result;
}

// 使用示例
const mixed = [1, [2, { items: [3, 4] }], 5];
const customResult = flatWithCondition(
  mixed,
  item => Array.isArray(item),
  Infinity
);
```

## 扩展问题

### 追问1：如何处理循环引用的数组？

使用WeakSet记录已访问的数组，避免无限循环。

### 追问2：reduce和递归的性能差异？

reduce版本代码简洁但性能较差，递归版本性能更好但可能栈溢出。

### 追问3：如何实现一个支持异步的扁平化？

使用async/await和Promise.all处理异步数组元素。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 忽略深度参数 | 正确处理depth参数控制扁平化程度 |
| 递归栈溢出 | 使用迭代或尾递归优化 |
| 顺序错误 | 注意压栈和出栈的顺序 |
| 类型判断错误 | 使用Array.isArray准确判断 |
| 性能问题 | 避免不必要的数组创建和复制 |

## 相关题目

- 数组去重
- 数组排序
- 树结构遍历
- 递归和迭代

## 适用场景

数组扁平化常见于：

1. **数据处理**：将嵌套数据结构展平
2. **配置合并**：合并多层配置对象
3. **路由处理**：处理嵌套路由结构
4. **DOM操作**：处理嵌套的DOM节点列表
5. **算法题**：树和图的遍历相关

## 注意事项

1. **性能考虑**：深层嵌套时递归可能导致栈溢出
2. **内存使用**：扁平化会创建新数组，增加内存使用
3. **稀疏数组**：正确处理空位元素
4. **类型保持**：保持原始元素的类型
5. **顺序保持**：确保元素的相对顺序不变

## 总结

手写数组扁平化的核心要点：

1. **递归实现**：使用递归处理嵌套结构
2. **深度控制**：根据参数控制扁平化程度
3. **迭代实现**：使用栈避免递归栈溢出
4. **性能优化**：选择合适的实现方式
5. **边界处理**：正确处理各种特殊情况

数组扁平化是JavaScript中的经典问题，掌握其实现有助于理解递归、迭代和数组操作等核心概念。

