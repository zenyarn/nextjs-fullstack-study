# String / Number / Math 方法速查

## 概述

String、Number和Math是JavaScript中最基础的内建对象，提供了丰富的字符串处理、数字操作和数学计算方法。这些方法涵盖了字符串的创建、转换、搜索、替换，数字的格式化、验证，以及各种数学运算。掌握这些方法对于日常开发至关重要。

## String 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `length` | 获取字符串长度 | ES5 |
| `charAt()` | 返回指定位置的字符 | ES5 |
| `charCodeAt()` | 返回字符的Unicode编码 | ES5 |
| `codePointAt()` | 返回字符的UTF-16编码 | ES6 |
| `fromCharCode()` | 从Unicode编码创建字符串 | ES5 |
| `fromCodePoint()` | 从UTF-16编码创建字符串 | ES6 |
| `concat()` | 连接字符串 | ES5 |
| `slice()` | 提取子字符串 | ES5 |
| `substring()` | 提取子字符串 | ES5 |
| `substr()` | 提取子字符串 | ES5 |
| `indexOf()` | 查找子字符串位置 | ES5 |
| `lastIndexOf()` | 反向查找位置 | ES5 |
| `includes()` | 判断是否包含子字符串 | ES6 |
| `startsWith()` | 判断是否以指定字符串开头 | ES6 |
| `endsWith()` | 判断是否以指定字符串结尾 | ES6 |
| `trim()` | 去除首尾空白 | ES5 |
| `trimStart()` / `trimLeft()` | 去除开头空白 | ES2019 |
| `trimEnd()` / `trimRight()` | 去除结尾空白 | ES2019 |
| `padStart()` | 开头填充 | ES2017 |
| `padEnd()` | 结尾填充 | ES2017 |
| `repeat()` | 重复字符串 | ES6 |
| `replace()` | 替换子字符串 | ES5 |
| `replaceAll()` | 替换所有匹配 | ES2021 |
| `split()` | 分割字符串为数组 | ES5 |
| `toLowerCase()` | 转换为小写 | ES5 |
| `toUpperCase()` | 转换为大写 | ES5 |
| `toLocaleLowerCase()` | 本地化小写 | ES5 |
| `toLocaleUpperCase()` | 本地化大写 | ES5 |
| `match()` | 匹配正则表达式 | ES5 |
| `matchAll()` | 匹配所有正则表达式 | ES2020 |
| `search()` | 搜索正则表达式 | ES5 |
| `localeCompare()` | 比较字符串 | ES5 |
| `normalize()` | Unicode规范化 | ES6 |
| `raw()` | 获取原始字符串模板 | ES6 |

## Number 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `Number()` | 转换为数字 | ES5 |
| `parseInt()` | 转换为整数 | ES5 |
| `parseFloat()` | 转换为浮点数 | ES5 |
| `isNaN()` | 判断是否为NaN | ES6 |
| `isFinite()` | 判断是否为有限数 | ES6 |
| `isInteger()` | 判断是否为整数 | ES6 |
| `isSafeInteger()` | 判断是否为安全整数 | ES6 |
| `parseFloat()` | 解析浮点数 | ES5 |
| `toString()` | 转换为字符串 | ES5 |
| `toFixed()` | 固定小数位数 | ES5 |
| `toExponential()` | 科学计数法 | ES5 |
| `toPrecision()` | 指定精度 | ES5 |
| `valueOf()` | 返回原始值 | ES5 |
| `MAX_VALUE` | 最大值 | ES5 |
| `MIN_VALUE` | 最小正值 | ES5 |
| `NaN` | 非数字 | ES5 |
| `POSITIVE_INFINITY` | 正无穷 | ES5 |
| `NEGATIVE_INFINITY` | 负无穷 | ES5 |
| `EPSILON` | 最小精度 | ES6 |
| `MAX_SAFE_INTEGER` | 最大安全整数 | ES6 |
| `MIN_SAFE_INTEGER` | 最小安全整数 | ES6 |

## Math 方法列表

