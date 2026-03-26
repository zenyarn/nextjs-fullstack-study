# Array 方法速查

## 概述

Array是JavaScript中最常用的数据结构之一，提供了丰富的数组操作方法。这些方法涵盖了元素的增删改查、数组转换、遍历、查找、排序等多个方面。掌握Array方法对于日常开发至关重要，能够帮助开发者更高效地处理数组相关操作。

## 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `at()` | 支持负索引访问 | ES2022 |
| `flat()` / `flatMap()` | 扁平化 | ES2019 |
| `findLast()` / `findLastIndex()` | 反向查找 | ES2023 |
| `toReversed()` / `toSorted()` / `toSpliced()` | 不变原数组 | ES2023 |
| `with()` | 不变替换元素 | ES2023 |
| `push()` | 末尾添加元素 | ES5 |
| `pop()` | 末尾删除元素 | ES5 |
| `shift()` | 开头删除元素 | ES5 |
| `unshift()` | 开头添加元素 | ES5 |
| `splice()` | 删除或替换元素 | ES5 |
| `slice()` | 提取子数组 | ES5 |
| `concat()` | 合并数组 | ES5 |
| `join()` | 转换为字符串 | ES5 |
| `reverse()` | 反转数组 | ES5 |
| `sort()` | 排序数组 | ES5 |
| `indexOf()` | 查找元素索引 | ES5 |
| `lastIndexOf()` | 反向查找索引 | ES5 |
| `includes()` | 判断是否包含 | ES2016 |
| `find()` / `findIndex()` | 查找元素 | ES2015 |
| `filter()` | 过滤元素 | ES5 |
| `map()` | 映射转换 | ES5 |
| `reduce()` / `reduceRight()` | 累计计算 | ES5 |
| `forEach()` | 遍历数组 | ES5 |
| `some()` | 某个元素满足条件 | ES5 |
| `every()` | 所有元素满足条件 | ES5 |
| `fill()` | 填充数组 | ES6 |
| `copyWithin()` | 内部复制 | ES6 |
| `keys()` / `values()` / `entries()` | 迭代器方法 | ES6 |
| `from()` | 从类数组创建 | ES6 |
| `of()` | 创建数组 | ES6 |
| `isArray()` | 判断是否为数组 | ES5 |

## 详细说明

### at()

接受一个整数值并返回该索引对应的元素，支持负索引。

```javascript
const arr = ['a', 'b', 'c', 'd', 'e'];

console.log(arr.at(0)); // 'a'
console.log(arr.at(2)); // 'c'
console.log(arr.at(-1)); // 'e'
console.log(arr.at(-2)); // 'd'

// 与索引访问的区别
console.log(arr[1]); // 'b'
console.log(arr[-1]); // undefined

// 动态索引
const getIndex = () => -1;
console.log(arr.at(getIndex())); // 'e'

// 链式调用
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix.at(0).at(1)); // 2
console.log(matrix.at(-1).at(-1)); // 9

// 处理字符串
const str = 'hello';
console.log(str.at(0)); // 'h'
console.log(str.at(-1)); // 'o'
```

### flat() / flatMap()

flat()创建一个新数组，其中所有子数组元素递归连接到其中，直到指定深度。flatMap()先映射后扁平化。

```javascript
// flat() 基础用法
const arr1 = [1, 2, [3, 4]];
console.log(arr1.flat()); // [1, 2, 3, 4]

const arr2 = [1, 2, [3, [4, 5]]];
console.log(arr2.flat()); // [1, 2, 3, [4, 5]]
console.log(arr2.flat(2)); // [1, 2, 3, 4, 5]

// 无限深度
const arr3 = [1, [2, [3, [4, [5]]]]];
console.log(arr3.flat(Infinity)); // [1, 2, 3, 4, 5]

// 处理空位
const arr4 = [1, , 2, , 3];
console.log(arr4.flat()); // [1, 2, 3]

// flatMap() 基础用法
const arr5 = [1, 2, 3];
const result1 = arr5.flatMap(x => [x, x * 2]);
console.log(result1); // [1, 2, 2, 4, 3, 6]

// 等价于
const result2 = arr5.map(x => [x, x * 2]).flat();
console.log(result2); // [1, 2, 2, 4, 3, 6]

// 实际应用：句子分词
const sentences = [
  'Hello World',
  'JavaScript is awesome',
  'Array methods'
];

const words = sentences.flatMap(sentence => sentence.split(' '));
console.log(words);
// ['Hello', 'World', 'JavaScript', 'is', 'awesome', 'Array', 'methods']

// 过滤和映射
const numbers = [1, 2, 3, 4, 5];
const result3 = numbers.flatMap(x => x > 3 ? [x * 2] : []);
console.log(result3); // [8, 10]

// 等价于
const result4 = numbers
  .map(x => x > 3 ? [x * 2] : [])
  .flat();
console.log(result4); // [8, 10]
```

