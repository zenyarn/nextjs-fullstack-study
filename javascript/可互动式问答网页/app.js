// 应用主逻辑
class QuizApp {
    constructor() {
        this.currentStage = null;
        this.currentQuestionIndex = 0;
        this.questions = [];
        this.selectedAnswers = [];
        this.answeredQuestions = [];
        this.correctCount = 0;
        this.filteredQuestions = [];
        this.selectedTags = new Set();
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.showHomePage();
    }
    
    bindEvents() {
        // 首页事件
        document.querySelectorAll('.stage-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const stage = card.dataset.stage;
                this.startQuiz(stage);
            });
        });
        
        // 返回按钮
        document.getElementById('backBtn').addEventListener('click', () => {
            this.showHomePage();
        });
        
        // 提交按钮
        document.getElementById('submitBtn').addEventListener('click', () => {
            this.submitAnswer();
        });
        
        // 下一题按钮
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextQuestion();
        });
        
    }
    
    showHomePage() {
        document.getElementById('homePage').classList.add('active');
        document.getElementById('quizPage').classList.remove('active');
    }
    
    showQuizPage() {
        document.getElementById('homePage').classList.remove('active');
        document.getElementById('quizPage').classList.add('active');
    }
    
    startQuiz(stage) {
        this.currentStage = stage;
        this.currentQuestionIndex = 0;
        this.selectedAnswers = [];
        this.answeredQuestions = [];
        this.correctCount = 0;
        this.selectedTags.clear();
        
        // 加载题目
        this.loadQuestions(stage);
        
        // 显示答题页面
        this.showQuizPage();
        
        // 更新标题
        this.updateStageTitle(stage);
        
        // 显示第一题
        this.showQuestion();
    }
    
    loadQuestions(stage) {
        // 从题库加载对应阶段的题目
        const stageKey = `stage${stage}`;
        this.questions = questionsDB[stageKey] || [];
        this.filteredQuestions = [...this.questions];
        
        // 随机打乱题目顺序
        this.shuffleArray(this.filteredQuestions);
        
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    updateStageTitle(stage) {
        const titles = {
            1: '第一阶段 - JavaScript基础入门',
            2: '第二阶段 - 核心概念掌握',
            3: '第三阶段 - 进阶特性学习',
            4: '第四阶段 - 高级特性探索',
            5: '第五阶段 - 现代JavaScript应用',
            6: '第六阶段 - 性能与架构设计',
            7: '第七阶段 - 面试实战演练'
        };
        
        document.getElementById('stageTitle').textContent = titles[stage] || '';
    }
    
    showQuestion() {
        if (this.currentQuestionIndex >= this.filteredQuestions.length) {
            this.showQuizComplete();
            return;
        }
        
        const question = this.filteredQuestions[this.currentQuestionIndex];
        
        // 更新题目信息
        document.getElementById('questionNumber').textContent = `第 ${this.currentQuestionIndex + 1} 题`;
        document.getElementById('questionType').textContent = this.getQuestionTypeText(question.type);
        document.getElementById('questionText').textContent = question.question;
        
        // 显示标签
        this.showQuestionTags(question.tags);
        
        // 显示选项
        this.showOptions(question);
        
        // 重置状态
        this.resetQuestionState();
        
        // 更新进度
        this.updateProgress();
    }
    
    getQuestionTypeText(type) {
        const types = {
            'single': '单选题',
            'multiple': '多选题',
            'judge': '判断题'
        };
        return types[type] || '未知类型';
    }
    
    showQuestionTags(tags) {
        const container = document.getElementById('questionTags');
        container.innerHTML = '';
        
        tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'question-tag';
            tagElement.textContent = tag;
            container.appendChild(tagElement);
        });
    }
    
    showOptions(question) {
        const container = document.getElementById('optionsContainer');
        container.innerHTML = '';
        
        // 判断题特殊处理：生成"正确"和"错误"两个选项
        const options = question.type === 'judge' 
            ? ['正确', '错误'] 
            : question.options;
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            
            const inputType = question.type === 'multiple' ? 'checkbox' : 'radio';
            const inputName = question.type === 'multiple' ? `option-${index}` : 'question-option';
            
            optionElement.innerHTML = `
                <input type="${inputType}" name="${inputName}" value="${index}" id="option-${index}">
                <label for="option-${index}" class="option-text">${option}</label>
            `;
            
            container.appendChild(optionElement);
            
            // 添加点击事件
            optionElement.addEventListener('click', () => {
                this.selectOption(index, question.type);
            });
        });
    }
    
    selectOption(index, type) {
        const option = document.querySelectorAll('.option')[index];
        const input = option.querySelector('input');
        
        if (type === 'multiple') {
            input.checked = !input.checked;
            option.classList.toggle('selected', input.checked);
        } else {
            // 单选题和判断题
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
                opt.querySelector('input').checked = false;
            });
            input.checked = true;
            option.classList.add('selected');
        }
        
        // 检查是否可以选择提交
        this.checkCanSubmit();
    }
    
    checkCanSubmit() {
        const question = this.filteredQuestions[this.currentQuestionIndex];
        const selected = document.querySelectorAll('.option.selected').length;
        
        let canSubmit = false;
        if (question.type === 'multiple') {
            canSubmit = selected > 0;
        } else {
            canSubmit = selected === 1;
        }
        
        document.getElementById('submitBtn').disabled = !canSubmit;
    }
    
    submitAnswer() {
        const question = this.filteredQuestions[this.currentQuestionIndex];
        const selected = this.getSelectedAnswer();
        
        // 保存答案
        this.selectedAnswers.push(selected);
        this.answeredQuestions.push(this.currentQuestionIndex);
        
        // 检查答案
        const isCorrect = this.checkAnswer(question, selected);
        if (isCorrect) {
            this.correctCount++;
        }
        
        // 显示答案和解析
        this.showAnswer(question, selected, isCorrect);
        
        // 显示下一题按钮
        document.getElementById('submitBtn').classList.add('hidden');
        document.getElementById('nextBtn').classList.remove('hidden');
    }
    
    getSelectedAnswer() {
        const question = this.filteredQuestions[this.currentQuestionIndex];
        const selected = [];
        
        document.querySelectorAll('.option').forEach((option, index) => {
            if (option.querySelector('input').checked) {
                selected.push(index);
            }
        });
        
        return question.type === 'multiple' ? selected : selected[0];
    }
    
    checkAnswer(question, selected) {
        if (question.type === 'multiple') {
            // 多选题：比较数组
            if (selected.length !== question.correct.length) return false;
            return selected.every(index => question.correct.includes(index));
        } else if (question.type === 'judge') {
            // 判断题
            return selected === (question.answer ? 0 : 1);
        } else {
            // 单选题
            return selected === question.correct;
        }
    }
    
    showAnswer(question, selected, isCorrect) {
        // 标记选项
        document.querySelectorAll('.option').forEach((option, index) => {
            if (question.type === 'multiple') {
                if (question.correct.includes(index)) {
                    option.classList.add('correct');
                } else if (selected.includes(index)) {
                    option.classList.add('incorrect');
                }
            } else if (question.type === 'judge') {
                const correctIndex = question.answer ? 0 : 1;
                if (index === correctIndex) {
                    option.classList.add('correct');
                } else if (selected === index) {
                    option.classList.add('incorrect');
                }
            } else {
                if (index === question.correct) {
                    option.classList.add('correct');
                } else if (selected === index) {
                    option.classList.add('incorrect');
                }
            }
        });
        
        // 显示解析
        this.showExplanation(question, selected, isCorrect);
    }
    
    showExplanation(question, selected, isCorrect) {
        const container = document.getElementById('explanationContainer');
        container.classList.add('show');
        
        // 正确答案
        let correctText = '';
        if (question.type === 'multiple') {
            correctText = question.correct.map(i => question.options[i]).join(', ');
        } else if (question.type === 'judge') {
            correctText = question.answer ? '正确' : '错误';
        } else {
            correctText = question.options[question.correct];
        }
        
        document.getElementById('correctAnswer').textContent = correctText;
        document.getElementById('correctExplanation').textContent = question.explanation.correct;
        
        // 错误选项分析
        const wrongContainer = document.getElementById('wrongExplanations');
        wrongContainer.innerHTML = '';
        
        if (question.type === 'multiple') {
            question.options.forEach((option, index) => {
                if (!question.correct.includes(index)) {
                    const wrongItem = document.createElement('div');
                    wrongItem.className = 'wrong-answer-item';
                    wrongItem.innerHTML = `
                        <strong>${option}</strong>
                        <p>${question.explanation.wrong.find(w => w.includes(option)) || '这是一个错误选项'}</p>
                    `;
                    wrongContainer.appendChild(wrongItem);
                }
            });
        } else if (question.type === 'judge') {
            const wrongItem = document.createElement('div');
            wrongItem.className = 'wrong-answer-item';
            wrongItem.innerHTML = `
                <strong>${question.answer ? '错误' : '正确'}</strong>
                <p>${question.explanation.wrong}</p>
            `;
            wrongContainer.appendChild(wrongItem);
        } else {
            question.options.forEach((option, index) => {
                if (index !== question.correct) {
                    const wrongItem = document.createElement('div');
                    wrongItem.className = 'wrong-answer-item';
                    wrongItem.innerHTML = `
                        <strong>${option}</strong>
                        <p>${question.explanation.wrong[index]}</p>
                    `;
                    wrongContainer.appendChild(wrongItem);
                }
            });
        }
    }
    
    nextQuestion() {
        this.currentQuestionIndex++;
        this.showQuestion();
    }
    
    resetQuestionState() {
        // 隐藏解析
        document.getElementById('explanationContainer').classList.remove('show');
        
        // 重置按钮
        document.getElementById('submitBtn').disabled = true;
        document.getElementById('submitBtn').classList.remove('hidden');
        document.getElementById('nextBtn').classList.add('hidden');
    }
    
    updateProgress() {
        const total = this.filteredQuestions.length;
        const answered = this.answeredQuestions.length;
        const accuracy = answered > 0 ? Math.round((this.correctCount / answered) * 100) : 0;
        
        document.getElementById('questionProgress').textContent = `已答: ${answered}/${total}`;
        document.getElementById('accuracy').textContent = `正确率: ${accuracy}%`;
    }
    
    
    showQuizComplete() {
        const total = this.filteredQuestions.length;
        const accuracy = Math.round((this.correctCount / total) * 100);
        
        const container = document.querySelector('.question-container');
        container.innerHTML = `
            <div class="quiz-complete">
                <h2>答题完成！</h2>
                <div class="quiz-stats">
                    <div class="stat-item">
                        <span class="stat-label">总题数</span>
                        <span class="stat-value">${total}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">正确数</span>
                        <span class="stat-value">${this.correctCount}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">正确率</span>
                        <span class="stat-value">${accuracy}%</span>
                    </div>
                </div>
                <button class="restart-btn" onclick="app.startQuiz(${this.currentStage})">重新开始</button>
                <button class="back-home-btn" onclick="app.showHomePage()">返回首页</button>
            </div>
        `;
        
        // 添加完成页面样式（白色主题）
        if (!document.getElementById('quizCompleteStyle')) {
            const style = document.createElement('style');
            style.id = 'quizCompleteStyle';
            style.textContent = `
                .quiz-complete {
                    text-align: center;
                    padding: 40px;
                }
                .quiz-complete h2 {
                    font-size: 1.6rem;
                    color: #222;
                    margin-bottom: 30px;
                    font-weight: 500;
                }
                .quiz-stats {
                    display: flex;
                    justify-content: center;
                    gap: 40px;
                    margin-bottom: 40px;
                }
                .stat-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .stat-label {
                    font-size: 0.95rem;
                    color: #666;
                    margin-bottom: 10px;
                }
                .stat-value {
                    font-size: 1.8rem;
                    font-weight: 500;
                    color: #333;
                }
                .restart-btn, .back-home-btn {
                    background-color: #000;
                    color: #fff;
                    border: 1px solid #000;
                    padding: 12px 28px;
                    border-radius: 4px;
                    font-size: 0.95rem;
                    cursor: pointer;
                    margin: 8px;
                    transition: all 0.2s ease;
                }
                .restart-btn:hover, .back-home-btn:hover {
                    background-color: #333;
                    border-color: #333;
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// 初始化应用
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new QuizApp();
});
