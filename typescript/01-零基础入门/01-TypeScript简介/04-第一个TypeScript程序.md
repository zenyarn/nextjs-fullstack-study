# 第一个 TypeScript 程序

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 编写第一个完整的 TypeScript 程序
- 理解 TypeScript 的基本语法结构
- 掌握编译和运行 TypeScript 的完整流程
- 学会使用基本的类型注解
- 理解 TypeScript 与 JavaScript 的转换过程

## 🚀 Hello TypeScript

### 创建项目目录

```bash
# 创建项目文件夹
mkdir hello-typescript
cd hello-typescript

# 初始化项目
npm init -y

# 安装 TypeScript
npm install --save-dev typescript
npm install --save-dev @types/node

# 创建 TypeScript 配置文件
npx tsc --init
```

### 第一个程序：Hello World

**hello.ts**
```typescript
// 这是我们的第一个 TypeScript 程序
// 定义一个简单的问候函数

/**
 * 问候函数
 * @param name 要问候的人的名字
 * @returns 问候语字符串
 */
function sayHello(name: string): string {
    return `Hello, ${name}! Welcome to TypeScript!`;
}

// 定义一个变量来存储名字
const userName: string = "TypeScript Learner";

// 调用函数并输出结果
const greeting: string = sayHello(userName);
console.log(greeting);

// 输出当前时间
const currentTime: Date = new Date();
console.log(`Current time: ${currentTime.toLocaleString()}`);
```

### 编译和运行

```bash
# 编译 TypeScript 文件
npx tsc hello.ts

# 这会生成 hello.js 文件
# 运行生成的 JavaScript 文件
node hello.js
```

**编译后的 hello.js**
```javascript
// 编译后的 JavaScript 代码
/**
 * 问候函数
 * @param name 要问候的人的名字
 * @returns 问候语字符串
 */
function sayHello(name) {
    return `Hello, ${name}! Welcome to TypeScript!`;
}
// 定义一个变量来存储名字
const userName = "TypeScript Learner";
// 调用函数并输出结果
const greeting = sayHello(userName);
console.log(greeting);
// 输出当前时间
const currentTime = new Date();
console.log(`Current time: ${currentTime.toLocaleString()}`);
```

**运行结果**
```
Hello, TypeScript Learner! Welcome to TypeScript!
Current time: 2025/1/14 15:30:25
```

## 📚 进阶示例：学生管理系统

让我们创建一个更复杂的示例来展示 TypeScript 的强大功能：

