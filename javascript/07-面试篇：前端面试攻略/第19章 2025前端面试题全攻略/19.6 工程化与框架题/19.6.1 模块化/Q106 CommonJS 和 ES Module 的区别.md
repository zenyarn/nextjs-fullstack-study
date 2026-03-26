# CommonJS 和 ES Module 的区别？

## 概述

CommonJS和ES Module是JavaScript中两种主要的模块化规范。CommonJS是Node.js采用的模块系统，设计用于服务器端；ES Module是ECMAScript 2015引入的官方标准模块系统，旨在统一前后端的模块化方案。两者在语法、加载机制、运行时行为等方面存在显著差异，理解这些差异对于现代JavaScript开发至关重要。

## 考察分析

| 考察点 | 说明 |
|-------|------|
| 语法差异 | require/module.exports vs import/export |
| 加载时机 | 运行时加载 vs 编译时确定依赖 |
| 导出特性 | 值拷贝 vs 引用共享 |
| this指向 | 指向模块 vs undefined |
| 循环引用 | 缓存机制 vs 实时引用 |
| Tree Shaking | 不支持 vs 支持 |
| 兼容性 | Node.js原生 vs 现代浏览器支持 |

## 题目

请详细说明CommonJS和ES Module的区别。

```javascript
// CommonJS
// module.js
module.exports = {
  count: 0,
  add() {
    this.count++;
  }
};

// main.js
const module = require('./module');
module.add();
console.log(module.count); // 1

// ES Module
// module.js
export let count = 0;
export function add() {
  count++;
}

// main.js
import { count, add } from './module';
add();
console.log(count); // 1
```

## 标准答案

主要区别：

1. **语法**：
   - CommonJS：require/module.exports
   - ES Module：import/export

2. **加载机制**：
   - CommonJS：运行时同步加载
   - ES Module：编译时静态分析

3. **导出方式**：
   - CommonJS：值拷贝，缓存导出对象
   - ES Module：引用共享，实时更新

4. **this指向**：
   - CommonJS：指向当前模块
   - ES Module：undefined

## 答题思路

### 第一步：历史背景

说明两种规范的产生背景。

### 第二步：语法对比

详细对比导入导出语法。

### 第三步：运行机制

分析加载和执行机制差异。

### 第四步：特性对比

对比各种特性差异。

### 第五步：实际应用

说明在不同场景的选择。

## 代码实现

### 基础语法对比

```javascript
// ===== CommonJS =====
// 导出方式1：module.exports
// math.js
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = {
  add,
  multiply
};

// 导出方式2：exports
// utils.js
exports.format = function(str) {
  return str.trim();
};

exports.capitalize = function(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// 导入
const math = require('./math');
const { format, capitalize } = require('./utils');

console.log(math.add(2, 3));
console.log(capitalize(format(' hello ')));

// ===== ES Module =====
// 导出方式1：命名导出
// math.js
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

// 导出方式2：默认导出
// calculator.js
export default class Calculator {
  add(a, b) {
    return a + b;
  }
}

// 导出方式3：混合导出
// utils.js
export function format(str) {
  return str.trim();
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const version = '1.0.0';
export { version };

// 导入
import { add, multiply } from './math';
import Calculator from './calculator';
import { format, capitalize, version } from './utils';
import * as utils from './utils';

console.log(add(2, 3));
const calc = new Calculator();
console.log(utils.format(' hello '));
```

### 导出机制差异

```javascript
// ===== CommonJS - 值拷贝 =====
// counter.js
let count = 0;

function increment() {
  count++;
}

function getCount() {
  return count;
}

module.exports = {
  count,
  increment,
  getCount
};

// main.js
const counter = require('./counter');
console.log(counter.count); // 0

counter.increment();
console.log(counter.getCount()); // 1
console.log(counter.count); // 0! 值没有更新

// ===== ES Module - 引用共享 =====
// counter.js
let count = 0;

export function increment() {
  count++;
}

export function getCount() {
  return count;
}

export { count };

// main.js
import { count, increment, getCount } from './counter';
console.log(count); // 0

increment();
console.log(getCount()); // 1
console.log(count); // 1! 引用更新了

// ===== 动态导出对比 =====
// CommonJS - 动态修改导出
// dynamic.js
module.exports = {
  value: 1
};

setTimeout(() => {
  module.exports.value = 2;
}, 1000);

// ES Module - 导出绑定
// dynamic.js
export let value = 1;

setTimeout(() => {
  value = 2;
}, 1000);
```

### 加载机制对比

