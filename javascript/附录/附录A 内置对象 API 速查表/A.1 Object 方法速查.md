# Object 方法速查

## 概述

Object是JavaScript中最基础的对象类型，提供了大量实用的静态方法用于对象操作。这些方法涵盖了对象的创建、属性操作、原型链处理、对象合并等多个方面。掌握Object方法对于日常开发至关重要，能够帮助开发者更高效地处理对象相关操作。

## 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `Object.keys()` | 返回可枚举属性名数组 | ES5 |
| `Object.values()` | 返回可枚举属性值数组 | ES2017 |
| `Object.entries()` | 返回键值对数组 | ES2017 |
| `Object.fromEntries()` | 从键值对创建对象 | ES2019 |
| `Object.assign()` | 浅拷贝合并对象 | ES2015 |
| `Object.hasOwn()` | 判断自身属性 | ES2022 |
| `Object.groupBy()` | 分组 | ES2024 |
| `Object.create()` | 创建新对象 | ES5 |
| `Object.defineProperty()` | 定义属性 | ES5 |
| `Object.defineProperties()` | 定义多个属性 | ES5 |
| `Object.getOwnPropertyDescriptor()` | 获取属性描述符 | ES5 |
| `Object.getOwnPropertyDescriptors()` | 获取所有属性描述符 | ES2017 |
| `Object.getPrototypeOf()` | 获取原型 | ES5 |
| `Object.setPrototypeOf()` | 设置原型 | ES6 |
| `Object.freeze()` | 冻结对象 | ES5 |
| `Object.seal()` | 密封对象 | ES5 |
| `Object.preventExtensions()` | 阻止扩展 | ES5 |
| `Object.isFrozen()` | 判断是否冻结 | ES5 |
| `Object.isSealed()` | 判断是否密封 | ES5 |
| `Object.isExtensible()` | 判断是否可扩展 | ES5 |
| `Object.getOwnPropertyNames()` | 获取所有属性名 | ES5 |
| `Object.getOwnPropertySymbols()` | 获取Symbol属性 | ES6 |
| `Object.getPrototypeOf()` | 获取对象原型 | ES5 |
| `Object.prototype.hasOwnProperty()` | 判断自身属性 | ES5 |
| `Object.prototype.isPrototypeOf()` | 判断是否为原型 | ES5 |
| `Object.prototype.propertyIsEnumerable()` | 判断属性是否可枚举 | ES5 |
| `Object.prototype.toString()` | 转换为字符串 | ES5 |
| `Object.prototype.valueOf()` | 返回原始值 | ES5 |
| `Object.is()` | 判断两个值是否相等 | ES6 |

## 详细说明

### Object.keys()

返回一个包含对象所有可枚举属性名称的数组。

```javascript
const obj = {
  name: 'John',
  age: 30,
  city: 'New York'
};

const keys = Object.keys(obj);
console.log(keys); // ['name', 'age', 'city']

// 数组处理
const arr = ['a', 'b', 'c'];
console.log(Object.keys(arr)); // ['0', '1', '2']

// 类数组对象
const arrayLike = { 0: 'a', 1: 'b', 2: 'c', length: 3 };
console.log(Object.keys(arrayLike)); // ['0', '1', '2']

// 只返回可枚举属性
const obj2 = Object.create({}, {
  name: { value: 'John', enumerable: true },
  age: { value: 30, enumerable: false }
});
console.log(Object.keys(obj2)); // ['name']
```

### Object.values()

返回一个包含对象所有可枚举属性值的数组。

```javascript
const obj = {
  name: 'John',
  age: 30,
  city: 'New York'
};

const values = Object.values(obj);
console.log(values); // ['John', 30, 'New York']

// 数组处理
const arr = ['a', 'b', 'c'];
console.log(Object.values(arr)); // ['a', 'b', 'c']

// 字符串处理
const str = 'hello';
console.log(Object.values(str)); // ['h', 'e', 'l', 'l', 'o']

// 与数组方法配合使用
const obj2 = { a: 1, b: 2, c: 3 };
const sum = Object.values(obj2).reduce((a, b) => a + b, 0);
console.log(sum); // 6
```

### Object.entries()

