# Set 和 Map 的区别？WeakSet 和 WeakMap 呢？

## 概述

Set、Map、WeakSet和WeakMap是ES6引入的四种新的集合数据结构。Set用于存储唯一值，Map用于存储键值对，而它们的Weak版本则提供了弱引用的特性。理解这些数据结构的区别、特性和适用场景是JavaScript面试中的重要考点。

## 考点分析

| 考察点 | 说明 |
|-------|------|
| 数据结构 | Set存储唯一值，Map存储键值对 |
| 键的类型 | Map的键可以是任意类型，Object的键只能是字符串/Symbol |
| 唯一性 | Set自动去重，Map的键唯一 |
| 弱引用 | WeakSet/WeakMap的弱引用特性 |
| 垃圾回收 | WeakSet/WeakMap不影响GC回收 |
| 遍历方式 | 不同的遍历方法和顺序 |
| 性能特点 | 各自的性能优势和适用场景 |

## 题目

请详细说明Set、Map、WeakSet、WeakMap的区别和各自的使用场景。

```javascript
// Set示例
const set = new Set([1, 2, 3, 3, 2]);
console.log(set); // Set { 1, 2, 3 }

// Map示例
const map = new Map();
map.set('name', 'Alice');
map.set(1, 'number key');
console.log(map.get('name')); // Alice

// WeakSet示例
const weakSet = new WeakSet();
const obj = { a: 1 };
weakSet.add(obj);

// WeakMap示例
const weakMap = new WeakMap();
const obj2 = { b: 2 };
weakMap.set(obj2, 'value');
```

## 标准答案

Set、Map、WeakSet、WeakMap的主要区别：

1. **Set**：唯一值的集合，自动去重
2. **Map**：键值对集合，键可以是任意类型
3. **WeakSet**：弱引用的Set，只存储对象
4. **WeakMap**：弱引用的Map，键必须是对象

核心差异：
- 数据结构不同（值集合 vs 键值对）
- 引用类型不同（强引用 vs 弱引用）
- API和操作方法不同
- 垃圾回收行为不同

## 答题思路

### 第一步：理解Set和Map的基础特性

掌握基本用法和核心特点。

### 第二步：对比WeakSet和WeakMap

理解弱引用的概念和影响。

### 第三步：分析使用场景

根据特性说明各自的适用场景。

### 第四步：性能和内存考虑

分析性能特点和内存管理。

### 第五步：实际应用举例

结合实际开发中的应用场景。

## 代码实现

### Set的特性和使用

```javascript
// 1. 创建Set
const set1 = new Set();
const set2 = new Set([1, 2, 3, 3, 2]); // 自动去重
console.log(set2); // Set { 1, 2, 3 }

// 2. 基本操作
set1.add(1);
set1.add(2);
set1.add(3);
set1.add(2); // 重复添加无效
console.log(set1.has(1)); // true
console.log(set1.has(4)); // false
set1.delete(2);
console.log(set1.has(2)); // false
console.log(set1.size); // 2

// 3. 遍历Set
const set = new Set(['a', 'b', 'c']);
// for...of
for (const value of set) {
  console.log(value); // a b c
}
// forEach
set.forEach((value, value2, set) => {
  console.log(value, value2); // a a, b b, c c
});
// keys/values/entries
console.log(set.keys()); // SetIterator { 'a', 'b', 'c' }
console.log(set.values()); // SetIterator { 'a', 'b', 'c' }
console.log(set.entries()); // SetIterator { [ 'a', 'a' ], [ 'b', 'b' ], [ 'c', 'c' ] }

// 4. Set的应用场景
// 数组去重
const arr = [1, 2, 2, 3, 3, 4];
const uniqueArr = [...new Set(arr)];
console.log(uniqueArr); // [1, 2, 3, 4]

// 字符串去重
const str = 'hello';
const uniqueChars = [...new Set(str)].join('');
console.log(uniqueChars); // 'helo'

// 集合运算
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// 并集
const union = new Set([...setA, ...setB]);
console.log(union); // Set { 1, 2, 3, 4, 5 }

// 交集
const intersection = new Set([...setA].filter(x => setB.has(x)));
console.log(intersection); // Set { 3 }

// 差集
const difference = new Set([...setA].filter(x => !setB.has(x)));
console.log(difference); // Set { 1, 2 }
```

### Map的特性和使用

