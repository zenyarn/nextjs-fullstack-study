/**
 * TypeScript 学习路线 - 答题系统核心引擎
 * 负责处理答题逻辑、进度跟踪、结果统计等核心功能
 */

class QuizEngine {
    constructor() {
        this.currentStage = null;
        this.currentQuestionIndex = 0;
        this.questions = [];
        this.userAnswers = [];
        this.startTime = null;
        this.endTime = null;
        this.score = 0;
        this.totalQuestions = 0;
        
        // 绑定事件处理器
        this.bindEvents();
    }

    /**
     * 绑定页面事件
     */
    bindEvents() {
        // 阶段选择事件
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('stage-card')) {
                const stage = e.target.dataset.stage;
                this.startQuiz(stage);
            }
        });

        // 答案选择事件
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('option-btn')) {
                this.selectAnswer(e.target);
            }
        });

        // 导航按钮事件
        document.addEventListener('click', (e) => {
            if (e.target.id === 'prev-btn') {
                this.previousQuestion();
            } else if (e.target.id === 'next-btn') {
                this.nextQuestion();
            } else if (e.target.id === 'submit-btn') {
                this.submitQuiz();
            } else if (e.target.id === 'restart-btn') {
                this.restartQuiz();
            } else if (e.target.id === 'back-home-btn') {
                this.backToHome();
            }
        });

        // 键盘快捷键支持
        document.addEventListener('keydown', (e) => {
            if (this.currentStage && document.getElementById('quiz-container').style.display !== 'none') {
                switch(e.key) {
                    case 'ArrowLeft':
                        this.previousQuestion();
                        break;
                    case 'ArrowRight':
                        this.nextQuestion();
                        break;
                    case '1':
                    case '2':
                    case '3':
                    case '4':
                        const optionIndex = parseInt(e.key) - 1;
                        const options = document.querySelectorAll('.option-btn');
                        if (options[optionIndex]) {
                            this.selectAnswer(options[optionIndex]);
                        }
                        break;
                }
            }
        });
    }

    /**
     * 开始答题
     * @param {string} stage - 阶段名称
     */
    async startQuiz(stage) {
        try {
            this.currentStage = stage;
            this.currentQuestionIndex = 0;
            this.userAnswers = [];
            this.score = 0;
            this.startTime = new Date();
            
            // 加载题目数据
            await this.loadQuestions(stage);
            
            // 显示答题界面
            this.showQuizInterface();
            
            // 显示第一题
            this.displayQuestion();
            
        } catch (error) {
            console.error('启动答题失败:', error);
            alert('加载题目失败，请稍后重试');
        }
    }

    /**
     * 加载题目数据
     * @param {string} stage - 阶段名称
     */
    async loadQuestions(stage) {
        const response = await fetch(`stages/${stage}/questions.json`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        this.questions = data.questions;
        this.totalQuestions = this.questions.length;
        
        // 初始化用户答案数组
        this.userAnswers = new Array(this.totalQuestions).fill(null);
    }

    /**
     * 显示答题界面
     */
    showQuizInterface() {
        document.getElementById('home-container').style.display = 'none';
        document.getElementById('quiz-container').style.display = 'block';
        document.getElementById('result-container').style.display = 'none';
        
        // 更新阶段标题
        const stageNames = {
            'basics': '基础语法',
            'advanced': '高级特性',
            'generics': '泛型编程',
            'decorators': '装饰器',
            'project': '实战项目'
        };
        document.getElementById('stage-title').textContent = stageNames[this.currentStage] || this.currentStage;
    }

    /**
     * 显示当前题目
     */
    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;

        // 更新进度信息
        document.getElementById('question-number').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.totalQuestions;
        
        // 更新进度条
        const progress = ((this.currentQuestionIndex + 1) / this.totalQuestions) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        
        // 显示题目内容
        document.getElementById('question-title').textContent = question.title;
        document.getElementById('question-description').textContent = question.description;
        
        // 显示代码（如果有）
        const codeContainer = document.getElementById('code-container');
        if (question.code) {
            codeContainer.style.display = 'block';
            document.getElementById('question-code').textContent = question.code;
            // 使用 Prism.js 进行语法高亮（如果可用）
            if (typeof Prism !== 'undefined') {
                Prism.highlightElement(document.getElementById('question-code'));
            }
        } else {
            codeContainer.style.display = 'none';
        }
        
        // 显示选项
        this.displayOptions(question.options);
        
        // 更新导航按钮状态
        this.updateNavigationButtons();
        
        // 显示难度和分类
        document.getElementById('question-difficulty').textContent = question.difficulty;
        document.getElementById('question-category').textContent = question.category;
    }

    /**
     * 显示选项
     * @param {Array} options - 选项数组
     */
    displayOptions(options) {
        const container = document.getElementById('options-container');
        container.innerHTML = '';
        
        options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.dataset.optionId = option.id;
            button.innerHTML = `
                <span class="option-letter">${option.id}</span>
                <span class="option-text">${option.text}</span>
            `;
            
            // 如果用户已经选择了答案，显示选中状态
            if (this.userAnswers[this.currentQuestionIndex] === option.id) {
                button.classList.add('selected');
            }
            
            container.appendChild(button);
        });
    }

    /**
     * 选择答案
     * @param {HTMLElement} optionElement - 选项元素
     */
    selectAnswer(optionElement) {
        // 移除其他选项的选中状态
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 添加当前选项的选中状态
        optionElement.classList.add('selected');
        
        // 保存用户答案
        const selectedAnswer = optionElement.dataset.optionId;
        this.userAnswers[this.currentQuestionIndex] = selectedAnswer;
        
        // 更新导航按钮状态
        this.updateNavigationButtons();
        
        // 添加选择反馈动画
        optionElement.style.transform = 'scale(0.95)';
        setTimeout(() => {
            optionElement.style.transform = 'scale(1)';
        }, 150);
    }

    /**
     * 上一题
     */
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    /**
     * 下一题
     */
    nextQuestion() {
        if (this.currentQuestionIndex < this.totalQuestions - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }

    /**
     * 更新导航按钮状态
     */
    updateNavigationButtons() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');
        
        // 上一题按钮
        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        // 下一题按钮
        nextBtn.disabled = this.currentQuestionIndex === this.totalQuestions - 1;
        
        // 提交按钮 - 只在最后一题且已选择答案时显示
        const isLastQuestion = this.currentQuestionIndex === this.totalQuestions - 1;
        const hasAnswer = this.userAnswers[this.currentQuestionIndex] !== null;
        
        if (isLastQuestion) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
            submitBtn.disabled = !hasAnswer;
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }
    }

    /**
     * 提交答题
     */
    submitQuiz() {
        // 检查是否所有题目都已回答
        const unansweredQuestions = this.userAnswers.filter(answer => answer === null).length;
        
        if (unansweredQuestions > 0) {
            const confirmSubmit = confirm(`还有 ${unansweredQuestions} 道题未回答，确定要提交吗？`);
            if (!confirmSubmit) {
                return;
            }
        }
        
        this.endTime = new Date();
        this.calculateScore();
        this.showResults();
    }

    /**
     * 计算分数
     */
    calculateScore() {
        this.score = 0;
        
        this.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correctAnswer) {
                this.score++;
            }
        });
    }

    /**
     * 显示结果
     */
    showResults() {
        document.getElementById('quiz-container').style.display = 'none';
        document.getElementById('result-container').style.display = 'block';
        
        // 计算统计数据
        const correctAnswers = this.score;
        const wrongAnswers = this.totalQuestions - correctAnswers;
        const accuracy = Math.round((correctAnswers / this.totalQuestions) * 100);
        const timeTaken = Math.round((this.endTime - this.startTime) / 1000);
        const avgTimePerQuestion = Math.round(timeTaken / this.totalQuestions);
        
        // 更新结果显示
        document.getElementById('final-score').textContent = `${correctAnswers}/${this.totalQuestions}`;
        document.getElementById('accuracy-rate').textContent = `${accuracy}%`;
        document.getElementById('time-taken').textContent = this.formatTime(timeTaken);
        document.getElementById('avg-time').textContent = `${avgTimePerQuestion}秒`;
        
        // 显示等级评价
        const grade = this.calculateGrade(accuracy);
        document.getElementById('grade-text').textContent = grade.text;
        document.getElementById('grade-description').textContent = grade.description;
        
        // 更新进度环
        this.updateProgressRing(accuracy);
        
        // 显示详细结果
        this.displayDetailedResults();
    }

    /**
     * 计算等级评价
     * @param {number} accuracy - 准确率
     * @returns {Object} 等级信息
     */
    calculateGrade(accuracy) {
        if (accuracy >= 90) {
            return { text: '优秀', description: '掌握程度很好，继续保持！' };
        } else if (accuracy >= 80) {
            return { text: '良好', description: '基本掌握，还有提升空间。' };
        } else if (accuracy >= 70) {
            return { text: '及格', description: '需要加强练习和理解。' };
        } else {
            return { text: '需要努力', description: '建议重新学习相关知识点。' };
        }
    }

    /**
     * 更新进度环
     * @param {number} percentage - 百分比
     */
    updateProgressRing(percentage) {
        const circle = document.querySelector('.progress-ring-circle');
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;
        
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    /**
     * 显示详细结果
     */
    displayDetailedResults() {
        const container = document.getElementById('detailed-results');
        container.innerHTML = '';
        
        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            
            const resultItem = document.createElement('div');
            resultItem.className = `result-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            resultItem.innerHTML = `
                <div class="result-header">
                    <span class="question-num">第 ${index + 1} 题</span>
                    <span class="result-status ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? '✓ 正确' : '✗ 错误'}
                    </span>
                </div>
                <div class="result-content">
                    <h4>${question.title}</h4>
                    <p class="question-desc">${question.description}</p>
                    ${userAnswer ? `<p class="user-answer">你的答案: ${userAnswer}</p>` : '<p class="user-answer">未回答</p>'}
                    <p class="correct-answer">正确答案: ${question.correctAnswer}</p>
                    <p class="explanation">${question.explanation}</p>
                    ${question.hint ? `<p class="hint">💡 提示: ${question.hint}</p>` : ''}
                </div>
            `;
            
            container.appendChild(resultItem);
        });
    }

    /**
     * 格式化时间
     * @param {number} seconds - 秒数
     * @returns {string} 格式化的时间字符串
     */
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}分${remainingSeconds}秒`;
    }

    /**
     * 重新开始答题
     */
    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = new Array(this.totalQuestions).fill(null);
        this.score = 0;
        this.startTime = new Date();
        
        this.showQuizInterface();
        this.displayQuestion();
    }

    /**
     * 返回首页
     */
    backToHome() {
        document.getElementById('quiz-container').style.display = 'none';
        document.getElementById('result-container').style.display = 'none';
        document.getElementById('home-container').style.display = 'block';
        
        // 重置状态
        this.currentStage = null;
        this.currentQuestionIndex = 0;
        this.questions = [];
        this.userAnswers = [];
        this.score = 0;
    }

    /**
     * 获取学习建议
     * @param {number} accuracy - 准确率
     * @returns {Array} 建议列表
     */
    getStudySuggestions(accuracy) {
        const suggestions = [];
        
        if (accuracy < 70) {
            suggestions.push('建议重新学习基础概念');
            suggestions.push('多做练习题加深理解');
            suggestions.push('查阅官方文档和教程');
        } else if (accuracy < 85) {
            suggestions.push('继续练习提高熟练度');
            suggestions.push('关注错误题目的知识点');
            suggestions.push('尝试更高难度的题目');
        } else {
            suggestions.push('保持良好的学习状态');
            suggestions.push('可以尝试实际项目应用');
            suggestions.push('分享经验帮助他人学习');
        }
        
        return suggestions;
    }
}

// 初始化答题引擎
const quizEngine = new QuizEngine();

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizEngine;
}