返回一个包含对象所有可枚举属性的键值对数组。

```javascript
const obj = {
  name: 'John',
  age: 30,
  city: 'New York'
};

const entries = Object.entries(obj);
console.log(entries); 
// [['name', 'John'], ['age', 30], ['city', 'New York']]

// 转换为Map
const map = new Map(Object.entries(obj));
console.log(map.get('name')); // 'John'

// 遍历对象
Object.entries(obj).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// 对象转换
const obj2 = { a: 1, b: 2, c: 3 };
const doubled = Object.fromEntries(
  Object.entries(obj2).map(([key, value]) => [key, value * 2])
);
console.log(doubled); // { a: 2, b: 4, c: 6 }
```

### Object.fromEntries()

将键值对数组转换为对象。

```javascript
const entries = [
  ['name', 'John'],
  ['age', 30],
  ['city', 'New York']
];

const obj = Object.fromEntries(entries);
console.log(obj); // { name: 'John', age: 30, city: 'New York' }

// Map转对象
const map = new Map([
  ['x', 1],
  ['y', 2]
]);
const obj2 = Object.fromEntries(map);
console.log(obj2); // { x: 1, y: 2 }

// 过滤属性
const obj3 = { a: 1, b: 2, c: 3, d: 4 };
const filtered = Object.fromEntries(
  Object.entries(obj3).filter(([key, value]) => value > 2)
);
console.log(filtered); // { c: 3, d: 4 }

// 转换查询字符串
const searchParams = new URLSearchParams('name=John&age=30');
const params = Object.fromEntries(searchParams);
console.log(params); // { name: 'John', age: '30' }
```

### Object.assign()

将所有可枚举属性的值从一个或多个源对象复制到目标对象。

```javascript
const target = { a: 1, b: 2 };
const source = { b: 3, c: 4 };

const result = Object.assign(target, source);
console.log(result); // { a: 1, b: 3, c: 4 }
console.log(target === result); // true

// 多个源对象
const obj1 = { a: 1 };
const obj2 = { b: 2 };
const obj3 = { c: 3 };
const merged = Object.assign({}, obj1, obj2, obj3);
console.log(merged); // { a: 1, b: 2, c: 3 }

// 深拷贝问题
const source = {
  a: 1,
  b: {
    c: 2
  }
};
const target2 = Object.assign({}, source);
source.b.c = 3;
console.log(target2.b.c); // 3 (引用被共享)

// 克隆对象
const clone = Object.assign({}, source);
```

### Object.hasOwn()

判断对象自身属性中是否具有指定的属性（替代hasOwnProperty）。

```javascript
const obj = {
  name: 'John',
  age: 30
};

console.log(Object.hasOwn(obj, 'name')); // true
console.log(Object.hasOwn(obj, 'toString')); // false

// 与hasOwnProperty的对比
const obj2 = Object.create({ inherited: 'value' });
obj2.own = 'own value';

console.log(Object.hasOwn(obj2, 'own')); // true
console.log(Object.hasOwn(obj2, 'inherited')); // false

// 安全使用（避免hasOwnProperty被覆盖）
const obj3 = {
  hasOwnProperty: () => false,
  own: 'value'
};

console.log(obj3.hasOwnProperty('own')); // false (错误)
console.log(Object.hasOwn(obj3, 'own')); // true (正确)

// 在数组中使用
const arr = [1, 2, 3];
console.log(Object.hasOwn(arr, '0')); // true
console.log(Object.hasOwn(arr, 'length')); // true
```

### Object.groupBy()

根据提供的回调函数返回的值对对象中的元素进行分组（ES2024）。

