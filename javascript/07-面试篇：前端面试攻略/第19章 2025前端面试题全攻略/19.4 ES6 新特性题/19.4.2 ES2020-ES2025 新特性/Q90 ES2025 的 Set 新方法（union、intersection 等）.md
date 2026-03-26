# ES2025 的 Set 新方法（union、intersection 等）

## 概述

ES2025为Set实例引入了七个新方法，大大增强了Set的集合操作能力。这些方法包括union（并集）、intersection（交集）、difference（差集）、symmetricDifference（对称差集）、isSubsetOf（子集检查）、isSupersetOf（超集检查）和isDisjointFrom（无交集检查）。这些方法使JavaScript的Set操作更加完善，符合数学集合论的标准。

## 考察分析

| 考察点 | 说明 |
|-------|------|
| union() | 返回两个集合的并集 |
| intersection() | 返回两个集合的交集 |
| difference() | 返回在第一个集合但不在第二个集合的元素 |
| symmetricDifference() | 返回只在其中一个集合的元素 |
| isSubsetOf() | 检查是否为子集 |
| isSupersetOf() | 检查是否为超集 |
| isDisjointFrom() | 检查两个集合是否无交集 |
| 返回值 | 所有方法都返回新的Set实例 |

## 题目

请详细说明ES2025为Set新增的方法及其使用场景。

```javascript
// 基础示例
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

const union = setA.union(setB);
console.log(union); // Set {1, 2, 3, 4, 5, 6}

const intersection = setA.intersection(setB);
console.log(intersection); // Set {3, 4}
```

## 标准答案

ES2025 Set新方法：

1. **集合运算**：
   - union(otherSet)：并集
   - intersection(otherSet)：交集
   - difference(otherSet)：差集
   - symmetricDifference(otherSet)：对称差集

2. **关系检查**：
   - isSubsetOf(otherSet)：是否为子集
   - isSupersetOf(otherSet)：是否为超集
   - isDisjointFrom(otherSet)：是否无交集

3. **特性**：
   - 所有方法都返回新的Set实例
   - 原Set不会被修改
   - 支持链式调用

## 答题思路

### 第一步：理解集合运算概念

掌握并集、交集、差集等数学概念。

### 第二步：学习每个新方法

掌握各个方法的语法和行为。

### 第三步：分析实际应用

了解在数据处理中的应用场景。

### 第四步：对比传统实现

了解新方法相比传统方式的优势。

### 第五步：性能和最佳实践

了解性能考虑和使用建议。

## 代码实现

### 集合运算方法

```javascript
// 1. union() - 并集
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);
const setC = new Set([5, 6, 7]);

const unionAB = setA.union(setB);
console.log('A ∪ B:', unionAB); // Set {1, 2, 3, 4, 5}

// 多个集合的并集
const unionABC = setA.union(setB).union(setC);
console.log('A ∪ B ∪ C:', unionABC); // Set {1, 2, 3, 4, 5, 6, 7}

// 空集合并集
const emptySet = new Set();
const unionWithEmpty = setA.union(emptySet);
console.log('与空集合并集:', unionWithEmpty); // Set {1, 2, 3}

// 2. intersection() - 交集
const intersectionAB = setA.intersection(setB);
console.log('A ∩ B:', intersectionAB); // Set {3}

// 无交集
const noIntersection = new Set([1, 2]).intersection(new Set([3, 4]));
console.log('无交集:', noIntersection); // Set {}

// 多个集合的交集
const intersectionABC = setA.intersection(setB).intersection(setC);
console.log('A ∩ B ∩ C:', intersectionABC); // Set {}

// 3. difference() - 差集
const differenceAB = setA.difference(setB);
console.log('A - B:', differenceAB); // Set {1, 2}

const differenceBA = setB.difference(setA);
console.log('B - A:', differenceBA); // Set {4, 5}

// 多个差集
const diffABC = setA.difference(setB).difference(setC);
console.log('A - B - C:', diffABC); // Set {1, 2}

// 4. symmetricDifference() - 对称差集
const symDiffAB = setA.symmetricDifference(setB);
console.log('A △ B:', symDiffAB); // Set {1, 2, 4, 5}

// 与相同集合的对称差集
const symDiffSame = setA.symmetricDifference(setA);
console.log('相同集合对称差集:', symDiffSame); // Set {}
```

### 关系检查方法