| 方法 | 描述 | 版本 |
|------|------|------|
| `Math.abs()` | 绝对值 | ES5 |
| `Math.ceil()` | 向上取整 | ES5 |
| `Math.floor()` | 向下取整 | ES5 |
| `Math.round()` | 四舍五入 | ES5 |
| `Math.trunc()` | 截断小数部分 | ES6 |
| `Math.max()` | 最大值 | ES5 |
| `Math.min()` | 最小值 | ES5 |
| `Math.pow()` | 幂运算 | ES5 |
| `Math.sqrt()` | 平方根 | ES5 |
| `Math.cbrt()` | 立方根 | ES6 |
| `Math.sign()` | 符号 | ES6 |
| `Math.random()` | 随机数 | ES5 |
| `Math.sin()` | 正弦 | ES5 |
| `Math.cos()` | 余弦 | ES5 |
| `Math.tan()` | 正切 | ES5 |
| `Math.asin()` | 反正弦 | ES5 |
| `Math.acos()` | 反余弦 | ES5 |
| `Math.atan()` | 反正切 | ES5 |
| `Math.atan2()` | 两点反正切 | ES5 |
| `Math.log()` | 自然对数 | ES5 |
| `Math.log2()` | 以2为底对数 | ES6 |
| `Math.log10()` | 以10为底对数 | ES6 |
| `Math.log1p()` | ln(1+x) | ES6 |
| `Math.exp()` | e的幂 | ES5 |
| `Math.expm1()` | e^x - 1 | ES6 |
| `Math.hypot()` | 平方和的平方根 | ES6 |
| `Math.clz32()` | 前导零的个数 | ES6 |
| `Math.imul()` | 32位整数乘法 | ES6 |
| `Math.fround()` | 最接近的单精度浮点数 | ES6 |
| `PI` | 圆周率 | ES5 |
| `E` | 自然常数 | ES5 |
| `LN2` | 2的自然对数 | ES5 |
| `LN10` | 10的自然对数 | ES5 |
| `LOG2E` | 以2为底e的对数 | ES5 |
| `LOG10E` | 以10为底e的对数 | ES5 |
| `SQRT1_2` | 1/2的平方根 | ES5 |
| `SQRT2` | 2的平方根 | ES5 |

## 详细说明

### String 基础方法

```javascript
// length 属性
const str = 'Hello World';
console.log(str.length); // 11

// charAt() - 获取指定位置字符
console.log(str.charAt(0)); // 'H'
console.log(str.charAt(6)); // 'W'
console.log(str.charAt(100)); // '' (超出范围返回空字符串)

// charCodeAt() - 获取字符编码
console.log(str.charCodeAt(0)); // 72
console.log(str.charCodeAt(6)); // 87

// codePointAt() - 获取完整Unicode编码
const emoji = '👍';
console.log(emoji.codePointAt(0)); // 128077
console.log(emoji.charCodeAt(0)); // 55357 (代理对的高位)

// fromCharCode() - 从编码创建字符
console.log(String.fromCharCode(72, 101, 108, 108, 111)); // 'Hello'

// fromCodePoint() - 从完整Unicode编码创建字符
console.log(String.fromCodePoint(128077)); // '👍'

// concat() - 连接字符串
const str1 = 'Hello';
const str2 = ' World';
console.log(str1.concat(str2)); // 'Hello World'
console.log(str1.concat(' ', 'JavaScript')); // 'Hello JavaScript'
```

### String 切片和搜索

```javascript
const str = 'JavaScript is awesome';

// slice() - 提取子字符串
console.log(str.slice(0, 10)); // 'JavaScript'
console.log(str.slice(11)); // 'awesome'
console.log(str.slice(-7)); // 'awesome'
console.log(str.slice(-7, -1)); // 'awesom'

// substring() - 提取子字符串（不接受负数）
console.log(str.substring(0, 10)); // 'JavaScript'
console.log(str.substring(11)); // 'awesome'

// substr() - 提取子字符串（第二个参数是长度）
console.log(str.substr(0, 10)); // 'JavaScript'
console.log(str.substr(11, 7)); // 'awesome'

// indexOf() - 查找位置
console.log(str.indexOf('is')); // 11
console.log(str.indexOf('not')); // -1
console.log(str.indexOf('a', 5)); // 10 (从位置5开始查找)

// lastIndexOf() - 反向查找
console.log(str.lastIndexOf('a')); // 10
console.log(str.lastIndexOf('is')); // 11

// includes() - 判断包含
console.log(str.includes('awesome')); // true
console.log(str.includes('Awesome')); // false (大小写敏感)

// startsWith() - 判断开头
console.log(str.startsWith('Java')); // true
console.log(str.startsWith('Script')); // false

// endsWith() - 判断结尾
console.log(str.endsWith('awesome')); // true
console.log(str.endsWith('Java')); // false
```