### findLast() / findLastIndex()

findLast()返回数组中满足条件的最后一个元素，findLastIndex()返回其索引。

```javascript
const arr = [
  { id: 1, name: 'John', active: false },
  { id: 2, name: 'Jane', active: true },
  { id: 3, name: 'Bob', active: false },
  { id: 4, name: 'Alice', active: true }
];

// findLast()
const lastActive = arr.findLast(user => user.active);
console.log(lastActive); // { id: 4, name: 'Alice', active: true }

// findLastIndex()
const lastActiveIndex = arr.findLastIndex(user => user.active);
console.log(lastActiveIndex); // 3

// 与find/findIndex对比
const firstActive = arr.find(user => user.active);
const firstActiveIndex = arr.findIndex(user => user.active);

console.log(firstActive); // { id: 2, name: 'Jane', active: true }
console.log(firstActiveIndex); // 1

// 查找最后一个偶数
const numbers = [1, 3, 5, 2, 4, 6, 7];
const lastEven = numbers.findLast(x => x % 2 === 0);
console.log(lastEven); // 6

const lastEvenIndex = numbers.findLastIndex(x => x % 2 === 0);
console.log(lastEvenIndex); // 5

// 没找到的情况
const notFound = arr.findLast(user => user.name === 'Charlie');
console.log(notFound); // undefined

const notFoundIndex = arr.findLastIndex(user => user.name === 'Charlie');
console.log(notFoundIndex); // -1

// 实际应用：撤销操作
const actions = [
  { type: 'add', item: 'A' },
  { type: 'remove', item: 'B' },
  { type: 'add', item: 'C' },
  { type: 'add', item: 'D' }
];

const lastAdd = actions.findLast(action => action.type === 'add');
console.log(lastAdd); // { type: 'add', item: 'D' }
```

### toReversed() / toSorted() / toSpliced()

这些方法返回新数组而不修改原数组，是对应方法的不可变版本。

```javascript
const original = [3, 1, 4, 1, 5, 9];

// toReversed() - 不改变原数组的reverse
const reversed = original.toReversed();
console.log(reversed); // [9, 5, 1, 4, 1, 3]
console.log(original); // [3, 1, 4, 1, 5, 9] (原数组不变)

// toSorted() - 不改变原数组的sort
const sorted = original.toSorted();
console.log(sorted); // [1, 1, 3, 4, 5, 9]
console.log(original); // [3, 1, 4, 1, 5, 9] (原数组不变)

// 自定义排序
const sortedDesc = original.toSorted((a, b) => b - a);
console.log(sortedDesc); // [9, 5, 4, 3, 1, 1]

const sortedByLength = ['apple', 'banana', 'pear', 'kiwi']
  .toSorted((a, b) => a.length - b.length);
console.log(sortedByLength); // ['pear', 'kiwi', 'apple', 'banana']

// toSpliced() - 不改变原数组的splice
const spliced = original.toSpliced(1, 2, 'new', 'elements');
console.log(spliced); // [3, 'new', 'elements', 1, 5, 9]
console.log(original); // [3, 1, 4, 1, 5, 9] (原数组不变)

// 只删除不添加
const removed = original.toSpliced(2, 2);
console.log(removed); // [3, 1, 1, 5, 9]

// 只添加不删除
const inserted = original.toSpliced(3, 0, 'inserted');
console.log(inserted); // [3, 1, 4, 'inserted', 1, 5, 9]

// 实际应用：不可变数据操作
const state = {
  items: [1, 2, 3],
  history: []
};

// 添加新状态
const newState = {
  ...state,
  items: state.items.toSpliced(state.items.length, 0, 4),
  history: [...state.history, state.items]
};

console.log(newState.items); // [1, 2, 3, 4]
console.log(state.items); // [1, 2, 3] (原状态未改变)
```

### with()

返回一个新数组，其中指定索引处的元素被替换为给定值。

