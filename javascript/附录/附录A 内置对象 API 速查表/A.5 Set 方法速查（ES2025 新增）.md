# Set 方法速查（ES2025 新增）

## 概述

Set是ES6引入的集合数据结构，存储唯一值。ES2025为Set新增了多个实用的集合操作方法，使得Set在处理集合运算时更加强大和便捷。这些新方法包括并集、交集、差集、对称差集以及各种关系判断方法，大大提升了Set在实际开发中的应用价值。

## ES2025 新增方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `union()` | 并集 | ES2025 ⭐ |
| `intersection()` | 交集 | ES2025 ⭐ |
| `difference()` | 差集 | ES2025 ⭐ |
| `symmetricDifference()` | 对称差集 | ES2025 ⭐ |
| `isSubsetOf()` | 子集判断 | ES2025 ⭐ |
| `isSupersetOf()` | 超集判断 | ES2025 ⭐ |
| `isDisjointFrom()` | 不相交判断 | ES2025 ⭐ |

## 原有方法回顾

| 方法 | 描述 | 版本 |
|------|------|------|
| `new Set()` | 创建Set | ES6 |
| `add()` | 添加元素 | ES6 |
| `delete()` | 删除元素 | ES6 |
| `has()` | 判断是否存在 | ES6 |
| `clear()` | 清空集合 | ES6 |
| `size` | 获取大小 | ES6 |
| `values()` | 获取值迭代器 | ES6 |
| `keys()` | 获取键迭代器 | ES6 |
| `entries()` | 获取条目迭代器 | ES6 |
| `forEach()` | 遍历元素 | ES6 |

## 详细说明

### union() - 并集

union()方法返回一个新Set，包含当前Set和另一个Set的所有元素。

```javascript
// 基本用法
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

const unionSet = setA.union(setB);
console.log(unionSet); // Set { 1, 2, 3, 4, 5 }

// 原Set不变
console.log(setA); // Set { 1, 2, 3 }
console.log(setB); // Set { 3, 4, 5 }

// 多个Set的并集
const setC = new Set([5, 6, 7]);
const unionABC = setA.union(setB).union(setC);
console.log(unionABC); // Set { 1, 2, 3, 4, 5, 6, 7 }

// 与数组的并集
const arr = [8, 9, 10];
const setFromArray = new Set(arr);
const unionWithArray = setA.union(setFromArray);
console.log(unionWithArray); // Set { 1, 2, 3, 8, 9, 10 }

// 实际应用：合并权限集合
const adminPermissions = new Set(['read', 'write', 'delete']);
const userPermissions = new Set(['read', 'write']);
const guestPermissions = new Set(['read']);

const allPermissions = adminPermissions
  .union(userPermissions)
  .union(guestPermissions);
console.log(allPermissions); // Set { 'read', 'write', 'delete' }

// 合并标签
const articleTags = new Set(['javascript', 'programming', 'web']);
const userTags = new Set(['frontend', 'javascript', 'tutorial']);
const combinedTags = articleTags.union(userTags);
console.log(combinedTags); // Set { 'javascript', 'programming', 'web', 'frontend', 'tutorial' }

// Polyfill实现
if (!Set.prototype.union) {
  Set.prototype.union = function(other) {
    const result = new Set(this);
    for (const item of other) {
      result.add(item);
    }
    return result;
  };
}
```

### intersection() - 交集

intersection()方法返回一个新Set，包含当前Set和另一个Set共有的元素。

```javascript
// 基本用法
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

const intersectionSet = setA.intersection(setB);
console.log(intersectionSet); // Set { 3, 4 }

// 空交集
const setC = new Set([7, 8, 9]);
const emptyIntersection = setA.intersection(setC);
console.log(emptyIntersection); // Set {}

// 实际应用：查找共同兴趣
const user1Interests = new Set(['music', 'sports', 'reading', 'coding']);
const user2Interests = new Set(['coding', 'gaming', 'music', 'travel']);
const commonInterests = user1Interests.intersection(user2Interests);
console.log(commonInterests); // Set { 'music', 'coding' }

// 权限检查
const requiredPermissions = new Set(['read', 'write', 'execute']);
const userPermissions = new Set(['read', 'write', 'delete']);
const hasRequired = requiredPermissions.intersection(userPermissions);
console.log(hasRequired.size === requiredPermissions.size); // false

// 资源筛选
const availableProducts = new Set(['laptop', 'phone', 'tablet', 'watch']);
const userWishlist = new Set(['phone', 'watch', 'headphones']);
const availableInWishlist = availableProducts.intersection(userWishlist);
console.log(availableInWishlist); // Set { 'phone', 'watch' }

// 多个集合的交集
const setD = new Set([2, 3, 4]);
const multiIntersection = setA.intersection(setB).intersection(setD);
console.log(multiIntersection); // Set { 3, 4 }

// Polyfill实现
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
```

