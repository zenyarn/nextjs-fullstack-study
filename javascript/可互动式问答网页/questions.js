// 题库数据
const questionsDB = {
    // 第一阶段：JavaScript基础入门 (50题)
    stage1: [
        // 单选题
        {
            type: 'single',
            question: 'JavaScript最初是由哪个浏览器开发的？',
            options: ['Internet Explorer', 'Netscape Navigator', 'Google Chrome', 'Mozilla Firefox'],
            correct: 1,
            tags: ['JavaScript历史', '浏览器', '基础概念'],
            explanation: {
                correct: 'Netscape Navigator是正确的。JavaScript最初由Brendan Eich在1995年为Netscape Navigator浏览器开发，最初命名为LiveScript，后改为JavaScript。',
                wrong: [
                    'Internet Explorer是错误的。IE是微软后来开发的浏览器，它支持的是JScript，这是微软对JavaScript的实现。',
                    'Google Chrome是错误的。Chrome是2008年才发布的浏览器，比JavaScript晚了13年。',
                    'Mozilla Firefox是错误的。Firefox是Netscape的后继项目，但不是最初开发JavaScript的浏览器。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个不是JavaScript的数据类型？',
            options: ['Number', 'String', 'Float', 'Boolean'],
            correct: 2,
            tags: ['数据类型', '基础概念'],
            explanation: {
                correct: 'Float是正确的。JavaScript中没有独立的Float类型，数字统一使用Number类型表示，包括整数和浮点数。',
                wrong: [
                    'Number是错误的。Number是JavaScript的基本数据类型，用于表示所有数字（整数和浮点数）。',
                    'String是错误的。String是JavaScript的基本数据类型，用于表示文本数据。',
                    'Boolean是错误的。Boolean是JavaScript的基本数据类型，用于表示true和false。'
                ]
            }
        },
        {
            type: 'single',
            question: '在JavaScript中，声明常量使用哪个关键字？',
            options: ['var', 'let', 'const', 'constant'],
            correct: 2,
            tags: ['变量声明', 'ES6', 'const'],
            explanation: {
                correct: 'const是正确的。const是ES6引入的关键字，用于声明常量，声明后不能重新赋值。',
                wrong: [
                    'var是错误的。var是传统的变量声明方式，声明的变量可以重新赋值。',
                    'let是错误的。let用于声明块级作用域的变量，声明的变量可以重新赋值。',
                    'constant是错误的。JavaScript中没有constant关键字，正确的常量声明关键字是const。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个操作符用于严格相等比较？',
            options: ['==', '===', '!=', '!=='],
            correct: 1,
            tags: ['运算符', '比较操作', '类型转换'],
            explanation: {
                correct: '===是正确的。===是严格相等操作符，会比较值和类型，不会进行类型转换。',
                wrong: [
                    '==是错误的。==是相等操作符，会进行类型转换后再比较。',
                    '!=是错误的。!=是不等操作符，会进行类型转换。',
                    '!==是错误的。!==是严格不等操作符，用于检查值和类型是否不相等。'
                ]
            }
        },
        {
            type: 'single',
            question: 'JavaScript中，哪个方法可以将字符串转换为整数？',
            options: ['parseInt()', 'parseFloat()', 'Number()', 'String()'],
            correct: 0,
            tags: ['类型转换', '字符串方法', '数字处理'],
            explanation: {
                correct: 'parseInt()是正确的。parseInt()函数可以将字符串解析为整数，可以指定进制（radix）参数。',
                wrong: [
                    'parseFloat()是错误的。parseFloat()用于将字符串转换为浮点数（小数）。',
                    'Number()是错误的。Number()可以将字符串转换为数字，但不是专门用于整数的。',
                    'String()是错误的。String()用于将其他类型转换为字符串，不是将字符串转换为数字。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个循环语句会至少执行一次循环体？',
            options: ['for', 'while', 'do-while', 'for-in'],
            correct: 2,
            tags: ['循环语句', '流程控制'],
            explanation: {
                correct: 'do-while是正确的。do-while循环是后测试循环，会先执行一次循环体，然后再判断条件。',
                wrong: [
                    'for是错误的。for循环是前测试循环，先判断条件再执行循环体，可能一次都不执行。',
                    'while是错误的。while循环是前测试循环，先判断条件再执行循环体，可能一次都不执行。',
                    'for-in是错误的。for-in用于遍历对象属性，也是前测试循环。'
                ]
            }
        },
        {
            type: 'single',
            question: 'JavaScript中，null和undefined的区别是什么？',
            options: [
                '没有区别，可以互换使用',
                'null表示空值，undefined表示未定义',
                'null是对象，undefined是数字',
                'null是数字，undefined是对象'
            ],
            correct: 1,
            tags: ['数据类型', 'null', 'undefined'],
            explanation: {
                correct: 'null表示空值，undefined表示未定义是正确的。null表示"没有值"，是一个有意设置的空值；undefined表示变量已声明但未赋值。',
                wrong: [
                    '没有区别是错误的。null和undefined有不同的含义和用途。',
                    'null是对象，undefined是数字是错误的。虽然typeof null返回"object"，但null不是对象；undefined也不是数字。',
                    'null是数字，undefined是对象是错误的。这个描述完全相反且不正确。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个方法用于向数组末尾添加元素？',
            options: ['push()', 'pop()', 'shift()', 'unshift()'],
            correct: 0,
            tags: ['数组方法', '数组操作'],
            explanation: {
                correct: 'push()是正确的。push()方法用于向数组末尾添加一个或多个元素，并返回新的长度。',
                wrong: [
                    'pop()是错误的。pop()用于删除并返回数组的最后一个元素。',
                    'shift()是错误的。shift()用于删除并返回数组的第一个元素。',
                    'unshift()是错误的。unshift()用于向数组开头添加元素。'
                ]
            }
        },
        {
            type: 'single',
            question: 'JavaScript中，&&运算符的作用是什么？',
            options: [
                '逻辑或',
                '逻辑与',
                '按位或',
                '按位与'
            ],
            correct: 1,
            tags: ['逻辑运算符', '运算符'],
            explanation: {
                correct: '逻辑与是正确的。&&是逻辑与运算符，当两个操作数都为true时返回true，否则返回false。',
                wrong: [
                    '逻辑或是错误的。逻辑或运算符是||。',
                    '按位或是错误的。按位或运算符是|。',
                    '按位与是错误的。按位与运算符是&。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个不是JavaScript的保留字？',
            options: ['class', 'let', 'const', 'interface'],
            correct: 3,
            tags: ['保留字', '关键字'],
            explanation: {
                correct: 'interface是正确的。interface不是JavaScript的保留字，它是TypeScript中的关键字，用于定义接口。',
                wrong: [
                    'class是错误的。class是JavaScript的保留字，用于定义类（ES6引入）。',
                    'let是错误的。let是JavaScript的保留字，用于声明块级作用域变量（ES6引入）。',
                    'const是错误的。const是JavaScript的保留字，用于声明常量（ES6引入）。'
                ]
            }
        },
        // 多选题
        {
            type: 'multiple',
            question: '以下哪些是JavaScript的基本数据类型？（多选）',
            options: ['Number', 'Array', 'String', 'Object', 'Boolean', 'Undefined'],
            correct: [0, 2, 4, 5],
            tags: ['数据类型', '基础概念'],
            explanation: {
                correct: 'Number、String、Boolean、Undefined是正确的。这些都是JavaScript的基本数据类型。',
                wrong: [
                    'Array是错误的。Array是引用类型，不是基本数据类型。',
                    'Object是错误的。Object是引用类型，不是基本数据类型。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些方法会改变原数组？（多选）',
            options: ['map()', 'push()', 'slice()', 'splice()', 'concat()', 'sort()'],
            correct: [1, 3, 5],
            tags: ['数组方法', '数组操作'],
            explanation: {
                correct: 'push()、splice()、sort()是正确的。这些方法会修改原数组。',
                wrong: [
                    'map()是错误的。map()返回新数组，不修改原数组。',
                    'slice()是错误的。slice()返回新数组，不修改原数组。',
                    'concat()是错误的。concat()返回新数组，不修改原数组。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是 falsy 值？（多选）',
            options: ['0', '"0"', 'false', 'null', 'undefined', '[]', '{}'],
            correct: [0, 2, 3, 4],
            tags: ['falsy值', '类型转换', '布尔值'],
            explanation: {
                correct: '0、false、null、undefined是正确的。这些都是JavaScript中的falsy值，在布尔上下文中会被转换为false。',
                wrong: [
                    '"0"是错误的。非空字符串是truthy值。',
                    '[]是错误的。空数组是truthy值。',
                    '{}是错误的。空对象是truthy值。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是循环语句？（多选）',
            options: ['if', 'for', 'while', 'switch', 'do-while', 'for-in'],
            correct: [1, 2, 4, 5],
            tags: ['循环语句', '流程控制'],
            explanation: {
                correct: 'for、while、do-while、for-in是正确的。这些都是JavaScript的循环语句。',
                wrong: [
                    'if是错误的。if是条件语句，不是循环语句。',
                    'switch是错误的。switch是条件语句，不是循环语句。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是JavaScript的注释方式？（多选）',
            options: ['// 单行注释', '/* 多行注释 */', '# 单行注释', '-- 单行注释', '<!-- 注释 -->'],
            correct: [0, 1],
            tags: ['注释', '语法基础'],
            explanation: {
                correct: '// 单行注释和/* 多行注释 */是正确的。这是JavaScript支持的两种注释方式。',
                wrong: [
                    '# 单行注释是错误的。这是Python、Ruby等语言的注释方式。',
                    '-- 单行注释是错误的。这是SQL的注释方式。',
                    '<!-- 注释 -->是错误的。这是HTML的注释方式，虽然在某些情况下可以在JavaScript中使用，但不推荐。'
                ]
            }
        },
        // 判断题
        {
            type: 'judge',
            question: 'JavaScript是弱类型语言。',
            answer: true,
            tags: ['语言特性', '类型系统'],
            explanation: {
                correct: '这个判断是正确的。JavaScript是弱类型（动态类型）语言，变量的类型在运行时确定，可以自动进行类型转换。',
                wrong: '这个判断是正确的。JavaScript不需要预先声明变量类型，可以在运行时改变变量的类型。'
            }
        },
        {
            type: 'judge',
            question: '在JavaScript中，分号是必须的。',
            answer: false,
            tags: ['语法', '分号插入'],
            explanation: {
                correct: '这个判断是错误的。JavaScript有自动分号插入机制（ASI），在某些情况下可以省略分号，但建议始终使用分号以避免潜在问题。',
                wrong: '这个判断是错误的。虽然推荐使用分号，但JavaScript引擎会在特定位置自动插入分号。'
            }
        },
        {
            type: 'judge',
            question: 'let声明的变量存在变量提升。',
            answer: false,
            tags: ['变量提升', 'let', '作用域'],
            explanation: {
                correct: '这个判断是错误的。let声明的变量存在暂时性死区（TDZ），不存在变量提升，在声明前访问会报错。',
                wrong: '这个判断是错误的。只有var声明的变量存在变量提升，let声明的变量不会。'
            }
        },
        {
            type: 'judge',
            question: 'NaN等于NaN。',
            answer: false,
            tags: ['NaN', '比较操作'],
            explanation: {
                correct: '这个判断是错误的。NaN是唯一一个不等于自身的值，需要使用isNaN()函数来判断。',
                wrong: '这个判断是错误的。NaN !== NaN 返回 true，这是IEEE 754浮点数标准的规定。'
            }
        },
        {
            type: 'judge',
            question: '数组是对象的一种特殊类型。',
            answer: true,
            tags: ['数组', '对象', '数据类型'],
            explanation: {
                correct: '这个判断是正确的。在JavaScript中，数组是特殊的对象，具有数字索引和length属性。',
                wrong: '这个判断是正确的。typeof [] 返回 "object"，数组继承自Array.prototype。'
            }
        },
        {
            type: 'judge',
            question: '函数是JavaScript的一等公民。',
            answer: true,
            tags: ['函数', '函数式编程'],
            explanation: {
                correct: '这个判断是正确的。函数在JavaScript中是一等公民，可以作为参数传递、作为返回值、赋值给变量等。',
                wrong: '这个判断是正确的。JavaScript支持高阶函数，函数可以像其他值一样被处理。'
            }
        },
        {
            type: 'judge',
            question: 'switch语句可以使用任何数据类型作为表达式。',
            answer: true,
            tags: ['switch语句', '流程控制'],
            explanation: {
                correct: '这个判断是正确的。switch语句可以使用字符串、数字等各种数据类型，使用严格相等（===）进行比较。',
                wrong: '这个判断是正确的。case语句会使用 === 来匹配switch表达式的值。'
            }
        },
        {
            type: 'judge',
            question: 'JavaScript中的对象键必须是字符串。',
            answer: false,
            tags: ['对象', 'Symbol'],
            explanation: {
                correct: '这个判断是错误的。ES6引入Symbol后，对象的键可以是字符串或Symbol类型。',
                wrong: '这个判断是错误的。除了字符串，还可以使用Symbol作为对象的键。'
            }
        },
        {
            type: 'judge',
            question: 'break语句只能用于循环中。',
            answer: false,
            tags: ['break', '流程控制'],
            explanation: {
                correct: '这个判断是错误的。break语句不仅用于循环，还可以用于switch语句中。',
                wrong: '这个判断是错误的。break在循环和switch语句中都可以使用。'
            }
        },
        {
            type: 'judge',
            question: 'JavaScript支持函数重载。',
            answer: false,
            tags: ['函数', '重载'],
            explanation: {
                correct: '这个判断是错误的。JavaScript不支持传统意义上的函数重载，后定义的同名函数会覆盖前面的。',
                wrong: '这个判断是错误的。JavaScript中定义多个同名函数，只有最后一个会生效。'
            }
        },
        // 补充题目 - JavaScript基础
        {
            type: 'single',
            question: 'Chrome浏览器使用的JavaScript引擎是什么？',
            options: ['V8', 'SpiderMonkey', 'JavaScriptCore', 'Chakra'],
            correct: 0,
            tags: ['JavaScript引擎', '浏览器'],
            explanation: {
                correct: 'V8是正确的。V8是Google开发的JavaScript引擎，用于Chrome浏览器和Node.js。',
                wrong: [
                    'SpiderMonkey是错误的。SpiderMonkey是Mozilla开发的引擎，用于Firefox。',
                    'JavaScriptCore是错误的。JavaScriptCore是Apple开发的引擎，用于Safari。',
                    'Chakra是错误的。Chakra是Microsoft开发的引擎，用于旧版Edge。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何启用JavaScript的严格模式？',
            options: ['"use strict"', 'strict mode', 'enable strict', '@strict'],
            correct: 0,
            tags: ['严格模式', '语法'],
            explanation: {
                correct: '"use strict"是正确的。在脚本或函数开头添加"use strict"字符串即可启用严格模式。',
                wrong: [
                    'strict mode是错误的。这不是有效的JavaScript语法。',
                    'enable strict是错误的。JavaScript中没有这种语法。',
                    '@strict是错误的。这不是JavaScript的严格模式语法。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个是JavaScript的原始数据类型？',
            options: ['Array', 'Object', 'Symbol', 'Function'],
            correct: 2,
            tags: ['数据类型', 'Symbol', '原始类型'],
            explanation: {
                correct: 'Symbol是正确的。Symbol是ES6新增的原始数据类型，用于创建唯一标识符。',
                wrong: [
                    'Array是错误的。Array是引用类型，不是原始类型。',
                    'Object是错误的。Object是引用类型，不是原始类型。',
                    'Function是错误的。Function是引用类型，不是原始类型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'BigInt类型用于表示什么？',
            options: ['大整数', '大浮点数', '大数组', '大对象'],
            correct: 0,
            tags: ['BigInt', '数据类型'],
            explanation: {
                correct: '大整数是正确的。BigInt是ES2020引入的类型，用于表示任意精度的整数。',
                wrong: [
                    '大浮点数是错误的。BigInt只能表示整数，不能表示浮点数。',
                    '大数组是错误的。Array用于存储数组，与BigInt无关。',
                    '大对象是错误的。Object用于存储对象，与BigInt无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '创建BigInt的方式是什么？',
            options: ['数字后加n', '数字后加b', '使用big()', '使用BigInt关键字'],
            correct: 0,
            tags: ['BigInt', '语法'],
            explanation: {
                correct: '数字后加n是正确的。例如123n就是一个BigInt值，也可以使用BigInt()函数。',
                wrong: [
                    '数字后加b是错误的。b后缀不是BigInt的语法。',
                    '使用big()是错误的。JavaScript中没有big()函数。',
                    '使用BigInt关键字是错误的。BigInt是函数，不是关键字。'
                ]
            }
        },
        {
            type: 'single',
            question: 'var声明的变量具有什么作用域？',
            options: ['函数作用域', '块级作用域', '全局作用域', '模块作用域'],
            correct: 0,
            tags: ['var', '作用域'],
            explanation: {
                correct: '函数作用域是正确的。var声明的变量具有函数作用域，在函数内任何位置都可访问。',
                wrong: [
                    '块级作用域是错误的。let和const才具有块级作用域。',
                    '全局作用域是错误的。只有在函数外声明的var才是全局的。',
                    '模块作用域是错误的。模块作用域是ES6模块的特性。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是暂时性死区（TDZ）？',
            options: ['let/const声明前不能访问变量的区域', '函数内部区域', '全局作用域', '闭包区域'],
            correct: 0,
            tags: ['暂时性死区', 'let', 'const'],
            explanation: {
                correct: 'let/const声明前不能访问变量的区域是正确的。从作用域开始到声明语句之间的区域就是暂时性死区。',
                wrong: [
                    '函数内部区域是错误的。函数内部不是暂时性死区的定义。',
                    '全局作用域是错误的。全局作用域与暂时性死区是不同概念。',
                    '闭包区域是错误的。闭包与暂时性死区是不同概念。'
                ]
            }
        },
        {
            type: 'single',
            question: 'typeof undefined的结果是什么？',
            options: ['"undefined"', '"null"', '"object"', '"void"'],
            correct: 0,
            tags: ['typeof', 'undefined'],
            explanation: {
                correct: '"undefined"是正确的。typeof undefined返回字符串"undefined"。',
                wrong: [
                    '"null"是错误的。typeof null返回"object"。',
                    '"object"是错误的。typeof null才返回"object"。',
                    '"void"是错误的。typeof不会返回"void"。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个表达式的结果是NaN？',
            options: ['0/0', '1/0', '0/1', '-1/0'],
            correct: 0,
            tags: ['NaN', '数学运算'],
            explanation: {
                correct: '0/0是正确的。0除以0的结果是NaN（Not a Number）。',
                wrong: [
                    '1/0是错误的。1/0的结果是Infinity。',
                    '0/1是错误的。0/1的结果是0。',
                    '-1/0是错误的。-1/0的结果是-Infinity。'
                ]
            }
        },
        {
            type: 'single',
            question: '字符串模板字面量使用什么符号？',
            options: ['反引号 ``', '单引号 \'\'', '双引号 ""', '方括号 []'],
            correct: 0,
            tags: ['模板字符串', 'ES6'],
            explanation: {
                correct: '反引号 ``是正确的。模板字面量使用反引号包裹，支持多行和插值表达式。',
                wrong: [
                    '单引号是错误的。单引号用于普通字符串。',
                    '双引号是错误的。双引号用于普通字符串。',
                    '方括号是错误的。方括号用于数组和属性访问。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是var声明的特点？（多选）',
            options: ['函数作用域', '变量提升', '块级作用域', '可重复声明', '暂时性死区'],
            correct: [0, 1, 3],
            tags: ['var', '变量声明'],
            explanation: {
                correct: '函数作用域、变量提升、可重复声明是正确的。这些都是var的特点。',
                wrong: [
                    '块级作用域是错误的。let和const才有块级作用域。',
                    '暂时性死区是错误的。let和const才有暂时性死区。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些值在布尔转换时为true？（多选）',
            options: ['"false"', '[]', '{}', '0', 'NaN'],
            correct: [0, 1, 2],
            tags: ['类型转换', 'truthy值'],
            explanation: {
                correct: '"false"、[]、{}是正确的。非空字符串、空数组、空对象都是truthy值。',
                wrong: [
                    '0是错误的。0是falsy值，转换为false。',
                    'NaN是错误的。NaN是falsy值，转换为false。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是ES6新增的原始数据类型？（多选）',
            options: ['Symbol', 'BigInt', 'Set', 'Map', 'WeakMap'],
            correct: [0, 1],
            tags: ['ES6', '数据类型'],
            explanation: {
                correct: 'Symbol和BigInt是正确的。Symbol是ES6新增的，BigInt是ES2020新增的原始类型。',
                wrong: [
                    'Set是错误的。Set是引用类型，不是原始类型。',
                    'Map是错误的。Map是引用类型，不是原始类型。',
                    'WeakMap是错误的。WeakMap是引用类型，不是原始类型。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '严格模式下禁止哪些行为？（多选）',
            options: ['使用未声明变量', '删除变量', '使用with语句', '使用let声明', '重复参数名'],
            correct: [0, 1, 2, 4],
            tags: ['严格模式', '限制'],
            explanation: {
                correct: '使用未声明变量、删除变量、使用with语句、重复参数名是正确的。这些在严格模式下都被禁止。',
                wrong: [
                    '使用let声明是错误的。严格模式允许使用let声明变量。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'JavaScript是编译型语言。',
            answer: false,
            tags: ['语言特性', '解释型'],
            explanation: {
                correct: '这个判断是错误的。JavaScript是解释型语言，代码由引擎逐行解释执行，不需要预先编译。',
                wrong: '这个判断是错误的。虽然现代引擎使用JIT编译优化，但JavaScript本质上是解释型语言。'
            }
        },
        {
            type: 'judge',
            question: 'ES6模块自动启用严格模式。',
            answer: true,
            tags: ['ES6模块', '严格模式'],
            explanation: {
                correct: '这个判断是正确的。ES6模块默认使用严格模式，无需显式添加"use strict"。',
                wrong: '这个判断是正确的。import/export的模块代码自动在严格模式下执行。'
            }
        },
        {
            type: 'judge',
            question: 'const声明的变量值不能被修改。',
            answer: false,
            tags: ['const', '不可变性'],
            explanation: {
                correct: '这个判断是错误的。const保证的是绑定不可变，但如果值是对象，对象的属性仍然可以修改。',
                wrong: '这个判断是错误的。const arr = [1,2,3]; arr.push(4) 是合法的。'
            }
        },
        {
            type: 'judge',
            question: 'undefined == null 的结果是true。',
            answer: true,
            tags: ['undefined', 'null', '比较'],
            explanation: {
                correct: '这个判断是正确的。使用==比较时，undefined和null相等，返回true。',
                wrong: '这个判断是正确的。但使用===比较时返回false，因为类型不同。'
            }
        },
        {
            type: 'judge',
            question: 'typeof NaN 返回 "NaN"。',
            answer: false,
            tags: ['typeof', 'NaN'],
            explanation: {
                correct: '这个判断是错误的。typeof NaN返回"number"，因为NaN是数字类型的特殊值。',
                wrong: '这个判断是错误的。NaN表示"不是数字"，但它的类型仍然是number。'
            }
        },
        {
            type: 'single',
            question: '三元运算符的语法是什么？',
            options: ['条件 ? 真值 : 假值', '条件 : 真值 ? 假值', '条件 && 真值 || 假值', 'if 条件 then 真值 else 假值'],
            correct: 0,
            tags: ['三元运算符', '运算符'],
            explanation: {
                correct: '条件 ? 真值 : 假值是正确的。这是JavaScript三元运算符的标准语法。',
                wrong: [
                    '条件 : 真值 ? 假值是错误的。符号顺序不对。',
                    '条件 && 真值 || 假值是错误的。这是逻辑运算符组合，不是三元运算符。',
                    'if 条件 then 真值 else 假值是错误的。这是其他语言的语法。'
                ]
            }
        },
        {
            type: 'single',
            question: '位运算符 >>> 表示什么？',
            options: ['无符号右移', '有符号右移', '左移', '按位异或'],
            correct: 0,
            tags: ['位运算符', '运算符'],
            explanation: {
                correct: '无符号右移是正确的。>>>是无符号右移运算符，左边补0。',
                wrong: [
                    '有符号右移是错误的。>>是有符号右移。',
                    '左移是错误的。<<是左移运算符。',
                    '按位异或是错误的。^是按位异或运算符。'
                ]
            }
        },
        {
            type: 'single',
            question: 'for...of循环用于遍历什么？',
            options: ['可迭代对象', '对象属性', '数组索引', '原型链'],
            correct: 0,
            tags: ['for...of', '循环'],
            explanation: {
                correct: '可迭代对象是正确的。for...of用于遍历可迭代对象的值，如数组、字符串、Map、Set等。',
                wrong: [
                    '对象属性是错误的。for...in用于遍历对象属性。',
                    '数组索引是错误的。for...of遍历的是值，不是索引。',
                    '原型链是错误的。for...of不遍历原型链。'
                ]
            }
        },
        {
            type: 'single',
            question: 'continue语句的作用是什么？',
            options: ['跳过本次循环', '终止循环', '跳出函数', '暂停执行'],
            correct: 0,
            tags: ['continue', '流程控制'],
            explanation: {
                correct: '跳过本次循环是正确的。continue跳过当前循环的剩余语句，进入下一次迭代。',
                wrong: [
                    '终止循环是错误的。break才是终止循环。',
                    '跳出函数是错误的。return才是跳出函数。',
                    '暂停执行是错误的。yield才是暂停执行（在生成器中）。'
                ]
            }
        },
        {
            type: 'single',
            question: '空值合并运算符(??)的作用是什么？',
            options: ['当左侧为null或undefined时返回右侧', '当左侧为falsy时返回右侧', '比较两个值', '判断值是否存在'],
            correct: 0,
            tags: ['空值合并', 'ES2020'],
            explanation: {
                correct: '当左侧为null或undefined时返回右侧是正确的。??只在左侧为null或undefined时使用右侧值。',
                wrong: [
                    '当左侧为falsy时返回右侧是错误的。这是||运算符的行为。',
                    '比较两个值是错误的。==和===用于比较值。',
                    '判断值是否存在是错误的。in运算符用于判断属性是否存在。'
                ]
            }
        },
        {
            type: 'single',
            question: 'typeof运算符返回的是什么类型的值？',
            options: ['字符串', '布尔值', '数字', '对象'],
            correct: 0,
            tags: ['typeof', '运算符', '数据类型'],
            explanation: {
                correct: '字符串是正确的。typeof运算符总是返回一个表示类型的字符串，如"number"、"string"等。',
                wrong: [
                    '布尔值是错误的。typeof返回的是字符串而不是布尔值。',
                    '数字是错误的。typeof返回的是描述类型的字符串。',
                    '对象是错误的。typeof返回的是字符串类型的值。'
                ]
            }
        }
    ],
    
    // 第二阶段：核心概念掌握 (50题)
    stage2: [
        // 函数相关题目
        {
            type: 'single',
            question: '箭头函数与普通函数的主要区别是什么？',
            options: [
                '箭头函数不能有参数',
                '箭头函数没有自己的this',
                '箭头函数不能返回值',
                '箭头函数必须使用return'
            ],
            correct: 1,
            tags: ['箭头函数', 'this', 'ES6'],
            explanation: {
                correct: '箭头函数没有自己的this是正确的。箭头函数不会创建自己的this上下文，而是继承外层的this。',
                wrong: [
                    '箭头函数不能有参数是错误的。箭头函数可以有参数，包括单个参数（省略括号）和多个参数（使用括号）。',
                    '箭头函数不能返回值是错误的。箭头函数可以返回值，单行表达式可以省略return关键字。',
                    '箭头函数必须使用return是错误的。单行箭头函数可以隐式返回，不需要return关键字。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个不是函数声明的方式？',
            options: [
                'function func() {}',
                'const func = function() {}',
                'const func = () => {}',
                'func = function() {}'
            ],
            correct: 3,
            tags: ['函数声明', '函数表达式'],
            explanation: {
                correct: 'func = function() {}是错误的。这不是函数声明，而是函数表达式赋值给一个未声明的变量（会创建全局变量）。',
                wrong: [
                    'function func() {}是正确的。这是函数声明方式。',
                    'const func = function() {}是正确的。这是函数表达式方式。',
                    'const func = () => {}是正确的。这是箭头函数方式。'
                ]
            }
        },
        {
            type: 'single',
            question: '闭包的主要作用是什么？',
            options: [
                '提高代码执行速度',
                '让外部函数访问内部函数的变量',
                '减少内存使用',
                '自动垃圾回收'
            ],
            correct: 1,
            tags: ['闭包', '作用域', '函数'],
            explanation: {
                correct: '让外部函数访问内部函数的变量是正确的。闭包允许函数访问其外部作用域的变量，即使外部函数已经执行完毕。',
                wrong: [
                    '提高代码执行速度是错误的。闭包可能会影响性能，因为它会阻止垃圾回收。',
                    '减少内存使用是错误的。闭包实际上会增加内存使用，因为它保持对外部变量的引用。',
                    '自动垃圾回收是错误的。闭包会阻止被引用的变量被垃圾回收。'
                ]
            }
        },
        {
            type: 'single',
            question: '函数的length属性表示什么？',
            options: [
                '函数代码的行数',
                '函数的参数个数',
                '函数名长度',
                '函数返回值长度'
            ],
            correct: 1,
            tags: ['函数属性', '参数'],
            explanation: {
                correct: '函数的参数个数是正确的。函数的length属性表示其形参的数量，不包括剩余参数。',
                wrong: [
                    '函数代码的行数是错误的。JavaScript中没有内置属性获取代码行数。',
                    '函数名长度是错误的。函数名长度需要通过func.name.length获取。',
                    '函数返回值长度是错误的。返回值长度需要在运行时确定。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个方法可以改变函数的this指向？',
            options: ['call()', 'apply()', 'bind()', '以上都是'],
            correct: 3,
            tags: ['this', 'call', 'apply', 'bind'],
            explanation: {
                correct: '以上都是正确的。call()、apply()和bind()都可以改变函数的this指向。',
                wrong: [
                    'call()是正确的但不够完整。call()可以改变this并立即执行函数。',
                    'apply()是正确的但不够完整。apply()可以改变this并立即执行函数，参数以数组形式传递。',
                    'bind()是正确的但不够完整。bind()可以改变this并返回新函数，不会立即执行。'
                ]
            }
        },
        // 对象相关题目
        {
            type: 'single',
            question: '创建对象字面量使用哪种符号？',
            options: ['[]', '{}', '()', '<>'],
            correct: 1,
            tags: ['对象', '字面量'],
            explanation: {
                correct: '{}是正确的。使用花括号创建对象字面量。',
                wrong: [
                    '[]是错误的。方括号用于创建数组字面量。',
                    '()是错误的。圆括号用于函数调用和表达式分组。',
                    '<>是错误的。尖括号用于JSX和泛型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.create()方法的作用是什么？',
            options: [
                '创建新对象',
                '创建指定原型的新对象',
                '复制对象',
                '合并对象'
            ],
            correct: 1,
            tags: ['Object.create', '原型', '对象创建'],
            explanation: {
                correct: '创建指定原型的新对象是正确的。Object.create()创建一个新对象，使用现有对象作为原型。',
                wrong: [
                    '创建新对象是错误的。Object.create()不仅仅是创建新对象，关键是设置原型。',
                    '复制对象是错误的。Object.create()不会复制属性，只是设置原型关系。',
                    '合并对象是错误的。Object.assign()用于合并对象。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何检查对象是否有某个属性？',
            options: [
                'obj.hasProperty("prop")',
                'obj.hasOwnProperty("prop")',
                'obj.contains("prop")',
                'prop in obj'
            ],
            correct: 1,
            tags: ['对象属性', 'hasOwnProperty'],
            explanation: {
                correct: 'obj.hasOwnProperty("prop")是正确的。hasOwnProperty()方法检查对象自身（不包括原型链）是否有该属性。',
                wrong: [
                    'obj.hasProperty("prop")是错误的。没有这个方法。',
                    'obj.contains("prop")是错误的。没有这个方法。',
                    'prop in obj是错误的。in操作符会检查原型链，不仅仅是自身属性。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个不是Object的方法？',
            options: ['Object.keys()', 'Object.values()', 'Object.entries()', 'Object.map()'],
            correct: 3,
            tags: ['Object方法', '对象操作'],
            explanation: {
                correct: 'Object.map()是错误的。Object对象没有map方法，map是数组的方法。',
                wrong: [
                    'Object.keys()是错误的。这是Object的静态方法，返回对象的可枚举属性键数组。',
                    'Object.values()是错误的。这是Object的静态方法，返回对象的可枚举属性值数组。',
                    'Object.entries()是错误的。这是Object的静态方法，返回对象的可枚举属性键值对数组。'
                ]
            }
        },
        {
            type: 'single',
            question: ' getters和setters的作用是什么？',
            options: [
                '提高代码执行速度',
                '控制属性的读取和赋值',
                '自动生成属性',
                '删除属性'
            ],
            correct: 1,
            tags: ['getter', 'setter', '属性访问器'],
            explanation: {
                correct: '控制属性的读取和赋值是正确的。getters和setters允许在读取或设置属性时执行自定义逻辑。',
                wrong: [
                    '提高代码执行速度是错误的。getters和setters可能会增加一些开销。',
                    '自动生成属性是错误的。需要显式定义getters和setters。',
                    '删除属性是错误的。删除属性使用delete操作符。'
                ]
            }
        },
        // 数组相关题目
        {
            type: 'single',
            question: '数组方法map()的作用是什么？',
            options: [
                '过滤数组元素',
                '转换数组元素',
                '累加数组元素',
                '查找数组元素'
            ],
            correct: 1,
            tags: ['数组方法', 'map'],
            explanation: {
                correct: '转换数组元素是正确的。map()方法创建新数组，包含对原数组每个元素调用函数后的结果。',
                wrong: [
                    '过滤数组元素是错误的。filter()方法用于过滤数组元素。',
                    '累加数组元素是错误的。reduce()方法用于累加数组元素。',
                    '查找数组元素是错误的。find()或findIndex()用于查找数组元素。'
                ]
            }
        },
        {
            type: 'single',
            question: '以下哪个方法不会改变原数组？',
            options: ['sort()', 'reverse()', 'concat()', 'splice()'],
            correct: 2,
            tags: ['数组方法', '不可变操作'],
            explanation: {
                correct: 'concat()是正确的。concat()返回新数组，不修改原数组。',
                wrong: [
                    'sort()是错误的。sort()会原地排序数组。',
                    'reverse()是错误的。reverse()会原地反转数组。',
                    'splice()是错误的。splice()会原地修改数组。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何检查一个值是否为数组？',
            options: [
                'typeof arr === "array"',
                'arr instanceof Array',
                'Array.isArray(arr)',
                '以上都可以'
            ],
            correct: 2,
            tags: ['数组检测', '类型判断'],
            explanation: {
                correct: 'Array.isArray(arr)是正确的。这是最可靠的方法，可以正确检测跨框架的数组。',
                wrong: [
                    'typeof arr === "array"是错误的。typeof数组返回"object"。',
                    'arr instanceof Array在某些情况下可能失败（如跨iframe）。',
                    '虽然有些方法可用，但Array.isArray()是最可靠的。'
                ]
            }
        },
        {
            type: 'single',
            question: 'reduce()方法的初始值参数有什么作用？',
            options: [
                '设置数组长度',
                '指定累加的初始值',
                '限制处理的元素数量',
                '设置回调函数'
            ],
            correct: 1,
            tags: ['数组方法', 'reduce'],
            explanation: {
                correct: '指定累加的初始值是正确的。reduce()的第二个参数是累加器的初始值。',
                wrong: [
                    '设置数组长度是错误的。数组长度由length属性决定。',
                    '限制处理的元素数量是错误的。slice()用于限制元素数量。',
                    '设置回调函数是错误的。回调函数是reduce()的第一个参数。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Array.from()方法的作用是什么？',
            options: [
                '创建数组副本',
                '将类数组对象转换为数组',
                '合并多个数组',
                '分割数组'
            ],
            correct: 1,
            tags: ['Array.from', '类型转换'],
            explanation: {
                correct: '将类数组对象转换为数组是正确的。Array.from()可以从类数组或可迭代对象创建新数组。',
                wrong: [
                    '创建数组副本是错误的。slice()或展开运算符用于创建副本。',
                    '合并多个数组是错误的。concat()或展开运算符用于合并。',
                    '分割数组是错误的。splice()用于分割数组。'
                ]
            }
        },
        // 面向对象相关题目
        {
            type: 'single',
            question: 'ES6中class关键字创建的是什么？',
            options: [
                '新的数据类型',
                '函数的语法糖',
                '对象',
                '接口'
            ],
            correct: 1,
            tags: ['class', 'ES6', '语法糖'],
            explanation: {
                correct: '函数的语法糖是正确的。ES6的class本质上是基于原型的函数的语法糖。',
                wrong: [
                    '新的数据类型是错误的。class创建的仍然是函数。',
                    '对象是错误的。class是构造函数，不是对象本身。',
                    '接口是错误的。JavaScript没有接口概念（TypeScript有）。'
                ]
            }
        },
        {
            type: 'single',
            question: 'extends关键字用于什么？',
            options: [
                '扩展数组',
                '继承类',
                '扩展对象',
                '扩展字符串'
            ],
            correct: 1,
            tags: ['extends', '继承', '类'],
            explanation: {
                correct: '继承类是正确的。extends关键字用于创建类的继承关系。',
                wrong: [
                    '扩展数组是错误的。扩展数组使用展开运算符。',
                    '扩展对象是错误的。扩展对象使用Object.assign()或展开运算符。',
                    '扩展字符串是错误的。字符串是不可变的。'
                ]
            }
        },
        {
            type: 'single',
            question: 'super关键字的作用是什么？',
            options: [
                '调用父类构造函数或方法',
                '创建超类',
                '提升权限',
                '加速执行'
            ],
            correct: 0,
            tags: ['super', '继承', '父类'],
            explanation: {
                correct: '调用父类构造函数或方法是正确的。super用于访问和调用父类的构造函数和方法。',
                wrong: [
                    '创建超类是错误的。超类通过class定义。',
                    '提升权限是错误的。super不改变访问权限。',
                    '加速执行是错误的。super与性能无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '静态方法如何定义？',
            options: [
                '使用static关键字',
                '使用staticMethod关键字',
                '自动识别',
                '使用@装饰器'
            ],
            correct: 0,
            tags: ['静态方法', 'static', '类'],
            explanation: {
                correct: '使用static关键字是正确的。static关键字用于定义类的静态方法。',
                wrong: [
                    '使用staticMethod关键字是错误的。没有这个关键字。',
                    '自动识别是错误的。需要显式使用static关键字。',
                    '使用@装饰器是错误的。装饰器是另一个特性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'constructor方法的特点是什么？',
            options: [
                '可以返回任意值',
                '只能有一个',
                '可以多次调用',
                '是可选的'
            ],
            correct: 3,
            tags: ['constructor', '构造函数'],
            explanation: {
                correct: '是可选的是正确的。类可以没有constructor，会自动添加默认的。',
                wrong: [
                    '可以返回任意值是错误的。构造函数返回对象或undefined。',
                    '只能有一个是错误的。这是对的，但不是主要特点。',
                    '可以多次调用是错误的。构造函数用new调用。'
                ]
            }
        },
        // 补充题目 - 函数进阶
        {
            type: 'single',
            question: '什么是IIFE（立即调用函数表达式）？',
            options: ['定义后立即执行的函数', '异步执行的函数', '递归函数', '生成器函数'],
            correct: 0,
            tags: ['IIFE', '函数'],
            explanation: {
                correct: '定义后立即执行的函数是正确的。IIFE是定义后立即执行的匿名函数，常用于创建独立作用域。',
                wrong: [
                    '异步执行的函数是错误的。async函数用于异步执行。',
                    '递归函数是错误的。递归函数是自己调用自己的函数。',
                    '生成器函数是错误的。生成器函数使用function*定义。'
                ]
            }
        },
        {
            type: 'single',
            question: '函数的arguments对象是什么类型？',
            options: ['类数组对象', '数组', '对象', '迭代器'],
            correct: 0,
            tags: ['arguments', '函数'],
            explanation: {
                correct: '类数组对象是正确的。arguments有length属性和索引访问，但没有数组方法。',
                wrong: [
                    '数组是错误的。arguments不是真正的数组，没有数组方法。',
                    '对象是错误的。虽然是对象，但更精确的描述是类数组对象。',
                    '迭代器是错误的。arguments本身不是迭代器。'
                ]
            }
        },
        {
            type: 'single',
            question: '剩余参数（rest parameters）使用什么语法？',
            options: ['...args', '*args', '**args', 'args...'],
            correct: 0,
            tags: ['剩余参数', 'ES6'],
            explanation: {
                correct: '...args是正确的。剩余参数使用三个点加参数名的语法。',
                wrong: [
                    '*args是错误的。这是Python的语法。',
                    '**args是错误的。这是Python的关键字参数语法。',
                    'args...是错误的。三个点应该在参数名之前。'
                ]
            }
        },
        {
            type: 'single',
            question: '默认参数在什么时候生效？',
            options: ['参数为undefined时', '参数为null时', '参数为falsy值时', '参数不传时'],
            correct: 0,
            tags: ['默认参数', 'ES6'],
            explanation: {
                correct: '参数为undefined时是正确的。只有当参数值为undefined时，默认参数才会生效。',
                wrong: [
                    '参数为null时是错误的。null是有效值，不会触发默认参数。',
                    '参数为falsy值时是错误的。0、false等falsy值不会触发默认参数。',
                    '参数不传时是错误的。不传参数等同于传undefined。'
                ]
            }
        },
        {
            type: 'single',
            question: '纯函数的特点是什么？',
            options: ['相同输入总是返回相同输出', '没有返回值', '必须有副作用', '只能有一个参数'],
            correct: 0,
            tags: ['纯函数', '函数式编程'],
            explanation: {
                correct: '相同输入总是返回相同输出是正确的。纯函数没有副作用，输出只依赖输入。',
                wrong: [
                    '没有返回值是错误的。纯函数通常都有返回值。',
                    '必须有副作用是错误的。纯函数恰恰是没有副作用的。',
                    '只能有一个参数是错误的。纯函数可以有多个参数。'
                ]
            }
        },
        // 补充题目 - 对象与数组进阶
        {
            type: 'single',
            question: 'Object.freeze()的作用是什么？',
            options: ['冻结对象，禁止修改', '复制对象', '合并对象', '删除对象'],
            correct: 0,
            tags: ['Object.freeze', '对象'],
            explanation: {
                correct: '冻结对象，禁止修改是正确的。freeze()使对象不可扩展、不可配置、不可写。',
                wrong: [
                    '复制对象是错误的。Object.assign()用于复制对象。',
                    '合并对象是错误的。Object.assign()用于合并对象。',
                    '删除对象是错误的。delete用于删除属性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.seal()和Object.freeze()的区别是什么？',
            options: ['seal允许修改现有属性值', 'seal禁止所有修改', '没有区别', 'freeze允许添加属性'],
            correct: 0,
            tags: ['Object.seal', 'Object.freeze'],
            explanation: {
                correct: 'seal允许修改现有属性值是正确的。seal只禁止添加/删除属性，freeze连值都不能改。',
                wrong: [
                    'seal禁止所有修改是错误的。seal允许修改现有属性的值。',
                    '没有区别是错误的。两者限制程度不同。',
                    'freeze允许添加属性是错误的。freeze是最严格的。'
                ]
            }
        },
        {
            type: 'single',
            question: '展开运算符(...)用于对象时的作用是什么？',
            options: ['浅拷贝对象属性', '深拷贝对象', '删除对象属性', '冻结对象'],
            correct: 0,
            tags: ['展开运算符', 'ES6'],
            explanation: {
                correct: '浅拷贝对象属性是正确的。展开运算符创建对象的浅拷贝。',
                wrong: [
                    '深拷贝对象是错误的。展开运算符只是浅拷贝。',
                    '删除对象属性是错误的。delete用于删除属性。',
                    '冻结对象是错误的。Object.freeze()用于冻结。'
                ]
            }
        },
        {
            type: 'single',
            question: '数组方法find()和filter()的区别是什么？',
            options: ['find返回第一个匹配元素，filter返回所有匹配元素', 'find返回数组，filter返回元素', '没有区别', 'find修改原数组'],
            correct: 0,
            tags: ['find', 'filter', '数组方法'],
            explanation: {
                correct: 'find返回第一个匹配元素，filter返回所有匹配元素是正确的。这是两者的核心区别。',
                wrong: [
                    'find返回数组，filter返回元素是错误的。正好相反。',
                    '没有区别是错误的。返回值类型和数量都不同。',
                    'find修改原数组是错误的。find不修改原数组。'
                ]
            }
        },
        {
            type: 'single',
            question: 'findIndex()方法返回什么？',
            options: ['第一个匹配元素的索引', '所有匹配元素的索引', '匹配元素本身', '布尔值'],
            correct: 0,
            tags: ['findIndex', '数组方法'],
            explanation: {
                correct: '第一个匹配元素的索引是正确的。找不到返回-1。',
                wrong: [
                    '所有匹配元素的索引是错误的。findIndex只返回第一个。',
                    '匹配元素本身是错误的。find()返回元素本身。',
                    '布尔值是错误的。some()返回布尔值。'
                ]
            }
        },
        {
            type: 'single',
            question: 'flat()方法的作用是什么？',
            options: ['扁平化嵌套数组', '排序数组', '过滤数组', '映射数组'],
            correct: 0,
            tags: ['flat', '数组方法'],
            explanation: {
                correct: '扁平化嵌套数组是正确的。flat()将嵌套数组展开为一维数组。',
                wrong: [
                    '排序数组是错误的。sort()用于排序。',
                    '过滤数组是错误的。filter()用于过滤。',
                    '映射数组是错误的。map()用于映射。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Array.of()和Array()的区别是什么？',
            options: ['处理单个数字参数的方式不同', '没有区别', '返回类型不同', '参数数量限制不同'],
            correct: 0,
            tags: ['Array.of', '数组创建'],
            explanation: {
                correct: '处理单个数字参数的方式不同是正确的。Array(3)创建长度为3的空数组，Array.of(3)创建[3]。',
                wrong: [
                    '没有区别是错误的。对单个数字参数的处理不同。',
                    '返回类型不同是错误的。两者都返回数组。',
                    '参数数量限制不同是错误的。两者都接受任意数量参数。'
                ]
            }
        },
        // 补充题目 - 面向对象进阶
        {
            type: 'single',
            question: 'instanceof运算符检测什么？',
            options: ['对象是否是某个构造函数的实例', '对象的类型', '对象是否为空', '对象的长度'],
            correct: 0,
            tags: ['instanceof', '类型检测'],
            explanation: {
                correct: '对象是否是某个构造函数的实例是正确的。instanceof检查原型链上是否存在该构造函数的prototype。',
                wrong: [
                    '对象的类型是错误的。typeof检查类型。',
                    '对象是否为空是错误的。没有这个功能。',
                    '对象的长度是错误的。length属性获取长度。'
                ]
            }
        },
        {
            type: 'single',
            question: '私有字段使用什么前缀？',
            options: ['#', '_', '@', '$'],
            correct: 0,
            tags: ['私有字段', 'ES2022'],
            explanation: {
                correct: '#是正确的。ES2022引入#前缀表示真正的私有字段。',
                wrong: [
                    '_是错误的。_只是命名约定，不是真正的私有。',
                    '@是错误的。@用于装饰器。',
                    '$是错误的。$只是普通字符，没有特殊含义。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.getPrototypeOf()的作用是什么？',
            options: ['获取对象的原型', '设置对象的原型', '检查原型链', '删除原型'],
            correct: 0,
            tags: ['原型', 'Object方法'],
            explanation: {
                correct: '获取对象的原型是正确的。返回对象的[[Prototype]]。',
                wrong: [
                    '设置对象的原型是错误的。Object.setPrototypeOf()用于设置。',
                    '检查原型链是错误的。isPrototypeOf()用于检查。',
                    '删除原型是错误的。不能删除原型。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些方法会返回新数组？（多选）',
            options: ['map()', 'filter()', 'slice()', 'push()', 'sort()'],
            correct: [0, 1, 2],
            tags: ['数组方法', '不可变操作'],
            explanation: {
                correct: 'map()、filter()、slice()是正确的。这些方法返回新数组，不修改原数组。',
                wrong: [
                    'push()是错误的。push修改原数组，返回新长度。',
                    'sort()是错误的。sort原地排序，修改原数组。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是类的静态成员特点？（多选）',
            options: ['使用static关键字', '通过类名访问', '不能访问实例属性', '每个实例共享', '可以继承'],
            correct: [0, 1, 2, 4],
            tags: ['静态成员', '类'],
            explanation: {
                correct: '使用static关键字、通过类名访问、不能访问实例属性、可以继承是正确的。',
                wrong: [
                    '每个实例共享是错误的。静态成员属于类本身，不属于实例。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些方法可以遍历对象属性？（多选）',
            options: ['for...in', 'Object.keys()', 'Object.entries()', 'for...of', 'forEach()'],
            correct: [0, 1, 2],
            tags: ['对象遍历', '迭代'],
            explanation: {
                correct: 'for...in、Object.keys()、Object.entries()是正确的。这些都可以遍历对象属性。',
                wrong: [
                    'for...of是错误的。普通对象不可直接用for...of遍历。',
                    'forEach()是错误的。对象没有forEach方法。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '解构赋值可以用于哪些类型？（多选）',
            options: ['数组', '对象', '字符串', 'Map', 'Set'],
            correct: [0, 1, 2, 3, 4],
            tags: ['解构赋值', 'ES6'],
            explanation: {
                correct: '数组、对象、字符串、Map、Set都是正确的。解构可用于任何可迭代对象。',
                wrong: []
            }
        },
        {
            type: 'judge',
            question: '箭头函数有自己的arguments对象。',
            answer: false,
            tags: ['箭头函数', 'arguments'],
            explanation: {
                correct: '这个判断是错误的。箭头函数没有自己的arguments，它继承外层函数的arguments。',
                wrong: '这个判断是错误的。如需获取参数，可以使用剩余参数语法。'
            }
        },
        {
            type: 'judge',
            question: 'Object.assign()执行深拷贝。',
            answer: false,
            tags: ['Object.assign', '浅拷贝'],
            explanation: {
                correct: '这个判断是错误的。Object.assign()只执行浅拷贝，嵌套对象仍然是引用。',
                wrong: '这个判断是错误的。深拷贝需要使用递归或structuredClone()。'
            }
        },
        {
            type: 'judge',
            question: '类声明会被提升。',
            answer: false,
            tags: ['类', '提升'],
            explanation: {
                correct: '这个判断是错误的。类声明存在暂时性死区，不会像函数声明那样被提升。',
                wrong: '这个判断是错误的。在声明之前使用类会抛出ReferenceError。'
            }
        },
        {
            type: 'judge',
            question: '原型链的终点是null。',
            answer: true,
            tags: ['原型链', '原型'],
            explanation: {
                correct: '这个判断是正确的。原型链最终指向null，Object.prototype的原型是null。',
                wrong: '这个判断是正确的。Object.getPrototypeOf(Object.prototype)返回null。'
            }
        },
        {
            type: 'judge',
            question: 'every()方法在空数组上返回true。',
            answer: true,
            tags: ['every', '数组方法'],
            explanation: {
                correct: '这个判断是正确的。空数组调用every()返回true，这是数学上"对所有元素成立"的空真。',
                wrong: '这个判断是正确的。[].every(() => false)返回true。'
            }
        },
        {
            type: 'single',
            question: 'new.target的作用是什么？',
            options: ['检测函数是否通过new调用', '获取构造函数名', '创建新对象', '设置原型'],
            correct: 0,
            tags: ['new.target', '元属性'],
            explanation: {
                correct: '检测函数是否通过new调用是正确的。new.target在普通调用时为undefined，通过new调用时为构造函数。',
                wrong: [
                    '获取构造函数名是错误的。constructor.name获取名称。',
                    '创建新对象是错误的。new关键字创建对象。',
                    '设置原型是错误的。Object.setPrototypeOf设置原型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol.for()和Symbol()的区别是什么？',
            options: ['for()创建全局共享Symbol', '没有区别', 'for()创建唯一Symbol', 'Symbol()创建全局Symbol'],
            correct: 0,
            tags: ['Symbol', '全局符号'],
            explanation: {
                correct: 'for()创建全局共享Symbol是正确的。Symbol.for()在全局注册表中创建或获取Symbol。',
                wrong: [
                    '没有区别是错误的。作用域和共享性不同。',
                    'for()创建唯一Symbol是错误的。Symbol()创建唯一Symbol。',
                    'Symbol()创建全局Symbol是错误的。Symbol()创建局部唯一Symbol。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.is()与===的区别是什么？',
            options: ['对NaN和±0的处理不同', '没有区别', '类型转换规则不同', '性能不同'],
            correct: 0,
            tags: ['Object.is', '比较'],
            explanation: {
                correct: '对NaN和±0的处理不同是正确的。Object.is(NaN,NaN)为true，Object.is(+0,-0)为false。',
                wrong: [
                    '没有区别是错误的。对特殊值的处理不同。',
                    '类型转换规则不同是错误的。两者都不进行类型转换。',
                    '性能不同是错误的。主要区别是语义。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Array.from()方法的作用是什么？',
            options: ['将类数组对象转换为真正的数组', '创建空数组', '复制数组', '合并数组'],
            correct: 0,
            tags: ['Array.from', '数组方法', 'ES6'],
            explanation: {
                correct: '将类数组对象转换为真正的数组是正确的。Array.from()可以将类数组对象或可迭代对象转换为数组。',
                wrong: [
                    '创建空数组是错误的。使用[]或new Array()创建空数组。',
                    '复制数组是错误的。虽然可以用于复制，但主要用途是转换类数组。',
                    '合并数组是错误的。concat()或展开运算符用于合并数组。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是纯函数？',
            options: ['相同输入总返回相同输出且无副作用', '没有参数的函数', '只有return的函数', '匿名函数'],
            correct: 0,
            tags: ['纯函数', '函数式编程'],
            explanation: {
                correct: '相同输入总返回相同输出且无副作用是正确的。纯函数不依赖外部状态，不修改外部变量。',
                wrong: [
                    '没有参数的函数是错误的。参数数量与纯函数无关。',
                    '只有return的函数是错误的。函数体内容与是否纯函数无必然联系。',
                    '匿名函数是错误的。函数是否有名称与是否纯函数无关。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.assign()的作用是什么？',
            options: ['合并对象属性', '比较对象', '冻结对象', '克隆对象原型'],
            correct: 0,
            tags: ['Object.assign', '对象方法'],
            explanation: {
                correct: '合并对象属性是正确的。Object.assign()将源对象的可枚举属性复制到目标对象。',
                wrong: [
                    '比较对象是错误的。Object.is()或===用于比较。',
                    '冻结对象是错误的。Object.freeze()冻结对象。',
                    '克隆对象原型是错误的。Object.getPrototypeOf()获取原型。'
                ]
            }
        }
    ],
    
    // 第三阶段：进阶特性学习 (50题)
    stage3: [
        // 异步编程相关题目
        {
            type: 'single',
            question: 'Promise的三种状态是什么？',
            options: [
                'pending, fulfilled, rejected',
                'pending, resolved, rejected',
                'waiting, success, error',
                'start, complete, fail'
            ],
            correct: 0,
            tags: ['Promise', '异步编程', '状态'],
            explanation: {
                correct: 'pending, fulfilled, rejected是正确的。Promise有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败）。',
                wrong: [
                    'pending, resolved, rejected是错误的。resolved不是Promise的正式状态，fulfilled才是正式状态。',
                    'waiting, success, error是错误的。这些不是Promise的官方状态名称。',
                    'start, complete, fail是错误的。这些是一般的状态描述，不是Promise的正式状态。'
                ]
            }
        },
        {
            type: 'single',
            question: 'async函数返回什么？',
            options: ['普通值', 'Promise', 'Generator', 'Observable'],
            correct: 1,
            tags: ['async', 'Promise', '异步编程'],
            explanation: {
                correct: 'Promise是正确的。async函数总是返回一个Promise对象。',
                wrong: [
                    '普通值是错误的。即使async函数返回普通值，也会被包装在Promise中。',
                    'Generator是错误的。Generator函数使用function*语法，返回Generator对象。',
                    'Observable是错误的。Observable是RxJS的概念，不是JavaScript原生的。'
                ]
            }
        },
        {
            type: 'single',
            question: 'await关键字必须在什么地方使用？',
            options: [
                '任何地方',
                'async函数内',
                'Promise内',
                '回调函数内'
            ],
            correct: 1,
            tags: ['await', 'async', '异步编程'],
            explanation: {
                correct: 'async函数内是正确的。await只能在async函数内部使用。',
                wrong: [
                    '任何地方是错误的。await不能在全局作用域或普通函数中使用。',
                    'Promise内是错误的。await用于等待Promise，不是在Promise内部使用。',
                    '回调函数内是错误的。除非这个回调函数本身在async函数内。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.all()的特点是什么？',
            options: [
                '返回第一个完成的Promise',
                '返回所有Promise的结果数组',
                '返回最后一个Promise',
                '返回最快的Promise'
            ],
            correct: 1,
            tags: ['Promise.all', '异步编程'],
            explanation: {
                correct: '返回所有Promise的结果数组是正确的。Promise.all()等待所有Promise完成，返回结果数组。',
                wrong: [
                    '返回第一个完成的Promise是错误的。这是Promise.race()的行为。',
                    '返回最后一个Promise是错误的。Promise.all()返回所有Promise的结果。',
                    '返回最快的Promise是错误的。这是Promise.race()的行为。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.race()的作用是什么？',
            options: [
                '并行执行所有Promise',
                '返回最快完成或拒绝的Promise',
                '顺序执行Promise',
                '合并多个Promise'
            ],
            correct: 1,
            tags: ['Promise.race', '异步编程'],
            explanation: {
                correct: '返回最快完成或拒绝的Promise是正确的。Promise.race()返回第一个settled的Promise。',
                wrong: [
                    '并行执行所有Promise是错误的。Promise.race()不控制执行顺序。',
                    '顺序执行Promise是错误的。Promise总是并行执行的。',
                    '合并多个Promise是错误的。Promise.all()用于合并Promise。'
                ]
            }
        },
        // 模块化相关题目
        {
            type: 'single',
            question: 'ES6模块的导出关键字是什么？',
            options: ['export', 'module.exports', 'exports', 'define'],
            correct: 0,
            tags: ['ES6模块', 'export', '模块化'],
            explanation: {
                correct: 'export是正确的。ES6模块使用export关键字导出。',
                wrong: [
                    'module.exports是错误的。这是CommonJS的导出方式。',
                    'exports是错误的。这是CommonJS的导出方式。',
                    'define是错误的。这是AMD模块的定义方式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ES6模块的导入关键字是什么？',
            options: ['import', 'require', 'include', 'load'],
            correct: 0,
            tags: ['ES6模块', 'import', '模块化'],
            explanation: {
                correct: 'import是正确的。ES6模块使用import关键字导入。',
                wrong: [
                    'require是错误的。这是CommonJS的导入方式。',
                    'include是错误的。JavaScript中没有include关键字。',
                    'load是错误的。JavaScript中没有load关键字。'
                ]
            }
        },
        {
            type: 'single',
            question: '默认导出的语法是什么？',
            options: [
                'export default',
                'default export',
                'export default value',
                'export = default'
            ],
            correct: 0,
            tags: ['ES6模块', '默认导出'],
            explanation: {
                correct: 'export default是正确的。默认导出使用export default语法。',
                wrong: [
                    'default export是错误的。语法顺序不对。',
                    'export default value是错误的。default后面不需要value关键字。',
                    'export = default是错误的。这是TypeScript的语法。'
                ]
            }
        },
        {
            type: 'single',
            question: '动态导入使用什么方法？',
            options: [
                'import()',
                'require()',
                'load()',
                'include()'
            ],
            correct: 0,
            tags: ['动态导入', 'ES6模块'],
            explanation: {
                correct: 'import()是正确的。动态导入使用import()函数，返回Promise。',
                wrong: [
                    'require()是错误的。这是CommonJS的同步导入。',
                    'load()是错误的。JavaScript中没有load()方法。',
                    'include()是错误的。JavaScript中没有include()方法。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ES6模块是默认开启严格模式吗？',
            options: ['是', '否', '需要手动开启', '看情况'],
            correct: 0,
            tags: ['ES6模块', '严格模式'],
            explanation: {
                correct: '是正确的。ES6模块自动启用严格模式，不需要"use strict"。',
                wrong: [
                    '否是错误的。ES6模块默认就是严格模式。',
                    '需要手动开启是错误的。自动开启，不需要手动。',
                    '看情况是错误的。总是严格模式。'
                ]
            }
        },
        // 错误处理相关题目
        {
            type: 'single',
            question: 'try...catch可以捕获什么类型的错误？',
            options: [
                '同步错误',
                '异步错误',
                '所有错误',
                '语法错误'
            ],
            correct: 0,
            tags: ['错误处理', 'try-catch'],
            explanation: {
                correct: '同步错误是正确的。try...catch只能捕获同步执行的错误。',
                wrong: [
                    '异步错误是错误的。异步错误需要在Promise的catch或async/await的try-catch中捕获。',
                    '所有错误是错误的。不能捕获异步错误和语法错误。',
                    '语法错误是错误的。语法错误在解析阶段就被发现，无法运行时捕获。'
                ]
            }
        },
        {
            type: 'single',
            question: 'finally块什么时候执行？',
            options: [
                'try块后总是执行',
                '只有错误时执行',
                '只有成功时执行',
                '条件执行'
            ],
            correct: 0,
            tags: ['错误处理', 'finally'],
            explanation: {
                correct: 'try块后总是执行是正确的。finally块无论是否发生错误都会执行。',
                wrong: [
                    '只有错误时执行是错误的。finally总是执行。',
                    '只有成功时执行是错误的。finally总是执行。',
                    '条件执行是错误的。finally无条件执行。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Error对象的name属性表示什么？',
            options: [
                '错误类型',
                '错误消息',
                '错误堆栈',
                '错误代码'
            ],
            correct: 0,
            tags: ['Error对象', '错误处理'],
            explanation: {
                correct: '错误类型是正确的。name属性表示错误的类型（如Error、TypeError等）。',
                wrong: [
                    '错误消息是错误的。错误消息是message属性。',
                    '错误堆栈是错误的。错误堆栈是stack属性。',
                    '错误代码是错误的。Error对象没有code属性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'throw语句可以抛出什么？',
            options: [
                '任何值',
                '只能Error对象',
                '只能字符串',
                '只能数字'
            ],
            correct: 0,
            tags: ['throw', '错误处理'],
            explanation: {
                correct: '任何值是正确的。throw可以抛出任何类型的值，但推荐抛出Error对象。',
                wrong: [
                    '只能Error对象是错误的。虽然推荐，但不是必须的。',
                    '只能字符串是错误的。可以抛出任何类型。',
                    '只能数字是错误的。可以抛出任何类型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise的catch方法相当于什么？',
            options: [
                'then(null, onRejected)',
                'then(onRejected)',
                'catch(onRejected)',
                'error(onRejected)'
            ],
            correct: 0,
            tags: ['Promise', 'catch方法'],
            explanation: {
                correct: 'then(null, onRejected)是正确的。catch()是then(null, onRejected)的语法糖。',
                wrong: [
                    'then(onRejected)是错误的。这是成功回调。',
                    'catch(onRejected)是错误的。这是方法本身，不是等价形式。',
                    'error(onRejected)是错误的。Promise没有error方法。'
                ]
            }
        },
        // 进阶特性题目
        {
            type: 'single',
            question: '生成器函数使用什么关键字定义？',
            options: [
                'function*',
                'generator',
                'yield',
                'async'
            ],
            correct: 0,
            tags: ['生成器', 'Generator'],
            explanation: {
                correct: 'function*是正确的。生成器函数使用function*关键字定义。',
                wrong: [
                    'generator是错误的。这不是JavaScript关键字。',
                    'yield是错误的。yield用于生成器内部，不是定义关键字。',
                    'async是错误的。async用于定义异步函数。'
                ]
            }
        },
        {
            type: 'single',
            question: 'yield关键字的作用是什么？',
            options: [
                '暂停执行并返回值',
                '结束函数',
                '调用函数',
                '定义函数'
            ],
            correct: 0,
            tags: ['yield', '生成器'],
            explanation: {
                correct: '暂停执行并返回值是正确的。yield暂停生成器执行并返回值。',
                wrong: [
                    '结束函数是错误的。return结束函数，yield只是暂停。',
                    '调用函数是错误的。yield不调用函数。',
                    '定义函数是错误的。yield在函数内部使用。'
                ]
            }
        },
        {
            type: 'single',
            question: '迭代器的next()方法返回什么？',
            options: [
                '{value, done}',
                'value',
                'done',
                '{data, status}'
            ],
            correct: 0,
            tags: ['迭代器', 'Iterator'],
            explanation: {
                correct: '{value, done}是正确的。next()返回包含value和done属性的对象。',
                wrong: [
                    'value是错误的。只返回值，没有状态信息。',
                    'done是错误的。只返回状态，没有值。',
                    '{data, status}是错误的。属性名不对。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol.iterator的作用是什么？',
            options: [
                '定义对象的默认迭代器',
                '创建Symbol',
                '遍历对象',
                '检查类型'
            ],
            correct: 0,
            tags: ['Symbol.iterator', '迭代器'],
            explanation: {
                correct: '定义对象的默认迭代器是正确的。Symbol.iterator定义对象的迭代行为。',
                wrong: [
                    '创建Symbol是错误的。Symbol()创建Symbol。',
                    '遍历对象是错误的。for...in遍历对象。',
                    '检查类型是错误的。typeof检查类型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Proxy的作用是什么？',
            options: [
                '代理对象操作',
                '创建对象副本',
                '继承对象',
                '冻结对象'
            ],
            correct: 0,
            tags: ['Proxy', '元编程'],
            explanation: {
                correct: '代理对象操作是正确的。Proxy可以拦截和自定义对象操作。',
                wrong: [
                    '创建对象副本是错误的。Object.assign()创建副本。',
                    '继承对象是错误的。extends或Object.create()继承。',
                    '冻结对象是错误的。Object.freeze()冻结对象。'
                ]
            }
        },
        // 补充题目 - 异步编程进阶
        {
            type: 'single',
            question: 'Promise.allSettled()返回什么？',
            options: ['所有Promise的结果（无论成功失败）', '第一个完成的Promise', '所有成功的结果', '第一个失败的原因'],
            correct: 0,
            tags: ['Promise.allSettled', '异步编程'],
            explanation: {
                correct: '所有Promise的结果（无论成功失败）是正确的。allSettled等待所有Promise结束，返回每个的状态和结果。',
                wrong: [
                    '第一个完成的Promise是错误的。这是Promise.race()的行为。',
                    '所有成功的结果是错误的。这是Promise.all()的行为（但会在有失败时reject）。',
                    '第一个失败的原因是错误的。这是Promise.any()失败时的行为。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.any()的特点是什么？',
            options: ['返回第一个成功的Promise', '返回所有成功的Promise', '返回第一个完成的Promise', '返回所有Promise'],
            correct: 0,
            tags: ['Promise.any', '异步编程'],
            explanation: {
                correct: '返回第一个成功的Promise是正确的。any()忽略失败，返回第一个成功的结果。',
                wrong: [
                    '返回所有成功的Promise是错误的。any()只返回第一个成功的。',
                    '返回第一个完成的Promise是错误的。这是Promise.race()的行为。',
                    '返回所有Promise是错误的。这是Promise.allSettled()的行为。'
                ]
            }
        },
        {
            type: 'single',
            question: 'async函数中没有await时会怎样？',
            options: ['仍然返回Promise', '返回普通值', '报错', '返回undefined'],
            correct: 0,
            tags: ['async', 'Promise'],
            explanation: {
                correct: '仍然返回Promise是正确的。async函数总是返回Promise，即使没有await。',
                wrong: [
                    '返回普通值是错误的。返回值会被Promise.resolve包装。',
                    '报错是错误的。async函数可以没有await。',
                    '返回undefined是错误的。会返回Promise<undefined>。'
                ]
            }
        },
        {
            type: 'single',
            question: 'await只能等待Promise吗？',
            options: ['不是，可以等待任何值', '是的，只能等待Promise', '只能等待async函数', '只能等待回调函数'],
            correct: 0,
            tags: ['await', '异步编程'],
            explanation: {
                correct: '不是，可以等待任何值是正确的。await非Promise值时，该值会被Promise.resolve包装。',
                wrong: [
                    '是的，只能等待Promise是错误的。await可以用于任何值。',
                    '只能等待async函数是错误的。可以等待任何返回Promise的表达式。',
                    '只能等待回调函数是错误的。回调函数不是await的使用方式。'
                ]
            }
        },
        {
            type: 'single',
            question: '微任务和宏任务哪个优先级更高？',
            options: ['微任务', '宏任务', '一样高', '取决于代码顺序'],
            correct: 0,
            tags: ['微任务', '宏任务', '事件循环'],
            explanation: {
                correct: '微任务是正确的。每个宏任务执行后，会清空所有微任务队列。',
                wrong: [
                    '宏任务是错误的。宏任务优先级低于微任务。',
                    '一样高是错误的。微任务优先于宏任务执行。',
                    '取决于代码顺序是错误的。始终是微任务优先。'
                ]
            }
        },
        {
            type: 'single',
            question: 'queueMicrotask()的作用是什么？',
            options: ['添加微任务', '添加宏任务', '清空任务队列', '暂停任务执行'],
            correct: 0,
            tags: ['queueMicrotask', '微任务'],
            explanation: {
                correct: '添加微任务是正确的。queueMicrotask()将回调函数添加到微任务队列。',
                wrong: [
                    '添加宏任务是错误的。setTimeout添加宏任务。',
                    '清空任务队列是错误的。没有这个功能。',
                    '暂停任务执行是错误的。没有这个功能。'
                ]
            }
        },
        // 补充题目 - 模块化进阶
        {
            type: 'single',
            question: 'ES模块和CommonJS的主要区别是什么？',
            options: ['静态vs动态', '同步vs异步', '前端vs后端', '新vs旧'],
            correct: 0,
            tags: ['ES模块', 'CommonJS'],
            explanation: {
                correct: '静态vs动态是正确的。ES模块是静态的（编译时确定），CommonJS是动态的（运行时确定）。',
                wrong: [
                    '同步vs异步是错误的。两者都可以同步或异步加载。',
                    '前端vs后端是错误的。两者都可以在前后端使用。',
                    '新vs旧是错误的。虽然ES模块更新，但不是主要区别。'
                ]
            }
        },
        {
            type: 'single',
            question: '命名导出和默认导出的区别是什么？',
            options: ['命名导出可以多个，默认导出只能一个', '默认导出可以多个', '没有区别', '命名导出只能一个'],
            correct: 0,
            tags: ['export', '模块化'],
            explanation: {
                correct: '命名导出可以多个，默认导出只能一个是正确的。一个模块只能有一个default export。',
                wrong: [
                    '默认导出可以多个是错误的。default export只能有一个。',
                    '没有区别是错误的。导入语法和数量限制都不同。',
                    '命名导出只能一个是错误的。命名导出可以有多个。'
                ]
            }
        },
        {
            type: 'single',
            question: 'import()动态导入返回什么？',
            options: ['Promise', '模块对象', 'undefined', '函数'],
            correct: 0,
            tags: ['动态导入', 'import()'],
            explanation: {
                correct: 'Promise是正确的。动态import()返回一个Promise，resolve为模块对象。',
                wrong: [
                    '模块对象是错误的。模块对象在Promise resolve后获得。',
                    'undefined是错误的。import()有返回值。',
                    '函数是错误的。返回的是Promise。'
                ]
            }
        },
        {
            type: 'single',
            question: 'export * from语句的作用是什么？',
            options: ['重新导出模块的所有命名导出', '导出所有变量', '导入所有模块', '删除所有导出'],
            correct: 0,
            tags: ['re-export', '模块化'],
            explanation: {
                correct: '重新导出模块的所有命名导出是正确的。这是聚合模块的常用方式。',
                wrong: [
                    '导出所有变量是错误的。只导出命名导出，不包括default。',
                    '导入所有模块是错误的。import * as用于导入。',
                    '删除所有导出是错误的。没有这个功能。'
                ]
            }
        },
        // 补充题目 - 错误处理进阶
        {
            type: 'single',
            question: 'Error对象的stack属性包含什么？',
            options: ['调用堆栈信息', '错误消息', '错误类型', '错误代码'],
            correct: 0,
            tags: ['Error', 'stack'],
            explanation: {
                correct: '调用堆栈信息是正确的。stack属性包含错误发生时的函数调用堆栈。',
                wrong: [
                    '错误消息是错误的。message属性包含错误消息。',
                    '错误类型是错误的。name属性包含错误类型。',
                    '错误代码是错误的。Error对象默认没有code属性。'
                ]
            }
        },
        {
            type: 'single',
            question: '自定义错误类应该继承什么？',
            options: ['Error', 'Object', 'Exception', 'Throwable'],
            correct: 0,
            tags: ['自定义错误', 'Error'],
            explanation: {
                correct: 'Error是正确的。自定义错误类应该继承Error类或其子类。',
                wrong: [
                    'Object是错误的。虽然可以，但不能获得Error的特性。',
                    'Exception是错误的。JavaScript没有Exception类。',
                    'Throwable是错误的。这是Java的类。'
                ]
            }
        },
        {
            type: 'single',
            question: 'window.onerror可以捕获什么类型的错误？',
            options: ['全局未捕获的错误', '所有错误', '语法错误', 'Promise错误'],
            correct: 0,
            tags: ['onerror', '全局错误处理'],
            explanation: {
                correct: '全局未捕获的错误是正确的。onerror捕获未被try-catch处理的运行时错误。',
                wrong: [
                    '所有错误是错误的。不能捕获Promise reject和语法错误。',
                    '语法错误是错误的。语法错误在解析阶段就发生了。',
                    'Promise错误是错误的。需要用unhandledrejection事件。'
                ]
            }
        },
        {
            type: 'single',
            question: 'unhandledrejection事件用于处理什么？',
            options: ['未捕获的Promise rejection', '所有Promise错误', '同步错误', '网络错误'],
            correct: 0,
            tags: ['unhandledrejection', 'Promise'],
            explanation: {
                correct: '未捕获的Promise rejection是正确的。当Promise被reject但没有catch处理时触发。',
                wrong: [
                    '所有Promise错误是错误的。已捕获的错误不会触发。',
                    '同步错误是错误的。同步错误用onerror捕获。',
                    '网络错误是错误的。网络错误需要在fetch中处理。'
                ]
            }
        },
        {
            type: 'single',
            question: 'console.assert()的作用是什么？',
            options: ['条件为false时输出错误', '总是输出信息', '停止程序执行', '抛出异常'],
            correct: 0,
            tags: ['console.assert', '调试'],
            explanation: {
                correct: '条件为false时输出错误是正确的。assert在条件不满足时输出错误信息。',
                wrong: [
                    '总是输出信息是错误的。只在条件为false时输出。',
                    '停止程序执行是错误的。assert只输出信息，不停止执行。',
                    '抛出异常是错误的。assert不抛出异常。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是宏任务？（多选）',
            options: ['setTimeout', 'setInterval', 'Promise.then', 'requestAnimationFrame', 'queueMicrotask'],
            correct: [0, 1, 3],
            tags: ['宏任务', '事件循环'],
            explanation: {
                correct: 'setTimeout、setInterval、requestAnimationFrame是正确的。这些都是宏任务。',
                wrong: [
                    'Promise.then是错误的。Promise回调是微任务。',
                    'queueMicrotask是错误的。这是添加微任务的方法。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是微任务？（多选）',
            options: ['Promise.then', 'queueMicrotask', 'MutationObserver', 'setTimeout', 'setImmediate'],
            correct: [0, 1, 2],
            tags: ['微任务', '事件循环'],
            explanation: {
                correct: 'Promise.then、queueMicrotask、MutationObserver是正确的。这些都是微任务。',
                wrong: [
                    'setTimeout是错误的。setTimeout是宏任务。',
                    'setImmediate是错误的。setImmediate是宏任务（Node.js）。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是JavaScript内置的错误类型？（多选）',
            options: ['TypeError', 'ReferenceError', 'SyntaxError', 'NetworkError', 'RangeError'],
            correct: [0, 1, 2, 4],
            tags: ['错误类型', 'Error'],
            explanation: {
                correct: 'TypeError、ReferenceError、SyntaxError、RangeError是正确的。这些都是内置错误类型。',
                wrong: [
                    'NetworkError是错误的。这不是JavaScript内置的错误类型。'
                ]
            }
        },
        {
            type: 'multiple',
            question: 'ES模块的特点有哪些？（多选）',
            options: ['静态分析', '编译时确定依赖', '自动严格模式', '运行时加载', '动态绑定'],
            correct: [0, 1, 2, 4],
            tags: ['ES模块', '模块化'],
            explanation: {
                correct: '静态分析、编译时确定依赖、自动严格模式、动态绑定是正确的。',
                wrong: [
                    '运行时加载是错误的。ES模块是编译时加载，CommonJS是运行时加载。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'async/await是Promise的语法糖。',
            answer: true,
            tags: ['async/await', 'Promise'],
            explanation: {
                correct: '这个判断是正确的。async/await底层基于Promise实现，是更易读的异步写法。',
                wrong: '这个判断是正确的。await等待的是Promise，async函数返回的也是Promise。'
            }
        },
        {
            type: 'judge',
            question: 'try-catch可以捕获异步代码中的错误。',
            answer: false,
            tags: ['try-catch', '异步错误'],
            explanation: {
                correct: '这个判断是错误的。普通try-catch不能捕获异步回调中的错误，需要在回调内部或使用async/await。',
                wrong: '这个判断是错误的。setTimeout回调中的错误不会被外层try-catch捕获。'
            }
        },
        {
            type: 'judge',
            question: 'ES模块的import语句会被提升。',
            answer: true,
            tags: ['import', '模块化'],
            explanation: {
                correct: '这个判断是正确的。import语句会被提升到模块顶部执行。',
                wrong: '这个判断是正确的。无论import写在哪里，都会在模块代码执行前先执行。'
            }
        },
        {
            type: 'judge',
            question: 'finally块中的return会覆盖try块中的return。',
            answer: true,
            tags: ['finally', 'return'],
            explanation: {
                correct: '这个判断是正确的。finally中的return会覆盖try或catch中的return值。',
                wrong: '这个判断是正确的。这是一个需要注意的陷阱，应避免在finally中使用return。'
            }
        },
        {
            type: 'judge',
            question: 'Promise一旦状态改变就不会再变。',
            answer: true,
            tags: ['Promise', '状态'],
            explanation: {
                correct: '这个判断是正确的。Promise状态从pending变为fulfilled或rejected后就不可变。',
                wrong: '这个判断是正确的。这是Promise的重要特性，保证了结果的确定性。'
            }
        },
        {
            type: 'single',
            question: 'for await...of用于遍历什么？',
            options: ['异步可迭代对象', '普通数组', '对象属性', 'Promise数组'],
            correct: 0,
            tags: ['for await...of', '异步迭代'],
            explanation: {
                correct: '异步可迭代对象是正确的。for await...of用于遍历实现了异步迭代协议的对象。',
                wrong: [
                    '普通数组是错误的。普通数组用for...of。',
                    '对象属性是错误的。对象属性用for...in。',
                    'Promise数组是错误的。Promise数组可以用Promise.all处理。'
                ]
            }
        },
        {
            type: 'single',
            question: 'console.time()和console.timeEnd()用于什么？',
            options: ['测量代码执行时间', '设置定时器', '获取当前时间', '延迟执行'],
            correct: 0,
            tags: ['console.time', '性能测量'],
            explanation: {
                correct: '测量代码执行时间是正确的。time()和timeEnd()配合使用可以测量代码执行耗时。',
                wrong: [
                    '设置定时器是错误的。setTimeout设置定时器。',
                    '获取当前时间是错误的。Date.now()获取当前时间。',
                    '延迟执行是错误的。setTimeout延迟执行。'
                ]
            }
        },
        {
            type: 'single',
            question: 'debugger语句的作用是什么？',
            options: ['在此处设置断点', '输出调试信息', '捕获错误', '暂停程序'],
            correct: 0,
            tags: ['debugger', '调试'],
            explanation: {
                correct: '在此处设置断点是正确的。debugger语句会在开发者工具打开时触发断点。',
                wrong: [
                    '输出调试信息是错误的。console.log输出调试信息。',
                    '捕获错误是错误的。try-catch捕获错误。',
                    '暂停程序是错误的。debugger是在调试器中暂停，不是完全暂停程序。'
                ]
            }
        },
        {
            type: 'single',
            question: 'AbortController用于什么？',
            options: ['取消异步操作', '处理错误', '重试请求', '缓存结果'],
            correct: 0,
            tags: ['AbortController', '异步控制'],
            explanation: {
                correct: '取消异步操作是正确的。AbortController可以用于取消fetch请求等异步操作。',
                wrong: [
                    '处理错误是错误的。try-catch处理错误。',
                    '重试请求是错误的。重试需要自己实现逻辑。',
                    '缓存结果是错误的。缓存需要使用其他方式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ES Module和CommonJS的主要区别是什么？',
            options: ['ES Module是静态导入，CommonJS是动态导入', '没有区别', 'CommonJS更快', 'ES Module只能在浏览器使用'],
            correct: 0,
            tags: ['ES Module', 'CommonJS', '模块化'],
            explanation: {
                correct: 'ES Module是静态导入，CommonJS是动态导入是正确的。ES Module在编译时确定依赖，支持Tree Shaking。',
                wrong: [
                    '没有区别是错误的。两者有本质区别。',
                    'CommonJS更快是错误的。ES Module的静态分析可以优化性能。',
                    'ES Module只能在浏览器使用是错误的。Node.js也支持ES Module。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.race()的行为是什么？',
            options: ['返回最先完成的Promise结果', '等待所有Promise完成', '返回所有结果数组', '串行执行Promise'],
            correct: 0,
            tags: ['Promise.race', '异步编程'],
            explanation: {
                correct: '返回最先完成的Promise结果是正确的。race返回最先settled的Promise的结果或错误。',
                wrong: [
                    '等待所有Promise完成是错误的。Promise.all等待所有完成。',
                    '返回所有结果数组是错误的。Promise.all返回结果数组。',
                    '串行执行Promise是错误的。race是并行执行。'
                ]
            }
        }
    ],
    
    // 第四阶段：高级特性探索 (50题)
    stage4: [
        // 正则表达式相关题目
        {
            type: 'single',
            question: '正则表达式中，\\d匹配什么？',
            options: [
                '任意数字',
                '任意字母',
                '任意字符',
                '空白字符'
            ],
            correct: 0,
            tags: ['正则表达式', '\\d', '元字符'],
            explanation: {
                correct: '任意数字是正确的。\\d匹配任意数字字符，等价于[0-9]。',
                wrong: [
                    '任意字母是错误的。\\w匹配字母、数字和下划线。',
                    '任意字符是错误的。.匹配任意字符（除换行外）。',
                    '空白字符是错误的。\\s匹配空白字符。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式中，+量词表示什么？',
            options: [
                '一次或多次',
                '零次或多次',
                '零次或一次',
                '恰好n次'
            ],
            correct: 0,
            tags: ['正则表达式', '量词'],
            explanation: {
                correct: '一次或多次是正确的。+表示前面的模式出现一次或多次。',
                wrong: [
                    '零次或多次是错误的。*表示零次或多次。',
                    '零次或一次是错误的。?表示零次或一次。',
                    '恰好n次是错误的。{n}表示恰好n次。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式的test()方法返回什么？',
            options: [
                '布尔值',
                '匹配结果',
                '匹配位置',
                '匹配数组'
            ],
            correct: 0,
            tags: ['正则表达式', 'test方法'],
            explanation: {
                correct: '布尔值是正确的。test()返回true或false，表示是否匹配。',
                wrong: [
                    '匹配结果是错误的。match()返回匹配结果。',
                    '匹配位置是错误的。search()返回匹配位置。',
                    '匹配数组是错误的。match()返回匹配数组。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式中，^表示什么？',
            options: [
                '字符串开始',
                '字符串结束',
                '非',
                '或'
            ],
            correct: 0,
            tags: ['正则表达式', '^', '锚点'],
            explanation: {
                correct: '字符串开始是正确的。^匹配字符串的开始位置。',
                wrong: [
                    '字符串结束是错误的。$匹配字符串结束。',
                    '非是错误的。^在字符类中表示非，但在正则开始位置是锚点。',
                    '或是错误的。|表示或。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式的g标志表示什么？',
            options: [
                '全局匹配',
                '忽略大小写',
                '多行模式',
                '粘性匹配'
            ],
            correct: 0,
            tags: ['正则表达式', '标志'],
            explanation: {
                correct: '全局匹配是正确的。g标志表示全局搜索，查找所有匹配。',
                wrong: [
                    '忽略大小写是错误的。i标志忽略大小写。',
                    '多行模式是错误的。m标志启用多行模式。',
                    '粘性匹配是错误的。y标志表示粘性匹配。'
                ]
            }
        },
        // 元编程相关题目
        {
            type: 'single',
            question: 'Reflect对象的作用是什么？',
            options: [
                '提供操作对象的默认行为',
                '创建对象',
                '复制对象',
                '比较对象'
            ],
            correct: 0,
            tags: ['Reflect', '元编程'],
            explanation: {
                correct: '提供操作对象的默认行为是正确的。Reflect提供与Proxy处理器对应的方法。',
                wrong: [
                    '创建对象是错误的。Object.create()或new创建对象。',
                    '复制对象是错误的。Object.assign()复制对象。',
                    '比较对象是错误的。Object.is()比较对象。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol的特点是什么？',
            options: [
                '唯一且不可变',
                '可变且唯一',
                '可比较',
                '可序列化'
            ],
            correct: 0,
            tags: ['Symbol', '原始类型'],
            explanation: {
                correct: '唯一且不可变是正确的。每个Symbol都是唯一的，且Symbol值不可变。',
                wrong: [
                    '可变且唯一是错误的。Symbol是不可变的。',
                    '可比较是错误的。Symbol不能直接比较值。',
                    '可序列化是错误的。Symbol不能被JSON序列化。'
                ]
            }
        },
        {
            type: 'single',
            question: '创建Symbol使用什么函数？',
            options: [
                'Symbol()',
                'new Symbol()',
                'createSymbol()',
                'Symbol.create()'
            ],
            correct: 0,
            tags: ['Symbol', '创建'],
            explanation: {
                correct: 'Symbol()是正确的。使用Symbol()函数创建Symbol，不能使用new。',
                wrong: [
                    'new Symbol()是错误的。Symbol是构造函数，但不能使用new。',
                    'createSymbol()是错误的。没有这个函数。',
                    'Symbol.create()是错误的。没有这个方法。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Proxy的handler对象包含什么？',
            options: [
                '陷阱函数',
                '属性值',
                '方法',
                '事件'
            ],
            correct: 0,
            tags: ['Proxy', 'handler'],
            explanation: {
                correct: '陷阱函数是正确的。handler包含各种陷阱函数（trap）。',
                wrong: [
                    '属性值是错误的。handler定义行为，不存储值。',
                    '方法是错误的。虽然函数叫方法，但专业术语是陷阱。',
                    '事件是错误的。不是事件系统。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Reflect.get()的作用是什么？',
            options: [
                '获取属性值',
                '设置属性值',
                '删除属性',
                '检查属性'
            ],
            correct: 0,
            tags: ['Reflect', '属性操作'],
            explanation: {
                correct: '获取属性值是正确的。Reflect.get()获取对象的属性值。',
                wrong: [
                    '设置属性值是错误的。Reflect.set()设置属性值。',
                    '删除属性是错误的。Reflect.deleteProperty()删除属性。',
                    '检查属性是错误的。Reflect.has()检查属性。'
                ]
            }
        },
        // TypedArray相关题目
        {
            type: 'single',
            question: 'TypedArray的作用是什么？',
            options: [
                '处理二进制数据',
                '存储对象',
                '管理内存',
                '优化字符串'
            ],
            correct: 0,
            tags: ['TypedArray', '二进制数据'],
            explanation: {
                correct: '处理二进制数据是正确的。TypedArray用于操作二进制数据缓冲区。',
                wrong: [
                    '存储对象是错误的。Object存储对象。',
                    '管理内存是错误的。虽然涉及内存，但主要用途是数据处理。',
                    '优化字符串是错误的。字符串有专门的优化。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Int8Array每个元素占用多少字节？',
            options: [
                '1字节',
                '2字节',
                '4字节',
                '8字节'
            ],
            correct: 0,
            tags: ['TypedArray', 'Int8Array'],
            explanation: {
                correct: '1字节是正确的。Int8Array每个元素占用1字节（8位）。',
                wrong: [
                    '2字节是错误的。Int16Array占用2字节。',
                    '4字节是错误的。Int32Array占用4字节。',
                    '8字节是错误的。Float64Array占用8字节。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ArrayBuffer的作用是什么？',
            options: [
                '通用二进制数据缓冲区',
                '动态数组',
                '内存池',
                '数据流'
            ],
            correct: 0,
            tags: ['ArrayBuffer', '二进制数据'],
            explanation: {
                correct: '通用二进制数据缓冲区是正确的。ArrayBuffer表示通用的二进制数据缓冲区。',
                wrong: [
                    '动态数组是错误的。Array是动态数组。',
                    '内存池是错误的。虽然涉及内存，但不是池的概念。',
                    '数据流是错误的。Stream处理数据流。'
                ]
            }
        },
        {
            type: 'single',
            question: 'DataView的作用是什么？',
            options: [
                '读写不同格式的二进制数据',
                '查看数据',
                '转换数据',
                '验证数据'
            ],
            correct: 0,
            tags: ['DataView', '二进制数据'],
            explanation: {
                correct: '读写不同格式的二进制数据是正确的。DataView可以读写不同字节序的数据。',
                wrong: [
                    '查看数据是错误的。DataView可以读写，不只是查看。',
                    '转换数据是错误的。DataView读写，不转换。',
                    '验证数据是错误的。DataView不验证数据。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Float32Array用于存储什么？',
            options: [
                '32位浮点数',
                '32位整数',
                '64位浮点数',
                '16位整数'
            ],
            correct: 0,
            tags: ['TypedArray', 'Float32Array'],
            explanation: {
                correct: '32位浮点数是正确的。Float32Array存储32位IEEE浮点数。',
                wrong: [
                    '32位整数是错误的。Int32Array存储32位整数。',
                    '64位浮点数是错误的。Float64Array存储64位浮点数。',
                    '16位整数是错误的。Int16Array存储16位整数。'
                ]
            }
        },
        // 综合题目
        {
            type: 'single',
            question: 'WeakMap的键必须是什么类型？',
            options: [
                '对象',
                '任意值',
                '字符串',
                '数字'
            ],
            correct: 0,
            tags: ['WeakMap', '弱引用'],
            explanation: {
                correct: '对象是正确的。WeakMap的键必须是对象，不能是原始值。',
                wrong: [
                    '任意值是错误的。键必须是对象。',
                    '字符串是错误的。字符串是原始值。',
                    '数字是错误的。数字是原始值。'
                ]
            }
        },
        {
            type: 'single',
            question: 'WeakSet的特点是什么？',
            options: [
                '弱引用集合',
                '强引用集合',
                '有序集合',
                '可迭代集合'
            ],
            correct: 0,
            tags: ['WeakSet', '弱引用'],
            explanation: {
                correct: '弱引用集合是正确的。WeakSet保持对对象的弱引用。',
                wrong: [
                    '强引用集合是错误的。Set是强引用集合。',
                    '有序集合是错误的。WeakSet不保证顺序。',
                    '可迭代集合是错误的。WeakSet不可迭代。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Atomics的作用是什么？',
            options: [
                '原子操作',
                '数学运算',
                '类型转换',
                '数据验证'
            ],
            correct: 0,
            tags: ['Atomics', '原子操作'],
            explanation: {
                correct: '原子操作是正确的。Atomics提供原子操作方法。',
                wrong: [
                    '数学运算是错误的。Math提供数学运算。',
                    '类型转换是错误的。类型转换是自动的或使用显式方法。',
                    '数据验证是错误的。Atomics不验证数据。'
                ]
            }
        },
        {
            type: 'single',
            question: 'SharedArrayBuffer的作用是什么？',
            options: [
                '共享内存',
                '私有内存',
                '临时内存',
                '缓存内存'
            ],
            correct: 0,
            tags: ['SharedArrayBuffer', '共享内存'],
            explanation: {
                correct: '共享内存是正确的。SharedArrayBuffer可在多个线程间共享。',
                wrong: [
                    '私有内存是错误的。ArrayBuffer是私有内存。',
                    '临时内存是错误的。没有临时内存概念。',
                    '缓存内存是错误的。这是缓存的概念。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式的exec()方法返回什么？',
            options: [
                '匹配详情数组',
                '布尔值',
                '字符串',
                '数字'
            ],
            correct: 0,
            tags: ['正则表达式', 'exec方法'],
            explanation: {
                correct: '匹配详情数组是正确的。exec()返回包含匹配详情的数组或null。',
                wrong: [
                    '布尔值是错误的。test()返回布尔值。',
                    '字符串是错误的。match()返回字符串数组。',
                    '数字是错误的。不返回数字。'
                ]
            }
        },
        // 补充题目 - 正则表达式进阶
        {
            type: 'single',
            question: '正则表达式标志位u的作用是什么？',
            options: ['启用Unicode模式', '不区分大小写', '全局匹配', '多行匹配'],
            correct: 0,
            tags: ['正则表达式', 'Unicode'],
            explanation: {
                correct: '启用Unicode模式是正确的。u标志使正则表达式正确处理Unicode字符。',
                wrong: [
                    '不区分大小写是错误的。这是i标志的作用。',
                    '全局匹配是错误的。这是g标志的作用。',
                    '多行匹配是错误的。这是m标志的作用。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式标志位s的作用是什么？',
            options: ['让.匹配换行符', '粘性匹配', '全局匹配', '单行模式'],
            correct: 0,
            tags: ['正则表达式', 'dotAll'],
            explanation: {
                correct: '让.匹配换行符是正确的。s标志（dotAll）使.可以匹配包括换行符在内的任意字符。',
                wrong: [
                    '粘性匹配是错误的。这是y标志的作用。',
                    '全局匹配是错误的。这是g标志的作用。',
                    '单行模式是错误的。s的实际作用是dotAll。'
                ]
            }
        },
        {
            type: 'single',
            question: '命名捕获组使用什么语法？',
            options: ['(?<name>pattern)', '(?:name:pattern)', '(?name:pattern)', '(name:pattern)'],
            correct: 0,
            tags: ['正则表达式', '命名捕获组'],
            explanation: {
                correct: '(?<name>pattern)是正确的。ES2018引入的命名捕获组语法。',
                wrong: [
                    '(?:name:pattern)是错误的。(?:)是非捕获组。',
                    '(?name:pattern)是错误的。语法不正确。',
                    '(name:pattern)是错误的。这不是有效的命名语法。'
                ]
            }
        },
        {
            type: 'single',
            question: '后行断言(?<=pattern)的作用是什么？',
            options: ['匹配前面是pattern的位置', '匹配后面是pattern的位置', '不捕获pattern', '可选匹配pattern'],
            correct: 0,
            tags: ['正则表达式', '后行断言'],
            explanation: {
                correct: '匹配前面是pattern的位置是正确的。后行断言检查匹配位置之前的内容。',
                wrong: [
                    '匹配后面是pattern的位置是错误的。这是先行断言(?=)的作用。',
                    '不捕获pattern是错误的。这是非捕获组(?:)的作用。',
                    '可选匹配pattern是错误的。这是?量词的作用。'
                ]
            }
        },
        {
            type: 'single',
            question: 'String.prototype.matchAll()返回什么？',
            options: ['迭代器', '数组', '字符串', 'Promise'],
            correct: 0,
            tags: ['matchAll', '正则表达式'],
            explanation: {
                correct: '迭代器是正确的。matchAll()返回包含所有匹配结果的迭代器。',
                wrong: [
                    '数组是错误的。match()返回数组，matchAll()返回迭代器。',
                    '字符串是错误的。不返回字符串。',
                    'Promise是错误的。matchAll是同步方法。'
                ]
            }
        },
        // 补充题目 - 元编程进阶
        {
            type: 'single',
            question: 'Reflect对象的主要用途是什么？',
            options: ['提供操作对象的方法', '创建代理对象', '定义类', '处理错误'],
            correct: 0,
            tags: ['Reflect', '元编程'],
            explanation: {
                correct: '提供操作对象的方法是正确的。Reflect提供了与Proxy handler对应的方法。',
                wrong: [
                    '创建代理对象是错误的。Proxy创建代理对象。',
                    '定义类是错误的。class关键字定义类。',
                    '处理错误是错误的。try-catch处理错误。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Proxy的get陷阱接收哪些参数？',
            options: ['target, property, receiver', 'target, property', 'property, value', 'target, value'],
            correct: 0,
            tags: ['Proxy', 'get陷阱'],
            explanation: {
                correct: 'target, property, receiver是正确的。get陷阱接收目标对象、属性名和代理对象。',
                wrong: [
                    'target, property是错误的。缺少receiver参数。',
                    'property, value是错误的。get陷阱不接收value。',
                    'target, value是错误的。参数不正确。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Proxy.revocable()的作用是什么？',
            options: ['创建可撤销的代理', '撤销代理', '恢复代理', '复制代理'],
            correct: 0,
            tags: ['Proxy.revocable', '可撤销代理'],
            explanation: {
                correct: '创建可撤销的代理是正确的。返回{proxy, revoke}，调用revoke()可禁用代理。',
                wrong: [
                    '撤销代理是错误的。revocable创建代理，revoke方法撤销。',
                    '恢复代理是错误的。撤销后的代理不能恢复。',
                    '复制代理是错误的。不是用于复制代理的。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol.iterator的作用是什么？',
            options: ['定义对象的默认迭代器', '创建Symbol', '遍历数组', '检查类型'],
            correct: 0,
            tags: ['Symbol.iterator', '迭代器'],
            explanation: {
                correct: '定义对象的默认迭代器是正确的。实现此方法使对象可被for...of遍历。',
                wrong: [
                    '创建Symbol是错误的。Symbol()创建Symbol。',
                    '遍历数组是错误的。for...of遍历数组。',
                    '检查类型是错误的。typeof检查类型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol.toStringTag用于什么？',
            options: ['自定义Object.prototype.toString()的返回值', '转换为字符串', '创建标签', '定义类型'],
            correct: 0,
            tags: ['Symbol.toStringTag', 'Symbol'],
            explanation: {
                correct: '自定义Object.prototype.toString()的返回值是正确的。可以自定义[object Xxx]中的Xxx。',
                wrong: [
                    '转换为字符串是错误的。toString()方法转换字符串。',
                    '创建标签是错误的。不是创建标签的方法。',
                    '定义类型是错误的。不是定义类型的方法。'
                ]
            }
        },
        // 补充题目 - TypedArray与二进制数据
        {
            type: 'single',
            question: 'ArrayBuffer是什么？',
            options: ['固定长度的原始二进制数据缓冲区', '动态数组', '字符串缓冲区', '对象容器'],
            correct: 0,
            tags: ['ArrayBuffer', '二进制数据'],
            explanation: {
                correct: '固定长度的原始二进制数据缓冲区是正确的。ArrayBuffer是不可直接操作的二进制数据容器。',
                wrong: [
                    '动态数组是错误的。ArrayBuffer长度固定。',
                    '字符串缓冲区是错误的。ArrayBuffer存储二进制数据，不是字符串。',
                    '对象容器是错误的。ArrayBuffer存储原始字节。'
                ]
            }
        },
        {
            type: 'single',
            question: 'DataView的优势是什么？',
            options: ['可以灵活指定字节序', '速度更快', '自动类型转换', '支持字符串'],
            correct: 0,
            tags: ['DataView', '字节序'],
            explanation: {
                correct: '可以灵活指定字节序是正确的。DataView可以用任意字节序读写数据。',
                wrong: [
                    '速度更快是错误的。TypedArray通常更快。',
                    '自动类型转换是错误的。需要手动指定类型。',
                    '支持字符串是错误的。DataView操作二进制数据。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Uint8Array和Int8Array的区别是什么？',
            options: ['有符号vs无符号', '长度不同', '字节序不同', '没有区别'],
            correct: 0,
            tags: ['TypedArray', 'Uint8Array'],
            explanation: {
                correct: '有符号vs无符号是正确的。Uint8Array是无符号(0-255)，Int8Array是有符号(-128-127)。',
                wrong: [
                    '长度不同是错误的。两者每个元素都是1字节。',
                    '字节序不同是错误的。单字节没有字节序问题。',
                    '没有区别是错误的。数值范围和解释方式不同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'SharedArrayBuffer的用途是什么？',
            options: ['在Web Worker之间共享内存', '创建共享数组', '同步数据', '压缩数据'],
            correct: 0,
            tags: ['SharedArrayBuffer', 'Web Worker'],
            explanation: {
                correct: '在Web Worker之间共享内存是正确的。SharedArrayBuffer允许多个线程访问同一块内存。',
                wrong: [
                    '创建共享数组是错误的。它创建的是共享内存缓冲区。',
                    '同步数据是错误的。需要Atomics进行同步。',
                    '压缩数据是错误的。不用于压缩。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Atomics对象的作用是什么？',
            options: ['提供原子操作', '创建原子', '分解数据', '加密数据'],
            correct: 0,
            tags: ['Atomics', '原子操作'],
            explanation: {
                correct: '提供原子操作是正确的。Atomics用于SharedArrayBuffer的原子操作和同步。',
                wrong: [
                    '创建原子是错误的。Atomics是操作方法集合。',
                    '分解数据是错误的。不是分解数据的工具。',
                    '加密数据是错误的。不用于加密。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是正则表达式的标志位？（多选）',
            options: ['g', 'i', 'm', 's', 'u', 'y'],
            correct: [0, 1, 2, 3, 4, 5],
            tags: ['正则表达式', '标志位'],
            explanation: {
                correct: 'g、i、m、s、u、y都是正确的。这些都是有效的正则表达式标志。',
                wrong: []
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是Proxy可以拦截的操作？（多选）',
            options: ['get', 'set', 'has', 'deleteProperty', 'toString'],
            correct: [0, 1, 2, 3],
            tags: ['Proxy', '陷阱'],
            explanation: {
                correct: 'get、set、has、deleteProperty是正确的。这些都是Proxy支持的陷阱。',
                wrong: [
                    'toString是错误的。toString不是Proxy的陷阱名称。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是TypedArray的类型？（多选）',
            options: ['Int8Array', 'Uint16Array', 'Float32Array', 'StringArray', 'BigInt64Array'],
            correct: [0, 1, 2, 4],
            tags: ['TypedArray', '类型'],
            explanation: {
                correct: 'Int8Array、Uint16Array、Float32Array、BigInt64Array是正确的。',
                wrong: [
                    'StringArray是错误的。TypedArray不支持字符串类型。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是Well-known Symbols？（多选）',
            options: ['Symbol.iterator', 'Symbol.toStringTag', 'Symbol.hasInstance', 'Symbol.create', 'Symbol.species'],
            correct: [0, 1, 2, 4],
            tags: ['Symbol', 'Well-known Symbols'],
            explanation: {
                correct: 'Symbol.iterator、Symbol.toStringTag、Symbol.hasInstance、Symbol.species是正确的。',
                wrong: [
                    'Symbol.create是错误的。这不是内置的Well-known Symbol。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'TypedArray的长度可以动态改变。',
            answer: false,
            tags: ['TypedArray', '长度'],
            explanation: {
                correct: '这个判断是错误的。TypedArray基于ArrayBuffer，长度固定，不能动态改变。',
                wrong: '这个判断是错误的。与普通数组不同，TypedArray的长度在创建时就确定了。'
            }
        },
        {
            type: 'judge',
            question: 'Proxy可以完全模拟目标对象的行为。',
            answer: true,
            tags: ['Proxy', '行为'],
            explanation: {
                correct: '这个判断是正确的。Proxy可以拦截几乎所有对象操作，实现完全的行为定制。',
                wrong: '这个判断是正确的。通过适当的陷阱实现，可以完全控制对象的行为。'
            }
        },
        {
            type: 'judge',
            question: 'ArrayBuffer的内容可以直接读写。',
            answer: false,
            tags: ['ArrayBuffer', '访问'],
            explanation: {
                correct: '这个判断是错误的。ArrayBuffer不能直接读写，需要通过TypedArray或DataView访问。',
                wrong: '这个判断是错误的。ArrayBuffer只是原始字节容器，需要视图来操作数据。'
            }
        },
        {
            type: 'judge',
            question: '正则表达式的lastIndex属性只在全局匹配时有效。',
            answer: true,
            tags: ['正则表达式', 'lastIndex'],
            explanation: {
                correct: '这个判断是正确的。lastIndex只在带g或y标志的正则表达式上有意义。',
                wrong: '这个判断是正确的。非全局模式下lastIndex始终从0开始。'
            }
        },
        {
            type: 'judge',
            question: 'Reflect的方法与Proxy的陷阱一一对应。',
            answer: true,
            tags: ['Reflect', 'Proxy'],
            explanation: {
                correct: '这个判断是正确的。Reflect的每个方法都对应一个Proxy陷阱，方便在陷阱中调用默认行为。',
                wrong: '这个判断是正确的。这种设计使得在Proxy中可以方便地执行默认操作。'
            }
        },
        {
            type: 'single',
            question: 'TextEncoder用于什么？',
            options: ['将字符串编码为UTF-8字节', '解码字节为字符串', '加密文本', '压缩文本'],
            correct: 0,
            tags: ['TextEncoder', '编码'],
            explanation: {
                correct: '将字符串编码为UTF-8字节是正确的。TextEncoder将字符串转换为Uint8Array。',
                wrong: [
                    '解码字节为字符串是错误的。这是TextDecoder的作用。',
                    '加密文本是错误的。TextEncoder只做编码，不加密。',
                    '压缩文本是错误的。TextEncoder不压缩数据。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Blob对象表示什么？',
            options: ['不可变的原始数据', '可变的数组', '文本内容', '网络请求'],
            correct: 0,
            tags: ['Blob', '二进制数据'],
            explanation: {
                correct: '不可变的原始数据是正确的。Blob表示不可变的类文件对象。',
                wrong: [
                    '可变的数组是错误的。Blob是不可变的。',
                    '文本内容是错误的。Blob可以包含任何类型的数据。',
                    '网络请求是错误的。fetch用于网络请求。'
                ]
            }
        },
        {
            type: 'single',
            question: 'File对象和Blob的关系是什么？',
            options: ['File继承自Blob', 'Blob继承自File', '没有关系', '互为别名'],
            correct: 0,
            tags: ['File', 'Blob'],
            explanation: {
                correct: 'File继承自Blob是正确的。File是Blob的子类，添加了name和lastModified属性。',
                wrong: [
                    'Blob继承自File是错误的。继承关系相反。',
                    '没有关系是错误的。File是Blob的子类。',
                    '互为别名是错误的。它们是不同的类。'
                ]
            }
        },
        {
            type: 'single',
            question: 'URL.createObjectURL()的作用是什么？',
            options: ['为Blob创建临时URL', '创建网络请求', '解析URL', '编码URL'],
            correct: 0,
            tags: ['URL.createObjectURL', 'Blob'],
            explanation: {
                correct: '为Blob创建临时URL是正确的。返回一个blob:协议的URL，可用于引用Blob内容。',
                wrong: [
                    '创建网络请求是错误的。fetch创建网络请求。',
                    '解析URL是错误的。URL构造函数解析URL。',
                    '编码URL是错误的。encodeURIComponent编码URL。'
                ]
            }
        },
        {
            type: 'single',
            question: '正则表达式中的贪婪模式和非贪婪模式有什么区别？',
            options: ['贪婪模式尽可能多匹配，非贪婪模式尽可能少匹配', '没有区别', '贪婪模式更快', '非贪婪模式匹配更准确'],
            correct: 0,
            tags: ['正则表达式', '贪婪模式', '非贪婪模式'],
            explanation: {
                correct: '贪婪模式尽可能多匹配，非贪婪模式尽可能少匹配是正确的。在量词后加?变为非贪婪模式。',
                wrong: [
                    '没有区别是错误的。匹配结果会不同。',
                    '贪婪模式更快是错误的。性能取决于具体情况。',
                    '非贪婪模式匹配更准确是错误的。准确性取决于需求。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Reflect对象的主要用途是什么？',
            options: ['提供操作对象的默认行为方法', '反射类信息', '创建镜像对象', '调试代码'],
            correct: 0,
            tags: ['Reflect', '元编程'],
            explanation: {
                correct: '提供操作对象的默认行为方法是正确的。Reflect提供与Proxy拦截器对应的默认操作方法。',
                wrong: [
                    '反射类信息是错误的。JavaScript没有传统的类反射。',
                    '创建镜像对象是错误的。Object.assign或展开运算符复制对象。',
                    '调试代码是错误的。console和debugger用于调试。'
                ]
            }
        }
    ],
    
    // 第五阶段：现代JavaScript应用 (50题)
    stage5: [
        // ECMAScript 2025特性
        {
            type: 'single',
            question: 'Iterator Helpers的主要作用是什么？',
            options: [
                '提供迭代器的辅助方法',
                '创建新迭代器',
                '加速迭代',
                '缓存迭代结果'
            ],
            correct: 0,
            tags: ['Iterator Helpers', 'ES2025', '迭代器'],
            explanation: {
                correct: '提供迭代器的辅助方法是正确的。Iterator Helpers为迭代器提供了map、filter、reduce等辅助方法。',
                wrong: [
                    '创建新迭代器是错误的。Iterator Helpers操作现有迭代器。',
                    '加速迭代是错误的。主要目的是提供便利，不是性能优化。',
                    '缓存迭代结果是错误的。Iterator Helpers不缓存结果。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Set的新方法intersection()的作用是什么？',
            options: [
                '返回两个集合的交集',
                '合并两个集合',
                '返回差集',
                '返回并集'
            ],
            correct: 0,
            tags: ['Set', 'ES2025', '集合运算'],
            explanation: {
                correct: '返回两个集合的交集是正确的。intersection()返回同时存在于两个Set中的元素。',
                wrong: [
                    '合并两个集合是错误的。union()方法合并集合。',
                    '返回差集是错误的。difference()方法返回差集。',
                    '返回并集是错误的。union()方法返回并集。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Import Attributes用于什么？',
            options: [
                '指定导入模块的类型',
                '验证模块内容',
                '优化模块加载',
                '缓存模块'
            ],
            correct: 0,
            tags: ['Import Attributes', 'ES2025', '模块'],
            explanation: {
                correct: '指定导入模块的类型是正确的。Import Attributes允许指定导入模块的类型（如json、css等）。',
                wrong: [
                    '验证模块内容是错误的。只指定类型，不验证内容。',
                    '优化模块加载是错误的。主要目的是类型安全。',
                    '缓存模块是错误的。模块缓存由浏览器处理。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Float16Array用于存储什么？',
            options: [
                '16位浮点数',
                '16位整数',
                '32位浮点数',
                '8位整数'
            ],
            correct: 0,
            tags: ['Float16Array', 'ES2025', 'TypedArray'],
            explanation: {
                correct: '16位浮点数是正确的。Float16Array用于存储16位IEEE浮点数。',
                wrong: [
                    '16位整数是错误的。Int16Array存储16位整数。',
                    '32位浮点数是错误的。Float32Array存储32位浮点数。',
                    '8位整数是错误的。Int8Array存储8位整数。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.try()的作用是什么？',
            options: [
                '将同步函数包装成Promise',
                '尝试执行Promise',
                '重试失败的Promise',
                '超时控制'
            ],
            correct: 0,
            tags: ['Promise.try', 'ES2025', 'Promise'],
            explanation: {
                correct: '将同步函数包装成Promise是正确的。Promise.try()将同步函数的返回值包装成Promise。',
                wrong: [
                    '尝试执行Promise是错误的。Promise已经存在，不需要尝试。',
                    '重试失败的Promise是错误的。Promise.retry()用于重试。',
                    '超时控制是错误的。Promise.timeout()用于超时控制。'
                ]
            }
        },
        // DOM操作相关题目
        {
            type: 'single',
            question: 'querySelector()和querySelectorAll()的区别是什么？',
            options: [
                '返回单个元素vs元素列表',
                '速度不同',
                '支持的选择器不同',
                '作用域不同'
            ],
            correct: 0,
            tags: ['DOM', 'querySelector', '元素选择'],
            explanation: {
                correct: '返回单个元素vs元素列表是正确的。querySelector()返回第一个匹配元素，querySelectorAll()返回所有匹配元素。',
                wrong: [
                    '速度不同是错误的。性能差异不是主要区别。',
                    '支持的选择器不同是错误的。两者支持相同的选择器。',
                    '作用域不同是错误的。两者都在相同上下文中搜索。'
                ]
            }
        },
        {
            type: 'single',
            question: 'addEventListener()的第三个参数是什么？',
            options: [
                '选项对象',
                '回调函数',
                '事件类型',
                '元素对象'
            ],
            correct: 0,
            tags: ['DOM', 'addEventListener', '事件'],
            explanation: {
                correct: '选项对象是正确的。第三个参数是包含capture、passive、once等选项的对象。',
                wrong: [
                    '回调函数是错误的。回调函数是第二个参数。',
                    '事件类型是错误的。事件类型是第一个参数。',
                    '元素对象是错误的。元素对象调用方法。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何创建新元素？',
            options: [
                'document.createElement()',
                'new Element()',
                'Element.create()',
                'document.makeElement()'
            ],
            correct: 0,
            tags: ['DOM', 'createElement', '元素创建'],
            explanation: {
                correct: 'document.createElement()是正确的。使用document.createElement()创建新元素。',
                wrong: [
                    'new Element()是错误的。Element构造函数不能直接使用。',
                    'Element.create()是错误的。没有这个方法。',
                    'document.makeElement()是错误的。没有这个方法。'
                ]
            }
        },
        {
            type: 'single',
            question: '事件委托的原理是什么？',
            options: [
                '利用事件冒泡',
                '使用事件捕获',
                '直接绑定',
                '异步处理'
            ],
            correct: 0,
            tags: ['DOM', '事件委托', '事件冒泡'],
            explanation: {
                correct: '利用事件冒泡是正确的。事件委托利用事件冒泡机制，在父元素处理子元素事件。',
                wrong: [
                    '使用事件捕获是错误的。事件委托通常使用冒泡，不是捕获。',
                    '直接绑定是错误的。事件委托避免直接绑定。',
                    '异步处理是错误的。事件委托与异步无关。'
                ]
            }
        },
        {
            type: 'single',
            question: 'classList和className的区别是什么？',
            options: [
                '数组vs字符串',
                '速度不同',
                '兼容性不同',
                '功能相同'
            ],
            correct: 0,
            tags: ['DOM', 'classList', 'className'],
            explanation: {
                correct: '数组vs字符串是正确的。classList返回DOMTokenList（类似数组），className返回字符串。',
                wrong: [
                    '速度不同是错误的。主要区别是数据类型。',
                    '兼容性不同是错误的。classList是现代API。',
                    '功能相同是错误的。classList提供更多方法。'
                ]
            }
        },
        // Web API相关题目
        {
            type: 'single',
            question: 'fetch API返回什么？',
            options: ['Promise', 'Response对象', '数据', 'XMLHttpRequest'],
            correct: 0,
            tags: ['fetch', 'Web API', '网络请求'],
            explanation: {
                correct: 'Promise是正确的。fetch()返回Promise，resolve为Response对象。',
                wrong: [
                    'Response对象是错误的。fetch返回Promise，不是直接返回Response。',
                    '数据是错误的。需要调用方法获取数据。',
                    'XMLHttpRequest是错误的。fetch是新的API，不是XHR。'
                ]
            }
        },
        {
            type: 'single',
            question: 'localStorage和sessionStorage的区别是什么？',
            options: [
                '持久性不同',
                '容量不同',
                '速度不同',
                'API不同'
            ],
            correct: 0,
            tags: ['Web Storage', 'localStorage', 'sessionStorage'],
            explanation: {
                correct: '持久性不同是正确的。localStorage持久存储，sessionStorage会话结束时清除。',
                wrong: [
                    '容量不同是错误的。两者容量通常相同。',
                    '速度不同是错误的。性能相似。',
                    'API不同是错误的。两者API相同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Web Workers的作用是什么？',
            options: [
                '后台执行JavaScript',
                '渲染页面',
                '管理样式',
                '处理路由'
            ],
            correct: 0,
            tags: ['Web Workers', '多线程', 'Web API'],
            explanation: {
                correct: '后台执行JavaScript是正确的。Web Workers允许在后台线程执行JavaScript。',
                wrong: [
                    '渲染页面是错误的。渲染在主线程进行。',
                    '管理样式是错误的。CSS管理样式。',
                    '处理路由是错误的。路由由应用逻辑处理。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Service Worker的主要用途是什么？',
            options: [
                '网络拦截和缓存',
                'DOM操作',
                '样式计算',
                '事件处理'
            ],
            correct: 0,
            tags: ['Service Worker', 'PWA', '缓存'],
            explanation: {
                correct: '网络拦截和缓存是正确的。Service Worker主要用于拦截网络请求和管理缓存。',
                wrong: [
                    'DOM操作是错误的。Service Worker不能直接操作DOM。',
                    '样式计算是错误的。CSS负责样式计算。',
                    '事件处理是错误的。虽然处理事件，但主要用途是网络拦截。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Geolocation API用于什么？',
            options: [
                '获取地理位置',
                '地图显示',
                '路径规划',
                '地址解析'
            ],
            correct: 0,
            tags: ['Geolocation', 'Web API', '位置'],
            explanation: {
                correct: '获取地理位置是正确的。Geolocation API获取设备的地理位置。',
                wrong: [
                    '地图显示是错误的。地图显示需要地图库。',
                    '路径规划是错误的。路径规划需要地图服务。',
                    '地址解析是错误的。地址解析需要地理编码服务。'
                ]
            }
        },
        // 补充题目 - DOM操作进阶
        {
            type: 'single',
            question: 'querySelector和getElementById的区别是什么？',
            options: ['querySelector使用CSS选择器语法', 'getElementById更慢', '没有区别', 'querySelector只能选择class'],
            correct: 0,
            tags: ['DOM', '选择器'],
            explanation: {
                correct: 'querySelector使用CSS选择器语法是正确的。querySelector更灵活，支持任意CSS选择器。',
                wrong: [
                    'getElementById更慢是错误的。getElementById通常更快。',
                    '没有区别是错误的。语法和灵活性不同。',
                    'querySelector只能选择class是错误的。可以使用任意CSS选择器。'
                ]
            }
        },
        {
            type: 'single',
            question: 'DocumentFragment的用途是什么？',
            options: ['批量操作DOM减少重绘', '存储文档', '解析HTML', '创建模板'],
            correct: 0,
            tags: ['DocumentFragment', 'DOM性能'],
            explanation: {
                correct: '批量操作DOM减少重绘是正确的。在Fragment中构建DOM树，一次性插入文档。',
                wrong: [
                    '存储文档是错误的。Fragment是轻量级容器，不用于存储。',
                    '解析HTML是错误的。DOMParser解析HTML。',
                    '创建模板是错误的。template元素用于模板。'
                ]
            }
        },
        {
            type: 'single',
            question: 'MutationObserver用于什么？',
            options: ['监听DOM变化', '修改DOM', '创建DOM', '删除DOM'],
            correct: 0,
            tags: ['MutationObserver', 'DOM监听'],
            explanation: {
                correct: '监听DOM变化是正确的。MutationObserver异步监听DOM树的变化。',
                wrong: [
                    '修改DOM是错误的。DOM API修改DOM。',
                    '创建DOM是错误的。createElement创建DOM。',
                    '删除DOM是错误的。remove()删除DOM。'
                ]
            }
        },
        {
            type: 'single',
            question: 'insertAdjacentHTML()相比innerHTML的优势是什么？',
            options: ['不会破坏现有元素的事件监听器', '速度更快', '语法更简单', '支持更多格式'],
            correct: 0,
            tags: ['insertAdjacentHTML', 'DOM操作'],
            explanation: {
                correct: '不会破坏现有元素的事件监听器是正确的。innerHTML会重建所有子元素。',
                wrong: [
                    '速度更快是错误的。性能取决于具体场景。',
                    '语法更简单是错误的。innerHTML语法更简单。',
                    '支持更多格式是错误的。两者都只支持HTML字符串。'
                ]
            }
        },
        {
            type: 'single',
            question: 'dataset属性用于什么？',
            options: ['访问data-*自定义属性', '存储数据集', '创建数据库', '数据验证'],
            correct: 0,
            tags: ['dataset', 'data属性'],
            explanation: {
                correct: '访问data-*自定义属性是正确的。dataset提供对data-*属性的便捷访问。',
                wrong: [
                    '存储数据集是错误的。dataset只是访问HTML属性。',
                    '创建数据库是错误的。IndexedDB用于客户端数据库。',
                    '数据验证是错误的。表单验证API用于验证。'
                ]
            }
        },
        {
            type: 'single',
            question: 'classList和className的区别是什么？',
            options: ['classList提供add/remove/toggle方法', 'className更新', '没有区别', 'classList只读'],
            correct: 0,
            tags: ['classList', 'className'],
            explanation: {
                correct: 'classList提供add/remove/toggle方法是正确的。classList操作更方便。',
                wrong: [
                    'className更新是错误的。两者都可以修改类名。',
                    '没有区别是错误的。API和使用方式不同。',
                    'classList只读是错误的。classList可以修改。'
                ]
            }
        },
        // 补充题目 - Web API进阶
        {
            type: 'single',
            question: 'ResizeObserver用于什么？',
            options: ['监听元素尺寸变化', '调整元素尺寸', '监听窗口大小', '响应式布局'],
            correct: 0,
            tags: ['ResizeObserver', 'Web API'],
            explanation: {
                correct: '监听元素尺寸变化是正确的。ResizeObserver在元素尺寸改变时触发回调。',
                wrong: [
                    '调整元素尺寸是错误的。CSS或JavaScript调整尺寸。',
                    '监听窗口大小是错误的。resize事件监听窗口。',
                    '响应式布局是错误的。CSS媒体查询实现响应式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'IntersectionObserver最常用于什么场景？',
            options: ['懒加载图片', '拖拽功能', '动画效果', '表单验证'],
            correct: 0,
            tags: ['IntersectionObserver', '懒加载'],
            explanation: {
                correct: '懒加载图片是正确的。检测元素进入视口时加载图片。',
                wrong: [
                    '拖拽功能是错误的。Drag and Drop API实现拖拽。',
                    '动画效果是错误的。CSS动画或Web Animations API。',
                    '表单验证是错误的。表单验证API。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Web Worker的主要用途是什么？',
            options: ['在后台线程执行JavaScript', '创建服务端进程', '处理网络请求', '管理缓存'],
            correct: 0,
            tags: ['Web Worker', '多线程'],
            explanation: {
                correct: '在后台线程执行JavaScript是正确的。Web Worker在独立线程中运行，不阻塞主线程。',
                wrong: [
                    '创建服务端进程是错误的。Web Worker是客户端技术。',
                    '处理网络请求是错误的。fetch处理请求，Worker可以执行fetch。',
                    '管理缓存是错误的。Cache API管理缓存。'
                ]
            }
        },
        {
            type: 'single',
            question: 'postMessage()的用途是什么？',
            options: ['跨源通信', '发送HTTP请求', '存储消息', '加密消息'],
            correct: 0,
            tags: ['postMessage', '跨域通信'],
            explanation: {
                correct: '跨源通信是正确的。postMessage用于不同源的窗口或Worker之间安全通信。',
                wrong: [
                    '发送HTTP请求是错误的。fetch发送HTTP请求。',
                    '存储消息是错误的。Storage API存储数据。',
                    '加密消息是错误的。Web Crypto API加密数据。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Notification API需要什么才能使用？',
            options: ['用户授权', '服务器支持', 'HTTPS连接', '特定浏览器'],
            correct: 0,
            tags: ['Notification', '用户授权'],
            explanation: {
                correct: '用户授权是正确的。必须先获得用户许可才能显示通知。',
                wrong: [
                    '服务器支持是错误的。通知是客户端功能。',
                    'HTTPS连接是错误的。虽然推荐，但不是绝对必需。',
                    '特定浏览器是错误的。大多数现代浏览器都支持。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Clipboard API的writeText()方法用于什么？',
            options: ['复制文本到剪贴板', '读取剪贴板', '清空剪贴板', '监听剪贴板'],
            correct: 0,
            tags: ['Clipboard', 'Web API'],
            explanation: {
                correct: '复制文本到剪贴板是正确的。writeText()将文本写入系统剪贴板。',
                wrong: [
                    '读取剪贴板是错误的。readText()读取剪贴板。',
                    '清空剪贴板是错误的。没有专门的清空方法。',
                    '监听剪贴板是错误的。copy/paste事件监听剪贴板操作。'
                ]
            }
        },
        {
            type: 'single',
            question: 'History API的pushState()方法的作用是什么？',
            options: ['添加历史记录但不刷新页面', '刷新页面', '返回上一页', '清除历史'],
            correct: 0,
            tags: ['History API', 'SPA'],
            explanation: {
                correct: '添加历史记录但不刷新页面是正确的。pushState可以修改URL而不重新加载页面。',
                wrong: [
                    '刷新页面是错误的。location.reload()刷新页面。',
                    '返回上一页是错误的。history.back()返回上一页。',
                    '清除历史是错误的。没有清除历史的标准API。'
                ]
            }
        },
        {
            type: 'single',
            question: 'requestIdleCallback()的用途是什么？',
            options: ['在浏览器空闲时执行任务', '请求动画帧', '延迟执行', '取消请求'],
            correct: 0,
            tags: ['requestIdleCallback', '性能'],
            explanation: {
                correct: '在浏览器空闲时执行任务是正确的。利用浏览器空闲时间执行低优先级任务。',
                wrong: [
                    '请求动画帧是错误的。requestAnimationFrame请求动画帧。',
                    '延迟执行是错误的。setTimeout延迟执行。',
                    '取消请求是错误的。cancelIdleCallback取消任务。'
                ]
            }
        },
        // 补充题目 - ECMAScript 2025进阶
        {
            type: 'single',
            question: 'Promise.withResolvers()返回什么？',
            options: ['包含promise、resolve、reject的对象', 'Promise实例', '布尔值', '错误对象'],
            correct: 0,
            tags: ['Promise.withResolvers', 'ES2025'],
            explanation: {
                correct: '包含promise、resolve、reject的对象是正确的。方便在外部控制Promise状态。',
                wrong: [
                    'Promise实例是错误的。返回的对象包含Promise，不只是Promise。',
                    '布尔值是错误的。返回对象而非布尔值。',
                    '错误对象是错误的。返回的是工具对象。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Array.prototype.toSorted()和sort()的区别是什么？',
            options: ['toSorted返回新数组，sort修改原数组', '没有区别', 'sort返回新数组', 'toSorted更慢'],
            correct: 0,
            tags: ['toSorted', 'ES2023'],
            explanation: {
                correct: 'toSorted返回新数组，sort修改原数组是正确的。toSorted是sort的不可变版本。',
                wrong: [
                    '没有区别是错误的。可变性不同。',
                    'sort返回新数组是错误的。sort原地排序。',
                    'toSorted更慢是错误的。性能相近，主要区别是可变性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.groupBy()的作用是什么？',
            options: ['根据回调函数分组元素', '合并对象', '比较对象', '复制对象'],
            correct: 0,
            tags: ['Object.groupBy', 'ES2024'],
            explanation: {
                correct: '根据回调函数分组元素是正确的。将数组元素按条件分组到对象中。',
                wrong: [
                    '合并对象是错误的。Object.assign合并对象。',
                    '比较对象是错误的。Object.is比较对象。',
                    '复制对象是错误的。展开运算符或assign复制对象。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是DOM事件传播阶段？（多选）',
            options: ['捕获阶段', '目标阶段', '冒泡阶段', '初始化阶段', '销毁阶段'],
            correct: [0, 1, 2],
            tags: ['事件传播', 'DOM事件'],
            explanation: {
                correct: '捕获阶段、目标阶段、冒泡阶段是正确的。DOM事件传播的三个阶段。',
                wrong: [
                    '初始化阶段是错误的。不存在这个阶段。',
                    '销毁阶段是错误的。不存在这个阶段。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些方法可以阻止事件传播？（多选）',
            options: ['stopPropagation()', 'stopImmediatePropagation()', 'preventDefault()', 'return false', 'cancelBubble'],
            correct: [0, 1],
            tags: ['事件传播', '阻止冒泡'],
            explanation: {
                correct: 'stopPropagation()、stopImmediatePropagation()是正确的。这两个方法阻止事件传播。',
                wrong: [
                    'preventDefault()是错误的。阻止默认行为，不阻止传播。',
                    'return false是错误的。在jQuery中有效，原生事件不行。',
                    'cancelBubble是错误的。已废弃，应使用stopPropagation。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是Web Storage API？（多选）',
            options: ['localStorage', 'sessionStorage', 'indexedDB', 'cookies', 'cacheStorage'],
            correct: [0, 1],
            tags: ['Web Storage', 'API'],
            explanation: {
                correct: 'localStorage、sessionStorage是正确的。这两个是Web Storage API的一部分。',
                wrong: [
                    'indexedDB是错误的。IndexedDB是独立的数据库API。',
                    'cookies是错误的。Cookies是更早的存储机制。',
                    'cacheStorage是错误的。Cache Storage是Service Worker相关API。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是ES2023新增的数组方法？（多选）',
            options: ['toSorted()', 'toReversed()', 'toSpliced()', 'with()', 'findLast()'],
            correct: [0, 1, 2, 3, 4],
            tags: ['ES2023', '数组方法'],
            explanation: {
                correct: 'toSorted()、toReversed()、toSpliced()、with()、findLast()都是正确的。这些都是ES2023新增的方法。',
                wrong: []
            }
        },
        {
            type: 'judge',
            question: 'event.target和event.currentTarget总是相同的。',
            answer: false,
            tags: ['事件', 'target'],
            explanation: {
                correct: '这个判断是错误的。target是触发事件的元素，currentTarget是绑定事件处理器的元素。',
                wrong: '这个判断是错误的。在事件冒泡或捕获时，两者通常不同。'
            }
        },
        {
            type: 'judge',
            question: 'localStorage的数据在浏览器关闭后会被清除。',
            answer: false,
            tags: ['localStorage', '存储'],
            explanation: {
                correct: '这个判断是错误的。localStorage数据持久存储，除非主动清除。sessionStorage才在会话结束时清除。',
                wrong: '这个判断是错误的。localStorage没有过期时间，数据会一直保存。'
            }
        },
        {
            type: 'judge',
            question: 'fetch请求默认不发送cookies。',
            answer: true,
            tags: ['fetch', 'cookies'],
            explanation: {
                correct: '这个判断是正确的。默认credentials为same-origin，跨域请求需要设置credentials: include。',
                wrong: '这个判断是正确的。需要显式设置credentials才能发送cookies。'
            }
        },
        {
            type: 'judge',
            question: 'Web Worker可以直接操作DOM。',
            answer: false,
            tags: ['Web Worker', 'DOM'],
            explanation: {
                correct: '这个判断是错误的。Web Worker运行在独立线程，无法访问DOM。需要通过postMessage与主线程通信。',
                wrong: '这个判断是错误的。这是Web Worker的主要限制之一。'
            }
        },
        {
            type: 'judge',
            question: 'Service Worker可以在离线状态下工作。',
            answer: true,
            tags: ['Service Worker', '离线'],
            explanation: {
                correct: '这个判断是正确的。Service Worker可以拦截请求并返回缓存内容，实现离线功能。',
                wrong: '这个判断是正确的。这是PWA实现离线功能的基础。'
            }
        },
        {
            type: 'single',
            question: 'getBoundingClientRect()返回什么？',
            options: ['元素相对于视口的位置和尺寸', '元素相对于文档的位置', '元素的样式', '元素的子元素'],
            correct: 0,
            tags: ['getBoundingClientRect', 'DOM'],
            explanation: {
                correct: '元素相对于视口的位置和尺寸是正确的。返回包含top、left、width、height等属性的DOMRect。',
                wrong: [
                    '元素相对于文档的位置是错误的。返回的是相对于视口的位置。',
                    '元素的样式是错误的。getComputedStyle获取样式。',
                    '元素的子元素是错误的。children获取子元素。'
                ]
            }
        },
        {
            type: 'single',
            question: 'structuredClone()的作用是什么？',
            options: ['深拷贝对象', '浅拷贝对象', '克隆DOM节点', '复制函数'],
            correct: 0,
            tags: ['structuredClone', '深拷贝'],
            explanation: {
                correct: '深拷贝对象是正确的。structuredClone可以深拷贝大多数JavaScript对象。',
                wrong: [
                    '浅拷贝对象是错误的。展开运算符做浅拷贝，structuredClone做深拷贝。',
                    '克隆DOM节点是错误的。cloneNode克隆DOM节点。',
                    '复制函数是错误的。structuredClone不能复制函数。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Intl对象的用途是什么？',
            options: ['国际化格式化', '内部方法', '拦截器', '类型转换'],
            correct: 0,
            tags: ['Intl', '国际化'],
            explanation: {
                correct: '国际化格式化是正确的。Intl提供日期、数字、货币等的国际化格式化功能。',
                wrong: [
                    '内部方法是错误的。Intl是国际化API命名空间。',
                    '拦截器是错误的。Proxy提供拦截功能。',
                    '类型转换是错误的。类型转换由各类型方法处理。'
                ]
            }
        },
        {
            type: 'single',
            question: 'PerformanceObserver用于什么？',
            options: ['监控性能指标', '提升性能', '优化代码', '压缩资源'],
            correct: 0,
            tags: ['PerformanceObserver', '性能监控'],
            explanation: {
                correct: '监控性能指标是正确的。PerformanceObserver异步接收性能条目通知。',
                wrong: [
                    '提升性能是错误的。它只是监控工具，不直接提升性能。',
                    '优化代码是错误的。优化需要开发者手动进行。',
                    '压缩资源是错误的。构建工具压缩资源。'
                ]
            }
        },
        {
            type: 'single',
            question: 'IntersectionObserver的主要用途是什么？',
            options: ['监测元素与视口的交叉状态', '监测DOM变化', '监测性能', '监测网络状态'],
            correct: 0,
            tags: ['IntersectionObserver', 'DOM', 'Web API'],
            explanation: {
                correct: '监测元素与视口的交叉状态是正确的。常用于懒加载、无限滚动等场景。',
                wrong: [
                    '监测DOM变化是错误的。MutationObserver监测DOM变化。',
                    '监测性能是错误的。PerformanceObserver监测性能。',
                    '监测网络状态是错误的。navigator.onLine监测网络状态。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ResizeObserver用于什么？',
            options: ['监测元素尺寸变化', '调整元素大小', '响应式布局', '缩放页面'],
            correct: 0,
            tags: ['ResizeObserver', 'Web API'],
            explanation: {
                correct: '监测元素尺寸变化是正确的。当元素的内容区或边框盒尺寸改变时触发回调。',
                wrong: [
                    '调整元素大小是错误的。CSS或JavaScript操作调整大小。',
                    '响应式布局是错误的。媒体查询实现响应式布局。',
                    '缩放页面是错误的。浏览器缩放功能缩放页面。'
                ]
            }
        },
        {
            type: 'single',
            question: 'requestAnimationFrame的作用是什么？',
            options: ['在下次重绘前执行动画回调', '立即执行动画', '暂停动画', '取消动画'],
            correct: 0,
            tags: ['requestAnimationFrame', '动画', 'Web API'],
            explanation: {
                correct: '在下次重绘前执行动画回调是正确的。浏览器会在重绘前调用指定的回调函数，通常每秒60次。',
                wrong: [
                    '立即执行动画是错误的。它是在下次重绘前执行。',
                    '暂停动画是错误的。需要停止调用requestAnimationFrame来暂停。',
                    '取消动画是错误的。cancelAnimationFrame用于取消。'
                ]
            }
        },
        {
            type: 'single',
            question: 'localStorage和sessionStorage的主要区别是什么？',
            options: ['数据持久化时间不同', '存储容量不同', 'API不同', '安全性不同'],
            correct: 0,
            tags: ['localStorage', 'sessionStorage', 'Web Storage'],
            explanation: {
                correct: '数据持久化时间不同是正确的。localStorage数据永久保存，sessionStorage数据在会话结束时清除。',
                wrong: [
                    '存储容量不同是错误的。两者容量限制相同，通常为5MB。',
                    'API不同是错误的。两者API完全相同。',
                    '安全性不同是错误的。两者安全性相同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CustomEvent的作用是什么？',
            options: ['创建自定义事件', '修改原生事件', '阻止事件冒泡', '委托事件处理'],
            correct: 0,
            tags: ['CustomEvent', '事件', 'DOM'],
            explanation: {
                correct: '创建自定义事件是正确的。CustomEvent允许创建带有自定义数据的事件。',
                wrong: [
                    '修改原生事件是错误的。原生事件不能被修改。',
                    '阻止事件冒泡是错误的。stopPropagation阻止冒泡。',
                    '委托事件处理是错误的。事件委托是一种编程模式。'
                ]
            }
        }
    ],
    
    // 第六阶段：性能与架构设计 (50题)
    stage6: [
        // 性能优化相关题目
        {
            type: 'single',
            question: '什么是防抖（debounce）？',
            options: [
                '延迟执行，重置计时器',
                '限制执行频率',
                '批量处理',
                '缓存结果'
            ],
            correct: 0,
            tags: ['性能优化', '防抖', '函数'],
            explanation: {
                correct: '延迟执行，重置计时器是正确的。防抖延迟执行函数，如果在延迟期间再次调用，重置计时器。',
                wrong: [
                    '限制执行频率是错误的。这是节流（throttle）的功能。',
                    '批量处理是错误的。批量处理是另一个概念。',
                    '缓存结果是错误的。缓存是memoization的功能。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是节流（throttle）？',
            options: [
                '限制执行频率',
                '延迟执行',
                '合并执行',
                '异步执行'
            ],
            correct: 0,
            tags: ['性能优化', '节流', '函数'],
            explanation: {
                correct: '限制执行频率是正确的。节流限制函数在一定时间内只能执行一次。',
                wrong: [
                    '延迟执行是错误的。这是防抖的功能。',
                    '合并执行是错误的。合并执行是批处理的功能。',
                    '异步执行是错误的。节流可以是同步的。'
                ]
            }
        },
        {
            type: 'single',
            question: '虚拟DOM的优势是什么？',
            options: [
                '减少DOM操作',
                '提高渲染速度',
                '减少内存使用',
                '简化代码'
            ],
            correct: 0,
            tags: ['虚拟DOM', '性能优化', 'React'],
            explanation: {
                correct: '减少DOM操作是正确的。虚拟DOM通过diff算法减少实际DOM操作。',
                wrong: [
                    '提高渲染速度是错误的。虚拟DOM本身不提高速度，减少DOM操作才提高速度。',
                    '减少内存使用是错误的。虚拟DOM会增加内存使用。',
                    '简化代码是错误的。虚拟DOM增加了复杂性。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是关键渲染路径？',
            options: [
                '渲染页面必需的步骤',
                '最长的渲染路径',
                '主要内容的渲染',
                '首次渲染路径'
            ],
            correct: 0,
            tags: ['渲染性能', '关键渲染路径'],
            explanation: {
                correct: '渲染页面必需的步骤是正确的。关键渲染路径是浏览器渲染页面必需的步骤序列。',
                wrong: [
                    '最长的渲染路径是错误的。不是指最长，而是指关键步骤。',
                    '主要内容的渲染是错误的。包括所有可见内容的渲染。',
                    '首次渲染路径是错误的。包括所有渲染，不只是首次。'
                ]
            }
        },
        {
            type: 'single',
            question: '代码分割的作用是什么？',
            options: [
                '按需加载代码',
                '减少代码体积',
                '提高执行速度',
                '优化编译'
            ],
            correct: 0,
            tags: ['代码分割', '性能优化', '打包'],
            explanation: {
                correct: '按需加载代码是正确的。代码分割允许按需加载代码块，减少初始加载时间。',
                wrong: [
                    '减少代码体积是错误的。代码分割不减少总体积，只是分散加载。',
                    '提高执行速度是错误的。代码分割主要优化加载时间。',
                    '优化编译是错误的。代码分割是运行时优化。'
                ]
            }
        },
        // JavaScript引擎相关题目
        {
            type: 'single',
            question: 'V8引擎的即时编译（JIT）是什么？',
            options: [
                '运行时编译优化',
                '提前编译',
                '解释执行',
                '字节码执行'
            ],
            correct: 0,
            tags: ['V8引擎', 'JIT', '编译原理'],
            explanation: {
                correct: '运行时编译优化是正确的。JIT在运行时编译热点代码为机器码。',
                wrong: [
                    '提前编译是错误的。AOT是提前编译。',
                    '解释执行是错误的。JIT编译执行，不是解释。',
                    '字节码执行是错误的。JIT编译为机器码，不是字节码。'
                ]
            }
        },
        {
            type: 'single',
            question: '调用栈的作用是什么？',
            options: [
                '跟踪函数调用',
                '存储变量',
                '管理内存',
                '优化执行'
            ],
            correct: 0,
            tags: ['调用栈', '执行上下文'],
            explanation: {
                correct: '跟踪函数调用是正确的。调用栈跟踪函数的调用关系和执行位置。',
                wrong: [
                    '存储变量是错误的。变量存储在作用域中。',
                    '管理内存是错误的。内存由垃圾回收器管理。',
                    '优化执行是错误的。调用栈不优化执行。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是内存泄漏？',
            options: [
                '无法回收的内存',
                '内存不足',
                '内存溢出',
                '内存错误'
            ],
            correct: 0,
            tags: ['内存管理', '内存泄漏'],
            explanation: {
                correct: '无法回收的内存是正确的。内存泄漏是指不再使用的内存无法被垃圾回收器回收。',
                wrong: [
                    '内存不足是错误的。内存不足是结果，不是定义。',
                    '内存溢出是错误的。内存溢出是使用超出可用内存。',
                    '内存错误是错误的。内存错误是更广泛的概念。'
                ]
            }
        },
        {
            type: 'single',
            question: '垃圾回收的标记清除算法是什么？',
            options: [
                '标记活跃对象，清除其他',
                '定期清理内存',
                '压缩内存',
                '引用计数'
            ],
            correct: 0,
            tags: ['垃圾回收', 'GC算法'],
            explanation: {
                correct: '标记活跃对象，清除其他是正确的。标记清除算法标记所有活跃对象，清除未标记的。',
                wrong: [
                    '定期清理内存是错误的。这是描述，不是算法原理。',
                    '压缩内存是错误的。压缩是标记整理算法。',
                    '引用计数是错误的。引用计数是另一种算法。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是作用域链？',
            options: [
                '变量查找机制',
                '函数调用链',
                '原型链',
                '继承链'
            ],
            correct: 0,
            tags: ['作用域链', '作用域'],
            explanation: {
                correct: '变量查找机制是正确的。作用域链是查找变量的机制，从当前作用域向上查找。',
                wrong: [
                    '函数调用链是错误的。这是调用栈的概念。',
                    '原型链是错误的。原型链用于查找对象属性。',
                    '继承链是错误的。继承链是类之间的关系。'
                ]
            }
        },
        // 设计模式相关题目
        {
            type: 'single',
            question: '单例模式的特点是什么？',
            options: [
                '只有一个实例',
                '可以继承',
                '可以多次创建',
                '线程安全'
            ],
            correct: 0,
            tags: ['设计模式', '单例模式'],
            explanation: {
                correct: '只有一个实例是正确的。单例模式确保类只有一个实例。',
                wrong: [
                    '可以继承是错误的。单例通常不能继承。',
                    '可以多次创建是错误的。单例限制创建。',
                    '线程安全是错误的。线程安全需要额外实现。'
                ]
            }
        },
        {
            type: 'single',
            question: '观察者模式的作用是什么？',
            options: [
                '一对多依赖关系',
                '创建对象',
                '封装变化',
                '控制访问'
            ],
            correct: 0,
            tags: ['设计模式', '观察者模式'],
            explanation: {
                correct: '一对多依赖关系是正确的。观察者模式定义对象间的一对多依赖关系。',
                wrong: [
                    '创建对象是错误的。工厂模式创建对象。',
                    '封装变化是错误的。策略模式封装变化。',
                    '控制访问是错误的。代理模式控制访问。'
                ]
            }
        },
        {
            type: 'single',
            question: '工厂模式的优点是什么？',
            options: [
                '封装对象创建',
                '提高性能',
                '减少内存',
                '简化继承'
            ],
            correct: 0,
            tags: ['设计模式', '工厂模式'],
            explanation: {
                correct: '封装对象创建是正确的。工厂模式封装对象的创建逻辑。',
                wrong: [
                    '提高性能是错误的。工厂模式可能略微降低性能。',
                    '减少内存是错误的。内存使用相似。',
                    '简化继承是错误的。工厂模式与继承无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '策略模式定义什么？',
            options: [
                '算法族',
                '对象结构',
                '创建流程',
                '访问方式'
            ],
            correct: 0,
            tags: ['设计模式', '策略模式'],
            explanation: {
                correct: '算法族是正确的。策略模式定义算法族，使它们可以互相替换。',
                wrong: [
                    '对象结构是错误的。组合模式定义对象结构。',
                    '创建流程是错误的。建造者模式定义创建流程。',
                    '访问方式是错误的。访问者模式定义访问方式。'
                ]
            }
        },
        {
            type: 'single',
            question: '模块模式的特点是什么？',
            options: [
                '封装私有变量',
                '全局变量',
                '继承机制',
                '多态性'
            ],
            correct: 0,
            tags: ['设计模式', '模块模式'],
            explanation: {
                correct: '封装私有变量是正确的。模块模式使用闭包封装私有变量和方法。',
                wrong: [
                    '全局变量是错误的。模块模式避免全局变量。',
                    '继承机制是错误的。模块模式不涉及继承。',
                    '多态性是错误的。模块模式不涉及多态。'
                ]
            }
        },
        // 安全编程相关题目
        {
            type: 'single',
            question: 'XSS攻击的全称是什么？',
            options: [
                '跨站脚本攻击',
                '跨站请求伪造',
                'SQL注入',
                'CSRF攻击'
            ],
            correct: 0,
            tags: ['安全', 'XSS', '前端安全'],
            explanation: {
                correct: '跨站脚本攻击是正确的。XSS是Cross-Site Scripting的缩写。',
                wrong: [
                    '跨站请求伪造是错误的。这是CSRF。',
                    'SQL注入是错误的。这是服务器端攻击。',
                    'CSRF攻击是错误的。CSRF是跨站请求伪造。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何防止XSS攻击？',
            options: [
                '输入输出编码',
                '使用HTTPS',
                '验证用户身份',
                '限制请求频率'
            ],
            correct: 0,
            tags: ['安全', 'XSS防护'],
            explanation: {
                correct: '输入输出编码是正确的。对用户输入和输出进行编码可以防止XSS。',
                wrong: [
                    '使用HTTPS是错误的。HTTPS防止中间人攻击，不是XSS。',
                    '验证用户身份是错误的。身份验证防止未授权访问。',
                    '限制请求频率是错误的。频率限制防止DDoS。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CSP是什么？',
            options: [
                '内容安全策略',
                '跨域策略',
                '加密策略',
                '缓存策略'
            ],
            correct: 0,
            tags: ['安全', 'CSP', '内容安全策略'],
            explanation: {
                correct: '内容安全策略是正确的。CSP是Content Security Policy的缩写。',
                wrong: [
                    '跨域策略是错误的。跨域由CORS控制。',
                    '加密策略是错误的。加密策略涉及HTTPS。',
                    '缓存策略是错误的。缓存策略由Cache-Control控制。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CSRF攻击的特点是什么？',
            options: [
                '伪造用户请求',
                '注入脚本',
                '窃取数据',
                '拒绝服务'
            ],
            correct: 0,
            tags: ['安全', 'CSRF'],
            explanation: {
                correct: '伪造用户请求是正确的。CSRF攻击伪造用户请求执行恶意操作。',
                wrong: [
                    '注入脚本是错误的。这是XSS攻击。',
                    '窃取数据是错误的。CSRF执行操作，不是窃取数据。',
                    '拒绝服务是错误的。这是DDoS攻击。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Same-Origin Policy的作用是什么？',
            options: [
                '限制跨域访问',
                '加密通信',
                '验证身份',
                '控制缓存'
            ],
            correct: 0,
            tags: ['安全', '同源策略'],
            explanation: {
                correct: '限制跨域访问是正确的。同源策略限制不同源的文档交互。',
                wrong: [
                    '加密通信是错误的。HTTPS负责加密通信。',
                    '验证身份是错误的。身份验证由认证系统负责。',
                    '控制缓存是错误的。缓存由缓存策略控制。'
                ]
            }
        },
        // 补充题目 - 性能优化进阶
        {
            type: 'single',
            question: '什么是虚拟滚动（Virtual Scrolling）？',
            options: ['只渲染可见区域的元素', '使用虚拟DOM', '滚动动画效果', '无限滚动'],
            correct: 0,
            tags: ['虚拟滚动', '性能优化'],
            explanation: {
                correct: '只渲染可见区域的元素是正确的。虚拟滚动通过只渲染视口内的元素来优化长列表性能。',
                wrong: [
                    '使用虚拟DOM是错误的。虚拟DOM是React等框架的概念。',
                    '滚动动画效果是错误的。这是滚动动画，不是虚拟滚动。',
                    '无限滚动是错误的。无限滚动是加载更多内容的模式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Tree Shaking的作用是什么？',
            options: ['移除未使用的代码', '压缩代码', '混淆代码', '分割代码'],
            correct: 0,
            tags: ['Tree Shaking', '构建优化'],
            explanation: {
                correct: '移除未使用的代码是正确的。Tree Shaking在构建时删除未被引用的导出。',
                wrong: [
                    '压缩代码是错误的。Minification压缩代码。',
                    '混淆代码是错误的。Obfuscation混淆代码。',
                    '分割代码是错误的。Code Splitting分割代码。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Code Splitting的主要目的是什么？',
            options: ['减少初始加载时间', '提高代码质量', '增加代码安全性', '简化代码结构'],
            correct: 0,
            tags: ['Code Splitting', '性能优化'],
            explanation: {
                correct: '减少初始加载时间是正确的。将代码分割为按需加载的块，减少初始包大小。',
                wrong: [
                    '提高代码质量是错误的。代码质量需要其他手段保证。',
                    '增加代码安全性是错误的。Code Splitting与安全性无关。',
                    '简化代码结构是错误的。这不是主要目的。'
                ]
            }
        },
        {
            type: 'single',
            question: 'requestAnimationFrame相比setTimeout的优势是什么？',
            options: ['与浏览器刷新率同步', '更精确的时间控制', '可以取消', '支持回调函数'],
            correct: 0,
            tags: ['requestAnimationFrame', '动画优化'],
            explanation: {
                correct: '与浏览器刷新率同步是正确的。RAF在浏览器下一次重绘前执行，保证动画流畅。',
                wrong: [
                    '更精确的时间控制是错误的。setTimeout可以指定精确时间。',
                    '可以取消是错误的。两者都可以取消。',
                    '支持回调函数是错误的。两者都支持回调。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Web Vitals中的LCP指的是什么？',
            options: ['Largest Contentful Paint', 'Last Content Painted', 'Layout Content Performance', 'Loading Content Progress'],
            correct: 0,
            tags: ['Web Vitals', 'LCP'],
            explanation: {
                correct: 'Largest Contentful Paint是正确的。LCP测量最大内容元素的渲染时间。',
                wrong: [
                    'Last Content Painted是错误的。名称不正确。',
                    'Layout Content Performance是错误的。名称不正确。',
                    'Loading Content Progress是错误的。名称不正确。'
                ]
            }
        },
        // 补充题目 - 设计模式进阶
        {
            type: 'single',
            question: '单例模式的特点是什么？',
            options: ['确保类只有一个实例', '创建多个实例', '继承多个类', '组合多个对象'],
            correct: 0,
            tags: ['单例模式', '设计模式'],
            explanation: {
                correct: '确保类只有一个实例是正确的。单例模式保证全局只存在一个实例。',
                wrong: [
                    '创建多个实例是错误的。单例恰恰限制只能有一个实例。',
                    '继承多个类是错误的。这与单例模式无关。',
                    '组合多个对象是错误的。这是组合模式的特点。'
                ]
            }
        },
        {
            type: 'single',
            question: '观察者模式和发布订阅模式的区别是什么？',
            options: ['发布订阅有中间调度中心', '没有区别', '观察者模式更复杂', '发布订阅是同步的'],
            correct: 0,
            tags: ['观察者模式', '发布订阅'],
            explanation: {
                correct: '发布订阅有中间调度中心是正确的。发布订阅通过事件中心解耦，观察者直接通知。',
                wrong: [
                    '没有区别是错误的。两者有本质区别。',
                    '观察者模式更复杂是错误的。发布订阅通常更复杂。',
                    '发布订阅是同步的是错误的。两者都可以同步或异步。'
                ]
            }
        },
        {
            type: 'single',
            question: '工厂模式的主要用途是什么？',
            options: ['创建对象而不暴露创建逻辑', '销毁对象', '修改对象', '复制对象'],
            correct: 0,
            tags: ['工厂模式', '设计模式'],
            explanation: {
                correct: '创建对象而不暴露创建逻辑是正确的。工厂模式封装对象创建过程。',
                wrong: [
                    '销毁对象是错误的。工厂模式负责创建，不负责销毁。',
                    '修改对象是错误的。这不是工厂模式的用途。',
                    '复制对象是错误的。原型模式用于复制对象。'
                ]
            }
        },
        {
            type: 'single',
            question: '策略模式解决什么问题？',
            options: ['算法族的封装和切换', '对象创建', '对象组合', '对象代理'],
            correct: 0,
            tags: ['策略模式', '设计模式'],
            explanation: {
                correct: '算法族的封装和切换是正确的。策略模式将算法封装成独立的类，可以互相替换。',
                wrong: [
                    '对象创建是错误的。工厂模式解决对象创建问题。',
                    '对象组合是错误的。组合模式解决对象组合问题。',
                    '对象代理是错误的。代理模式解决对象代理问题。'
                ]
            }
        },
        {
            type: 'single',
            question: '装饰器模式的作用是什么？',
            options: ['动态添加功能而不修改原类', '创建新类', '删除功能', '合并类'],
            correct: 0,
            tags: ['装饰器模式', '设计模式'],
            explanation: {
                correct: '动态添加功能而不修改原类是正确的。装饰器包装原对象，增强其功能。',
                wrong: [
                    '创建新类是错误的。装饰器不创建新类，而是包装现有对象。',
                    '删除功能是错误的。装饰器用于添加功能。',
                    '合并类是错误的。这不是装饰器的作用。'
                ]
            }
        },
        // 补充题目 - 安全编程进阶
        {
            type: 'single',
            question: 'Content Security Policy(CSP)的作用是什么？',
            options: ['限制资源加载来源', '加密内容', '验证用户', '缓存内容'],
            correct: 0,
            tags: ['CSP', '安全'],
            explanation: {
                correct: '限制资源加载来源是正确的。CSP通过HTTP头限制脚本、样式等资源的来源。',
                wrong: [
                    '加密内容是错误的。HTTPS负责加密。',
                    '验证用户是错误的。身份验证系统验证用户。',
                    '缓存内容是错误的。缓存策略控制缓存。'
                ]
            }
        },
        {
            type: 'single',
            question: 'JWT Token通常存储在哪里最安全？',
            options: ['HttpOnly Cookie', 'localStorage', 'sessionStorage', 'URL参数'],
            correct: 0,
            tags: ['JWT', '安全存储'],
            explanation: {
                correct: 'HttpOnly Cookie是正确的。HttpOnly Cookie无法被JavaScript访问，防止XSS窃取。',
                wrong: [
                    'localStorage是错误的。容易被XSS攻击窃取。',
                    'sessionStorage是错误的。同样容易被XSS攻击窃取。',
                    'URL参数是错误的。URL参数会被记录在日志和历史中。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CORS预检请求使用什么HTTP方法？',
            options: ['OPTIONS', 'GET', 'POST', 'HEAD'],
            correct: 0,
            tags: ['CORS', '预检请求'],
            explanation: {
                correct: 'OPTIONS是正确的。预检请求使用OPTIONS方法询问服务器是否允许实际请求。',
                wrong: [
                    'GET是错误的。GET用于获取资源。',
                    'POST是错误的。POST用于提交数据。',
                    'HEAD是错误的。HEAD用于获取头信息。'
                ]
            }
        },
        {
            type: 'single',
            question: 'DOMPurify库的作用是什么？',
            options: ['清理HTML防止XSS', '加密DOM', '压缩DOM', '缓存DOM'],
            correct: 0,
            tags: ['DOMPurify', 'XSS防护'],
            explanation: {
                correct: '清理HTML防止XSS是正确的。DOMPurify过滤危险的HTML标签和属性。',
                wrong: [
                    '加密DOM是错误的。DOMPurify不做加密。',
                    '压缩DOM是错误的。DOMPurify不做压缩。',
                    '缓存DOM是错误的。DOMPurify不做缓存。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Subresource Integrity(SRI)的作用是什么？',
            options: ['验证外部资源完整性', '加密资源', '压缩资源', '缓存资源'],
            correct: 0,
            tags: ['SRI', '资源完整性'],
            explanation: {
                correct: '验证外部资源完整性是正确的。SRI通过hash值确保CDN资源未被篡改。',
                wrong: [
                    '加密资源是错误的。SRI只验证不加密。',
                    '压缩资源是错误的。构建工具压缩资源。',
                    '缓存资源是错误的。缓存策略控制缓存。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是常见的性能优化手段？（多选）',
            options: ['懒加载', '代码分割', '缓存', '防抖节流', '增加DOM操作'],
            correct: [0, 1, 2, 3],
            tags: ['性能优化', '最佳实践'],
            explanation: {
                correct: '懒加载、代码分割、缓存、防抖节流是正确的。这些都是常见的性能优化手段。',
                wrong: [
                    '增加DOM操作是错误的。应该减少DOM操作来优化性能。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是创建型设计模式？（多选）',
            options: ['单例模式', '工厂模式', '建造者模式', '观察者模式', '策略模式'],
            correct: [0, 1, 2],
            tags: ['设计模式', '创建型'],
            explanation: {
                correct: '单例模式、工厂模式、建造者模式是正确的。这些都是创建型设计模式。',
                wrong: [
                    '观察者模式是错误的。观察者模式是行为型模式。',
                    '策略模式是错误的。策略模式是行为型模式。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些HTTP头与安全相关？（多选）',
            options: ['Content-Security-Policy', 'X-XSS-Protection', 'Strict-Transport-Security', 'Content-Type', 'X-Frame-Options'],
            correct: [0, 1, 2, 4],
            tags: ['HTTP安全头', '安全'],
            explanation: {
                correct: 'Content-Security-Policy、X-XSS-Protection、Strict-Transport-Security、X-Frame-Options是正确的。',
                wrong: [
                    'Content-Type是错误的。Content-Type主要用于指定内容类型，不是安全头。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是MVC架构的组成部分？（多选）',
            options: ['Model', 'View', 'Controller', 'Router', 'Service'],
            correct: [0, 1, 2],
            tags: ['MVC', '架构'],
            explanation: {
                correct: 'Model、View、Controller是正确的。MVC由这三部分组成。',
                wrong: [
                    'Router是错误的。Router是可选的附加组件。',
                    'Service是错误的。Service层是其他架构模式的组件。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'V8引擎使用JIT编译来优化JavaScript执行。',
            answer: true,
            tags: ['V8', 'JIT编译'],
            explanation: {
                correct: '这个判断是正确的。V8使用即时编译技术将热点代码编译为机器码提升性能。',
                wrong: '这个判断是正确的。JIT编译是现代JavaScript引擎的核心优化技术。'
            }
        },
        {
            type: 'judge',
            question: '使用eval()是安全的做法。',
            answer: false,
            tags: ['eval', '安全'],
            explanation: {
                correct: '这个判断是错误的。eval()可能执行恶意代码，应该避免使用。',
                wrong: '这个判断是错误的。eval()有安全风险和性能问题，应使用替代方案。'
            }
        },
        {
            type: 'judge',
            question: '闭包会导致内存泄漏。',
            answer: false,
            tags: ['闭包', '内存'],
            explanation: {
                correct: '这个判断是错误的。闭包本身不导致内存泄漏，不当使用（如循环引用）才会。',
                wrong: '这个判断是错误的。合理使用闭包不会有问题，问题在于滥用。'
            }
        },
        {
            type: 'judge',
            question: 'HTTPS可以完全防止XSS攻击。',
            answer: false,
            tags: ['HTTPS', 'XSS'],
            explanation: {
                correct: '这个判断是错误的。HTTPS加密传输，但不能防止服务器返回恶意脚本。',
                wrong: '这个判断是错误的。XSS防护需要输入验证、输出编码等手段。'
            }
        },
        {
            type: 'judge',
            question: 'Web Components是浏览器原生支持的组件化方案。',
            answer: true,
            tags: ['Web Components', '组件化'],
            explanation: {
                correct: '这个判断是正确的。Web Components包括Custom Elements、Shadow DOM、HTML Templates，是原生标准。',
                wrong: '这个判断是正确的。不需要框架即可使用Web Components。'
            }
        },
        {
            type: 'single',
            question: '什么是内存泄漏？',
            options: ['不再需要的内存未被释放', '内存不足', '内存溢出', '内存损坏'],
            correct: 0,
            tags: ['内存泄漏', '性能'],
            explanation: {
                correct: '不再需要的内存未被释放是正确的。内存泄漏是指程序不再使用的内存没有被垃圾回收。',
                wrong: [
                    '内存不足是错误的。内存不足是资源问题，不是泄漏。',
                    '内存溢出是错误的。内存溢出是超出分配范围。',
                    '内存损坏是错误的。内存损坏是硬件或系统问题。'
                ]
            }
        },
        {
            type: 'single',
            question: 'WeakMap和Map的区别是什么？',
            options: ['WeakMap的键是弱引用', 'WeakMap更快', 'WeakMap支持迭代', 'WeakMap可以存储任意类型的键'],
            correct: 0,
            tags: ['WeakMap', '内存管理'],
            explanation: {
                correct: 'WeakMap的键是弱引用是正确的。键不被其他地方引用时可以被垃圾回收。',
                wrong: [
                    'WeakMap更快是错误的。性能差异不大。',
                    'WeakMap支持迭代是错误的。WeakMap不可迭代。',
                    'WeakMap可以存储任意类型的键是错误的。WeakMap的键必须是对象。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Lighthouse是什么工具？',
            options: ['网页性能审计工具', '代码编辑器', '版本控制工具', '测试框架'],
            correct: 0,
            tags: ['Lighthouse', '性能审计'],
            explanation: {
                correct: '网页性能审计工具是正确的。Lighthouse审计性能、可访问性、SEO等多个方面。',
                wrong: [
                    '代码编辑器是错误的。VS Code是代码编辑器。',
                    '版本控制工具是错误的。Git是版本控制工具。',
                    '测试框架是错误的。Jest、Mocha是测试框架。'
                ]
            }
        },
        {
            type: 'single',
            question: 'SOLID原则中的S代表什么？',
            options: ['单一职责原则', '开放封闭原则', '里氏替换原则', '接口隔离原则'],
            correct: 0,
            tags: ['SOLID', '设计原则'],
            explanation: {
                correct: '单一职责原则是正确的。S代表Single Responsibility Principle。',
                wrong: [
                    '开放封闭原则是错误的。O代表Open/Closed Principle。',
                    '里氏替换原则是错误的。L代表Liskov Substitution Principle。',
                    '接口隔离原则是错误的。I代表Interface Segregation Principle。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是观察者模式？',
            options: ['对象间一对多依赖关系，状态变化时通知观察者', '一个对象观察另一个对象', '监控程序运行', '调试模式'],
            correct: 0,
            tags: ['设计模式', '观察者模式'],
            explanation: {
                correct: '对象间一对多依赖关系，状态变化时通知观察者是正确的。被观察对象维护观察者列表，状态改变时通知所有观察者。',
                wrong: [
                    '一个对象观察另一个对象是错误的。观察者模式是一对多关系。',
                    '监控程序运行是错误的。那是性能监控的功能。',
                    '调试模式是错误的。观察者模式是设计模式，不是调试。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是单例模式？',
            options: ['保证一个类只有一个实例', '创建单个对象', '单一职责', '单向数据流'],
            correct: 0,
            tags: ['设计模式', '单例模式'],
            explanation: {
                correct: '保证一个类只有一个实例是正确的。单例模式确保全局只有一个实例，并提供全局访问点。',
                wrong: [
                    '创建单个对象是错误的。任何方式都可以创建单个对象，单例是保证只能有一个。',
                    '单一职责是错误的。单一职责是SOLID原则之一。',
                    '单向数据流是错误的。单向数据流是架构模式。'
                ]
            }
        }
    ],
    
    // 第七阶段：面试实战演练 (100题)
    stage7: [
        // 基础概念面试题
        {
            type: 'single',
            question: 'JavaScript中typeof null的结果是什么？',
            options: ['"object"', '"null"', '"undefined"', '"error"'],
            correct: 0,
            tags: ['typeof', 'null', '面试题'],
            explanation: {
                correct: '"object"是正确的。这是JavaScript的历史遗留问题，typeof null返回"object"。',
                wrong: [
                    '"null"是错误的。虽然逻辑上应该返回"null"，但实际返回"object"。',
                    '"undefined"是错误的。typeof undefined才返回"undefined"。',
                    '"error"是错误的。typeof不会返回"error"。'
                ]
            }
        },
        {
            type: 'single',
            question: '==和===的区别是什么？',
            options: [
                '类型转换',
                '执行速度',
                '优先级',
                '作用域'
            ],
            correct: 0,
            tags: ['比较运算符', '类型转换', '面试题'],
            explanation: {
                correct: '类型转换是正确的。==会进行类型转换，===不会。',
                wrong: [
                    '执行速度是错误的。性能差异不是主要区别。',
                    '优先级是错误的。两者优先级相同。',
                    '作用域是错误的。与作用域无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是闭包？',
            options: [
                '函数访问外部变量',
                '函数嵌套',
                '私有方法',
                '回调函数'
            ],
            correct: 0,
            tags: ['闭包', '作用域', '面试题'],
            explanation: {
                correct: '函数访问外部变量是正确的。闭包是函数可以访问其外部作用域变量的特性。',
                wrong: [
                    '函数嵌套是错误的。函数嵌套不一定是闭包。',
                    '私有方法是错误的。闭包可以实现私有方法，但不是定义。',
                    '回调函数是错误的。回调函数不一定是闭包。'
                ]
            }
        },
        {
            type: 'single',
            question: '事件循环中的任务队列有哪些？',
            options: [
                '宏任务和微任务',
                '同步和异步',
                '主任务和子任务',
                '前台和后台'
            ],
            correct: 0,
            tags: ['事件循环', '宏任务', '微任务', '面试题'],
            explanation: {
                correct: '宏任务和微任务是正确的。事件循环中有宏任务队列和微任务队列。',
                wrong: [
                    '同步和异步是错误的。这是执行方式，不是队列类型。',
                    '主任务和子任务是错误的。没有这种分类。',
                    '前台和后台是错误的。这是进程概念。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise中的微任务有哪些？',
            options: [
                'then/catch/finally',
                'setTimeout/setInterval',
                '事件回调',
                'I/O操作'
            ],
            correct: 0,
            tags: ['Promise', '微任务', '面试题'],
            explanation: {
                correct: 'then/catch/finally是正确的。Promise的回调是微任务。',
                wrong: [
                    'setTimeout/setInterval是错误的。这些是宏任务。',
                    '事件回调是错误的。事件回调是宏任务。',
                    'I/O操作是错误的。I/O是宏任务。'
                ]
            }
        },
        // 进阶概念面试题
        {
            type: 'single',
            question: '原型链的作用是什么？',
            options: [
                '实现继承',
                '存储数据',
                '管理内存',
                '优化性能'
            ],
            correct: 0,
            tags: ['原型链', '继承', '面试题'],
            explanation: {
                correct: '实现继承是正确的。原型链是JavaScript实现继承的主要机制。',
                wrong: [
                    '存储数据是错误的。对象属性存储数据。',
                    '管理内存是错误的。垃圾回收器管理内存。',
                    '优化性能是错误的。原型链可能影响性能。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.create()的实现原理是什么？',
            options: [
                '创建新对象设置原型',
                '复制对象',
                '继承类',
                '工厂模式'
            ],
            correct: 0,
            tags: ['Object.create', '原型', '面试题'],
            explanation: {
                correct: '创建新对象设置原型是正确的。Object.create()创建新对象并设置其原型。',
                wrong: [
                    '复制对象是错误的。Object.create()不复制属性。',
                    '继承类是错误的。JavaScript没有类（ES6前）。',
                    '工厂模式是错误的。这是设计模式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'this的绑定规则有哪些？',
            options: [
                '默认、隐式、显式、new',
                '全局、局部、块级、函数',
                '同步、异步、延迟、即时',
                '值、引用、地址、指针'
            ],
            correct: 0,
            tags: ['this', '绑定规则', '面试题'],
            explanation: {
                correct: '默认、隐式、显式、new是正确的。this有四种绑定规则。',
                wrong: [
                    '全局、局部、块级、函数是错误的。这是作用域分类。',
                    '同步、异步、延迟、即时是错误的。这是执行方式。',
                    '值、引用、地址、指针是错误的。这是数据类型。'
                ]
            }
        },
        {
            type: 'single',
            question: '箭头函数的this指向什么？',
            options: [
                '外层作用域',
                '调用对象',
                '全局对象',
                '自身对象'
            ],
            correct: 0,
            tags: ['箭头函数', 'this', '面试题'],
            explanation: {
                correct: '外层作用域是正确的。箭头函数的this继承自外层作用域。',
                wrong: [
                    '调用对象是错误的。普通函数的this指向调用对象。',
                    '全局对象是错误的。只有在全局或非严格模式下。',
                    '自身对象是错误的。箭头函数没有自己的this。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是尾调用优化？',
            options: [
                '复用调用栈',
                '缓存结果',
                '延迟执行',
                '并行处理'
            ],
            correct: 0,
            tags: ['尾调用', '优化', '面试题'],
            explanation: {
                correct: '复用调用栈是正确的。尾调用优化复用当前栈帧，避免栈溢出。',
                wrong: [
                    '缓存结果是错误的。缓存是memoization。',
                    '延迟执行是错误的。延迟执行是debounce。',
                    '并行处理是错误的。并行处理使用多线程。'
                ]
            }
        },
        // 实际应用面试题
        {
            type: 'single',
            question: '如何实现数组去重？',
            options: [
                '使用Set',
                '使用filter',
                '使用reduce',
                '使用map'
            ],
            correct: 0,
            tags: ['数组去重', 'Set', '面试题'],
            explanation: {
                correct: '使用Set是正确的。Set可以自动去重，[...new Set(arr)]是最简单的方法。',
                wrong: [
                    '使用filter是错误的。filter需要额外逻辑判断。',
                    '使用reduce是错误的。reduce可以实现但较复杂。',
                    '使用map是错误的。map不能直接去重。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何实现深拷贝？',
            options: [
                '递归复制',
                'JSON转换',
                'Object.assign',
                '展开运算符'
            ],
            correct: 0,
            tags: ['深拷贝', '递归', '面试题'],
            explanation: {
                correct: '递归复制是正确的。深拷贝需要递归遍历对象属性并复制。',
                wrong: [
                    'JSON转换是错误的。JSON不能处理函数、Symbol等。',
                    'Object.assign是错误的。这是浅拷贝。',
                    '展开运算符是错误的。这是浅拷贝。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何实现防抖函数？',
            options: [
                '定时器+清除',
                '计数器',
                '标志位',
                '队列'
            ],
            correct: 0,
            tags: ['防抖', '定时器', '面试题'],
            explanation: {
                correct: '定时器+清除是正确的。防抖使用定时器，每次调用清除之前的定时器。',
                wrong: [
                    '计数器是错误的。计数器不能实现延迟。',
                    '标志位是错误的。标志位不能控制时间。',
                    '队列是错误的。队列用于批处理。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何实现节流函数？',
            options: [
                '时间戳+定时器',
                '计数器',
                '锁机制',
                '状态机'
            ],
            correct: 0,
            tags: ['节流', '时间戳', '面试题'],
            explanation: {
                correct: '时间戳+定时器是正确的。节流使用时间戳或定时器控制执行频率。',
                wrong: [
                    '计数器是错误的。计数器不能控制时间间隔。',
                    '锁机制是错误的。锁用于并发控制。',
                    '状态机是错误的。状态机用于状态管理。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何实现Promise？',
            options: [
                '状态机+回调队列',
                '异步函数',
                '事件监听',
                '观察者模式'
            ],
            correct: 0,
            tags: ['Promise实现', '状态机', '面试题'],
            explanation: {
                correct: '状态机+回调队列是正确的。Promise使用状态机管理状态，队列存储回调。',
                wrong: [
                    '异步函数是错误的。Promise是对象，不是函数。',
                    '事件监听是错误的。Promise不使用事件监听。',
                    '观察者模式是错误的。Promise不是观察者模式。'
                ]
            }
        },
        // ES6+新特性面试题
        {
            type: 'single',
            question: 'let和const的暂时性死区是什么？',
            options: [
                '声明前不能访问',
                '作用域隔离',
                '变量提升',
                '内存泄漏'
            ],
            correct: 0,
            tags: ['let', 'const', '暂时性死区', '面试题'],
            explanation: {
                correct: '声明前不能访问是正确的。TDZ指变量声明前不能访问的区域。',
                wrong: [
                    '作用域隔离是错误的。TDZ是访问限制，不是隔离。',
                    '变量提升是错误的。let/const没有变量提升。',
                    '内存泄漏是错误的。TDZ与内存泄漏无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '解构赋值的原理是什么？',
            options: [
                '模式匹配',
                '属性访问',
                '数组遍历',
                '对象复制'
            ],
            correct: 0,
            tags: ['解构赋值', '模式匹配', '面试题'],
            explanation: {
                correct: '模式匹配是正确的。解构赋值使用模式匹配提取值。',
                wrong: [
                    '属性访问是错误的。解构是批量操作。',
                    '数组遍历是错误的。解构不是遍历。',
                    '对象复制是错误的。解构是提取，不是复制。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Proxy的应用场景有哪些？',
            options: [
                '数据绑定、验证、缓存',
                '性能优化、内存管理',
                '错误处理、日志记录',
                '模块加载、代码分割'
            ],
            correct: 0,
            tags: ['Proxy', '应用场景', '面试题'],
            explanation: {
                correct: '数据绑定、验证、缓存是正确的。Proxy常用于数据绑定、属性验证、缓存等。',
                wrong: [
                    '性能优化、内存管理是错误的。Proxy可能影响性能。',
                    '错误处理、日志记录是错误的。这些是装饰器的场景。',
                    '模块加载、代码分割是错误的。这些是模块系统的功能。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Reflect的设计目的是什么？',
            options: [
                '统一对象操作',
                '简化语法',
                '提高性能',
                '增强安全'
            ],
            correct: 0,
            tags: ['Reflect', '设计目的', '面试题'],
            explanation: {
                correct: '统一对象操作是正确的。Reflect提供统一的对象操作API。',
                wrong: [
                    '简化语法是错误的。Reflect语法不一定更简单。',
                    '提高性能是错误的。Reflect不一定更快。',
                    '增强安全是错误的。Reflect不增加安全性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Generator的应用场景有哪些？',
            options: [
                '异步流程控制',
                '数据处理',
                '状态管理',
                '事件处理'
            ],
            correct: 0,
            tags: ['Generator', '应用场景', '面试题'],
            explanation: {
                correct: '异步流程控制是正确的。Generator用于管理异步流程。',
                wrong: [
                    '数据处理是错误的。数组用于数据处理。',
                    '状态管理是错误的。Redux等用于状态管理。',
                    '事件处理是错误的。事件系统用于事件处理。'
                ]
            }
        },
        // 补充面试题 - JavaScript核心概念
        {
            type: 'single',
            question: '什么是JavaScript的执行上下文？',
            options: ['代码执行时的环境', '函数定义', '变量声明', '对象属性'],
            correct: 0,
            tags: ['执行上下文', '面试题'],
            explanation: {
                correct: '代码执行时的环境是正确的。执行上下文包含变量对象、作用域链和this。',
                wrong: [
                    '函数定义是错误的。函数定义是代码结构。',
                    '变量声明是错误的。变量声明是执行上下文的一部分。',
                    '对象属性是错误的。对象属性是数据结构。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是词法作用域？',
            options: ['函数定义时确定的作用域', '函数调用时确定的作用域', '动态作用域', '全局作用域'],
            correct: 0,
            tags: ['词法作用域', '面试题'],
            explanation: {
                correct: '函数定义时确定的作用域是正确的。词法作用域在代码编写时就确定了。',
                wrong: [
                    '函数调用时确定的作用域是错误的。这是动态作用域。',
                    '动态作用域是错误的。JavaScript使用词法作用域。',
                    '全局作用域是错误的。全局作用域是作用域的一种。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是变量提升？',
            options: ['声明被移动到作用域顶部', '变量值被提升', '函数被提升', '代码被优化'],
            correct: 0,
            tags: ['变量提升', '面试题'],
            explanation: {
                correct: '声明被移动到作用域顶部是正确的。var声明和函数声明会被提升。',
                wrong: [
                    '变量值被提升是错误的。只有声明被提升，赋值不会。',
                    '函数被提升是错误的。这只是提升的一种。',
                    '代码被优化是错误的。提升不是优化。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是作用域链？',
            options: ['查找变量的链式结构', '原型链', '调用栈', '事件链'],
            correct: 0,
            tags: ['作用域链', '面试题'],
            explanation: {
                correct: '查找变量的链式结构是正确的。从当前作用域向外层查找变量。',
                wrong: [
                    '原型链是错误的。原型链用于继承。',
                    '调用栈是错误的。调用栈记录函数调用。',
                    '事件链是错误的。事件链用于事件传播。'
                ]
            }
        },
        {
            type: 'single',
            question: 'this的绑定规则有哪几种？',
            options: ['默认、隐式、显式、new绑定', '只有一种', '两种', '三种'],
            correct: 0,
            tags: ['this绑定', '面试题'],
            explanation: {
                correct: '默认、隐式、显式、new绑定是正确的。这是this的四种绑定规则。',
                wrong: [
                    '只有一种是错误的。this有多种绑定规则。',
                    '两种是错误的。this有四种绑定规则。',
                    '三种是错误的。this有四种绑定规则。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何判断一个值是否为数组？',
            options: ['Array.isArray()', 'typeof', 'instanceof', 'constructor'],
            correct: 0,
            tags: ['数组判断', '面试题'],
            explanation: {
                correct: 'Array.isArray()是正确的。这是最可靠的数组判断方法。',
                wrong: [
                    'typeof是错误的。typeof对数组返回"object"。',
                    'instanceof是错误的。跨iframe时可能失效。',
                    'constructor是错误的。constructor可以被修改。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是事件委托？',
            options: ['利用事件冒泡在父元素处理子元素事件', '阻止事件', '触发事件', '监听事件'],
            correct: 0,
            tags: ['事件委托', '面试题'],
            explanation: {
                correct: '利用事件冒泡在父元素处理子元素事件是正确的。减少事件监听器数量。',
                wrong: [
                    '阻止事件是错误的。stopPropagation阻止事件。',
                    '触发事件是错误的。dispatchEvent触发事件。',
                    '监听事件是错误的。addEventListener监听事件。'
                ]
            }
        },
        {
            type: 'single',
            question: '深拷贝和浅拷贝的区别是什么？',
            options: ['深拷贝复制所有层级，浅拷贝只复制第一层', '没有区别', '深拷贝更快', '浅拷贝复制更多'],
            correct: 0,
            tags: ['深拷贝', '浅拷贝', '面试题'],
            explanation: {
                correct: '深拷贝复制所有层级，浅拷贝只复制第一层是正确的。',
                wrong: [
                    '没有区别是错误的。两者有本质区别。',
                    '深拷贝更快是错误的。深拷贝通常更慢。',
                    '浅拷贝复制更多是错误的。深拷贝复制更多。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是柯里化？',
            options: ['将多参数函数转换为一系列单参数函数', '函数组合', '函数缓存', '函数重载'],
            correct: 0,
            tags: ['柯里化', '面试题'],
            explanation: {
                correct: '将多参数函数转换为一系列单参数函数是正确的。',
                wrong: [
                    '函数组合是错误的。compose是函数组合。',
                    '函数缓存是错误的。memoization是函数缓存。',
                    '函数重载是错误的。JavaScript不支持函数重载。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是高阶函数？',
            options: ['接受函数作为参数或返回函数的函数', '递归函数', '异步函数', '构造函数'],
            correct: 0,
            tags: ['高阶函数', '面试题'],
            explanation: {
                correct: '接受函数作为参数或返回函数的函数是正确的。map、filter、reduce都是高阶函数。',
                wrong: [
                    '递归函数是错误的。递归函数调用自己。',
                    '异步函数是错误的。异步函数返回Promise。',
                    '构造函数是错误的。构造函数创建对象。'
                ]
            }
        },
        // 补充面试题 - 异步编程
        {
            type: 'single',
            question: '宏任务和微任务的执行顺序是什么？',
            options: ['同步代码→微任务→宏任务', '宏任务→微任务', '微任务→同步代码', '随机执行'],
            correct: 0,
            tags: ['事件循环', '面试题'],
            explanation: {
                correct: '同步代码→微任务→宏任务是正确的。每个宏任务后清空微任务队列。',
                wrong: [
                    '宏任务→微任务是错误的。顺序相反。',
                    '微任务→同步代码是错误的。同步代码先执行。',
                    '随机执行是错误的。有固定的执行顺序。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Promise.resolve()返回什么？',
            options: ['已完成的Promise', '待定的Promise', '已拒绝的Promise', 'undefined'],
            correct: 0,
            tags: ['Promise', '面试题'],
            explanation: {
                correct: '已完成的Promise是正确的。Promise.resolve()返回fulfilled状态的Promise。',
                wrong: [
                    '待定的Promise是错误的。resolve返回的是已完成状态。',
                    '已拒绝的Promise是错误的。Promise.reject()返回拒绝状态。',
                    'undefined是错误的。返回的是Promise对象。'
                ]
            }
        },
        {
            type: 'single',
            question: 'async函数抛出错误会怎样？',
            options: ['返回rejected的Promise', '程序崩溃', '返回undefined', '返回null'],
            correct: 0,
            tags: ['async', '错误处理', '面试题'],
            explanation: {
                correct: '返回rejected的Promise是正确的。async函数中的错误会被Promise捕获。',
                wrong: [
                    '程序崩溃是错误的。错误会被包装成rejected Promise。',
                    '返回undefined是错误的。返回的是rejected Promise。',
                    '返回null是错误的。返回的是rejected Promise。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何取消一个fetch请求？',
            options: ['AbortController', 'cancel()', 'stop()', 'abort()'],
            correct: 0,
            tags: ['fetch', 'AbortController', '面试题'],
            explanation: {
                correct: 'AbortController是正确的。使用AbortController的signal可以取消fetch。',
                wrong: [
                    'cancel()是错误的。fetch没有cancel方法。',
                    'stop()是错误的。fetch没有stop方法。',
                    'abort()是错误的。需要通过AbortController调用。'
                ]
            }
        },
        // 补充面试题 - 原型与继承
        {
            type: 'single',
            question: '__proto__和prototype的区别是什么？',
            options: ['__proto__是实例属性，prototype是构造函数属性', '没有区别', '__proto__是方法', 'prototype是实例属性'],
            correct: 0,
            tags: ['原型', '面试题'],
            explanation: {
                correct: '__proto__是实例属性，prototype是构造函数属性是正确的。',
                wrong: [
                    '没有区别是错误的。两者有本质区别。',
                    '__proto__是方法是错误的。__proto__是属性。',
                    'prototype是实例属性是错误的。prototype是构造函数属性。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.create(null)创建的对象有什么特点？',
            options: ['没有原型链', '有完整原型链', '是数组', '是函数'],
            correct: 0,
            tags: ['Object.create', '面试题'],
            explanation: {
                correct: '没有原型链是正确的。创建一个纯净的对象，没有继承任何属性。',
                wrong: [
                    '有完整原型链是错误的。传入null会创建无原型对象。',
                    '是数组是错误的。创建的是普通对象。',
                    '是函数是错误的。创建的是普通对象。'
                ]
            }
        },
        {
            type: 'single',
            question: 'ES6 class的extends关键字实现什么？',
            options: ['类继承', '接口实现', '混入', '组合'],
            correct: 0,
            tags: ['class', 'extends', '面试题'],
            explanation: {
                correct: '类继承是正确的。extends实现类的继承关系。',
                wrong: [
                    '接口实现是错误的。JavaScript没有接口。',
                    '混入是错误的。mixin是混入。',
                    '组合是错误的。组合是设计模式。'
                ]
            }
        },
        // 补充面试题 - DOM与BOM
        {
            type: 'single',
            question: 'DOM操作中，appendChild和insertBefore的区别是什么？',
            options: ['insertBefore可以指定插入位置', 'appendChild可以指定位置', '没有区别', 'insertBefore更快'],
            correct: 0,
            tags: ['DOM操作', '面试题'],
            explanation: {
                correct: 'insertBefore可以指定插入位置是正确的。appendChild只能添加到末尾。',
                wrong: [
                    'appendChild可以指定位置是错误的。appendChild只能添加到末尾。',
                    '没有区别是错误的。插入位置不同。',
                    'insertBefore更快是错误的。性能差异不大。'
                ]
            }
        },
        {
            type: 'single',
            question: 'window.onload和DOMContentLoaded的区别是什么？',
            options: ['DOMContentLoaded不等待资源加载', 'onload先触发', '没有区别', 'DOMContentLoaded等待图片'],
            correct: 0,
            tags: ['页面加载', '面试题'],
            explanation: {
                correct: 'DOMContentLoaded不等待资源加载是正确的。DOM解析完成就触发。',
                wrong: [
                    'onload先触发是错误的。DOMContentLoaded先触发。',
                    '没有区别是错误的。触发时机不同。',
                    'DOMContentLoaded等待图片是错误的。不等待图片加载。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何获取元素的计算样式？',
            options: ['getComputedStyle()', 'element.style', 'element.css', 'element.getStyle()'],
            correct: 0,
            tags: ['CSS', '计算样式', '面试题'],
            explanation: {
                correct: 'getComputedStyle()是正确的。返回元素的最终计算样式。',
                wrong: [
                    'element.style是错误的。只返回内联样式。',
                    'element.css是错误的。没有这个方法。',
                    'element.getStyle()是错误的。没有这个方法。'
                ]
            }
        },
        // 补充面试题 - 性能优化
        {
            type: 'single',
            question: '什么是重排（Reflow）？',
            options: ['重新计算元素位置和大小', '重新绘制颜色', '重新加载页面', '重新请求资源'],
            correct: 0,
            tags: ['重排', '性能', '面试题'],
            explanation: {
                correct: '重新计算元素位置和大小是正确的。重排会重新计算布局。',
                wrong: [
                    '重新绘制颜色是错误的。这是重绘。',
                    '重新加载页面是错误的。这是刷新。',
                    '重新请求资源是错误的。这是网络请求。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是重绘（Repaint）？',
            options: ['重新绘制元素外观', '重新计算布局', '重新加载DOM', '重新执行脚本'],
            correct: 0,
            tags: ['重绘', '性能', '面试题'],
            explanation: {
                correct: '重新绘制元素外观是正确的。重绘只改变外观，不改变布局。',
                wrong: [
                    '重新计算布局是错误的。这是重排。',
                    '重新加载DOM是错误的。DOM不会重新加载。',
                    '重新执行脚本是错误的。脚本不会重新执行。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何减少重排次数？',
            options: ['批量修改DOM', '频繁读写DOM', '使用table布局', '不使用CSS'],
            correct: 0,
            tags: ['重排优化', '面试题'],
            explanation: {
                correct: '批量修改DOM是正确的。减少DOM操作次数可以减少重排。',
                wrong: [
                    '频繁读写DOM是错误的。这会增加重排。',
                    '使用table布局是错误的。table布局会增加重排。',
                    '不使用CSS是错误的。CSS本身不是问题。'
                ]
            }
        },
        // 补充面试题 - ES6+特性
        {
            type: 'single',
            question: 'let和const的区别是什么？',
            options: ['const声明后不能重新赋值', 'let不能重新赋值', '没有区别', 'const可以重新赋值'],
            correct: 0,
            tags: ['let', 'const', '面试题'],
            explanation: {
                correct: 'const声明后不能重新赋值是正确的。const创建常量绑定。',
                wrong: [
                    'let不能重新赋值是错误的。let可以重新赋值。',
                    '没有区别是错误的。可变性不同。',
                    'const可以重新赋值是错误的。const不能重新赋值。'
                ]
            }
        },
        {
            type: 'single',
            question: '解构赋值的默认值什么时候生效？',
            options: ['当值为undefined时', '当值为null时', '当值为falsy时', '总是生效'],
            correct: 0,
            tags: ['解构赋值', '面试题'],
            explanation: {
                correct: '当值为undefined时是正确的。只有undefined才触发默认值。',
                wrong: [
                    '当值为null时是错误的。null不触发默认值。',
                    '当值为falsy时是错误的。0、false等不触发默认值。',
                    '总是生效是错误的。只有undefined时生效。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Map和Object的区别是什么？',
            options: ['Map的键可以是任意类型', 'Object的键可以是任意类型', '没有区别', 'Map只能存字符串'],
            correct: 0,
            tags: ['Map', 'Object', '面试题'],
            explanation: {
                correct: 'Map的键可以是任意类型是正确的。Object的键只能是字符串或Symbol。',
                wrong: [
                    'Object的键可以是任意类型是错误的。只能是字符串或Symbol。',
                    '没有区别是错误的。键类型限制不同。',
                    'Map只能存字符串是错误的。Map可以存任意类型。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Set和数组的区别是什么？',
            options: ['Set的值唯一', '数组的值唯一', '没有区别', 'Set有索引'],
            correct: 0,
            tags: ['Set', '数组', '面试题'],
            explanation: {
                correct: 'Set的值唯一是正确的。Set自动去重。',
                wrong: [
                    '数组的值唯一是错误的。数组可以有重复值。',
                    '没有区别是错误的。去重特性不同。',
                    'Set有索引是错误的。Set没有索引访问。'
                ]
            }
        },
        // 补充面试题 - 模块化
        {
            type: 'single',
            question: 'ES Module和CommonJS的加载时机有什么不同？',
            options: ['ES Module编译时，CommonJS运行时', 'CommonJS编译时', '都是运行时', '都是编译时'],
            correct: 0,
            tags: ['模块化', '面试题'],
            explanation: {
                correct: 'ES Module编译时，CommonJS运行时是正确的。ES Module静态分析。',
                wrong: [
                    'CommonJS编译时是错误的。CommonJS是运行时加载。',
                    '都是运行时是错误的。ES Module是编译时。',
                    '都是编译时是错误的。CommonJS是运行时。'
                ]
            }
        },
        {
            type: 'single',
            question: 'import()动态导入的使用场景是什么？',
            options: ['按需加载模块', '同步加载', '替代require', '定义模块'],
            correct: 0,
            tags: ['动态导入', '面试题'],
            explanation: {
                correct: '按需加载模块是正确的。import()用于代码分割和懒加载。',
                wrong: [
                    '同步加载是错误的。import()是异步的。',
                    '替代require是错误的。两者用途不同。',
                    '定义模块是错误的。export定义模块。'
                ]
            }
        },
        // 补充面试题 - 安全相关
        {
            type: 'single',
            question: 'XSS攻击的防御方法有哪些？',
            options: ['输入过滤和输出编码', '使用HTTP', '禁用JavaScript', '不使用Cookie'],
            correct: 0,
            tags: ['XSS', '安全', '面试题'],
            explanation: {
                correct: '输入过滤和输出编码是正确的。对用户输入进行验证和转义。',
                wrong: [
                    '使用HTTP是错误的。HTTPS更安全。',
                    '禁用JavaScript是错误的。这不现实。',
                    '不使用Cookie是错误的。这不能防止XSS。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CSRF攻击的防御方法是什么？',
            options: ['使用CSRF Token', '使用HTTPS', '禁用Cookie', '使用localStorage'],
            correct: 0,
            tags: ['CSRF', '安全', '面试题'],
            explanation: {
                correct: '使用CSRF Token是正确的。验证请求来源的有效性。',
                wrong: [
                    '使用HTTPS是错误的。HTTPS不能防止CSRF。',
                    '禁用Cookie是错误的。这会影响功能。',
                    '使用localStorage是错误的。这不能防止CSRF。'
                ]
            }
        },
        // 补充面试题 - 多选和判断
        {
            type: 'multiple',
            question: '以下哪些会触发重排？（多选）',
            options: ['修改元素宽高', '修改元素位置', '读取offsetHeight', '修改颜色', '修改visibility'],
            correct: [0, 1, 2],
            tags: ['重排', '面试题'],
            explanation: {
                correct: '修改元素宽高、修改元素位置、读取offsetHeight是正确的。这些都会触发重排。',
                wrong: [
                    '修改颜色是错误的。只触发重绘。',
                    '修改visibility是错误的。visibility不影响布局。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是闭包的应用场景？（多选）',
            options: ['数据私有化', '函数柯里化', '防抖节流', '模块化', '全局变量'],
            correct: [0, 1, 2, 3],
            tags: ['闭包', '面试题'],
            explanation: {
                correct: '数据私有化、函数柯里化、防抖节流、模块化是正确的。这些都利用了闭包。',
                wrong: [
                    '全局变量是错误的。全局变量不需要闭包。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些方法可以实现数组去重？（多选）',
            options: ['Set', 'filter+indexOf', 'reduce', 'sort', 'reverse'],
            correct: [0, 1, 2],
            tags: ['数组去重', '面试题'],
            explanation: {
                correct: 'Set、filter+indexOf、reduce是正确的。这些都可以实现去重。',
                wrong: [
                    'sort是错误的。sort只排序不去重。',
                    'reverse是错误的。reverse只反转不去重。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是改变this指向的方法？（多选）',
            options: ['call', 'apply', 'bind', 'new', 'Object.assign'],
            correct: [0, 1, 2, 3],
            tags: ['this', '面试题'],
            explanation: {
                correct: 'call、apply、bind、new是正确的。这些都可以改变this指向。',
                wrong: [
                    'Object.assign是错误的。assign用于合并对象。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'JavaScript是单线程语言。',
            answer: true,
            tags: ['JavaScript', '单线程', '面试题'],
            explanation: {
                correct: '这个判断是正确的。JavaScript主线程是单线程的，通过事件循环处理异步。',
                wrong: '这个判断是正确的。Web Worker可以开启新线程，但主线程仍是单线程。'
            }
        },
        {
            type: 'judge',
            question: '所有对象都有prototype属性。',
            answer: false,
            tags: ['prototype', '面试题'],
            explanation: {
                correct: '这个判断是错误的。只有函数有prototype属性，普通对象有__proto__。',
                wrong: '这个判断是错误的。prototype是函数特有的属性。'
            }
        },
        {
            type: 'judge',
            question: 'NaN === NaN的结果是true。',
            answer: false,
            tags: ['NaN', '面试题'],
            explanation: {
                correct: '这个判断是错误的。NaN不等于任何值，包括自己。用isNaN()或Object.is()判断。',
                wrong: '这个判断是错误的。NaN是唯一一个不等于自己的值。'
            }
        },
        {
            type: 'judge',
            question: 'typeof function(){}的结果是"object"。',
            answer: false,
            tags: ['typeof', '面试题'],
            explanation: {
                correct: '这个判断是错误的。typeof函数返回"function"。',
                wrong: '这个判断是错误的。虽然函数是对象，但typeof返回"function"。'
            }
        },
        {
            type: 'judge',
            question: '箭头函数可以作为构造函数。',
            answer: false,
            tags: ['箭头函数', '面试题'],
            explanation: {
                correct: '这个判断是错误的。箭头函数没有prototype，不能用new调用。',
                wrong: '这个判断是错误的。使用new调用箭头函数会报错。'
            }
        },
        // 补充面试题 - 更多核心概念
        {
            type: 'single',
            question: '什么是事件循环（Event Loop）？',
            options: ['JavaScript的异步执行机制', '循环语句', '事件监听', '递归函数'],
            correct: 0,
            tags: ['事件循环', '面试题'],
            explanation: {
                correct: 'JavaScript的异步执行机制是正确的。事件循环负责执行代码、收集和处理事件。',
                wrong: [
                    '循环语句是错误的。for/while是循环语句。',
                    '事件监听是错误的。addEventListener是事件监听。',
                    '递归函数是错误的。递归是函数调用自己。'
                ]
            }
        },
        {
            type: 'single',
            question: 'call和apply的区别是什么？',
            options: ['参数传递方式不同', '返回值不同', '功能不同', '没有区别'],
            correct: 0,
            tags: ['call', 'apply', '面试题'],
            explanation: {
                correct: '参数传递方式不同是正确的。call接收参数列表，apply接收数组。',
                wrong: [
                    '返回值不同是错误的。返回值相同。',
                    '功能不同是错误的。功能相同，都改变this。',
                    '没有区别是错误的。参数形式不同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'bind和call的区别是什么？',
            options: ['bind返回新函数，call立即执行', 'call返回新函数', '没有区别', 'bind立即执行'],
            correct: 0,
            tags: ['bind', 'call', '面试题'],
            explanation: {
                correct: 'bind返回新函数，call立即执行是正确的。bind是延迟绑定。',
                wrong: [
                    'call返回新函数是错误的。call立即执行并返回结果。',
                    '没有区别是错误的。执行时机不同。',
                    'bind立即执行是错误的。bind返回新函数。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何实现继承？',
            options: ['原型链、构造函数、组合、class extends', '只有原型链', '只有class', '无法实现'],
            correct: 0,
            tags: ['继承', '面试题'],
            explanation: {
                correct: '原型链、构造函数、组合、class extends是正确的。这些都是继承的实现方式。',
                wrong: [
                    '只有原型链是错误的。有多种继承方式。',
                    '只有class是错误的。ES6之前就有继承。',
                    '无法实现是错误的。JavaScript支持继承。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是节流（throttle）？',
            options: ['限制函数执行频率', '延迟执行', '取消执行', '重复执行'],
            correct: 0,
            tags: ['节流', '面试题'],
            explanation: {
                correct: '限制函数执行频率是正确的。在一定时间内只执行一次。',
                wrong: [
                    '延迟执行是错误的。这是防抖的特点。',
                    '取消执行是错误的。节流不是取消执行。',
                    '重复执行是错误的。节流是限制执行。'
                ]
            }
        },
        {
            type: 'single',
            question: '防抖和节流的区别是什么？',
            options: ['防抖延迟执行，节流定期执行', '没有区别', '防抖定期执行', '节流延迟执行'],
            correct: 0,
            tags: ['防抖', '节流', '面试题'],
            explanation: {
                correct: '防抖延迟执行，节流定期执行是正确的。',
                wrong: [
                    '没有区别是错误的。执行时机不同。',
                    '防抖定期执行是错误的。防抖是延迟执行。',
                    '节流延迟执行是错误的。节流是定期执行。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何判断对象是否为空对象？',
            options: ['Object.keys(obj).length === 0', 'obj === {}', '!obj', 'obj.length === 0'],
            correct: 0,
            tags: ['空对象判断', '面试题'],
            explanation: {
                correct: 'Object.keys(obj).length === 0是正确的。检查对象是否有自身属性。',
                wrong: [
                    'obj === {}是错误的。对象引用比较总是false。',
                    '!obj是错误的。空对象是truthy值。',
                    'obj.length是错误的。普通对象没有length属性。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是尾调用优化？',
            options: ['函数最后一步调用另一函数可优化栈', '优化数组末尾', '优化尾递归', '优化循环'],
            correct: 0,
            tags: ['尾调用', '面试题'],
            explanation: {
                correct: '函数最后一步调用另一函数可优化栈是正确的。可以复用调用栈帧。',
                wrong: [
                    '优化数组末尾是错误的。与数组无关。',
                    '优化尾递归是错误的。尾递归是尾调用的一种。',
                    '优化循环是错误的。与循环无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '垃圾回收的标记清除算法如何工作？',
            options: ['标记可达对象，清除不可达对象', '标记所有对象', '清除所有对象', '随机清除'],
            correct: 0,
            tags: ['垃圾回收', '面试题'],
            explanation: {
                correct: '标记可达对象，清除不可达对象是正确的。从根开始遍历标记可达对象。',
                wrong: [
                    '标记所有对象是错误的。只标记可达对象。',
                    '清除所有对象是错误的。只清除不可达对象。',
                    '随机清除是错误的。有明确的算法规则。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Object.defineProperty的用途是什么？',
            options: ['定义或修改对象属性特性', '创建对象', '删除属性', '遍历属性'],
            correct: 0,
            tags: ['Object.defineProperty', '面试题'],
            explanation: {
                correct: '定义或修改对象属性特性是正确的。可以设置writable、enumerable等。',
                wrong: [
                    '创建对象是错误的。Object.create创建对象。',
                    '删除属性是错误的。delete删除属性。',
                    '遍历属性是错误的。for...in遍历属性。'
                ]
            }
        },
        // 更多面试题
        {
            type: 'single',
            question: 'new操作符做了什么？',
            options: ['创建对象、绑定原型、执行构造函数、返回对象', '只创建对象', '只执行函数', '只绑定原型'],
            correct: 0,
            tags: ['new', '面试题'],
            explanation: {
                correct: '创建对象、绑定原型、执行构造函数、返回对象是正确的。这是new的完整过程。',
                wrong: [
                    '只创建对象是错误的。还有其他步骤。',
                    '只执行函数是错误的。还有其他步骤。',
                    '只绑定原型是错误的。还有其他步骤。'
                ]
            }
        },
        {
            type: 'single',
            question: '如何判断this的指向？',
            options: ['看函数如何被调用', '看函数如何定义', '看变量声明', '看作用域'],
            correct: 0,
            tags: ['this', '面试题'],
            explanation: {
                correct: '看函数如何被调用是正确的。this由调用方式决定（箭头函数除外）。',
                wrong: [
                    '看函数如何定义是错误的。普通函数this与定义位置无关。',
                    '看变量声明是错误的。与变量声明无关。',
                    '看作用域是错误的。this不遵循作用域规则。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是函数式编程？',
            options: ['使用纯函数和不可变数据的编程范式', '只用函数', '面向对象', '过程式编程'],
            correct: 0,
            tags: ['函数式编程', '面试题'],
            explanation: {
                correct: '使用纯函数和不可变数据的编程范式是正确的。强调无副作用和数据不可变。',
                wrong: [
                    '只用函数是错误的。不只是使用函数。',
                    '面向对象是错误的。这是另一种范式。',
                    '过程式编程是错误的。这是另一种范式。'
                ]
            }
        },
        {
            type: 'single',
            question: 'IndexedDB和localStorage的区别是什么？',
            options: ['IndexedDB支持大量结构化数据存储', 'localStorage更强大', '没有区别', 'IndexedDB同步操作'],
            correct: 0,
            tags: ['IndexedDB', 'localStorage', '面试题'],
            explanation: {
                correct: 'IndexedDB支持大量结构化数据存储是正确的。支持索引和事务。',
                wrong: [
                    'localStorage更强大是错误的。IndexedDB功能更强。',
                    '没有区别是错误的。存储能力和API差异大。',
                    'IndexedDB同步操作是错误的。IndexedDB是异步的。'
                ]
            }
        },
        {
            type: 'multiple',
            question: '以下哪些是原始数据类型？（多选）',
            options: ['string', 'number', 'boolean', 'null', 'undefined', 'symbol', 'bigint'],
            correct: [0, 1, 2, 3, 4, 5, 6],
            tags: ['数据类型', '面试题'],
            explanation: {
                correct: 'string、number、boolean、null、undefined、symbol、bigint都是正确的。',
                wrong: []
            }
        },
        {
            type: 'multiple',
            question: '以下哪些值在if判断中为false？（多选）',
            options: ['0', '""', 'null', 'undefined', 'NaN', 'false'],
            correct: [0, 1, 2, 3, 4, 5],
            tags: ['falsy值', '面试题'],
            explanation: {
                correct: '0、""、null、undefined、NaN、false都是正确的。这些是JavaScript的6个falsy值。',
                wrong: []
            }
        },
        {
            type: 'judge',
            question: '[] == false的结果是true。',
            answer: true,
            tags: ['类型转换', '面试题'],
            explanation: {
                correct: '这个判断是正确的。[]转为""，""转为0，false转为0，0==0为true。',
                wrong: '这个判断是正确的。这是JavaScript隐式类型转换的结果。'
            }
        },
        {
            type: 'judge',
            question: '[] === []的结果是true。',
            answer: false,
            tags: ['引用比较', '面试题'],
            explanation: {
                correct: '这个判断是错误的。两个数组是不同的引用，严格相等比较返回false。',
                wrong: '这个判断是错误的。引用类型比较的是内存地址。'
            }
        },
        {
            type: 'judge',
            question: 'Promise.all中有一个reject，整体就会reject。',
            answer: true,
            tags: ['Promise.all', '面试题'],
            explanation: {
                correct: '这个判断是正确的。Promise.all采用快速失败策略。',
                wrong: '这个判断是正确的。如需所有结果，使用Promise.allSettled。'
            }
        },
        {
            type: 'judge',
            question: 'const声明的对象属性不可修改。',
            answer: false,
            tags: ['const', '面试题'],
            explanation: {
                correct: '这个判断是错误的。const保护的是绑定，对象属性可以修改。',
                wrong: '这个判断是错误的。使用Object.freeze()才能冻结对象。'
            }
        },
        {
            type: 'single',
            question: '什么是作用域链？',
            options: ['变量查找的链式结构', '原型链', '调用栈', '事件队列'],
            correct: 0,
            tags: ['作用域链', '面试题'],
            explanation: {
                correct: '变量查找的链式结构是正确的。JavaScript沿着作用域链向上查找变量，直到全局作用域。',
                wrong: [
                    '原型链是错误的。原型链用于对象属性查找。',
                    '调用栈是错误的。调用栈用于管理函数调用。',
                    '事件队列是错误的。事件队列用于事件循环。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是变量提升？',
            options: ['var声明被提升到作用域顶部', '变量值被提升', '函数被优化', '代码被压缩'],
            correct: 0,
            tags: ['变量提升', '面试题'],
            explanation: {
                correct: 'var声明被提升到作用域顶部是正确的。但赋值不会提升，值为undefined。',
                wrong: [
                    '变量值被提升是错误的。只有声明提升，值不提升。',
                    '函数被优化是错误的。这不是变量提升的概念。',
                    '代码被压缩是错误的。这是构建工具的功能。'
                ]
            }
        },
        {
            type: 'single',
            question: 'call和apply的区别是什么？',
            options: ['参数传递方式不同', '功能不同', '返回值不同', '没有区别'],
            correct: 0,
            tags: ['call', 'apply', '面试题'],
            explanation: {
                correct: '参数传递方式不同是正确的。call接收参数列表，apply接收参数数组。',
                wrong: [
                    '功能不同是错误的。两者功能相同，都是改变this指向。',
                    '返回值不同是错误的。返回值取决于被调用函数。',
                    '没有区别是错误的。参数传递方式不同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'bind方法的作用是什么？',
            options: ['创建绑定了this的新函数', '立即调用函数', '复制函数', '删除函数'],
            correct: 0,
            tags: ['bind', 'this', '面试题'],
            explanation: {
                correct: '创建绑定了this的新函数是正确的。bind返回新函数，不立即执行。',
                wrong: [
                    '立即调用函数是错误的。call和apply立即调用，bind不会。',
                    '复制函数是错误的。bind创建的是绑定this的新函数。',
                    '删除函数是错误的。没有这个功能。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是深拷贝？',
            options: ['递归复制所有层级的数据', '只复制第一层', '复制引用', '不复制'],
            correct: 0,
            tags: ['深拷贝', '面试题'],
            explanation: {
                correct: '递归复制所有层级的数据是正确的。深拷贝创建完全独立的副本。',
                wrong: [
                    '只复制第一层是错误的。那是浅拷贝。',
                    '复制引用是错误的。那是引用赋值。',
                    '不复制是错误的。深拷贝会复制数据。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是柯里化？',
            options: ['将多参数函数转换为单参数函数序列', '优化函数', '合并函数', '删除函数参数'],
            correct: 0,
            tags: ['柯里化', '函数式编程', '面试题'],
            explanation: {
                correct: '将多参数函数转换为单参数函数序列是正确的。每次调用接收一个参数。',
                wrong: [
                    '优化函数是错误的。柯里化是函数转换技术。',
                    '合并函数是错误的。函数组合才是合并函数。',
                    '删除函数参数是错误的。柯里化保留所有参数。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Set和Array的区别是什么？',
            options: ['Set元素唯一', 'Set有索引', 'Array元素唯一', '没有区别'],
            correct: 0,
            tags: ['Set', 'Array', '面试题'],
            explanation: {
                correct: 'Set元素唯一是正确的。Set自动去重，不允许重复值。',
                wrong: [
                    'Set有索引是错误的。Set没有索引，Array有。',
                    'Array元素唯一是错误的。Array允许重复元素。',
                    '没有区别是错误的。数据结构和用途不同。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Map和Object的区别是什么？',
            options: ['Map键可以是任意类型', 'Object键可以是任意类型', '功能完全相同', 'Map不能迭代'],
            correct: 0,
            tags: ['Map', 'Object', '面试题'],
            explanation: {
                correct: 'Map键可以是任意类型是正确的。Object键只能是字符串或Symbol。',
                wrong: [
                    'Object键可以是任意类型是错误的。Object键会被转为字符串。',
                    '功能完全相同是错误的。API和特性有差异。',
                    'Map不能迭代是错误的。Map是可迭代的。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是IIFE？',
            options: ['立即调用函数表达式', '异步函数', '生成器函数', '箭头函数'],
            correct: 0,
            tags: ['IIFE', '面试题'],
            explanation: {
                correct: '立即调用函数表达式是正确的。定义后立即执行，常用于创建私有作用域。',
                wrong: [
                    '异步函数是错误的。async函数是异步函数。',
                    '生成器函数是错误的。function*是生成器函数。',
                    '箭头函数是错误的。箭头函数是另一种函数语法。'
                ]
            }
        },
        {
            type: 'single',
            question: '事件委托的原理是什么？',
            options: ['利用事件冒泡在父元素处理子元素事件', '阻止事件冒泡', '直接绑定事件', '使用定时器'],
            correct: 0,
            tags: ['事件委托', '面试题'],
            explanation: {
                correct: '利用事件冒泡在父元素处理子元素事件是正确的。减少事件监听器数量，提高性能。',
                wrong: [
                    '阻止事件冒泡是错误的。事件委托依赖冒泡。',
                    '直接绑定事件是错误的。事件委托是间接处理。',
                    '使用定时器是错误的。与定时器无关。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是跨域？',
            options: ['不同源之间的资源访问限制', '跨浏览器兼容', '跨平台开发', '跨语言调用'],
            correct: 0,
            tags: ['跨域', '同源策略', '面试题'],
            explanation: {
                correct: '不同源之间的资源访问限制是正确的。同源策略限制不同协议/域名/端口之间的访问。',
                wrong: [
                    '跨浏览器兼容是错误的。那是浏览器兼容性问题。',
                    '跨平台开发是错误的。那是不同操作系统开发。',
                    '跨语言调用是错误的。那是语言互操作。'
                ]
            }
        },
        {
            type: 'single',
            question: 'CORS是什么？',
            options: ['跨域资源共享机制', '缓存策略', '压缩算法', '加密协议'],
            correct: 0,
            tags: ['CORS', '跨域', '面试题'],
            explanation: {
                correct: '跨域资源共享机制是正确的。通过HTTP头允许跨域访问。',
                wrong: [
                    '缓存策略是错误的。Cache-Control是缓存策略。',
                    '压缩算法是错误的。gzip是压缩算法。',
                    '加密协议是错误的。HTTPS是加密协议。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是XSS攻击？',
            options: ['跨站脚本攻击', '跨站请求伪造', 'SQL注入', '拒绝服务攻击'],
            correct: 0,
            tags: ['XSS', '安全', '面试题'],
            explanation: {
                correct: '跨站脚本攻击是正确的。攻击者在页面中注入恶意脚本。',
                wrong: [
                    '跨站请求伪造是错误的。那是CSRF。',
                    'SQL注入是错误的。那是数据库攻击。',
                    '拒绝服务攻击是错误的。那是DDoS。'
                ]
            }
        },
        {
            type: 'single',
            question: '什么是CSRF攻击？',
            options: ['跨站请求伪造', '跨站脚本攻击', '点击劫持', '中间人攻击'],
            correct: 0,
            tags: ['CSRF', '安全', '面试题'],
            explanation: {
                correct: '跨站请求伪造是正确的。利用用户已登录状态发送恶意请求。',
                wrong: [
                    '跨站脚本攻击是错误的。那是XSS。',
                    '点击劫持是错误的。那是Clickjacking。',
                    '中间人攻击是错误的。那是MITM。'
                ]
            }
        },
        {
            type: 'single',
            question: 'HTTP和HTTPS的区别是什么？',
            options: ['HTTPS是加密传输', 'HTTP更安全', '没有区别', 'HTTPS更慢'],
            correct: 0,
            tags: ['HTTP', 'HTTPS', '面试题'],
            explanation: {
                correct: 'HTTPS是加密传输是正确的。HTTPS使用SSL/TLS加密数据。',
                wrong: [
                    'HTTP更安全是错误的。HTTPS更安全。',
                    '没有区别是错误的。安全性有本质区别。',
                    'HTTPS更慢是错误的。现代HTTPS性能差异很小。'
                ]
            }
        },
        {
            type: 'single',
            question: 'V8引擎的垃圾回收机制是什么？',
            options: ['分代回收', '引用计数', '标记清除', '复制收集'],
            correct: 0,
            tags: ['V8', '垃圾回收', '面试题'],
            explanation: {
                correct: '分代回收是正确的。V8将内存分为新生代和老生代，使用不同策略回收。',
                wrong: [
                    '引用计数是错误的。V8不使用纯引用计数。',
                    '标记清除是错误的。标记清除是老生代使用的算法之一，但不是完整答案。',
                    '复制收集是错误的。复制收集是新生代使用的算法之一，但不是完整答案。'
                ]
            }
        },
        {
            type: 'single',
            question: 'Symbol的主要用途是什么？',
            options: ['创建唯一标识符', '加密数据', '压缩代码', '调试程序'],
            correct: 0,
            tags: ['Symbol', '面试题'],
            explanation: {
                correct: '创建唯一标识符是正确的。Symbol值唯一，常用于对象属性键。',
                wrong: [
                    '加密数据是错误的。Symbol不是加密工具。',
                    '压缩代码是错误的。构建工具压缩代码。',
                    '调试程序是错误的。debugger用于调试。'
                ]
            }
        },
        {
            type: 'judge',
            question: 'JavaScript是单线程语言。',
            answer: true,
            tags: ['单线程', '面试题'],
            explanation: {
                correct: '这个判断是正确的。JavaScript主线程是单线程的，通过事件循环处理异步。',
                wrong: '这个判断是正确的。Web Worker可以创建额外线程，但主线程仍是单线程。'
            }
        },
        {
            type: 'judge',
            question: 'null是对象类型。',
            answer: false,
            tags: ['null', '数据类型', '面试题'],
            explanation: {
                correct: '这个判断是错误的。null是原始类型，typeof null返回"object"是历史遗留bug。',
                wrong: '这个判断是错误的。null是JavaScript的7种原始类型之一。'
            }
        },
        {
            type: 'single',
            question: '什么是暂时性死区（TDZ）？',
            options: ['let/const声明前的不可访问区域', '内存不足的区域', '垃圾回收区域', '缓存区域'],
            correct: 0,
            tags: ['TDZ', 'let', 'const', '面试题'],
            explanation: {
                correct: 'let/const声明前的不可访问区域是正确的。从作用域开始到声明语句之间，变量存在但不可访问。',
                wrong: [
                    '内存不足的区域是错误的。TDZ与内存无关。',
                    '垃圾回收区域是错误的。TDZ与垃圾回收无关。',
                    '缓存区域是错误的。TDZ是语言特性，不是缓存。'
                ]
            }
        }
    ]
};

// 题目数量统计
const questionCounts = {
    stage1: 50,  // JavaScript基础入门
    stage2: 50,  // 核心概念掌握
    stage3: 50,  // 进阶特性学习
    stage4: 50,  // 高级特性探索
    stage5: 50,  // 现代JavaScript应用
    stage6: 50,  // 性能与架构设计
    stage7: 100  // 面试实战演练
};

// 验证题目数量
Object.keys(questionCounts).forEach(stage => {
    const actual = questionsDB[stage] ? questionsDB[stage].length : 0;
    const expected = questionCounts[stage];
    if (actual < expected) {
        console.warn(`${stage} 题目数量不足: ${actual}/${expected}`);
    }
});

// 导出题库
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questionsDB;
}