```javascript
// 1. isSubsetOf() - 子集检查
const parent = new Set([1, 2, 3, 4, 5]);
const child = new Set([1, 2, 3]);
const notChild = new Set([1, 2, 6]);

console.log('child ⊆ parent:', child.isSubsetOf(parent)); // true
console.log('notChild ⊆ parent:', notChild.isSubsetOf(parent)); // false
console.log('parent ⊆ parent:', parent.isSubsetOf(parent)); // true

// 空集是任何集合的子集
const empty = new Set();
console.log('空集 ⊆ parent:', empty.isSubsetOf(parent)); // true

// 2. isSupersetOf() - 超集检查
console.log('parent ⊇ child:', parent.isSupersetOf(child)); // true
console.log('parent ⊇ notChild:', parent.isSupersetOf(notChild)); // false
console.log('parent ⊇ parent:', parent.isSupersetOf(parent)); // true

// 任何集合都是空集的超集
console.log('parent ⊇ 空集:', parent.isSupersetOf(empty)); // true

// 3. isDisjointFrom() - 无交集检查
const setX = new Set([1, 2, 3]);
const setY = new Set([4, 5, 6]);
const setZ = new Set([3, 4, 5]);

console.log('X ∩ Y = ∅:', setX.isDisjointFrom(setY)); // true
console.log('X ∩ Z = ∅:', setX.isDisjointFrom(setZ)); // false

// 空集与任何集都无交集
console.log('空集 ∩ X = ∅:', empty.isDisjointFrom(setX)); // true
```

### 实际应用场景