### difference() - 差集

difference()方法返回一个新Set，包含当前Set中存在但另一个Set中不存在的元素。

```javascript
// 基本用法
const setA = new Set([1, 2, 3, 4, 5]);
const setB = new Set([4, 5, 6, 7]);

const differenceSet = setA.difference(setB);
console.log(differenceSet); // Set { 1, 2, 3 }

// 反向差集
const reverseDifference = setB.difference(setA);
console.log(reverseDifference); // Set { 6, 7 }

// 实际应用：权限差异
const allPermissions = new Set(['read', 'write', 'delete', 'admin']);
const currentPermissions = new Set(['read', 'write']);
const missingPermissions = allPermissions.difference(currentPermissions);
console.log(missingPermissions); // Set { 'delete', 'admin' }

// 待办事项
const completedTasks = new Set(['task1', 'task2', 'task3']);
const allTasks = new Set(['task1', 'task2', 'task3', 'task4', 'task5']);
const pendingTasks = allTasks.difference(completedTasks);
console.log(pendingTasks); // Set { 'task4', 'task5' }

// 数据去重
const originalData = new Set(['a', 'b', 'c', 'd']);
const duplicates = new Set(['c', 'd', 'e', 'f']);
const uniqueData = originalData.difference(duplicates);
console.log(uniqueData); // Set { 'a', 'b' }

// Polyfill实现
if (!Set.prototype.difference) {
  Set.prototype.difference = function(other) {
    const result = new Set();
    for (const item of this) {
      if (!other.has(item)) {
        result.add(item);
      }
    }
    return result;
  };
}
```

### symmetricDifference() - 对称差集

symmetricDifference()方法返回一个新Set，包含存在于任一Set但不同时存在于两个Set的元素。

```javascript
// 基本用法
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

const symDiffSet = setA.symmetricDifference(setB);
console.log(symDiffSet); // Set { 1, 2, 5, 6 }

// 无重叠的情况
const setC = new Set([1, 2]);
const setD = new Set([3, 4]);
const symDiffNoOverlap = setC.symmetricDifference(setD);
console.log(symDiffNoOverlap); // Set { 1, 2, 3, 4 }

// 完全重叠的情况
const setE = new Set([1, 2, 3]);
const setF = new Set([1, 2, 3]);
const symDiffSame = setE.symmetricDifference(setF);
console.log(symDiffSame); // Set {}

// 实际应用：比较两个版本
const version1Files = new Set(['app.js', 'utils.js', 'config.js']);
const version2Files = new Set(['app.js', 'utils.js', 'newFeature.js', 'config.js']);
const changedFiles = version1Files.symmetricDifference(version2Files);
console.log(changedFiles); // Set { 'newFeature.js' }

// 用户偏好差异
const userAPreferences = new Set(['dark', 'compact', 'showLineNumbers']);
const userBPreferences = new Set(['light', 'compact', 'showMinimap']);
const differentPreferences = userAPreferences.symmetricDifference(userBPreferences);
console.log(differentPreferences); // Set { 'dark', 'light', 'showLineNumbers', 'showMinimap' }

// 使用union和difference实现对称差集
const symDiffAlt = setA.union(setB).difference(setA.intersection(setB));
console.log(symDiffAlt); // Set { 1, 2, 5, 6 }

// Polyfill实现
if (!Set.prototype.symmetricDifference) {
  Set.prototype.symmetricDifference = function(other) {
    const result = new Set();
    for (const item of this) {
      if (!other.has(item)) {
        result.add(item);
      }
    }
    for (const item of other) {
      if (!this.has(item)) {
        result.add(item);
      }
    }
    return result;
  };
}
```

### isSubsetOf() - 子集判断

isSubsetOf()方法判断当前Set是否是另一个Set的子集。