### String 格式化方法

```javascript
// trim() - 去除首尾空白
const messyStr = '  Hello World  ';
console.log(messyStr.trim()); // 'Hello World'
console.log(messyStr.length); // 15
console.log(messyStr.trim().length); // 11

// trimStart() / trimLeft() - 去除开头空白
console.log(messyStr.trimStart()); // 'Hello World  '

// trimEnd() / trimRight() - 去除结尾空白
console.log(messyStr.trimEnd()); // '  Hello World'

// padStart() - 开头填充
const num = '5';
console.log(num.padStart(3, '0')); // '005'
console.log('test'.padStart(10, '-')); // '------test'

// padEnd() - 结尾填充
console.log(num.padEnd(3, '0')); // '500'
console.log('test'.padEnd(10, '-')); // 'test------'

// repeat() - 重复字符串
console.log('abc'.repeat(3)); // 'abcabcabc'
console.log('*'.repeat(5)); // '*****'

// 实际应用：格式化输出
const formatTable = (data) => {
  const headers = Object.keys(data[0]);
  const rows = data.map(row => 
    headers.map(header => String(row[header]).padEnd(10))
  );
  
  return [
    headers.map(h => h.padEnd(10)).join(''),
    '-'.repeat(headers.length * 10),
    ...rows.map(row => row.join(''))
  ].join('\n');
};

const tableData = [
  { name: 'John', age: 30, city: 'NYC' },
  { name: 'Jane', age: 25, city: 'LA' }
];

console.log(formatTable(tableData));
```

### String 转换和替换

```javascript
// toLowerCase() / toUpperCase()
const str = 'JavaScript';
console.log(str.toLowerCase()); // 'javascript'
console.log(str.toUpperCase()); // 'JAVASCRIPT'

// toLocaleLowerCase() / toLocaleUpperCase()
const turkishStr = 'I';
console.log(turkishStr.toLocaleLowerCase('tr-TR')); // 'ı'

// replace() - 替换（只替换第一个）
const text = 'apple, banana, apple';
console.log(text.replace('apple', 'orange')); // 'orange, banana, apple'

// 使用正则表达式全局替换
console.log(text.replace(/apple/g, 'orange')); // 'orange, banana, orange'

// replaceAll() - 替换所有匹配
console.log(text.replaceAll('apple', 'orange')); // 'orange, banana, orange'

// 使用函数替换
const replaced = text.replace(/apple/g, (match, offset, string) => {
  return `orange (${offset})`;
});
console.log(replaced); // 'orange (0), banana, orange (15)'

// split() - 分割字符串
const csv = 'apple,banana,orange';
console.log(csv.split(',')); // ['apple', 'banana', 'orange']

// 限制分割数量
console.log(csv.split(',', 2)); // ['apple', 'banana']

// 使用正则表达式分割
const str2 = 'apple1banana2orange3';
console.log(str2.split(/\d/)); // ['apple', 'banana', 'orange', '']
```

### String 正则表达式方法

```javascript
// match() - 匹配正则表达式
const str = 'The price is $123.45 for item #789';
const numbers = str.match(/\d+/g);
console.log(numbers); // ['123', '45', '789']

// 不带全局标志返回详细信息
const match = str.match(/\$(\d+)\.(\d+)/);
console.log(match);
// ['$123.45', '123', '45', index: 12, input: '...', groups: undefined]

// matchAll() - 匹配所有（返回迭代器）
const matches = str.matchAll(/\d+/g);
for (const match of matches) {
  console.log(match[0], match.index);
}
// 123 12
// 45 16
// 789 29

// search() - 搜索正则表达式
console.log(str.search(/\$\d+\.\d+/)); // 12
console.log(str.search(/xyz/)); // -1

// 实际应用：提取URL参数
const url = 'https://example.com?name=John&age=30&city=NYC';
const params = {};
url.matchAll(/[?&]([^=]+)=([^&]*)/g).forEach(match => {
  params[match[1]] = decodeURIComponent(match[2]);
});
console.log(params); // { name: 'John', age: '30', city: 'NYC' }
```