```javascript
// 1. 权限管理
class PermissionManager {
  constructor() {
    this.userPermissions = new Map();
    this.rolePermissions = new Map();
  }
  
  assignRole(userId, role) {
    if (!this.userPermissions.has(userId)) {
      this.userPermissions.set(userId, new Set());
    }
    this.userPermissions.get(userId).add(role);
  }
  
  addPermissionToRole(role, permission) {
    if (!this.rolePermissions.has(role)) {
      this.rolePermissions.set(role, new Set());
    }
    this.rolePermissions.get(role).add(permission);
  }
  
  getUserPermissions(userId) {
    const userRoles = this.userPermissions.get(userId) || new Set();
    let permissions = new Set();
    
    for (const role of userRoles) {
      const rolePerms = this.rolePermissions.get(role) || new Set();
      permissions = permissions.union(rolePerms);
    }
    
    return permissions;
  }
  
  hasPermission(userId, permission) {
    const userPerms = this.getUserPermissions(userId);
    return userPerms.has(permission);
  }
  
  hasAllPermissions(userId, requiredPermissions) {
    const userPerms = this.getUserPermissions(userId);
    return requiredPermissions.isSubsetOf(userPerms);
  }
  
  hasAnyPermission(userId, permissions) {
    const userPerms = this.getUserPermissions(userId);
    return !userPerms.intersection(permissions).isDisjointFrom(new Set([permissions]));
  }
}

// 使用示例
const pm = new PermissionManager();
pm.addPermissionToRole('admin', 'read');
pm.addPermissionToRole('admin', 'write');
pm.addPermissionToRole('admin', 'delete');
pm.addPermissionToRole('editor', 'read');
pm.addPermissionToRole('editor', 'write');

pm.assignRole('user1', 'admin');
pm.assignRole('user2', 'editor');

console.log('用户1权限:', pm.getUserPermissions('user1'));
console.log('用户1有删除权限:', pm.hasPermission('user1', 'delete'));

// 2. 标签系统
class TagSystem {
  constructor() {
    this.itemTags = new Map();
    this.allTags = new Set();
  }
  
  addItemTags(itemId, tags) {
    const itemTagSet = new Set(tags);
    this.itemTags.set(itemId, itemTagSet);
    this.allTags = this.allTags.union(itemTagSet);
  }
  
  getItemsByTag(tag) {
    const items = [];
    for (const [itemId, tags] of this.itemTags) {
      if (tags.has(tag)) {
        items.push(itemId);
      }
    }
    return items;
  }
  
  getItemsByTags(tags) {
    const requiredTags = new Set(tags);
    const items = [];
    
    for (const [itemId, itemTags] of this.itemTags) {
      if (requiredTags.isSubsetOf(itemTags)) {
        items.push(itemId);
      }
    }
    return items;
  }
  
  getItemsByAnyTag(tags) {
    const anyTags = new Set(tags);
    const items = [];
    
    for (const [itemId, itemTags] of this.itemTags) {
      if (!itemTags.intersection(anyTags).isDisjointFrom(anyTags)) {
        items.push(itemId);
      }
    }
    return items;
  }
  
  getRelatedItems(itemId) {
    const itemTags = this.itemTags.get(itemId) || new Set();
    const related = new Set();
    
    for (const [otherId, otherTags] of this.itemTags) {
      if (otherId !== itemId) {
        const commonTags = itemTags.intersection(otherTags);
        if (commonTags.size > 0) {
          related.add(otherId);
        }
      }
    }
    
    return related;
  }
}

// 使用示例
const tagSystem = new TagSystem();
tagSystem.addItemTags('item1', ['javascript', 'frontend', 'react']);
tagSystem.addItemTags('item2', ['javascript', 'backend', 'nodejs']);
tagSystem.addItemTags('item3', ['python', 'backend', 'django']);
tagSystem.addItemTags('item4', ['javascript', 'frontend', 'vue']);

console.log('JavaScript相关:', tagSystem.getItemsByTag('javascript'));
console.log('前端项目:', tagSystem.getItemsByTags(['frontend', 'javascript']));
console.log('item1相关项目:', tagSystem.getRelatedItems('item1'));

// 3. 数据去重和合并
class DataProcessor {
  static deduplicateArrays(...arrays) {
    let result = new Set();
    for (const arr of arrays) {
      result = result.union(new Set(arr));
    }
    return [...result];
  }
  
  static findCommonElements(...arrays) {
    if (arrays.length === 0) return [];
    
    let result = new Set(arrays[0]);
    for (let i = 1; i < arrays.length; i++) {
      result = result.intersection(new Set(arrays[i]));
    }
    return [...result];
  }
  
  static findUniqueElements(...arrays) {
    if (arrays.length === 0) return [];
    
    let result = new Set(arrays[0]);
    for (let i = 1; i < arrays.length; i++) {
      result = result.symmetricDifference(new Set(arrays[i]));
    }
    return [...result];
  }
  
  static partitionByCondition(array, condition) {
    const matched = new Set();
    const unmatched = new Set();
    
    for (const item of array) {
      if (condition(item)) {
        matched.add(item);
      } else {
        unmatched.add(item);
      }
    }
    
    return { matched: [...matched], unmatched: [...unmatched] };
  }
}

// 使用示例
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
const arr3 = [4, 5, 6, 7];

console.log('去重合并:', DataProcessor.deduplicateArrays(arr1, arr2, arr3));
console.log('共同元素:', DataProcessor.findCommonElements(arr1, arr2, arr3));
console.log('独特元素:', DataProcessor.findUniqueElements(arr1, arr2));

// 4. 配置管理
class ConfigManager {
  constructor(defaultConfig = {}) {
    this.defaultConfig = new Set(Object.keys(defaultConfig));
    this.requiredConfig = new Set();
    this.optionalConfig = new Set(defaultConfig);
  }
  
  setRequired(keys) {
    this.requiredConfig = this.requiredConfig.union(new Set(keys));
    this.optionalConfig = this.optionalConfig.difference(new Set(keys));
  }
  
  setOptional(keys) {
    this.optionalConfig = this.optionalConfig.union(new Set(keys));
    this.requiredConfig = this.requiredConfig.difference(new Set(keys));
  }
  
  validateConfig(config) {
    const configKeys = new Set(Object.keys(config));
    const missing = this.requiredConfig.difference(configKeys);
    const unknown = configKeys.difference(this.defaultConfig);
    
    return {
      isValid: missing.size === 0,
      missing: [...missing],
      unknown: [...unknown]
    };
  }
  
  mergeConfigs(...configs) {
    let merged = new Set();
    for (const config of configs) {
      merged = merged.union(new Set(Object.keys(config)));
    }
    return [...merged];
  }
}
```

### 高级应用和工具