```javascript
// 1. 创建Map
const map1 = new Map();
const map2 = new Map([
  ['name', 'Alice'],
  ['age', 25],
  [1, 'number key']
]);

// 2. 基本操作
map1.set('key1', 'value1');
map1.set(1, 'number value');
map1.set({}, 'object key'); // 不同对象是不同键

console.log(map1.get('key1')); // value1
console.log(map1.get(1)); // number value
console.log(map1.has('key1')); // true
console.log(map1.size); // 3

// 3. 键的类型对比
const obj = { a: 1 };
const map = new Map();
map.set(obj, 'object as key');
map.set('[object Object]', 'string as key');
console.log(map.get(obj)); // object as key
console.log(map.get({ a: 1 })); // undefined (不同对象)

// 4. 遍历Map
const mapData = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

// for...of
for (const [key, value] of mapData) {
  console.log(key, value); // a 1, b 2, c 3
}

// forEach
mapData.forEach((value, key, map) => {
  console.log(key, value); // a 1, b 2, c 3
});

// keys/values/entries
console.log(mapData.keys()); // MapIterator { 'a', 'b', 'c' }
console.log(mapData.values()); // MapIterator { 1, 2, 3 }
console.log(mapData.entries()); // MapIterator { [ 'a', 1 ], [ 'b', 2 ], [ 'c', 3 ] }

// 5. Map与Object的对比
const objAsMap = {
  1: 'number key',
  true: 'boolean key',
  [{}]: 'object key'
};
const realMap = new Map([
  [1, 'number key'],
  [true, 'boolean key'],
  [{}, 'object key']
]);

console.log(objAsMap['1']); // number key (被转为字符串)
console.log(realMap.get(1)); // number key (保持原类型)

// 6. Map的应用场景
// 缓存系统
const cache = new Map();
function memoize(fn) {
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// 链式数据结构
const linkedList = new Map();
linkedList.set('head', { value: 1, next: null });
linkedList.set('head', { 
  value: 1, 
  next: { value: 2, next: null }
});
```

### WeakSet的特性和使用

```javascript
// 1. WeakSet的基本特性
const weakSet = new WeakSet();
const obj1 = { a: 1 };
const obj2 = { b: 2 };

weakSet.add(obj1);
weakSet.add(obj2);

console.log(weakSet.has(obj1)); // true
console.log(weakSet.has(obj2)); // true

weakSet.delete(obj1);
console.log(weakSet.has(obj1)); // false

// 2. WeakSet的限制
// weakSet.add(1); // TypeError: Invalid value used in weak set
// weakSet.add('string'); // TypeError
// weakSet.add(Symbol()); // TypeError
// weakSet.size; // undefined
// for (const item of weakSet) {} // TypeError: weakSet is not iterable

// 3. 垃圾回收示例
let obj = { data: 'important data' };
const ws = new WeakSet();
ws.add(obj);

obj = null; // 解除引用
// 垃圾回收后，WeakSet中的引用也会被清除

// 4. WeakSet的应用场景
// 防止重复操作
const processedItems = new WeakSet();
function process(item) {
  if (processedItems.has(item)) {
    return 'Already processed';
  }
  processedItems.add(item);
  // 处理逻辑
  return 'Processing complete';
}

// 临时标记
const tempSet = new WeakSet();
function markTemporary(items) {
  items.forEach(item => tempSet.add(item));
}
function isTemporary(item) {
  return tempSet.has(item);
}
```

### WeakMap的特性和使用

```javascript
// 1. WeakMap的基本特性
const weakMap = new WeakMap();
const obj1 = { key: 'object1' };
const obj2 = { key: 'object2' };

weakMap.set(obj1, 'value1');
weakMap.set(obj2, 'value2');

console.log(weakMap.get(obj1)); // value1
console.log(weakMap.has(obj1)); // true

weakMap.delete(obj1);
console.log(weakMap.has(obj1)); // false

// 2. WeakMap的限制
// weakMap.set(1, 'value'); // TypeError
// weakMap.set('string', 'value'); // TypeError
// weakMap.size; // undefined
// for (const [key, value] of weakMap) {} // TypeError

// 3. 私有属性实现
class PrivateData {
  constructor() {
    this._private = new WeakMap();
  }
  
  setPrivate(obj, data) {
    this._private.set(obj, data);
  }
  
  getPrivate(obj) {
    return this._private.get(obj);
  }
}

const privateData = new PrivateData();
const instance = {};
privateData.setPrivate(instance, { secret: 'hidden' });
console.log(privateData.getPrivate(instance)); // { secret: 'hidden' }

// 4. WeakMap的实际应用
// DOM节点数据存储
const nodeData = new WeakMap();
function setNodeData(node, data) {
  nodeData.set(node, data);
}
function getNodeData(node) {
  return nodeData.get(node);
}

// 缓存计算结果
const cache = new WeakMap();
function heavyComputation(obj) {
  if (cache.has(obj)) {
    return cache.get(obj);
  }
  const result = /* 复杂计算 */ obj.value * 2;
  cache.set(obj, result);
  return result;
}

// 5. WeakMap与内存管理
class Element {
  constructor() {
    this._events = new WeakMap();
  }
  
  addEventListener(element, event, handler) {
    if (!this._events.has(element)) {
      this._events.set(element, new Map());
    }
    const events = this._events.get(element);
    events.set(event, handler);
    
    element.addEventListener(event, handler);
  }
  
  removeEventListener(element, event) {
    const events = this._events.get(element);
    if (events) {
      const handler = events.get(event);
      if (handler) {
        element.removeEventListener(event, handler);
        events.delete(event);
      }
    }
  }
}
```