### Number 转换和验证

```javascript
// Number() 构造函数
console.log(Number('123')); // 123
console.log(Number('123.45')); // 123.45
console.log(Number('abc')); // NaN
console.log(Number('')); // 0
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN

// parseInt() - 转换为整数
console.log(parseInt('123')); // 123
console.log(parseInt('123.45')); // 123
console.log(parseInt('123abc')); // 123
console.log(parseInt('abc123')); // NaN
console.log(parseInt('101', 2)); // 5 (二进制)
console.log(parseInt('ff', 16)); // 255 (十六进制)

// parseFloat() - 转换为浮点数
console.log(parseFloat('123.45')); // 123.45
console.log(parseFloat('123.45.67')); // 123.45
console.log(parseFloat('123abc')); // 123
console.log(parseFloat('abc123')); // NaN

// isNaN() - 判断是否为NaN
console.log(isNaN(NaN)); // true
console.log(isNaN(123)); // false
console.log(isNaN('123')); // false (会被转换)
console.log(Number.isNaN('123')); // false (不会转换)

// isFinite() - 判断是否为有限数
console.log(isFinite(123)); // true
console.log(isFinite(Infinity)); // false
console.log(isFinite(-Infinity)); // false
console.log(isFinite(NaN)); // false

// isInteger() - 判断是否为整数
console.log(Number.isInteger(123)); // true
console.log(Number.isInteger(123.0)); // true
console.log(Number.isInteger(123.45)); // false
console.log(Number.isInteger('123')); // false

// isSafeInteger() - 判断是否为安全整数
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER)); // true
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1)); // false
```

### Number 格式化方法

```javascript
// toString() - 转换为字符串
const num = 255;
console.log(num.toString()); // '255'
console.log(num.toString(2)); // '11111111' (二进制)
console.log(num.toString(8)); // '377' (八进制)
console.log(num.toString(16)); // 'ff' (十六进制)

// toFixed() - 固定小数位数
const pi = 3.14159;
console.log(pi.toFixed(2)); // '3.14'
console.log(pi.toFixed(0)); // '3'
console.log(pi.toFixed(4)); // '3.1416'

// toExponential() - 科学计数法
console.log(12345.toExponential()); // '1.2345e+4'
console.log(12345.toExponential(2)); // '1.23e+4'

// toPrecision() - 指定精度
console.log(123.456.toPrecision(4)); // '123.5'
console.log(123.456.toPrecision(2)); // '1.2e+2'
console.log(123.456.toPrecision(6)); // '123.456'

// valueOf() - 返回原始值
const numObj = new Number(123);
console.log(numObj.valueOf()); // 123
console.log(typeof numObj.valueOf()); // 'number'

// 实际应用：货币格式化
const formatCurrency = (amount, currency = 'USD') => {
  const options = {
    style: 'currency',
    currency: currency
  };
  return new Intl.NumberFormat('en-US', options).format(amount);
};

console.log(formatCurrency(1234.56)); // '$1,234.56'
console.log(formatCurrency(1234.56, 'EUR')); // '€1,234.56'

// 百分比格式化
const formatPercent = (value, decimals = 2) => {
  return `${(value * 100).toFixed(decimals)}%`;
};

console.log(formatPercent(0.1234)); // '12.34%'
```

### Math 基础运算

```javascript
// Math.abs() - 绝对值
console.log(Math.abs(-5)); // 5
console.log(Math.abs(5)); // 5

// Math.ceil() - 向上取整
console.log(Math.ceil(4.2)); // 5
console.log(Math.ceil(4.8)); // 5
console.log(Math.ceil(-4.2)); // -4

// Math.floor() - 向下取整
console.log(Math.floor(4.2)); // 4
console.log(Math.floor(4.8)); // 4
console.log(Math.floor(-4.2)); // -5

// Math.round() - 四舍五入
console.log(Math.round(4.2)); // 4
console.log(Math.round(4.8)); // 5
console.log(Math.round(-4.5)); // -4

// Math.trunc() - 截断小数部分
console.log(Math.trunc(4.9)); // 4
console.log(Math.trunc(-4.9)); // -4

// Math.max() / Math.min()
console.log(Math.max(1, 3, 2)); // 3
console.log(Math.min(1, 3, 2)); // 1
console.log(Math.max(...[1, 3, 2])); // 3 (使用展开运算符)

// Math.pow() - 幂运算
console.log(Math.pow(2, 3)); // 8
console.log(Math.pow(4, 0.5)); // 2 (平方根)

// Math.sqrt() - 平方根
console.log(Math.sqrt(16)); // 4
console.log(Math.sqrt(2)); // 1.4142135623730951

// Math.cbrt() - 立方根
console.log(Math.cbrt(27)); // 3
console.log(Math.cbrt(-8)); // -2

// Math.sign() - 符号
console.log(Math.sign(5)); // 1
console.log(Math.sign(-5)); // -1
console.log(Math.sign(0)); // 0
console.log(Math.sign(-0)); // -0
```