```javascript
const inventory = [
  { name: 'apples', quantity: 2, type: 'fruit' },
  { name: 'bananas', quantity: 0, type: 'fruit' },
  { name: 'carrots', quantity: 3, type: 'vegetable' }
];

// 按类型分组
const groupedByType = Object.groupBy(inventory, ({ type }) => type);
console.log(groupedByType);
// {
//   fruit: [
//     { name: 'apples', quantity: 2, type: 'fruit' },
//     { name: 'bananas', quantity: 0, type: 'fruit' }
//   ],
//   vegetable: [
//     { name: 'carrots', quantity: 3, type: 'vegetable' }
//   ]
// }

// 按数量分组
const groupedByQuantity = Object.groupBy(
  inventory,
  ({ quantity }) => quantity > 0 ? 'in-stock' : 'out-of-stock'
);
console.log(groupedByQuantity);
// {
//   'in-stock': [
//     { name: 'apples', quantity: 2, type: 'fruit' },
//     { name: 'carrots', quantity: 3, type: 'vegetable' }
//   ],
//   'out-of-stock': [
//     { name: 'bananas', quantity: 0, type: 'fruit' }
//   ]
// }

// 数字数组分组
const numbers = [1, 2, 3, 4, 5, 6];
const evenOdd = Object.groupBy(numbers, n => n % 2 === 0 ? 'even' : 'odd');
console.log(evenOdd);
// { odd: [1, 3, 5], even: [2, 4, 6] }
```

### Object.create()

创建一个新对象，使用现有的对象来提供新创建的对象的__proto__。

```javascript
// 创建空对象
const obj = Object.create(null);
console.log(obj); // {} 没有原型

// 指定原型
const person = {
  isHuman: false,
  printIntroduction: function() {
    console.log(`My name is ${this.name}. Am I human? ${this.isHuman}`);
  }
};

const me = Object.create(person);
me.name = 'Matthew';
me.isHuman = true;
me.printIntroduction(); // "My name is Matthew. Am I human? true"

// 属性描述符
const obj2 = Object.create(Object.prototype, {
  foo: {
    value: 'bar',
    writable: true,
    configurable: true,
    enumerable: true
  }
});

// 继承实现
function Shape(name) {
  this.name = name;
}

Shape.prototype.getName = function() {
  return this.name;
};

function Rectangle(name, width, height) {
  Shape.call(this, name);
  this.width = width;
  this.height = height;
}

Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

const rect = new Rectangle('rect', 10, 20);
console.log(rect.getName()); // 'rect'
```

### Object.defineProperty()

直接在一个对象上定义一个新属性，或者修改一个对象的现有属性。

```javascript
const obj = {};

// 添加数据属性
Object.defineProperty(obj, 'name', {
  value: 'John',
  writable: true,
  enumerable: true,
  configurable: true
});

console.log(obj.name); // 'John'

// 添加访问器属性
let value = 0;
Object.defineProperty(obj, 'value', {
  get() {
    return value;
  },
  set(newValue) {
    if (typeof newValue === 'number') {
      value = newValue;
    }
  },
  enumerable: true,
  configurable: true
});

obj.value = 100;
console.log(obj.value); // 100

// 只读属性
Object.defineProperty(obj, 'readOnly', {
  value: 'cannot change',
  writable: false
});

obj.readOnly = 'try to change';
console.log(obj.readOnly); // 'cannot change'

// 不可枚举属性
Object.defineProperty(obj, 'hidden', {
  value: 'not visible',
  enumerable: false
});

console.log(Object.keys(obj)); // ['name', 'value']
```

### Object.defineProperties()

在一个对象上定义或修改多个属性。

```javascript
const obj = {};

Object.defineProperties(obj, {
  name: {
    value: 'John',
    writable: true,
    enumerable: true
  },
  age: {
    value: 30,
    writable: true,
    enumerable: true
  },
  _salary: {
    value: 50000,
    writable: true,
    enumerable: false
  },
  salary: {
    get() {
      return this._salary;
    },
    set(value) {
      if (value > this._salary) {
        this._salary = value;
      }
    },
    enumerable: true,
    configurable: true
  }
});

console.log(obj.name); // 'John'
console.log(obj.age); // 30
console.log(obj.salary); // 50000

obj.salary = 60000;
console.log(obj.salary); // 60000

obj.salary = 40000;
console.log(obj.salary); // 60000 (不会降低)
```

### Object.getOwnPropertyDescriptor()

返回指定对象上一个自有属性对应的属性描述符。