**student-manager.ts**
```typescript
// 定义学生接口
interface Student {
    id: number;
    name: string;
    age: number;
    grade: string;
    subjects: string[];
    isActive: boolean;
}

// 定义成绩接口
interface Score {
    studentId: number;
    subject: string;
    score: number;
    date: Date;
}

// 学生管理类
class StudentManager {
    private students: Student[] = [];
    private scores: Score[] = [];
    private nextId: number = 1;

    /**
     * 添加新学生
     * @param name 学生姓名
     * @param age 学生年龄
     * @param grade 年级
     * @param subjects 学习科目
     * @returns 新创建的学生对象
     */
    addStudent(name: string, age: number, grade: string, subjects: string[]): Student {
        const newStudent: Student = {
            id: this.nextId++,
            name,
            age,
            grade,
            subjects,
            isActive: true
        };
        
        this.students.push(newStudent);
        console.log(`✅ 学生 ${name} 添加成功，ID: ${newStudent.id}`);
        return newStudent;
    }

    /**
     * 根据 ID 查找学生
     * @param id 学生 ID
     * @returns 学生对象或 undefined
     */
    findStudentById(id: number): Student | undefined {
        return this.students.find(student => student.id === id);
    }

    /**
     * 根据姓名查找学生
     * @param name 学生姓名
     * @returns 学生对象数组
     */
    findStudentsByName(name: string): Student[] {
        return this.students.filter(student => 
            student.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    /**
     * 添加成绩
     * @param studentId 学生 ID
     * @param subject 科目
     * @param score 分数
     * @returns 是否添加成功
     */
    addScore(studentId: number, subject: string, score: number): boolean {
        const student = this.findStudentById(studentId);
        if (!student) {
            console.log(`❌ 未找到 ID 为 ${studentId} 的学生`);
            return false;
        }

        if (!student.subjects.includes(subject)) {
            console.log(`❌ 学生 ${student.name} 没有学习科目 ${subject}`);
            return false;
        }

        if (score < 0 || score > 100) {
            console.log(`❌ 分数必须在 0-100 之间`);
            return false;
        }

        const newScore: Score = {
            studentId,
            subject,
            score,
            date: new Date()
        };

        this.scores.push(newScore);
        console.log(`✅ 为学生 ${student.name} 添加 ${subject} 成绩: ${score}`);
        return true;
    }

    /**
     * 获取学生的所有成绩
     * @param studentId 学生 ID
     * @returns 成绩数组
     */
    getStudentScores(studentId: number): Score[] {
        return this.scores.filter(score => score.studentId === studentId);
    }

    /**
     * 计算学生平均分
     * @param studentId 学生 ID
     * @returns 平均分或 null
     */
    calculateAverageScore(studentId: number): number | null {
        const studentScores = this.getStudentScores(studentId);
        if (studentScores.length === 0) {
            return null;
        }

        const total = studentScores.reduce((sum, score) => sum + score.score, 0);
        return Math.round((total / studentScores.length) * 100) / 100; // 保留两位小数
    }

    /**
     * 显示所有学生信息
     */
    displayAllStudents(): void {
        console.log('\n📋 所有学生信息:');
        console.log('='.repeat(50));
        
        if (this.students.length === 0) {
            console.log('暂无学生信息');
            return;
        }

        this.students.forEach(student => {
            const averageScore = this.calculateAverageScore(student.id);
            const scoreText = averageScore !== null ? `平均分: ${averageScore}` : '暂无成绩';
            
            console.log(`ID: ${student.id}`);
            console.log(`姓名: ${student.name}`);
            console.log(`年龄: ${student.age}`);
            console.log(`年级: ${student.grade}`);
            console.log(`科目: ${student.subjects.join(', ')}`);
            console.log(`状态: ${student.isActive ? '在读' : '已毕业'}`);
            console.log(`${scoreText}`);
            console.log('-'.repeat(30));
        });
    }

    /**
     * 获取统计信息
     * @returns 统计对象
     */
    getStatistics(): { totalStudents: number; activeStudents: number; totalScores: number } {
        return {
            totalStudents: this.students.length,
            activeStudents: this.students.filter(s => s.isActive).length,
            totalScores: this.scores.length
        };
    }
}

// 使用示例
function main(): void {
    console.log('🎓 学生管理系统启动');
    console.log('='.repeat(50));

    // 创建学生管理器实例
    const manager = new StudentManager();

    // 添加学生
    const student1 = manager.addStudent('张三', 18, '高三', ['数学', '物理', '化学']);
    const student2 = manager.addStudent('李四', 17, '高二', ['数学', '英语', '历史']);
    const student3 = manager.addStudent('王五', 19, '高三', ['数学', '物理', '生物']);

    // 添加成绩
    manager.addScore(student1.id, '数学', 95);
    manager.addScore(student1.id, '物理', 88);
    manager.addScore(student1.id, '化学', 92);

    manager.addScore(student2.id, '数学', 87);
    manager.addScore(student2.id, '英语', 94);
    manager.addScore(student2.id, '历史', 89);

    manager.addScore(student3.id, '数学', 91);
    manager.addScore(student3.id, '物理', 85);

    // 显示所有学生信息
    manager.displayAllStudents();

    // 显示统计信息
    const stats = manager.getStatistics();
    console.log('\n📊 系统统计:');
    console.log(`总学生数: ${stats.totalStudents}`);
    console.log(`在读学生数: ${stats.activeStudents}`);
    console.log(`总成绩记录数: ${stats.totalScores}`);

    // 查找学生示例
    console.log('\n🔍 查找示例:');
    const foundStudent = manager.findStudentById(1);
    if (foundStudent) {
        console.log(`找到学生: ${foundStudent.name}`);
        const avgScore = manager.calculateAverageScore(foundStudent.id);
        console.log(`平均分: ${avgScore}`);
    }

    // 错误处理示例
    console.log('\n❌ 错误处理示例:');
    manager.addScore(999, '数学', 95); // 学生不存在
    manager.addScore(student1.id, '英语', 95); // 学生没有这个科目
    manager.addScore(student1.id, '数学', 150); // 分数超出范围
}

// 运行主函数
if (require.main === module) {
    main();
}

// 导出类和接口供其他模块使用
export { Student, Score, StudentManager };
```

### 编译和运行进阶示例

```bash
# 编译
npx tsc student-manager.ts

# 运行
node student-manager.js
```

**运行结果示例**
```
🎓 学生管理系统启动
==================================================
✅ 学生 张三 添加成功，ID: 1
✅ 学生 李四 添加成功，ID: 2
✅ 学生 王五 添加成功，ID: 3
✅ 为学生 张三 添加 数学 成绩: 95
✅ 为学生 张三 添加 物理 成绩: 88
✅ 为学生 张三 添加 化学 成绩: 92
✅ 为学生 李四 添加 数学 成绩: 87
✅ 为学生 李四 添加 英语 成绩: 94
✅ 为学生 李四 添加 历史 成绩: 89
✅ 为学生 王五 添加 数学 成绩: 91
✅ 为学生 王五 添加 物理 成绩: 85

📋 所有学生信息:
==================================================
ID: 1
姓名: 张三
年龄: 18
年级: 高三
科目: 数学, 物理, 化学
状态: 在读
平均分: 91.67
------------------------------
ID: 2
姓名: 李四
年龄: 17
年级: 高二
科目: 数学, 英语, 历史
状态: 在读
平均分: 90
------------------------------
ID: 3
姓名: 王五
年龄: 19
年级: 高三
科目: 数学, 物理, 生物
状态: 在读
平均分: 88
------------------------------

📊 系统统计:
总学生数: 3
在读学生数: 3
总成绩记录数: 8

🔍 查找示例:
找到学生: 张三
平均分: 91.67

❌ 错误处理示例:
❌ 未找到 ID 为 999 的学生
❌ 学生 张三 没有学习科目 英语
❌ 分数必须在 0-100 之间
```