### Math 三角函数和对数

```javascript
// Math.sin() / Math.cos() / Math.tan()
console.log(Math.sin(Math.PI / 2)); // 1
console.log(Math.cos(0)); // 1
console.log(Math.tan(Math.PI / 4)); // 1

// Math.asin() / Math.acos() / Math.atan()
console.log(Math.asin(1)); // 1.5707963267948966 (PI/2)
console.log(Math.acos(1)); // 0
console.log(Math.atan(1)); // 0.7853981633974483 (PI/4)

// Math.atan2() - 计算角度
const angle = Math.atan2(1, 1); // y, x
console.log(angle); // 0.7853981633974483 (45度)

// Math.log() - 自然对数
console.log(Math.log(Math.E)); // 1
console.log(Math.log(10)); // 2.302585092994046

// Math.log2() - 以2为底的对数
console.log(Math.log2(8)); // 3
console.log(Math.log2(16)); // 4

// Math.log10() - 以10为底的对数
console.log(Math.log10(100)); // 2
console.log(Math.log10(1000)); // 3

// Math.log1p() - ln(1+x)
console.log(Math.log1p(0)); // 0
console.log(Math.log1p(Math.E - 1)); // 1

// Math.exp() - e的幂
console.log(Math.exp(1)); // 2.718281828459045 (e)
console.log(Math.exp(2)); // 7.38905609893065

// Math.expm1() - e^x - 1
console.log(Math.expm1(0)); // 0
console.log(Math.expm1(1)); // 1.718281828459045
```

### Math 高级方法

```javascript
// Math.random() - 随机数
console.log(Math.random()); // 0-1之间的随机数

// 生成指定范围的随机数
const randomBetween = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

console.log(randomBetween(1, 10)); // 1-10之间的随机整数

// Math.hypot() - 平方和的平方根
console.log(Math.hypot(3, 4)); // 5 (勾股定理)
console.log(Math.hypot(1, 1, 1)); // 1.7320508075688772

// Math.clz32() - 前导零的个数
console.log(Math.clz32(1)); // 31
console.log(Math.clz32(0)); // 32

// Math.imul() - 32位整数乘法
console.log(Math.imul(2, 3)); // 6
console.log(Math.imul(0xffffffff, 5)); // -5

// Math.fround() - 最接近的单精度浮点数
console.log(Math.fround(1.5)); // 1.5
console.log(Math.fround(1.337)); // 1.3370000123977661

// 常量
console.log(Math.PI); // 3.141592653589793
console.log(Math.E); // 2.718281828459045
console.log(Math.LN2); // 0.6931471805599453
console.log(Math.LN10); // 2.302585092994046
console.log(Math.LOG2E); // 1.4426950408889634
console.log(Math.LOG10E); // 0.4342944819032518
console.log(Math.SQRT1_2); // 0.7071067811865476
console.log(Math.SQRT2); // 1.4142135623730951

// 实际应用：生成随机字符串
const generateRandomString = (length) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
};

console.log(generateRandomString(10)); // 随机10位字符串

// 计算两点间距离
const distance = (x1, y1, x2, y2) => {
  return Math.hypot(x2 - x1, y2 - y1);
};

console.log(distance(0, 0, 3, 4)); // 5
```

## 实际应用示例

### 字符串处理工具