```javascript
const obj = {
  name: 'John',
  get age() {
    return 30;
  }
};

const descriptor = Object.getOwnPropertyDescriptor(obj, 'name');
console.log(descriptor);
// {
//   value: 'John',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

const ageDescriptor = Object.getOwnPropertyDescriptor(obj, 'age');
console.log(ageDescriptor);
// {
//   get: [Function: get age],
//   set: undefined,
//   enumerable: true,
//   configurable: true
// }

// 检查属性是否可写
const writable = Object.getOwnPropertyDescriptor(obj, 'name').writable;
console.log(writable); // true
```

### Object.getOwnPropertyDescriptors()

返回指定对象所有自有属性（非继承属性）的属性描述符。

```javascript
const obj = {
  name: 'John',
  get age() {
    return 30;
  }
};

const descriptors = Object.getOwnPropertyDescriptors(obj);
console.log(descriptors);
// {
//   name: {
//     value: 'John',
//     writable: true,
//     enumerable: true,
//     configurable: true
//   },
//   age: {
//     get: [Function: get age],
//     set: undefined,
//     enumerable: true,
//     configurable: true
//   }
// }

// 浅拷贝对象（包含访问器属性）
const copy = Object.defineProperties({}, descriptors);
console.log(copy.age); // 30

// 与Object.assign的区别
const source = {
  name: 'John',
  get age() {
    return 30;
  }
};

const assigned = Object.assign({}, source);
const copied = Object.defineProperties(
  {}, 
  Object.getOwnPropertyDescriptors(source)
);

console.log(assigned.age); // undefined (访问器丢失)
console.log(copied.age); // 30 (访问器保留)
```

### Object.getPrototypeOf()

返回指定对象的原型（内部[[Prototype]]属性的值）。

```javascript
const proto = {
  name: 'prototype'
};

const obj = Object.create(proto);
obj.age = 30;

console.log(Object.getPrototypeOf(obj) === proto); // true
console.log(Object.getPrototypeOf(obj).name); // 'prototype'

// 函数的原型
function Person() {}
Person.prototype.sayName = function() {
  console.log('Person');
};

const person = new Person();
console.log(Object.getPrototypeOf(person) === Person.prototype); // true

// 对象字面量的原型
const obj2 = {};
console.log(Object.getPrototypeOf(obj2) === Object.prototype); // true

// null原型的对象
const obj3 = Object.create(null);
console.log(Object.getPrototypeOf(obj3)); // null
```

### Object.setPrototypeOf()

设置一个指定的对象的原型（即内部[[Prototype]]属性）到另一个对象或null。

```javascript
const obj = { name: 'obj' };
const proto = { type: 'prototype' };

Object.setPrototypeOf(obj, proto);
console.log(obj.type); // 'prototype'
console.log(Object.getPrototypeOf(obj) === proto); // true

// 改变原型链
function Animal(name) {
  this.name = name;
}

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

// 设置原型
Object.setPrototypeOf(Dog.prototype, Animal.prototype);

const dog = new Dog('Max', 'Labrador');
console.log(dog instanceof Animal); // true

// 性能考虑（不推荐频繁使用）
// 在创建后设置原型比使用Object.create慢
```

### Object.freeze()

冻结一个对象。一个被冻结的对象再也不能被修改。

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.freeze(obj);

// 尝试修改（严格模式下会报错）
obj.name = 'Jane'; // 静默失败
obj.newProp = 'test'; // 静默失败
delete obj.age; // 静默失败

console.log(obj); // { name: 'John', age: 30 }

// 检查是否冻结
console.log(Object.isFrozen(obj)); // true

// 深度冻结
function deepFreeze(obj) {
  Object.getOwnPropertyNames(obj).forEach(prop => {
    if (obj[prop] !== null && typeof obj[prop] === 'object') {
      deepFreeze(obj[prop]);
    }
  });
  return Object.freeze(obj);
}

const obj2 = {
  name: 'John',
  address: {
    city: 'New York',
    country: 'USA'
  }
};

deepFreeze(obj2);
obj2.address.city = 'Boston'; // 静默失败
```

### Object.seal()

封闭一个对象，阻止添加新属性并将所有现有属性标记为不可配置。

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.seal(obj);

// 可以修改现有属性
obj.name = 'Jane';
console.log(obj.name); // 'Jane'

// 不能添加新属性
obj.newProp = 'test'; // 静默失败

// 不能删除属性
delete obj.age; // 静默失败

// 不能配置属性
Object.defineProperty(obj, 'name', { configurable: false }); // 成功
Object.defineProperty(obj, 'name', { enumerable: false }); // 报错

console.log(Object.isSealed(obj)); // true
```