```javascript
const arr = [1, 2, 3, 4, 5];

// 替换元素
const newArr = arr.with(2, 99);
console.log(newArr); // [1, 2, 99, 4, 5]
console.log(arr); // [1, 2, 3, 4, 5] (原数组不变)

// 使用负索引
const newArr2 = arr.with(-1, 100);
console.log(newArr2); // [1, 2, 3, 4, 100]

// 链式操作
const result = arr
  .with(0, 10)
  .with(4, 50)
  .toSorted();
console.log(result); // [10, 2, 3, 4, 50]

// 实际应用：更新数组中的特定项
const users = [
  { id: 1, name: 'John', active: true },
  { id: 2, name: 'Jane', active: true },
  { id: 3, name: 'Bob', active: false }
];

// 切换用户状态
const toggleUser = (users, id) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return users;
  
  return users.with(index, {
    ...users[index],
    active: !users[index].active
  });
};

const updatedUsers = toggleUser(users, 2);
console.log(updatedUsers);
// [
//   { id: 1, name: 'John', active: true },
//   { id: 2, name: 'Jane', active: false },
//   { id: 3, name: 'Bob', active: false }
// ]

// 批量更新
const updatedUsers2 = users.reduce((acc, user, index) => {
  if (user.id % 2 === 0) {
    return acc.with(index, { ...user, active: false });
  }
  return acc;
}, users);

console.log(updatedUsers2);
```

### push() / pop()

push()在数组末尾添加一个或多个元素，pop()删除并返回最后一个元素。

```javascript
const arr = [1, 2, 3];

// push() 添加元素
const length = arr.push(4, 5);
console.log(arr); // [1, 2, 3, 4, 5]
console.log(length); // 5 (新长度)

// push() 返回新长度
const fruits = ['apple'];
const newLength = fruits.push('banana', 'orange');
console.log(fruits); // ['apple', 'banana', 'orange']
console.log(newLength); // 3

// pop() 删除最后一个元素
const last = arr.pop();
console.log(last); // 5
console.log(arr); // [1, 2, 3, 4]

// 空数组pop
const empty = [];
const popped = empty.pop();
console.log(popped); // undefined
console.log(empty); // []

// 实际应用：栈结构
class Stack {
  constructor() {
    this.items = [];
  }
  
  push(item) {
    this.items.push(item);
  }
  
  pop() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.pop();
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}

const stack = new Stack();
stack.push(1);
stack.push(2);
console.log(stack.pop()); // 2
console.log(stack.pop()); // 1
```

### shift() / unshift()

shift()删除并返回数组的第一个元素，unshift()在数组开头添加一个或多个元素。

```javascript
const arr = [2, 3, 4];

// shift() 删除第一个元素
const first = arr.shift();
console.log(first); // 2
console.log(arr); // [3, 4]

// unshift() 在开头添加元素
const newLength = arr.unshift(0, 1);
console.log(arr); // [0, 1, 3, 4]
console.log(newLength); // 4

// 实际应用：队列结构
class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(item) {
    this.items.push(item);
  }
  
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}

const queue = new Queue();
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log(queue.dequeue()); // 'A'
console.log(queue.dequeue()); // 'B'

// 性能注意：shift/unshift比push/pop慢
// 大量操作时考虑使用其他数据结构
```

### splice()

通过删除或替换现有元素或原地添加新元素来修改数组。

```javascript
const arr = [1, 2, 3, 4, 5];

// 删除元素
const removed = arr.splice(1, 2);
console.log(arr); // [1, 4, 5]
console.log(removed); // [2, 3]

// 替换元素
const arr2 = [1, 2, 3, 4, 5];
const replaced = arr2.splice(1, 2, 'a', 'b', 'c');
console.log(arr2); // [1, 'a', 'b', 'c', 4, 5]
console.log(replaced); // [2, 3]

// 只添加不删除
const arr3 = [1, 2, 3];
arr3.splice(1, 0, 'inserted');
console.log(arr3); // [1, 'inserted', 2, 3]

// 负索引
const arr4 = [1, 2, 3, 4, 5];
arr4.splice(-2, 1, 'new');
console.log(arr4); // [1, 2, 3, 'new', 5]

// 实际应用：删除数组中的元素
const removeItem = (arr, item) => {
  const index = arr.indexOf(item);
  if (index > -1) {
    arr.splice(index, 1);
  }
  return arr;
};

const fruits = ['apple', 'banana', 'orange', 'apple'];
removeItem(fruits, 'orange');
console.log(fruits); // ['apple', 'banana', 'apple']

// 移动数组元素
const moveItem = (arr, from, to) => {
  const [item] = arr.splice(from, 1);
  arr.splice(to, 0, item);
  return arr;
};

const numbers = [1, 2, 3, 4, 5];
moveItem(numbers, 0, 3);
console.log(numbers); // [2, 3, 4, 1, 5]
```

### slice()

返回数组的一个浅拷贝，包含从开始到结束（不包括结束）选择的元素。

