# ES2023 的数组新方法 `toReversed`、`toSorted` 等

## 概述

ES2023引入了四个新的数组方法：toReversed()、toSorted()、toSpliced()和with()。这些方法与原有的reverse()、sort()、splice()等方法不同，它们不会修改原数组，而是返回修改后的新数组。这些方法遵循函数式编程的不变性原则，让代码更安全、更可预测，特别适合React等需要不可变数据的框架。

## 考察点

| 考察点 | 说明 |
|-------|------|
| 不变性 | 返回新数组，不修改原数组 |
| toReversed | 反转数组的不可变版本 |
| toSorted | 排序数组的不可变版本 |
| toSpliced | 删除/插入元素的不可变版本 |
| with | 替换指定位置元素的不可变版本 |
| 对比旧方法 | 与reverse/sort/splice的区别 |
| 性能考虑 | 内存使用和性能特点 |

## 题目

请详细说明ES2023引入的数组新方法及其使用场景。

```javascript
// 旧方法 - 修改原数组
const arr1 = [3, 1, 2];
arr1.sort();
console.log(arr1); // [1, 2, 3] (原数组被修改)

// 新方法 - 返回新数组
const arr2 = [3, 1, 2];
const sorted = arr2.toSorted();
console.log(arr2); // [3, 1, 2] (原数组不变)
console.log(sorted); // [1, 2, 3] (新数组)
```

## 标准答案

ES2023数组新方法的核心特性：

1. **toReversed()**：
   - 返回反转后的新数组
   - 等同于[...arr].reverse()

2. **toSorted()**：
   - 返回排序后的新数组
   - 接受比较函数参数
   - 等同于[...arr].sort()

3. **toSpliced()**：
   - 返回删除/插入后的新数组
   - 参数与splice相同
   - 等同于[...arr].splice()

4. **with()**：
   - 返回替换指定元素后的新数组
   - 参数：with(index, value)
   - 等同于const newArr = [...arr]; newArr[index] = value;

## 答题思路

### 第一步：理解不变性原则

了解为什么需要不可变方法。

### 第二步：掌握每个新方法的用法

学习四个方法的具体用法。

### 第三步：对比旧方法

理解新旧方法的本质区别。

### 第四步：分析实际应用场景

了解在React、Redux等场景中的应用。

### 第五步：性能和最佳实践

了解性能考虑和使用建议。

## 代码实现

### toReversed()方法

```javascript
// 1. 基础用法
const arr = [1, 2, 3, 4, 5];
const reversed = arr.toReversed();

console.log('原数组:', arr);      // [1, 2, 3, 4, 5]
console.log('新数组:', reversed); // [5, 4, 3, 2, 1]

// 2. 对比reverse()
const arr2 = [1, 2, 3];
const reversed2 = arr2.reverse();

console.log('reverse()后:', arr2);    // [3, 2, 1] (原数组被修改)

const arr3 = [1, 2, 3];
const reversed3 = arr3.toReversed();

console.log('toReversed()后:', arr3);    // [1, 2, 3] (原数组不变)

// 3. 处理空数组
const empty = [];
const reversedEmpty = empty.toReversed();
console.log('空数组反转:', reversedEmpty); // []

// 4. 处理稀疏数组
const sparse = [1, , 3];
const reversedSparse = sparse.toReversed();
console.log('稀疏数组反转:', reversedSparse); // [3, empty, 1]

// 5. 实际应用：反转字符串数组
const words = ['hello', 'world', 'javascript'];
const reversedWords = words.toReversed();
console.log('反转单词:', reversedWords); // ['javascript', 'world', 'hello']

// 6. 链式调用
const numbers = [5, 4, 3, 2, 1];
const result = numbers
  .toReversed()
  .map(n => n * 2)
  .filter(n => n > 5);
console.log('链式调用结果:', result); // [10, 8, 6]
```

### toSorted()方法