### Object.preventExtensions()

让一个对象变的不可扩展，也就是永远不能再添加新的属性。

```javascript
const obj = {
  name: 'John'
};

Object.preventExtensions(obj);

// 可以修改和删除现有属性
obj.name = 'Jane';
delete obj.name;

// 不能添加新属性
obj.newProp = 'test'; // 静默失败

console.log(Object.isExtensible(obj)); // false

// 在非严格模式下，添加属性静默失败
// 在严格模式下，会抛出TypeError
```

### Object.getOwnPropertyNames()

返回一个由指定对象的所有自身属性的属性名（包括不可枚举属性但不包括Symbol值作为名称的属性）组成的数组。

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.defineProperty(obj, 'hidden', {
  value: 'secret',
  enumerable: false
});

const names = Object.getOwnPropertyNames(obj);
console.log(names); // ['name', 'age', 'hidden']

// 与Object.keys的区别
console.log(Object.keys(obj)); // ['name', 'age']

// 获取数组索引
const arr = ['a', 'b', 'c'];
console.log(Object.getOwnPropertyNames(arr)); // ['0', '1', '2', 'length']
```

### Object.getOwnPropertySymbols()

返回一个给定对象自身的所有 Symbol 属性的数组。

```javascript
const obj = {};
const a = Symbol('a');
const b = Symbol.for('b');

obj[a] = 'localSymbol';
obj[b] = 'globalSymbol';
obj.name = 'John';

const symbols = Object.getOwnPropertySymbols(obj);
console.log(symbols); // [Symbol(a), Symbol(b)]

console.log(obj[symbols[0]]); // 'localSymbol'
console.log(obj[symbols[1]]); // 'globalSymbol'

// 获取所有属性（包括Symbol）
const allKeys = [
  ...Object.getOwnPropertyNames(obj),
  ...Object.getOwnPropertySymbols(obj)
];
console.log(allKeys); // ['name', Symbol(a), Symbol(b)]
```

### Object.is()

判断两个值是否为同一个值。

```javascript
console.log(Object.is(1, 1)); // true
console.log(Object.is('foo', 'foo')); // true
console.log(Object.is(true, true)); // true

// 与===的区别
console.log(Object.is(NaN, NaN)); // true
console.log(NaN === NaN); // false

console.log(Object.is(+0, -0)); // false
console.log(+0 === -0); // true

console.log(Object.is(null, null)); // true
console.log(Object.is(undefined, undefined)); // true

// 对象比较
const obj = {};
console.log(Object.is(obj, obj)); // true
console.log(Object.is({}, {})); // false

// 实现polyfill
if (!Object.is) {
  Object.is = function(x, y) {
    if (x === y) {
      return x !== 0 || 1 / x === 1 / y;
    } else {
      return x !== x && y !== y;
    }
  };
}
```

### Object.prototype.hasOwnProperty()

返回一个布尔值，指示对象自身属性中是否具有指定的属性。

```javascript
const obj = {
  name: 'John',
  age: 30
};

console.log(obj.hasOwnProperty('name')); // true
console.log(obj.hasOwnProperty('toString')); // false

// 继承属性
const proto = { inherited: 'value' };
const obj2 = Object.create(proto);
obj2.own = 'own value';

console.log(obj2.hasOwnProperty('own')); // true
console.log(obj2.hasOwnProperty('inherited')); // false

// 使用Object.hasOwn替代（更安全）
const obj3 = {
  hasOwnProperty: () => false,
  own: 'value'
};

console.log(obj3.hasOwnProperty('own')); // false (错误)
console.log(Object.hasOwn(obj3, 'own')); // true (正确)
```

### Object.prototype.isPrototypeOf()

测试一个对象是否存在于另一个对象的原型链上。

```javascript
function Foo() {}
function Bar() {}

Bar.prototype = Object.create(Foo.prototype);
const bar = new Bar();

console.log(Foo.prototype.isPrototypeOf(bar)); // true
console.log(Bar.prototype.isPrototypeOf(bar)); // true
console.log(Object.prototype.isPrototypeOf(bar)); // true