```javascript
const arr = [1, 2, 3, 4, 5];

// 基本用法
const sliced = arr.slice(1, 3);
console.log(sliced); // [2, 3]
console.log(arr); // [1, 2, 3, 4, 5] (原数组不变)

// 省略结束参数
const sliced2 = arr.slice(2);
console.log(sliced2); // [3, 4, 5]

// 负索引
const sliced3 = arr.slice(-3, -1);
console.log(sliced3); // [3, 4]

// 复制整个数组
const copied = arr.slice();
console.log(copied); // [1, 2, 3, 4, 5]
console.log(copied === arr); // false (不同引用)

// 类数组转数组
function sum() {
  const args = Array.prototype.slice.call(arguments);
  return args.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3, 4)); // 10

// 实际应用：分页
const paginate = (arr, page, pageSize) => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return arr.slice(start, end);
};

const data = Array.from({ length: 100 }, (_, i) => i + 1);
const page1 = paginate(data, 1, 10);
console.log(page1); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

### concat()

合并两个或多个数组，不修改原数组。

```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];
const arr3 = [5, 6];

// 合并数组
const merged = arr1.concat(arr2, arr3);
console.log(merged); // [1, 2, 3, 4, 5, 6]
console.log(arr1); // [1, 2] (原数组不变)

// 合并值
const merged2 = arr1.concat(3, [4, 5]);
console.log(merged2); // [1, 2, 3, 4, 5]

// 展开嵌套数组
const nested = [1, [2, 3], 4];
const flattened = [].concat(...nested);
console.log(flattened); // [1, 2, 3, 4]

// 实际应用：合并多个数组
const combineArrays = (...arrays) => {
  return [].concat(...arrays);
};

const result = combineArrays([1, 2], [3, 4], [5, 6]);
console.log(result); // [1, 2, 3, 4, 5, 6]

// 注意：concat只展开一层
const deepNested = [1, [2, [3, 4]]];
const notFullyFlattened = [].concat(...deepNested);
console.log(notFullyFlattened); // [1, 2, [3, 4]]
```

### join()

将数组元素连接成字符串。

```javascript
const arr = ['Hello', 'World', 'JavaScript'];

// 使用默认分隔符
const str1 = arr.join();
console.log(str1); // 'Hello,World,JavaScript'

// 使用自定义分隔符
const str2 = arr.join(' ');
console.log(str2); // 'Hello World JavaScript'

const str3 = arr.join('-');
console.log(str3); // 'Hello-World-JavaScript'

// 空字符串分隔符
const str4 = arr.join('');
console.log(str4); // 'HelloWorldJavaScript'

// 处理数字数组
const numbers = [1, 2, 3, 4, 5];
const numStr = numbers.join('-');
console.log(numStr); // '1-2-3-4-5'

// 处理对象数组
const users = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 }
];
const userNames = users.map(u => u.name).join(', ');
console.log(userNames); // 'John, Jane'

// 实际应用：路径拼接
const pathParts = ['home', 'user', 'documents'];
const fullPath = pathParts.join('/');
console.log(fullPath); // 'home/user/documents'

// CSS类名拼接
const classes = ['btn', 'btn-primary', 'active'];
const className = classes.join(' ');
console.log(className); // 'btn btn-primary active'

// 查询字符串构建
const params = [
  'name=John',
  'age=30',
  'city=New York'
];
const queryString = params.join('&');
console.log(queryString); // 'name=John&age=30&city=New York'
```

### reverse()

反转数组中元素的顺序。

```javascript
const arr = [1, 2, 3, 4, 5];

// 反转数组（修改原数组）
arr.reverse();
console.log(arr); // [5, 4, 3, 2, 1]

// 使用toReversed()不修改原数组
const original = [1, 2, 3, 4, 5];
const reversed = original.toReversed();
console.log(reversed); // [5, 4, 3, 2, 1]
console.log(original); // [1, 2, 3, 4, 5]

// 反转字符串
const str = 'hello';
const reversedStr = str.split('').reverse().join('');
console.log(reversedStr); // 'olleh'

// 实际应用：回文检测
const isPalindrome = (str) => {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
};

console.log(isPalindrome('A man, a plan, a canal: Panama')); // true

// 数组反转动画
const animateReverse = (arr, callback) => {
  let left = 0;
  let right = arr.length - 1;
  
  const swap = () => {
    if (left >= right) {
      callback();
      return;
    }
    
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
    
    setTimeout(swap, 100);
  };
  
  swap();
};
```

### sort()

对数组元素进行排序。

```javascript
const arr = [3, 1, 4, 1, 5, 9];

// 默认排序（转换为字符串）
arr.sort();
console.log(arr); // [1, 1, 3, 4, 5, 9]

// 数字排序
const numbers = [10, 5, 100, 50];
numbers.sort((a, b) => a - b);
console.log(numbers); // [5, 10, 50, 100]

// 降序排序
numbers.sort((a, b) => b - a);
console.log(numbers); // [100, 50, 10, 5]

// 对象数组排序
const users = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 },
  { name: 'Bob', age: 35 }
];