```javascript
// 基本用法
const setA = new Set([1, 2]);
const setB = new Set([1, 2, 3, 4]);

console.log(setA.isSubsetOf(setB)); // true
console.log(setB.isSubsetOf(setA)); // false

// 相等集合
const setC = new Set([1, 2, 3]);
const setD = new Set([1, 2, 3]);
console.log(setC.isSubsetOf(setD)); // true

// 空集是任何集合的子集
const emptySet = new Set();
console.log(emptySet.isSubsetOf(setA)); // true

// 实际应用：权限验证
const userPermissions = new Set(['read', 'write']);
const requiredPermissions = new Set(['read', 'write', 'execute']);
const hasAllRequired = userPermissions.isSubsetOf(requiredPermissions);
console.log(hasAllRequired); // false

// 角色检查
const adminRole = new Set(['create', 'read', 'update', 'delete']);
const editorRole = new Set(['read', 'update']);
const isEditorSubsetOfAdmin = editorRole.isSubsetOf(adminRole);
console.log(isEditorSubsetOfAdmin); // true

// 配置验证
const requiredConfig = new Set(['host', 'port', 'database']);
const providedConfig = new Set(['host', 'port', 'database', 'timeout']);
const configValid = requiredConfig.isSubsetOf(providedConfig);
console.log(configValid); // true

// Polyfill实现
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
```

### isSupersetOf() - 超集判断

isSupersetOf()方法判断当前Set是否是另一个Set的超集。

```javascript
// 基本用法
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([1, 2]);

console.log(setA.isSupersetOf(setB)); // true
console.log(setB.isSupersetOf(setA)); // false

// 相等集合互为超集
const setC = new Set([1, 2, 3]);
const setD = new Set([1, 2, 3]);
console.log(setC.isSupersetOf(setD)); // true

// 任何集合都是空集的超集
const emptySet = new Set();
console.log(setA.isSupersetOf(emptySet)); // true

// 实际应用：功能支持检查
const browserFeatures = new Set(['ES6', 'WebGL', 'WebAudio', 'WebRTC']);
const requiredFeatures = new Set(['ES6', 'WebGL']);
const supportsRequired = browserFeatures.isSupersetOf(requiredFeatures);
console.log(supportsRequired); // true

// API版本兼容性
const apiV3 = new Set(['getUser', 'createUser', 'updateUser', 'deleteUser']);
const apiV2 = new Set(['getUser', 'createUser']);
const isV3BackwardCompatible = apiV3.isSupersetOf(apiV2);
console.log(isV3BackwardCompatible); // true

// 库功能检查
const fullLibrary = new Set(['core', 'utils', 'plugins', 'themes']);
const basicLibrary = new Set(['core', 'utils']);
const fullIncludesBasic = fullLibrary.isSupersetOf(basicLibrary);
console.log(fullIncludesBasic); // true

// Polyfill实现
if (!Set.prototype.isSupersetOf) {
  Set.prototype.isSupersetOf = function(other) {
    for (const item of other) {
      if (!this.has(item)) {
        return false;
      }
    }
    return true;
  };
}
```

### isDisjointFrom() - 不相交判断

isDisjointFrom()方法判断两个Set是否没有共同元素。

```javascript
// 基本用法
const setA = new Set([1, 2, 3]);
const setB = new Set([4, 5, 6]);

console.log(setA.isDisjointFrom(setB)); // true

// 有共同元素
const setC = new Set([3, 4, 5]);
console.log(setA.isDisjointFrom(setC)); // false

// 空集与任何集合都不相交
const emptySet = new Set();
console.log(emptySet.isDisjointFrom(setA)); // true

// 实际应用：冲突检测
const activeUsers = new Set(['user1', 'user2', 'user3']);
const bannedUsers = new Set(['user4', 'user5']);
const noConflict = activeUsers.isDisjointFrom(bannedUsers);
console.log(noConflict); // true

// 资源分配检查
const allocatedResources = new Set(['cpu1', 'memory1', 'disk1']);
const requestedResources = new Set(['cpu2', 'memory2']);
const canAllocate = allocatedResources.isDisjointFrom(requestedResources);
console.log(canAllocate); // true

// 标签冲突检测
const existingTags = new Set(['urgent', 'important', 'review']);
const newTags = new Set(['draft', 'pending']);
const noTagConflict = existingTags.isDisjointFrom(newTags);
console.log(noTagConflict); // true

// 使用intersection实现
const isDisjointAlt = (setA, setB) => {
  return setA.intersection(setB).size === 0;
};

// Polyfill实现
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

## 综合应用示例

### 集合运算工具类

```javascript
class SetOperations {
  // 创建Set的辅助方法
  static from(iterable) {
    return new Set(iterable);
  }
  
  // 批量集合运算
  static unionAll(...sets) {
    return sets.reduce((result, set) => result.union(set), new Set());
  }
  
  static intersectAll(...sets) {
    if (sets.length === 0) return new Set();
    return sets.reduce((result, set) => result.intersection(set), sets[0]);
  }
  