```javascript
// 驼峰命名转换
const toCamelCase = (str) => {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
};

const toKebabCase = (str) => {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase();
};

console.log(toCamelCase('hello-world')); // 'helloWorld'
console.log(toKebabCase('helloWorld')); // 'hello-world'

// 首字母大写
const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

console.log(capitalize('jAVASCRIPT')); // 'Javascript'

// 截断文本
const truncate = (str, length, ending = '...') => {
  if (str.length <= length) return str;
  return str.slice(0, length - ending.length) + ending;
};

console.log(truncate('This is a long text', 10)); // 'This is...'

// 转义HTML
const escapeHTML = (str) => {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  
  return str.replace(/[&<>"']/g, m => map[m]);
};

console.log(escapeHTML('<div>Hello & "World"</div>'));
// &lt;div&gt;Hello &amp; &quot;World&quot;&lt;/div&gt;
```

### 数字处理工具

```javascript
// 格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

console.log(formatFileSize(1024)); // '1 KB'
console.log(formatFileSize(1048576)); // '1 MB'

// 生成范围内的随机整数
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// 加权随机选择
const weightedRandom = (items) => {
  const weights = items.map(item => item.weight);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i].value;
    }
  }
  
  return items[items.length - 1].value;
};

const options = [
  { value: 'A', weight: 10 },
  { value: 'B', weight: 30 },
  { value: 'C', weight: 60 }
];

console.log(weightedRandom(options)); // 更可能返回 'C'

// 数值精度处理
const roundTo = (number, precision) => {
  const factor = Math.pow(10, precision);
  return Math.round(number * factor) / factor;
};

console.log(roundTo(3.14159, 2)); // 3.14
console.log(roundTo(3.14159, 3)); // 3.142
```

### 数学计算工具

```javascript
// 计算平均值
const average = (numbers) => {
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
};

console.log(average([1, 2, 3, 4, 5])); // 3

// 计算标准差
const standardDeviation = (numbers) => {
  const avg = average(numbers);
  const squareDiffs = numbers.map(n => Math.pow(n - avg, 2));
  const avgSquareDiff = average(squareDiffs);
  return Math.sqrt(avgSquareDiff);
};

console.log(standardDeviation([1, 2, 3, 4, 5])); // 1.4142135623730951

// 阶乘计算
const factorial = (n) => {
  if (n < 0) return NaN;
  if (n === 0) return 1;
  return n * factorial(n - 1);
};

console.log(factorial(5)); // 120

// 最大公约数
const gcd = (a, b) => {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

console.log(gcd(48, 18)); // 6

// 最小公倍数
const lcm = (a, b) => {
  return Math.abs(a * b) / gcd(a, b);
};

console.log(lcm(48, 18)); // 144

// 判断素数
const isPrime = (n) => {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  
  return true;
};

console.log(isPrime(17)); // true
console.log(isPrime(18)); // false
```

## 常见问题

### 问题1：如何正确比较浮点数？

由于浮点数精度问题，应该使用容差比较而不是直接比较。

### 问题2：字符串是不可变的吗？

是的，所有字符串操作都会返回新字符串，原字符串不会改变。

### 问题3：parseInt和Number的区别？

parseInt会忽略字符串后面的非数字字符，Number会返回NaN。

### 问题4：Math.random()真的随机吗？

Math.random()是伪随机数，不适合加密用途。

### 问题5：如何处理大数运算？

使用BigInt类型或专门的库来处理超出安全整数范围的运算。

## 适用场景

这些方法适用于：

1. **字符串处理**：格式化、验证、转换文本
2. **数值计算**：数学运算、统计分析、科学计算
3. **数据验证**：类型检查、范围验证、格式验证
4. **用户输入**：格式化用户输入、验证数据格式
5. **算法实现**：排序、搜索、数学算法

## 注意事项

1. **精度问题**：浮点数运算可能存在精度误差
2. **类型转换**：注意隐式类型转换的陷阱
3. **性能考虑**：复杂运算可能影响性能
4. **本地化**：考虑不同地区的格式和语言差异
5. **安全性**：Math.random()不适合安全敏感的场景

## 总结

String、Number、Math方法提供了强大的基础操作能力：

1. **String方法**：处理文本、格式化、搜索替换
2. **Number方法**：类型转换、数值验证、格式化显示
3. **Math方法**：数学运算、随机数生成、三角函数

掌握这些基础方法是JavaScript开发的基础，能够帮助开发者处理各种数据操作和计算需求。