users.sort((a, b) => a.age - b.age);
console.log(users);
// [
//   { name: 'Jane', age: 25 },
//   { name: 'John', age: 30 },
//   { name: 'Bob', age: 35 }
// ]

// 多条件排序
users.sort((a, b) => {
  if (a.age !== b.age) {
    return a.age - b.age;
  }
  return a.name.localeCompare(b.name);
});

// 随机排序
const shuffle = (arr) => {
  return arr.sort(() => Math.random() - 0.5);
};

const shuffled = shuffle([1, 2, 3, 4, 5]);
console.log(shuffled);

// 稳定排序（ES2019+）
const items = [
  { id: 1, value: 10 },
  { id: 2, value: 10 },
  { id: 3, value: 5 }
];

items.sort((a, b) => a.value - b.value);
console.log(items);
// [
//   { id: 3, value: 5 },
//   { id: 1, value: 10 },
//   { id: 2, value: 10 }
// ] (相同值的元素保持原顺序)
```

### indexOf() / lastIndexOf()

indexOf()返回指定值的第一个索引，lastIndexOf()返回最后一个索引。

```javascript
const arr = [1, 2, 3, 2, 4, 2, 5];

// indexOf()
console.log(arr.indexOf(2)); // 1
console.log(arr.indexOf(6)); // -1 (未找到)

// 指定起始位置
console.log(arr.indexOf(2, 2)); // 3

// lastIndexOf()
console.log(arr.lastIndexOf(2)); // 5
console.log(arr.lastIndexOf(6)); // -1

// 查找所有位置
const findAllIndices = (arr, value) => {
  const indices = [];
  let index = arr.indexOf(value);
  
  while (index !== -1) {
    indices.push(index);
    index = arr.indexOf(value, index + 1);
  }
  
  return indices;
};

console.log(findAllIndices(arr, 2)); // [1, 3, 5]

// 检查元素是否存在
const contains = (arr, value) => {
  return arr.indexOf(value) !== -1;
};

console.log(contains(arr, 3)); // true
console.log(contains(arr, 6)); // false

// 实际应用：去重
const unique = (arr) => {
  const result = [];
  
  arr.forEach(item => {
    if (result.indexOf(item) === -1) {
      result.push(item);
    }
  });
  
  return result;
};

console.log(unique([1, 2, 2, 3, 3, 4])); // [1, 2, 3, 4]
```

### includes()

判断数组是否包含指定值。

```javascript
const arr = [1, 2, 3, NaN];

// 基本用法
console.log(arr.includes(2)); // true
console.log(arr.includes(4)); // false

// 与indexOf的区别
console.log(arr.includes(NaN)); // true
console.log(arr.indexOf(NaN)); // -1

// 指定起始位置
console.log(arr.includes(3, 2)); // true
console.log(arr.includes(3, 3)); // false

// 字符串includes
const str = 'Hello World';
console.log(str.includes('World')); // true
console.log(str.includes('world')); // false (大小写敏感)

// 实际应用：权限检查
const permissions = ['read', 'write', 'delete'];

const hasPermission = (user, permission) => {
  return user.permissions.includes(permission);
};

const user = {
  name: 'John',
  permissions: ['read', 'write']
};

console.log(hasPermission(user, 'read')); // true
console.log(hasPermission(user, 'delete')); // false

// 数组交集
const intersection = (arr1, arr2) => {
  return arr1.filter(item => arr2.includes(item));
};

console.log(intersection([1, 2, 3, 4], [3, 4, 5, 6])); // [3, 4]
```

### find() / findIndex()

find()返回满足条件的第一个元素，findIndex()返回其索引。

```javascript
const users = [
  { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 },
  { id: 3, name: 'Bob', age: 35 }
];

// find()
const user = users.find(u => u.age > 30);
console.log(user); // { id: 3, name: 'Bob', age: 35 }

// findIndex()
const index = users.findIndex(u => u.name === 'Jane');
console.log(index); // 1

// 没找到的情况
const notFound = users.find(u => u.age > 40);
console.log(notFound); // undefined

const notFoundIndex = users.findIndex(u => u.age > 40);
console.log(notFoundIndex); // -1

// 实际应用：查找和更新
const updateUser = (users, id, updates) => {
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
  }
  return users;
};

const updatedUsers = updateUser(users, 2, { age: 26 });
console.log(updatedUsers[1]); // { id: 2, name: 'Jane', age: 26 }

// 复杂查找
const products = [
  { name: 'Laptop', price: 1000, category: 'electronics' },
  { name: 'Book', price: 20, category: 'books' },
  { name: 'Phone', price: 500, category: 'electronics' }
];