## 🔍 代码分析

### TypeScript 特性展示

1. **接口定义**
   ```typescript
   interface Student {
       id: number;        // 数字类型
       name: string;      // 字符串类型
       age: number;
       grade: string;
       subjects: string[]; // 字符串数组
       isActive: boolean;  // 布尔类型
   }
   ```

2. **类型注解**
   ```typescript
   // 函数参数和返回值类型
   function addStudent(name: string, age: number): Student {
       // 函数体
   }
   
   // 变量类型注解
   const students: Student[] = [];
   const nextId: number = 1;
   ```

3. **联合类型**
   ```typescript
   // 函数可能返回 Student 或 undefined
   findStudentById(id: number): Student | undefined {
       return this.students.find(student => student.id === id);
   }
   ```

4. **类和访问修饰符**
   ```typescript
   class StudentManager {
       private students: Student[] = [];  // 私有属性
       private scores: Score[] = [];
       
       public addStudent(...): Student {  // 公共方法
           // 方法实现
       }
   }
   ```

### 编译过程对比

**TypeScript 源码特点**：
- 明确的类型定义
- 接口约束
- 访问修饰符
- 类型检查

**编译后的 JavaScript**：
- 移除了所有类型注解
- 保留了运行时逻辑
- 转换为标准 JavaScript 语法

## 🎯 关键概念总结

### 1. 类型注解的价值

```typescript
// 没有类型注解的 JavaScript
function calculate(a, b, operation) {
    if (operation === 'add') return a + b;
    if (operation === 'multiply') return a * b;
    return 0;
}

// 有类型注解的 TypeScript
type Operation = 'add' | 'multiply';

function calculate(a: number, b: number, operation: Operation): number {
    if (operation === 'add') return a + b;
    if (operation === 'multiply') return a * b;
    return 0;
}

// TypeScript 版本的优势：
// 1. 参数类型明确，避免传入错误类型
// 2. 返回值类型明确
// 3. operation 参数只能是指定的字符串
// 4. IDE 提供更好的代码提示
```

### 2. 接口的作用

```typescript
// 接口定义了对象的结构
interface User {
    id: number;
    name: string;
    email?: string; // 可选属性
    readonly createdAt: Date; // 只读属性
}

// 使用接口约束对象结构
function createUser(userData: User): User {
    return {
        ...userData,
        createdAt: new Date() // 只能在创建时设置
    };
}
```

### 3. 编译时错误检查

```typescript
// TypeScript 在编译时就能发现这些错误：

interface Product {
    id: number;
    name: string;
    price: number;
}

function displayProduct(product: Product) {
    // console.log(product.nam); // ❌ 编译错误：属性名拼写错误
    // console.log(product.price.toUpperCase()); // ❌ 编译错误：number 没有 toUpperCase 方法
    console.log(product.name.toUpperCase()); // ✅ 正确
}
```

## 🛠️ 实践练习

### 练习 1：基础类型练习

创建一个简单的计算器程序：

```typescript
// calculator.ts
// TODO: 定义计算器接口
// TODO: 实现基本的加减乘除功能
// TODO: 添加错误处理
// TODO: 添加历史记录功能
```

### 练习 2：图书管理系统

```typescript
// library.ts
// TODO: 定义 Book 接口
// TODO: 定义 Library 类
// TODO: 实现借书、还书功能
// TODO: 实现搜索功能
```

### 练习 3：待办事项管理

```typescript
// todo.ts
// TODO: 定义 TodoItem 接口
// TODO: 实现添加、删除、标记完成功能
// TODO: 实现按状态筛选功能
```

## 🔗 相关资源

- [TypeScript Playground](https://www.typescriptlang.org/play) - 在线编写和测试 TypeScript
- [TypeScript 官方教程](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [VS Code TypeScript 调试](https://code.visualstudio.com/docs/typescript/typescript-debugging)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 创建和编译 TypeScript 文件
- [ ] 使用基本的类型注解
- [ ] 定义和使用接口
- [ ] 创建简单的类
- [ ] 理解编译过程和输出结果
- [ ] 处理基本的错误情况
- [ ] 使用 TypeScript 的开发工具


**恭喜！** 你已经完成了第一个 TypeScript 程序。接下来让我们深入学习 [基础类型系统](../02-基础类型/01-基本数据类型.md) 🚀