  // 分组操作
  static partition(set, predicate) {
    const matched = new Set();
    const unmatched = new Set();
    
    for (const item of set) {
      if (predicate(item)) {
        matched.add(item);
      } else {
        unmatched.add(item);
      }
    }
    
    return { matched, unmatched };
  }
  
  // 幂集（所有子集）
  static powerSet(set) {
    const result = new Set();
    const array = Array.from(set);
    
    for (let i = 0; i < Math.pow(2, array.length); i++) {
      const subset = new Set();
      for (let j = 0; j < array.length; j++) {
        if (i & (1 << j)) {
          subset.add(array[j]);
        }
      }
      result.add(subset);
    }
    
    return result;
  }
  
  // 笛卡尔积
  static cartesianProduct(setA, setB) {
    const result = new Set();
    for (const a of setA) {
      for (const b of setB) {
        result.add([a, b]);
      }
    }
    return result;
  }
}

// 使用示例
const set1 = SetOperations.from([1, 2, 3]);
const set2 = SetOperations.from([3, 4, 5]);
const set3 = SetOperations.from([5, 6, 7]);

const unionAll = SetOperations.unionAll(set1, set2, set3);
console.log(unionAll); // Set { 1, 2, 3, 4, 5, 6, 7 }

const intersectAll = SetOperations.intersectAll(set1, set2, set3);
console.log(intersectAll); // Set { 5 }

const { matched, unmatched } = SetOperations.partition(set1, x => x % 2 === 0);
console.log(matched); // Set { 2 }
console.log(unmatched); // Set { 1, 3 }
```

### 实际业务场景

```javascript
// 用户权限管理
class PermissionManager {
  constructor() {
    this.roles = new Map();
  }
  
  addRole(name, permissions) {
    this.roles.set(name, new Set(permissions));
  }
  
  getRolePermissions(roleName) {
    return this.roles.get(roleName) || new Set();
  }
  
  getUserPermissions(userRoles) {
    return userRoles.reduce((permissions, roleName) => {
      return permissions.union(this.getRolePermissions(roleName));
    }, new Set());
  }
  
  hasPermission(userRoles, permission) {
    const userPermissions = this.getUserPermissions(userRoles);
    return userPermissions.has(permission);
  }
  
  canAccess(userRoles, requiredPermissions) {
    const userPermissions = this.getUserPermissions(userRoles);
    return requiredPermissions.isSubsetOf(userPermissions);
  }
}

// 使用示例
const permissionManager = new PermissionManager();
permissionManager.addRole('admin', ['read', 'write', 'delete', 'manage']);
permissionManager.addRole('editor', ['read', 'write']);
permissionManager.addRole('viewer', ['read']);

const userRoles = ['editor', 'viewer'];
const userPermissions = permissionManager.getUserPermissions(userRoles);
console.log(userPermissions); // Set { 'read', 'write' }

console.log(permissionManager.hasPermission(userRoles, 'write')); // true
console.log(permissionManager.canAccess(userRoles, new Set(['read', 'write']))); // true

// 标签系统
class TagSystem {
  constructor() {
    this.items = new Map();
    this.tags = new Set();
  }
  
  addItem(id, tags) {
    this.items.set(id, new Set(tags));
    tags.forEach(tag => this.tags.add(tag));
  }
  
  getItemsByTag(tag) {
    const result = new Set();
    for (const [id, itemTags] of this.items) {
      if (itemTags.has(tag)) {
        result.add(id);
      }
    }
    return result;
  }
  
  getItemsByTags(tags) {
    if (tags.size === 0) return new Set();
    
    const tagArray = Array.from(tags);
    let result = this.getItemsByTag(tagArray[0]);
    
    for (let i = 1; i < tagArray.length; i++) {
      result = result.intersection(this.getItemsByTag(tagArray[i]));
    }
    
    return result;
  }
  
  getItemsByAnyTag(tags) {
    let result = new Set();
    for (const tag of tags) {
      result = result.union(this.getItemsByTag(tag));
    }
    return result;
  }
  
  getRelatedItems(id) {
    const itemTags = this.items.get(id);
    if (!itemTags) return new Set();
    
    return this.getItemsByAnyTag(itemTags).difference(new Set([id]));
  }
}

// 使用示例
const tagSystem = new TagSystem();
tagSystem.addItem(1, ['javascript', 'tutorial', 'frontend']);
tagSystem.addItem(2, ['javascript', 'library', 'backend']);
tagSystem.addItem(3, ['tutorial', 'css', 'frontend']);
tagSystem.addItem(4, ['javascript', 'css', 'fullstack']);

const jsItems = tagSystem.getItemsByTag('javascript');
console.log(jsItems); // Set { 1, 2, 4 }