```javascript
// 1. 基础排序
const arr = [3, 1, 4, 2, 5];
const sorted = arr.toSorted();

console.log('原数组:', arr);    // [3, 1, 4, 2, 5]
console.log('排序后:', sorted); // [1, 2, 3, 4, 5]

// 2. 自定义比较函数
const fruits = ['banana', 'apple', 'cherry', 'date'];
const sortedFruits = fruits.toSorted((a, b) => a.localeCompare(b));
console.log('水果排序:', sortedFruits); // ['apple', 'banana', 'cherry', 'date']

// 3. 数字排序
const numbers = [10, 5, 100, 50];
const sortedNumbers = numbers.toSorted((a, b) => a - b);
console.log('数字排序:', sortedNumbers); // [5, 10, 50, 100]

// 4. 对象数组排序
const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 20 },
  { name: 'Charlie', age: 30 }
];

const sortedByAge = users.toSorted((a, b) => a.age - b.age);
console.log('按年龄排序:', sortedByAge);

const sortedByName = users.toSorted((a, b) => a.name.localeCompare(b.name));
console.log('按姓名排序:', sortedByName);

// 5. 多条件排序
const products = [
  { name: 'A', price: 100, rating: 4.5 },
  { name: 'B', price: 80, rating: 4.8 },
  { name: 'C', price: 100, rating: 4.2 }
];

const sortedProducts = products.toSorted((a, b) => {
  if (a.price !== b.price) {
    return a.price - b.price;
  }
  return b.rating - a.rating;
});
console.log('多条件排序:', sortedProducts);

// 6. 降序排序
const descSorted = numbers.toSorted((a, b) => b - a);
console.log('降序排序:', descSorted); // [100, 50, 10, 5]
```

### toSpliced()方法

```javascript
// 1. 删除元素
const arr = [1, 2, 3, 4, 5];
const spliced = arr.toSpliced(1, 2);

console.log('原数组:', arr);      // [1, 2, 3, 4, 5]
console.log('删除后:', spliced);  // [1, 4, 5]

// 2. 插入元素
const arr2 = [1, 2, 3, 4, 5];
const inserted = arr2.toSpliced(2, 0, 'a', 'b');

console.log('插入后:', inserted); // [1, 2, 'a', 'b', 3, 4, 5]

// 3. 替换元素
const arr3 = [1, 2, 3, 4, 5];
const replaced = arr3.toSpliced(1, 2, 'x', 'y');

console.log('替换后:', replaced); // [1, 'x', 'y', 4, 5]

// 4. 删除到末尾
const arr4 = [1, 2, 3, 4, 5];
const splicedToEnd = arr4.toSpliced(2);

console.log('删除到末尾:', splicedToEnd); // [1, 2]

// 5. 负数索引
const arr5 = ['a', 'b', 'c', 'd', 'e'];
const splicedFromEnd = arr5.toSpliced(-2, 1);
console.log('从末尾删除:', splicedFromEnd); // ['a', 'b', 'c', 'e']

// 6. 实际应用：分页
function paginate(array, page, pageSize) {
  const start = (page - 1) * pageSize;
  return array.toSpliced(0, start).toSpliced(pageSize);
}

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const page1 = paginate(data, 1, 3);
const page2 = paginate(data, 2, 3);
console.log('第1页:', page1); // [1, 2, 3]
console.log('第2页:', page2); // [4, 5, 6]
```

### with()方法

```javascript
// 1. 基础替换
const arr = [1, 2, 3, 4, 5];
const newArr = arr.with(2, 99);

console.log('原数组:', arr);      // [1, 2, 3, 4, 5]
console.log('新数组:', newArr);   // [1, 2, 99, 4, 5]

// 2. 负数索引
const arr2 = ['a', 'b', 'c', 'd', 'e'];
const fromEnd = arr2.with(-1, 'z');
console.log('从末尾替换:', fromEnd); // ['a', 'b', 'c', 'd', 'z']

// 3. 超出范围的处理
const arr3 = [1, 2, 3];
const outOfRange = arr3.with(10, 99);
console.log('超出范围:', outOfRange); // [1, 2, 3, empty × 7, 99]

// 4. 替换为undefined
const arr4 = [1, 2, 3, 4, 5];
const withUndefined = arr4.with(2, undefined);
console.log('替换为undefined:', withUndefined); // [1, 2, undefined, 4, 5]

// 5. 实际应用：更新状态
function updateState(state, index, value) {
  return state.with(index, { ...state[index], ...value });
}

const todos = [
  { id: 1, text: 'Task 1', done: false },
  { id: 2, text: 'Task 2', done: false }
];

const updatedTodos = updateState(todos, 0, { done: true });
console.log('更新状态:', updatedTodos);

// 6. 批量更新
function batchUpdate(arr, updates) {
  return updates.reduce((acc, [index, value]) => 
    acc.with(index, value), 
    arr
  );
}

const original = [1, 2, 3, 4, 5];
const updates = [[0, 10], [2, 30], [4, 50]];
const batchUpdated = batchUpdate(original, updates);
console.log('批量更新:', batchUpdated); // [10, 2, 30, 4, 50]
```