const cheapElectronics = products.find(p => 
  p.category === 'electronics' && p.price < 600
);
console.log(cheapElectronics); // { name: 'Phone', price: 500, category: 'electronics' }
```

### filter()

创建新数组包含所有通过测试的元素。

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

// 基本过滤
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6]

// 过滤对象数组
const users = [
  { name: 'John', age: 30, active: true },
  { name: 'Jane', age: 25, active: false },
  { name: 'Bob', age: 35, active: true }
];

const activeUsers = users.filter(u => u.active);
console.log(activeUsers);
// [
//   { name: 'John', age: 30, active: true },
//   { name: 'Bob', age: 35, active: true }
// ]

// 复杂过滤
const filtered = users.filter(u => 
  u.active && u.age > 25
);
console.log(filtered);
// [{ name: 'John', age: 30, active: true }]

// 实际应用：搜索过滤
const searchUsers = (users, query) => {
  return users.filter(u => 
    u.name.toLowerCase().includes(query.toLowerCase())
  );
};

console.log(searchUsers(users, 'jo')); // [{ name: 'John', age: 30, active: true }]

// 去重（另一种方式）
const unique = (arr) => {
  return arr.filter((item, index) => arr.indexOf(item) === index);
};

console.log(unique([1, 2, 2, 3, 3, 4])); // [1, 2, 3, 4]

// 分区（将数组分成两组）
const partition = (arr, predicate) => {
  const truthy = [];
  const falsy = [];
  
  arr.forEach(item => {
    if (predicate(item)) {
      truthy.push(item);
    } else {
      falsy.push(item);
    }
  });
  
  return [truthy, falsy];
};

const [adults, minors] = partition(
  users, 
  u => u.age >= 18
);
```

### map()

创建新数组，包含对每个元素调用函数的结果。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 基本映射
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 映射对象数组
const users = [
  { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 }
];

const names = users.map(u => u.name);
console.log(names); // ['John', 'Jane']

// 创建新对象
const userSummaries = users.map(u => ({
  id: u.id,
  fullName: u.name,
  isAdult: u.age >= 18
}));
console.log(userSummaries);
// [
//   { id: 1, fullName: 'John', isAdult: true },
//   { id: 2, fullName: 'Jane', isAdult: true }
// ]

// 链式操作
const result = numbers
  .map(n => n * 2)
  .filter(n => n > 5)
  .map(n => n - 1);
console.log(result); // [5, 7, 9]

// 实际应用：格式化数据
const formatDate = (date) => {
  return date.map(d => {
    const dateObj = new Date(d);
    return dateObj.toLocaleDateString();
  });
};

console.log(formatDate(['2023-01-01', '2023-12-31']));
// ['1/1/2023', '12/31/2023']

// 提取属性
const pluck = (arr, key) => arr.map(item => item[key]);
console.log(pluck(users, 'age')); // [30, 25]
```

### reduce() / reduceRight()

reduce()对数组中的每个元素执行reducer函数，将其结果汇总为单个返回值。

```javascript
const numbers = [1, 2, 3, 4, 5];

// reduce() 基础用法
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15

// 不提供初始值
const sum2 = numbers.reduce((acc, curr) => acc + curr);
console.log(sum2); // 15

// 求最大值
const max = numbers.reduce((acc, curr) => Math.max(acc, curr));
console.log(max); // 5

// 分组
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana'];
const grouped = fruits.reduce((acc, fruit) => {
  if (!acc[fruit]) {
    acc[fruit] = 0;
  }
  acc[fruit]++;
  return acc;
}, {});
console.log(grouped); // { apple: 2, banana: 2, orange: 1 }

// reduceRight() 从右到左
const subtract = [10, 5, 2].reduce((acc, curr) => acc - curr);
console.log(subtract); // 3 (10 - 5 - 2)

const subtractRight = [10, 5, 2].reduceRight((acc, curr) => acc - curr);
console.log(subtractRight); // -13 (2 - 5 - 10)

// 实际应用：管道
const pipe = (...fns) => (value) => 
  fns.reduce((acc, fn) => fn(acc), value);

const add5 = x => x + 5;
const multiply2 = x => x * 2;
const toString = x => x.toString();

const result = pipe(add5, multiply2, toString)(10);
console.log(result); // '30'

// 数组转对象
const arrayToObject = (arr, key) => 
  arr.reduce((obj, item) => {
    obj[item[key]] = item;
    return obj;
  }, {});

const usersById = arrayToObject(users, 'id');
console.log(usersById[1]); // { id: 1, name: 'John', age: 30 }
```

### forEach()

对数组的每个元素执行一次提供的函数。

```javascript
const numbers = [1, 2, 3, 4, 5];

// 基本用法
numbers.forEach(n => console.log(n));
// 1 2 3 4 5