```javascript
// ===== CommonJS - 运行时加载 =====
// 可以动态加载
function loadModule(moduleName) {
  const module = require(moduleName);
  return module;
}

// 条件加载
if (process.env.NODE_ENV === 'development') {
  const devTools = require('./dev-tools');
  devTools.init();
}

// ===== ES Module - 编译时确定 =====
// 静态导入（编译时确定）
import { utils } from './utils';

// 动态导入（运行时）
async function loadModule() {
  const module = await import('./utils');
  return module;
}

// 条件导入
async function conditionalLoad() {
  if (process.env.NODE_ENV === 'development') {
    const { devTools } = await import('./dev-tools');
    devTools.init();
  }
}

// ===== 模块解析差异 =====
// CommonJS 查找机制
/*
1. 核心模块（如 fs, path）
2. 文件模块（./module, ../module）
3. 目录模块（./dir/index.js）
4. node_modules
*/

// ES Module 查找机制
/*
1. 必须包含文件扩展名（或配置 index）
2. 支持浏览器路径解析
3. 支持 URL 导入
4. 支持 import maps
*/

// ES Module 示例
import config from './config.json'; // 需要配置支持
import data from './data.csv'; // 需要配置支持
import module from 'https://cdn.example.com/module.js';
```

### this指向差异

```javascript
// ===== CommonJS =====
// module.js
console.log(this); // { exports: {}, ... } 指向module.exports

function test() {
  console.log(this); // 在严格模式下是undefined，非严格是global
}

// 全局作用域
console.log(global === this); // false

// ===== ES Module =====
// module.js
console.log(this); // undefined

function test() {
  console.log(this); // undefined（总是严格模式）
}

// 顶级作用域
console.log(typeof global); // undefined
console.log(typeof globalThis); // object

// ===== 访问全局对象 =====
// CommonJS
const global = global;

// ES Module
const global = globalThis;
```

### 循环引用处理

```javascript
// ===== CommonJS 循环引用 =====
// a.js
const b = require('./b');
console.log('a.js:', b.done);

exports.done = true;

// b.js
const a = require('./a');
console.log('b.js:', a.done);

exports.done = true;

// main.js
const a = require('./a');
const b = require('./b');

// 输出：
// b.js: false (a还未完成导出)
// a.js: true

// ===== ES Module 循环引用 =====
// a.js
import { b } from './b';
console.log('a.js:', b);

export const a = true;

// b.js
import { a } from './a';
console.log('b.js:', a);

export const b = true;

// main.js
import { a } from './a';
import { b } from './b';

// 输出：
// b.js: undefined (a还未初始化)
// a.js: true

// ===== 实际应用示例 =====
// CommonJS - 解决循环引用
// parent.js
const child = require('./child');
exports.name = 'parent';
exports.getChild = () => child;

// child.js
const parent = require('./parent');
exports.name = 'child';
exports.getParent = () => parent;

// ES Module - 解决循环引用
// parent.js
import { getChild } from './child';
export const name = 'parent';
export const getChild = () => getChild;

// child.js
import { getParent } from './parent';
export const name = 'child';
export const getParent = () => getParent;
```

### 实际应用场景

```javascript
// ===== Node.js 项目 - CommonJS =====
// package.json
{
  "type": "commonjs", // 或不设置
  "main": "index.js"
}

// config/database.js
const config = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'myapp'
};

module.exports = config;

// models/User.js
const db = require('../config/database');
const bcrypt = require('bcrypt');

class User {
  constructor(data) {
    this.data = data;
  }
  
  async save() {
    // 保存逻辑
  }
}

module.exports = User;

// ===== 现代前端项目 - ES Module =====
// package.json
{
  "type": "module",
  "exports": "./index.js"
}

// utils/api.js
const API_BASE = 'https://api.example.com';

export async function fetch(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });
  
  return response.json();
}

export function get(endpoint) {
  return fetch(endpoint);
}

export function post(endpoint, data) {
  return fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

// components/UserCard.js
import { get } from '../utils/api.js';

export class UserCard {
  constructor(userId) {
    this.userId = userId;
  }
  
  async render() {
    const user = await get(`/users/${this.userId}`);
    return `
      <div class="user-card">
        <h2>${user.name}</h2>
        <p>${user.email}</p>
      </div>
    `;
  }
}

// ===== 混合使用场景 =====
// 库开发 - 同时支持两种格式
// src/index.js
export { default as esmVersion } from './esm.js';
export { cjsVersion } from './cjs.js';

// dist/cjs.js - CommonJS版本
const esm = require('./esm.js');
module.exports = esm.default;

// dist/esm.js - ES Module版本
export default esmModule;

// package.json
{
  "exports": {
    "import": "./dist/esm.js",
    "require": "./dist/cjs.js",
    "default": "./dist/cjs.js"
  }
}
```

### 性能和优化