### 性能对比和选择建议

```javascript
// 性能测试
function performanceTest() {
  const size = 100000;
  
  // Set vs Array去重
  console.time('Set去重');
  const arr = Array(size).fill(0).map(() => Math.random());
  const uniqueSet = new Set(arr);
  console.timeEnd('Set去重');
  
  console.time('Array去重');
  const uniqueArray = arr.filter((v, i) => arr.indexOf(v) === i);
  console.timeEnd('Array去重');
  
  // Map vs Object性能
  const map = new Map();
  const obj = {};
  
  console.time('Map写入');
  for (let i = 0; i < size; i++) {
    map.set(i, i);
  }
  console.timeEnd('Map写入');
  
  console.time('Object写入');
  for (let i = 0; i < size; i++) {
    obj[i] = i;
  }
  console.timeEnd('Object写入');
}

// 选择指南
const chooseCollection = (scenario) => {
  const scenarios = {
    '需要存储唯一值': 'Set',
    '需要键值对且键类型多样': 'Map',
    '需要临时存储对象引用': 'WeakSet',
    '需要私有数据或临时缓存': 'WeakMap',
    '需要频繁增删键值对': 'Map',
    '需要序列化数据': 'Object',
    '需要大量数据且性能关键': 'Map'
  };
  
  return scenarios[scenario] || '根据具体需求选择';
};
```

## 扩展问题

### 追问1：为什么WeakSet和WeakMap不能遍历？

因为弱引用的值可能随时被垃圾回收，遍历结果不可预测。

### 追问2：WeakMap如何实现私有属性？

利用WeakMap的键必须是对象且不可枚举的特性，将私有数据存储在外部WeakMap中。

### 追问3：Map和Object的主要区别？

Map的键可以是任意类型，保持插入顺序，有size属性，更适合频繁增删的场景。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 向WeakSet添加原始值 | WeakSet只能存储对象 |
| 期望WeakSet可遍历 | WeakSet设计为不可遍历 |
| 用Object作为Map的替代 | 考虑键类型和性能需求 |
| 忽略内存泄漏风险 | 在适当场景使用Weak版本 |
| 混淆Set和Array | Set用于去重，Array保持顺序 |

## 相关题目

- ES6新特性
- 数据结构选择
- 内存管理
- 垃圾回收机制

## 适用场景

**Set适用于**：
- 数组去重
- 集合运算
- 存储唯一值

**Map适用于**：
- 需要频繁增删的键值对
- 键类型复杂（非字符串）
- 需要保持插入顺序

**WeakSet适用于**：
- 临时对象标记
- 防止重复操作
- 避免内存泄漏

**WeakMap适用于**：
- 私有属性存储
- 临时缓存
- DOM节点关联数据

## 注意事项

1. **类型限制**：Weak版本只能存储对象
2. **遍历限制**：Weak版本不可遍历且无size属性
3. **引用特性**：理解弱引用对垃圾回收的影响
4. **性能考虑**：大数据量时Map通常优于Object
5. **内存管理**：合理选择Weak版本避免内存泄漏

## 总结

Set、Map、WeakSet、WeakMap的选择指南：

| 特性 | Set | Map | WeakSet | WeakMap |
|------|-----|-----|---------|---------|
| 存储内容 | 唯一值 | 键值对 | 对象引用 | 对象键值对 |
| 键类型 | - | 任意类型 | - | 仅对象 |
| 遍历 | 支持 | 支持 | 不支持 | 不支持 |
| size属性 | 有 | 有 | 无 | 无 |
| 弱引用 | 否 | 否 | 是 | 是 |
| 垃圾回收 | 不影响 | 不影响 | 影响 | 影响 |

选择合适的数据结构能够优化内存使用和提升性能，是编写高质量JavaScript代码的重要技能。