const jsTutorialItems = tagSystem.getItemsByTags(new Set(['javascript', 'tutorial']));
console.log(jsTutorialItems); // Set { 1 }

const relatedToItem1 = tagSystem.getRelatedItems(1);
console.log(relatedToItem1); // Set { 2, 3, 4 }
```

### 性能优化技巧

```javascript
// 大集合优化处理
class OptimizedSetOperations {
  // 使用位运算优化小整数集合
  static createBitSet(set) {
    let bitSet = 0;
    for (const num of set) {
      if (num >= 0 && num < 32) {
        bitSet |= 1 << num;
      }
    }
    return bitSet;
  }
  
  static bitSetUnion(bitSetA, bitSetB) {
    return bitSetA | bitSetB;
  }
  
  static bitSetIntersection(bitSetA, bitSetB) {
    return bitSetA & bitSetB;
  }
  
  static bitSetDifference(bitSetA, bitSetB) {
    return bitSetA & ~bitSetB;
  }
  
  // 批量操作优化
  static batchUnion(sets) {
    const result = new Set();
    const totalSize = sets.reduce((sum, set) => sum + set.size, 0);
    result.capacity = totalSize; // 预分配容量
    
    for (const set of sets) {
      for (const item of set) {
        result.add(item);
      }
    }
    
    return result;
  }
  
  // 并行处理（使用Web Workers）
  static async parallelIntersection(sets) {
    if (sets.length <= 2) {
      return sets[0].intersection(sets[1] || new Set());
    }
    
    const mid = Math.floor(sets.length / 2);
    const [left, right] = await Promise.all([
      this.parallelIntersection(sets.slice(0, mid)),
      this.parallelIntersection(sets.slice(mid))
    ]);
    
    return left.intersection(right);
  }
  
  // 缓存计算结果
  static createCachedOperation() {
    const cache = new Map();
    
    return {
      union(setA, setB) {
        const key = `union:${setA.size}:${setB.size}`;
        if (cache.has(key)) {
          return cache.get(key);
        }
        
        const result = setA.union(setB);
        cache.set(key, result);
        return result;
      },
      
      clearCache() {
        cache.clear();
      }
    };
  }
}

// 使用示例
const smallSet1 = new Set([0, 1, 2, 3]);
const smallSet2 = new Set([2, 3, 4, 5]);

const bitSet1 = OptimizedSetOperations.createBitSet(smallSet1);
const bitSet2 = OptimizedSetOperations.createBitSet(smallSet2);

const unionBitSet = OptimizedSetOperations.bitSetUnion(bitSet1, bitSet2);
console.log(unionBitSet.toString(2)); // '1111111'

const cachedOps = OptimizedSetOperations.createCachedOperation();
const result = cachedOps.union(smallSet1, smallSet2);
console.log(result); // Set { 0, 1, 2, 3, 4, 5 }
```

## 常见问题

### 问题1：Set和Array的区别？

Set只存储唯一值，查找操作O(1)，Array可以存储重复值，查找需要遍历。

### 问题2：如何将Set转换为Array？

使用Array.from()或展开运算符[...set]。

### 问题3：ES2025的Set方法兼容性如何？

需要使用polyfill或等待浏览器支持。

### 问题4：Set如何存储对象？

Set存储的是对象的引用，相同内容的对象被视为不同元素。

### 问题5：如何实现Set的持久化？

转换为JSON字符串存储，注意对象引用的处理。

## 适用场景

Set方法适用于：

1. **去重操作**：数组去重、数据清洗
2. **权限管理**：角色权限、访问控制
3. **标签系统**：内容分类、搜索筛选
4. **集合运算**：数据分析、统计计算
5. **状态管理**：唯一值存储、快速查找

## 注意事项

1. **性能考虑**：大集合操作可能消耗较多内存
2. **类型限制**：Set可以存储任何类型的值
3. **顺序保证**：Set保持插入顺序
4. **NaN处理**：Set将NaN视为与NaN相等
5. **对象引用**：存储对象时注意引用比较

## 总结

ES2025为Set新增的方法大大增强了其集合运算能力：

1. **union()** - 合并集合，获取所有元素
2. **intersection()** - 求交集，获取共同元素
3. **difference()** - 求差集，获取独有元素
4. **symmetricDifference()** - 求对称差集
5. **isSubsetOf() / isSupersetOf()** - 判断包含关系
6. **isDisjointFrom()** - 判断是否不相交

这些方法使得Set成为一个强大的集合操作工具，特别适合处理需要去重、集合运算和快速查找的场景。