### 实际应用场景

```javascript
// 1. React状态更新
class TodoList extends React.Component {
  state = {
    todos: [
      { id: 1, text: 'Learn React', done: false },
      { id: 2, text: 'Build app', done: false }
    ]
  };
  
  toggleTodo = (index) => {
    this.setState(prevState => ({
      todos: prevState.todos.with(index, {
        ...prevState.todos[index],
        done: !prevState.todos[index].done
      })
    }));
  };
  
  addTodo = (text) => {
    this.setState(prevState => ({
      todos: [...prevState.todos, { id: Date.now(), text, done: false }]
    }));
  };
  
  removeTodo = (index) => {
    this.setState(prevState => ({
      todos: prevState.todos.toSpliced(index, 1)
    }));
  };
  
  sortTodos = () => {
    this.setState(prevState => ({
      todos: prevState.todos.toSorted((a, b) => a.text.localeCompare(b.text))
    }));
  };
  
  reverseTodos = () => {
    this.setState(prevState => ({
      todos: prevState.todos.toReversed()
    }));
  };
}

// 2. Redux reducer
function todoReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    
    case 'TOGGLE_TODO':
      return state.with(action.index, {
        ...state[action.index],
        done: !state[action.index].done
      });
    
    case 'UPDATE_TODO':
      return state.with(action.index, {
        ...state[action.index],
        ...action.payload
      });
    
    case 'DELETE_TODO':
      return state.toSpliced(action.index, 1);
    
    case 'SORT_TODOS':
      return state.toSorted((a, b) => a.text.localeCompare(b.text));
    
    case 'REVERSE_TODOS':
      return state.toReversed();
    
    default:
      return state;
  }
}

// 3. 数据处理管道
class DataProcessor {
  static process(data) {
    return data
      .toSorted((a, b) => a.date - b.date)  // 按日期排序
      .toSpliced(0, 5)                     // 取前5个
      .toReversed()                        // 反转显示
      .map(item => ({
        ...item,
        processed: true
      }));
  }
  
  static filterAndSort(data, filters) {
    let result = data;
    
    if (filters.sortBy) {
      result = result.toSorted((a, b) => {
        if (filters.sortOrder === 'desc') {
          return b[filters.sortBy] - a[filters.sortBy];
        }
        return a[filters.sortBy] - b[filters.sortBy];
      });
    }
    
    if (filters.limit) {
      result = result.toSpliced(filters.limit);
    }
    
    if (filters.reverse) {
      result = result.toReversed();
    }
    
    return result;
  }
}

// 4. 不可变数据操作工具
class ImmutableArray {
  static removeAt(arr, index) {
    return arr.toSpliced(index, 1);
  }
  
  static insertAt(arr, index, ...items) {
    return arr.toSpliced(index, 0, ...items);
  }
  
  static replaceAt(arr, index, item) {
    return arr.with(index, item);
  }
  
  static swap(arr, i, j) {
    if (i === j) return arr;
    const temp = arr[i];
    return arr
      .with(i, arr[j])
      .with(j, temp);
  }
  
  static move(arr, from, to) {
    const item = arr[from];
    const withoutItem = arr.toSpliced(from, 1);
    return withoutItem.toSpliced(to, 0, item);
  }
  
  static unique(arr) {
    return [...new Set(arr)];
  }
  
  static shuffle(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

// 使用示例
const numbers = [1, 2, 3, 4, 5];
const swapped = ImmutableArray.swap(numbers, 0, 4);
console.log('交换位置:', swapped); // [5, 2, 3, 4, 1]

const moved = ImmutableArray.move(numbers, 0, 2);
console.log('移动位置:', moved); // [2, 3, 1, 4, 5]
```