// 带索引
numbers.forEach((n, index) => {
  console.log(`Index ${index}: ${n}`);
});

// 修改原数组
const doubled = [];
numbers.forEach(n => doubled.push(n * 2));
console.log(doubled); // [2, 4, 6, 8, 10]

// 对象数组
const users = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 }
];

users.forEach(user => {
  user.isAdult = user.age >= 18;
});
console.log(users);
// [
//   { name: 'John', age: 30, isAdult: true },
//   { name: 'Jane', age: 25, isAdult: true }
// ]

// 实际应用：DOM操作
const items = document.querySelectorAll('.item');
items.forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// 注意：forEach不能中断或跳过
// 使用for...of或some/every实现中断
```

### some() / every()

some()测试数组中是否至少有一个元素通过测试，every()测试所有元素是否都通过测试。

```javascript
const numbers = [1, 2, 3, 4, 5];

// some()
const hasEven = numbers.some(n => n % 2 === 0);
console.log(hasEven); // true

const hasNegative = numbers.some(n => n < 0);
console.log(hasNegative); // false

// every()
const allPositive = numbers.every(n => n > 0);
console.log(allPositive); // true

const allEven = numbers.every(n => n % 2 === 0);
console.log(allEven); // false

// 实际应用：表单验证
const validators = {
  required: value => value.trim() !== '',
  minLength: (value, min) => value.length >= min,
  isEmail: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
};

const validateField = (value, rules) => {
  return rules.every(rule => {
    const [validator, ...args] = rule;
    return validators[validator](value, ...args);
  });
};

console.log(validateField('john@example.com', [
  ['required'],
  ['isEmail']
])); // true

// 权限检查
const hasAnyPermission = (user, permissions) => {
  return permissions.some(permission => 
    user.permissions.includes(permission)
  });
};

const hasAllPermissions = (user, permissions) => {
  return permissions.every(permission => 
    user.permissions.includes(permission)
  );
};
```

### fill()

用一个固定值填充一个数组中从起始索引到终止索引内的全部元素。

```javascript
const arr = [1, 2, 3, 4, 5];

// 填充整个数组
arr.fill(0);
console.log(arr); // [0, 0, 0, 0, 0]

// 指定范围
const arr2 = [1, 2, 3, 4, 5];
arr2.fill(0, 1, 3);
console.log(arr2); // [1, 0, 0, 4, 5]

// 负索引
const arr3 = [1, 2, 3, 4, 5];
arr3.fill(0, -3, -1);
console.log(arr3); // [1, 2, 0, 0, 5]

// 创建初始化数组
const size = 5;
const initialized = new Array(size).fill(0);
console.log(initialized); // [0, 0, 0, 0, 0]

// 注意：对象引用问题
const arr4 = new Array(3).fill({});
arr4[0].prop = 'value';
console.log(arr4); // [{ prop: 'value' }, { prop: 'value' }, { prop: 'value' }]

// 解决方案
const arr5 = Array.from({ length: 3 }, () => ({}));
arr5[0].prop = 'value';
console.log(arr5); // [{ prop: 'value' }, {}, {}]

// 实际应用：矩阵初始化
const createMatrix = (rows, cols, value) => {
  return Array.from({ length: rows }, () => 
    Array(cols).fill(value)
  );
};

const matrix = createMatrix(3, 3, 0);
console.log(matrix);
// [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
```

### copyWithin()

浅复制数组的一部分到同一数组中的另一个位置，并返回它。

```javascript
const arr = [1, 2, 3, 4, 5];

// 基本用法
arr.copyWithin(0, 3);
console.log(arr); // [4, 5, 3, 4, 5]

// 指定范围
const arr2 = [1, 2, 3, 4, 5];
arr2.copyWithin(2, 0, 2);
console.log(arr2); // [1, 2, 1, 2, 5]

// 负索引
const arr3 = [1, 2, 3, 4, 5];
arr3.copyWithin(-2, -3);
console.log(arr3); // [1, 2, 3, 3, 4]

// 实际应用：循环移位
const rotateLeft = (arr, positions) => {
  const copy = [...arr];
  copy.copyWithin(0, positions);
  copy.copyWithin(arr.length - positions, 0, positions);
  return copy;
};

const rotateRight = (arr, positions) => {
  const copy = [...arr];
  copy.copyWithin(positions, 0);
  copy.copyWithin(0, arr.length - positions);
  return copy;
};