```javascript
// ===== Tree Shaking 支持 =====
// utils.js
export function usedFunction() {
  console.log('This function is used');
}

export function unusedFunction() {
  console.log('This function is not used');
}

// main.js
import { usedFunction } from './utils';
usedFunction();

// 打包后，unusedFunction 会被移除（仅ES Module支持）

// ===== 动态导入优化 =====
// CommonJS - 无法按需加载
const heavyModule = require('./heavy-module');

// ES Module - 支持按需加载
async function loadHeavyModule() {
  const { heavyFunction } = await import('./heavy-module');
  return heavyFunction;
}

// ===== 模块预加载 =====
// ES Module - 支持预加载
<link rel="modulepreload" href="/module.js">

// ===== 代码分割 =====
// ES Module 配合打包工具
// router.js
export const routes = {
  home: () => import('./pages/Home'),
  about: () => import('./pages/About'),
  contact: () => import('./pages/Contact')
};

// ===== 性能监控 =====
// CommonJS
const startTime = performance.now();
const module = require('./large-module');
const loadTime = performance.now() - startTime;
console.log(`Module loaded in ${loadTime}ms`);

// ES Module
async function measureLoadTime() {
  const startTime = performance.now();
  const module = await import('./large-module');
  const loadTime = performance.now() - startTime;
  console.log(`Module loaded in ${loadTime}ms`);
  return module;
}
```

### 兼容性和互操作

```javascript
// ===== 在Node.js中使用ES Module =====
// 方式1：设置package.json
{
  "type": "module"
}

// 方式2：使用.mjs扩展名
// script.mjs
import { func } from './module.mjs';

// 方式3：动态导入
// app.js (CommonJS)
async function loadESModule() {
  const module = await import('./module.mjs');
  module.func();
}

// ===== 在浏览器中使用CommonJS =====
// 需要打包工具转换
// webpack.config.js
module.exports = {
  module: {
    rules: [
      {
        test: /\.js$/,
        use: 'babel-loader'
      }
    ]
  }
};

// ===== 互操作示例 =====
// ES Module导入CommonJS
// cjs-module.js
module.exports = {
  default: 'default export',
  named: 'named export'
};

// esm-file.js
import cjsDefault, { named } from './cjs-module.js';
import cjsModule from './cjs-module.js';

// CommonJS导入ES Module
// esm-module.js
export default 'default export';
export const named = 'named export';

// cjs-file.js
import esmModule from './esm-module.js';
console.log(esmModule.default);
console.log(esmModule.named);

// ===== 条件导出 =====
// package.json
{
  "exports": {
    ".": {
      "import": "./index.mjs",
      "require": "./index.cjs",
      "default": "./index.cjs"
    },
    "./utils": {
      "import": "./utils.mjs",
      "require": "./utils.cjs"
    }
  }
}
```

## 扩展问题

### 追问1：为什么ES Module支持Tree Shaking而CommonJS不支持？

ES Module的静态结构让打包工具可以在编译时确定哪些代码被使用。

### 追问2：如何让CommonJS模块支持Tree Shaking？

使用工具进行静态分析，或改写为ES Module格式。

### 追问3：Node.js中如何同时使用两种模块系统？

通过package.json的type字段和exports字段配置。

## 常见错误

| 错误 | 正确做法 |
|------|---------|
| 在ES Module中使用require | 使用import或动态import() |
| 在CommonJS中使用import | 使用require或转换为ES Module |
| 混淆导出方式 | 理解module.exports和exports的关系 |
| 忽略文件扩展名 | ES Module需要明确扩展名 |
| 循环引用处理不当 | 理解两种系统的循环引用机制 |

## 相关题目

- 模块化发展历史
- Tree Shaking原理
- 循环依赖解决方案
- 打包工具原理

## 适用场景

CommonJS适用于：

1. **Node.js项目**：服务器端开发
2. **工具脚本**：构建工具、CLI工具
3. **传统项目**：维护旧代码
4. **快速原型**：简单场景快速开发

ES Module适用于：

1. **现代前端**：React、Vue等框架
2. **库开发**：发布npm包
3. **浏览器原生**：无需打包工具
4. **代码优化**：需要Tree Shaking

## 注意事项

1. **Node.js版本**：低版本需要配置或转译
2. **打包工具**：webpack、rollup等的配置差异
3. **调试工具**：source map的支持
4. **第三方库**：检查库的模块格式
5. **性能考虑**：大型项目的加载策略

## 总结

两种模块系统的选择：

1. **发展趋势**：ES Module是未来方向
2. **生态兼容**：考虑现有生态支持
3. **项目需求**：根据实际情况选择
4. **渐进迁移**：可以逐步过渡
5. **工具支持**：利用工具处理兼容性

理解两种模块系统的差异，有助于在不同场景下做出最佳选择，编写更现代、更高效的JavaScript代码。