```javascript
// 1. 集合运算工具类
class SetOperations {
  // 幂集
  static powerSet(set) {
    const array = [...set];
    const powerSet = new Set();
    
    const generate = (index, current) => {
      if (index === array.length) {
        powerSet.add(new Set(current));
        return;
      }
      
      generate(index + 1, current);
      generate(index + 1, [...current, array[index]]);
    };
    
    generate(0, []);
    return powerSet;
  }
  
  // 笛卡尔积
  static cartesianProduct(setA, setB) {
    const product = new Set();
    for (const a of setA) {
      for (const b of setB) {
        product.add([a, b]);
      }
    }
    return product;
  }
  
  // 多集合笛卡尔积
  static multiCartesianProduct(...sets) {
    if (sets.length === 0) return new Set([[]]);
    
    const [first, ...rest] = sets;
    const restProduct = this.multiCartesianProduct(...rest);
    const product = new Set();
    
    for (const a of first) {
      for (const rest of restProduct) {
        product.add([a, ...rest]);
      }
    }
    
    return product;
  }
  
  // 分区
  static partitions(set) {
    const array = [...set];
    const partitions = new Set();
    
    const generatePartitions = (index, current) => {
      if (index === array.length) {
        partitions.add(current.map(group => [...group]));
        return;
      }
      
      for (let i = 0; i < current.length; i++) {
        const newCurrent = current.map(group => [...group]);
        newCurrent[i].push(array[index]);
        generatePartitions(index + 1, newCurrent);
      }
      
      generatePartitions(index + 1, [...current, [array[index]]]);
    };
    
    generatePartitions(0, []);
    return partitions;
  }
}

// 2. 集合分析工具
class SetAnalyzer {
  static jaccardIndex(setA, setB) {
    const intersection = setA.intersection(setB);
    const union = setA.union(setB);
    return intersection.size / union.size;
  }
  
  static jaccardDistance(setA, setB) {
    return 1 - this.jaccardIndex(setA, setB);
  }
  
  static cosineSimilarity(setA, setB) {
    const intersection = setA.intersection(setB);
    return intersection.size / Math.sqrt(setA.size * setB.size);
  }
  
  static overlapCoefficient(setA, setB) {
    const intersection = setA.intersection(setB);
    return intersection.size / Math.min(setA.size, setB.size);
  }
  
  static analyzeSets(...sets) {
    const analysis = {
      count: sets.length,
      sizes: sets.map(s => s.size),
      totalElements: new Set().union(...sets).size,
      commonElements: sets.length > 0 ? sets.reduce((a, b) => a.intersection(b)) : new Set(),
      uniqueElements: sets.length > 0 ? sets.reduce((a, b) => a.symmetricDifference(b)) : new Set()
    };
    
    analysis.commonCount = analysis.commonElements.size;
    analysis.uniqueCount = analysis.uniqueElements.size;
    
    return analysis;
  }
}

// 3. 动态集合类
class DynamicSet extends Set {
  constructor(...args) {
    super(...args);
    this.history = [];
  }
  
  union(other) {
    const result = super.union(other);
    this.history.push({ operation: 'union', operand: other, result: new Set(result) });
    return result;
  }
  
  intersection(other) {
    const result = super.intersection(other);
    this.history.push({ operation: 'intersection', operand: other, result: new Set(result) });
    return result;
  }
  
  difference(other) {
    const result = super.difference(other);
    this.history.push({ operation: 'difference', operand: other, result: new Set(result) });
    return result;
  }
  
  getHistory() {
    return this.history;
  }
  
  undo() {
    if (this.history.length > 0) {
      const lastOp = this.history.pop();
      this.clear();
      if (this.history.length > 0) {
        const prevState = this.history[this.history.length - 1].result;
        for (const item of prevState) {
          this.add(item);
        }
      }
    }
  }
}

// 4. 集合查询构建器
class SetQueryBuilder {
  constructor(initialSet) {
    this.set = initialSet || new Set();
    this.operations = [];
  }
  
  where(condition) {
    this.set = new Set([...this.set].filter(condition));
    this.operations.push({ type: 'filter', condition });
    return this;
  }
  
  union(otherSet) {
    this.set = this.set.union(otherSet);
    this.operations.push({ type: 'union', set: otherSet });
    return this;
  }
  
  intersect(otherSet) {
    this.set = this.set.intersection(otherSet);
    this.operations.push({ type: 'intersection', set: otherSet });
    return this;
  }
  
  except(otherSet) {
    this.set = this.set.difference(otherSet);
    this.operations.push({ type: 'difference', set: otherSet });
    return this;
  }
  
  limit(count) {
    this.set = new Set([...this.set].slice(0, count));
    this.operations.push({ type: 'limit', count });
    return this;
  }
  
  build() {
    return this.set;
  }
  
  getOperations() {
    return this.operations;
  }
}
```