console.log(rotateLeft([1, 2, 3, 4, 5], 2)); // [3, 4, 5, 1, 2]
console.log(rotateRight([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
```

### keys() / values() / entries()

返回数组的迭代器对象。

```javascript
const arr = ['a', 'b', 'c'];

// keys()
const keys = arr.keys();
console.log(keys.next().value); // 0
console.log(keys.next().value); // 1
console.log(keys.next().value); // 2

// 使用for...of
for (const key of arr.keys()) {
  console.log(key); // 0 1 2
}

// values()
const values = arr.values();
for (const value of arr.values()) {
  console.log(value); // a b c
}

// entries()
const entries = arr.entries();
for (const [key, value] of arr.entries()) {
  console.log(`${key}: ${value}`); // 0: a 1: b 2: c
}

// 实际应用：同时需要索引和值
const users = ['John', 'Jane', 'Bob'];
for (const [index, name] of users.entries()) {
  console.log(`${index + 1}. ${name}`);
}
// 1. John
// 2. Jane
// 3. Bob

// 转换为数组
const keysArray = Array.from(arr.keys());
console.log(keysArray); // [0, 1, 2]
```

### from() / of()

from()从类数组或可迭代对象创建新数组，of()创建具有可变数量参数的新数组。

```javascript
// from() 类数组转数组
const arrayLike = { 0: 'a', 1: 'b', 2: 'c', length: 3 };
const arr1 = Array.from(arrayLike);
console.log(arr1); // ['a', 'b', 'c']

// 字符串转数组
const str = 'hello';
const arr2 = Array.from(str);
console.log(arr2); // ['h', 'e', 'l', 'l', 'o']

// Set转数组
const set = new Set([1, 2, 3]);
const arr3 = Array.from(set);
console.log(arr3); // [1, 2, 3]

// 带映射函数
const arr4 = Array.from([1, 2, 3], x => x * 2);
console.log(arr4); // [2, 4, 6]

// of() 创建数组
const arr5 = Array.of(1, 2, 3);
console.log(arr5); // [1, 2, 3]

const arr6 = Array.of(5);
console.log(arr6); // [5]

// 与Array构造函数的区别
console.log(new Array(5)); // [empty × 5]
console.log(Array.of(5)); // [5]

// 实际应用：DOM操作
const divs = document.querySelectorAll('div');
const divArray = Array.from(divs);
divArray.forEach(div => console.log(div));

// 序列生成
const range = (start, end) => 
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

console.log(range(1, 5)); // [1, 2, 3, 4, 5]
```

### isArray()

判断给定值是否为数组。

```javascript
console.log(Array.isArray([])); // true
console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray(new Array())); // true

console.log(Array.isArray({})); // false
console.log(Array.isArray('array')); // false
console.log(Array.isArray(null)); // false
console.log(Array.isArray(undefined)); // false

// 类数组
console.log(Array.isArray(arguments)); // false
console.log(Array.isArray(document.querySelectorAll('div'))); // false

// 类型检查
const typeCheck = (value) => {
  if (Array.isArray(value)) {
    console.log('It\'s an array');
  } else if (value && typeof value === 'object') {
    console.log('It\'s an object');
  } else {
    console.log('It\'s a primitive');
  }
};

typeCheck([]); // It's an array
typeCheck({}); // It's an object
typeCheck(42); // It's a primitive
```

## 常见问题

### 问题1：如何判断两个数组是否相等？

需要比较长度和每个元素，注意引用类型的比较。

### 问题2：数组方法会修改原数组吗？

push、pop、shift、unshift、splice、reverse、sort、copyWithin、fill会修改原数组，其他方法不会。

### 问题3：如何高效删除数组元素？

使用filter创建新数组，或使用splice删除指定位置。

### 问题4：为什么有时候sort排序不正确？

默认排序是转换为字符串比较，数字需要提供比较函数。

### 问题5：如何实现数组去重？

可以使用Set、filter、reduce等方法实现。

## 适用场景

Array方法适用于：

1. **数据处理**：过滤、映射、转换数据
2. **搜索查找**：查找符合条件的元素
3. **排序操作**：对数据进行排序
4. **数组操作**：增删改查数组元素
5. **迭代遍历**：遍历数组执行操作

## 注意事项

1. **性能考虑**：大数据量时注意方法的时间复杂度
2. **副作用**：注意方法是否修改原数组
3. **类型检查**：使用isArray确认数组类型
4. **空数组处理**：注意空数组或稀疏数组的特殊情况
5. **兼容性**：新方法需要考虑浏览器兼容性

## 总结

Array方法提供了强大的数组操作能力：

1. **访问方法**：at、includes、indexOf等
2. **修改方法**：push、pop、splice、sort等
3. **迭代方法**：forEach、map、filter、reduce等
4. **转换方法**：join、toString、flat等
5. **创建方法**：from、of、isArray等

掌握这些方法能够帮助开发者更高效地处理JavaScript数组，提升代码质量和开发效率。