### 性能和兼容性

```javascript
// 1. 性能测试
function performanceTest() {
  const arr = Array(100000).fill(0).map((_, i) => i);
  
  // 旧方法
  console.time('旧方法sort');
  const oldResult = [...arr].sort((a, b) => b - a);
  console.timeEnd('旧方法sort');
  
  // 新方法
  console.time('新方法toSorted');
  const newResult = arr.toSorted((a, b) => b - a);
  console.timeEnd('新方法toSorted');
}

// 2. Polyfill实现
if (!Array.prototype.toReversed) {
  Array.prototype.toReversed = function() {
    return [...this].reverse();
  };
}

if (!Array.prototype.toSorted) {
  Array.prototype.toSorted = function(compareFn) {
    return [...this].sort(compareFn);
  };
}

if (!Array.prototype.toSpliced) {
  Array.prototype.toSpliced = function(start, deleteCount, ...items) {
    const copy = [...this];
    copy.splice(start, deleteCount, ...items);
    return copy;
  };
}

if (!Array.prototype.with) {
  Array.prototype.with = function(index, value) {
    const copy = [...this];
    copy[index] = value;
    return copy;
  };
}

// 3. 内存使用分析
function memoryUsage() {
  const largeArray = Array(1000000).fill(0).map((_, i) => i);
  
  // 原地操作 - 内存效率高
  const inPlace = [...largeArray];
  inPlace.reverse();
  
  // 不可变操作 - 创建新数组
  const immutable = largeArray.toReversed();
  
  console.log('原地操作后数组长度:', inPlace.length);
  console.log('不可变操作后数组长度:', immutable.length);
}

// 4. 类型检查
function supportsNewMethods() {
  return typeof Array.prototype.toSorted === 'function' &&
         typeof Array.prototype.toReversed === 'function' &&
         typeof Array.prototype.toSpliced === 'function' &&
         typeof Array.prototype.with === 'function';
}

console.log('支持新方法:', supportsNewMethods());

// 5. 安全使用
function safeToSorted(arr, compareFn) {
  if (typeof arr.toSorted === 'function') {
    return arr.toSorted(compareFn);
  }
  // 降级处理
  return [...arr].sort(compareFn);
}

function safeToReversed(arr) {
  if (typeof arr.toReversed === 'function') {
    return arr.toReversed();
  }
  return [...arr].reverse();
}
```

## 扩展问题

### 追问1：这些新方法与spread运算符的区别？

新方法更语义化，性能可能更好，代码更简洁。

### 追问2：在什么场景下应该使用这些新方法？

需要保持原数组不变的场景，如React状态更新、Redux reducer等。

### 追问3：这些方法的性能如何？

需要创建新数组，内存使用更多，但现代引擎优化良好。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 期望修改原数组 | 这些方法返回新数组，不修改原数组 |
| 忽略返回值 | 必须使用返回的新数组 |
| 混淆参数顺序 | 记住toSpliced的参数与splice相同 |
| 忽略兼容性 | 使用前检查方法支持或使用polyfill |
| 过度使用 | 简单场景可能spread更清晰 |

## 相关题目

- ES2023新特性
- 函数式编程
- React状态管理
- 不可变数据

## 适用场景

新数组方法适用于：

1. **React状态更新**：保持状态不可变
2. **Redux reducer**：纯函数更新状态
3. **数据处理管道**：链式操作
4. **函数式编程**：避免副作用
5. **并发编程**：避免共享状态修改

## 注意事项

1. **浏览器兼容**：ES2023特性，需要考虑目标环境
2. **内存使用**：创建新数组，内存开销更大
3. **性能考虑**：大数据量时注意性能影响
4. **返回值**：必须使用返回的新数组
5. **类型安全**：TypeScript支持良好

## 总结

ES2023数组新方法的价值：

1. **不可变性**：默认不修改原数组
2. **函数式**：符合函数式编程原则
3. **安全性**：避免意外的副作用
4. **语义化**：方法名更清晰表达意图
5. **现代化**：符合现代JavaScript开发趋势

这些方法是JavaScript向函数式编程靠拢的重要一步，特别适合现代前端框架的开发模式。