### 与传统实现对比

```javascript
// 1. 传统实现方式
function traditionalUnion(setA, setB) {
  const result = new Set(setA);
  for (const item of setB) {
    result.add(item);
  }
  return result;
}

function traditionalIntersection(setA, setB) {
  const result = new Set();
  for (const item of setA) {
    if (setB.has(item)) {
      result.add(item);
    }
  }
  return result;
}

function traditionalDifference(setA, setB) {
  const result = new Set(setA);
  for (const item of setB) {
    result.delete(item);
  }
  return result;
}

// 2. 性能对比
function performanceComparison() {
  const largeSet1 = new Set(Array(100000).fill(0).map((_, i) => i));
  const largeSet2 = new Set(Array(100000).fill(0).map((_, i) => i + 50000));
  
  // 新方法
  console.time('新方法union');
  const newResult = largeSet1.union(largeSet2);
  console.timeEnd('新方法union');
  
  // 传统方法
  console.time('传统union');
  const oldResult = traditionalUnion(largeSet1, largeSet2);
  console.timeEnd('传统union');
}

// 3. Polyfill实现
if (!Set.prototype.union) {
  Set.prototype.union = function(other) {
    const result = new Set(this);
    for (const item of other) {
      result.add(item);
    }
    return result;
  };
}

if (!Set.prototype.intersection) {
  Set.prototype.intersection = function(other) {
    const result = new Set();
    for (const item of this) {
      if (other.has(item)) {
        result.add(item);
      }
    }
    return result;
  };
}

if (!Set.prototype.difference) {
  Set.prototype.difference = function(other) {
    const result = new Set(this);
    for (const item of other) {
      result.delete(item);
    }
    return result;
  };
}

if (!Set.prototype.symmetricDifference) {
  Set.prototype.symmetricDifference = function(other) {
    const diff1 = this.difference(other);
    const diff2 = other.difference(this);
    return diff1.union(diff2);
  };
}

if (!Set.prototype.isSubsetOf) {
  Set.prototype.isSubsetOf = function(other) {
    for (const item of this) {
      if (!other.has(item)) {
        return false;
      }
    }
    return true;
  };
}

if (!Set.prototype.isSupersetOf) {
  Set.prototype.isSupersetOf = function(other) {
    return other.isSubsetOf(this);
  };
}

if (!Set.prototype.isDisjointFrom) {
  Set.prototype.isDisjointFrom = function(other) {
    for (const item of this) {
      if (other.has(item)) {
        return false;
      }
    }
    return true;
  };
}
```

## 扩展问题

### 追问1：这些新方法相比传统实现有什么优势？

更语义化、性能更好、支持链式调用、符合数学标准。

### 追问2：如何实现多集合的交并差？

可以链式调用或使用reduce组合多个集合。

### 追问3：Set和Array在集合操作上的区别？

Set自动去重、查找O(1)、有专门的集合方法。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 期望修改原Set | 所有方法都返回新Set |
| 忽略参数类型 | 参数必须是Set实例 |
| 混淆差集和对称差集 | 差集是A-B，对称差集是(A-B)∪(B-A) |
| 忽略空集情况 | 空集是任何集合的子集 |
| 忘记返回值 | 必须使用返回的新Set |

## 相关题目

- ES2025新特性
- 数据结构
- 集合论
- 算法实现

## 适用场景

Set新方法适用于：

1. **权限管理**：角色权限合并、检查
2. **标签系统**：标签组合、过滤
3. **数据去重**：多数据源去重合并
4. **配置管理**：配置项合并、验证
5. **算法实现**：集合运算算法

## 注意事项

1. **浏览器兼容**：ES2025特性，需要polyfill
2. **参数类型**：必须传入Set实例
3. **性能考虑**：大数据集时注意性能
4. **内存使用**：每次操作创建新Set
5. **链式调用**：支持但注意中间结果

## 总结

ES2025 Set新方法的价值：

1. **标准化**：提供标准的集合操作方法
2. **语义化**：代码更符合数学概念
3. **性能优化**：内部可能有优化实现
4. **易用性**：简化集合操作代码
5. **完整性**：覆盖主要集合运算

这些方法使JavaScript的Set成为一个更强大的集合数据结构，特别适合需要集合运算的场景。