// 对象字面量
const obj = {};
console.log(Object.prototype.isPrototypeOf(obj)); // true

// 使用Object.create
const obj2 = Object.create(null);
console.log(Object.prototype.isPrototypeOf(obj2)); // false
```

### Object.prototype.propertyIsEnumerable()

返回一个布尔值，表示指定的属性是否是对象的可枚举属性。

```javascript
const obj = {
  name: 'John',
  age: 30
};

Object.defineProperty(obj, 'hidden', {
  value: 'secret',
  enumerable: false
});

console.log(obj.propertyIsEnumerable('name')); // true
console.log(obj.propertyIsEnumerable('hidden')); // false
console.log(obj.propertyIsEnumerable('toString')); // false

// 数组
const arr = ['a', 'b', 'c'];
console.log(arr.propertyIsEnumerable(0)); // true
console.log(arr.propertyIsEnumerable('length')); // false
```

### Object.prototype.toString()

返回一个表示该对象的字符串。

```javascript
const obj = { name: 'John' };
console.log(obj.toString()); // '[object Object]'

// 获取对象类型
function getType(obj) {
  return Object.prototype.toString.call(obj).slice(8, -1);
}

console.log(getType({})); // 'Object'
console.log(getType([])); // 'Array'
console.log(getType(function() {})); // 'Function'
console.log(getType(/regex/)); // 'RegExp'
console.log(getType(new Date())); // 'Date'
console.log(getType(null)); // 'Null'
console.log(getType(undefined)); // 'Undefined'

// 自定义toString
function Person(name) {
  this.name = name;
}

Person.prototype.toString = function() {
  return `Person: ${this.name}`;
};

const person = new Person('John');
console.log(person.toString()); // 'Person: John'
```

### Object.prototype.valueOf()

返回指定对象的原始值。

```javascript
const obj = new Number(100);
console.log(obj.valueOf()); // 100

const str = new String('hello');
console.log(str.valueOf()); // 'hello'

// 自定义valueOf
function MyNumber(value) {
  this.value = value;
}

MyNumber.prototype.valueOf = function() {
  return this.value;
};

const num = new MyNumber(42);
console.log(num + 10); // 52 (valueOf被调用)

// 对象运算时的隐式调用
const obj2 = {
  value: 10,
  valueOf() {
    return this.value;
  }
};

console.log(obj2 * 2); // 20
```

## 常见问题

### 问题1：Object.assign和Object.create的区别？

Object.assign用于合并对象，Object.create用于创建新对象并指定原型。

### 问题2：如何深拷贝对象？

可以使用JSON.parse(JSON.stringify())，但有限制。更好的方法是使用递归或第三方库。

### 问题3：Object.is和===的区别？

Object.is能正确处理NaN和+0/-0的情况。

### 问题4：如何判断对象是否为空？

使用Object.keys(obj).length === 0或Object.getOwnPropertyNames(obj).length === 0。

### 问题5：如何遍历对象属性？

Object.keys()、Object.values()、Object.entries()或for...in循环。

## 适用场景

Object方法适用于：

1. **对象操作**：创建、修改、合并对象
2. **属性管理**：添加、删除、检查属性
3. **原型操作**：设置和获取原型
4. **对象状态**：冻结、密封、扩展控制
5. **数据转换**：对象与数组、Map之间的转换

## 注意事项

1. **性能考虑**：频繁修改原型会影响性能
2. **深拷贝**：Object.assign是浅拷贝
3. **安全性**：hasOwnProperty可能被覆盖，使用Object.hasOwn更安全
4. **兼容性**：某些新方法需要polyfill
5. **Symbol属性**：需要使用专门的方法处理Symbol属性

## 总结

Object方法提供了强大的对象操作能力：

1. **属性操作**：keys、values、entries、fromEntries等
2. **对象创建**：create、defineProperty等
3. **原型管理**：getPrototypeOf、setPrototypeOf等
4. **状态控制**：freeze、seal、preventExtensions等
5. **类型判断**：is、toString等

掌握这些方法能够帮助开发者更高效地处理JavaScript对象，提升代码质量和开发效率。

