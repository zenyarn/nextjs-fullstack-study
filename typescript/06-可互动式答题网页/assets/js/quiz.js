/**
 * TypeScript 学习系统 - 答题界面核心功能
 * 现代化交互式答题系统
 * 
 * 功能特性：
 * - 题目加载与显示
 * - 答题逻辑处理
 * - 进度跟踪管理
 * - 结果统计分析
 * - 用户体验优化
 */

class QuizSystem {
    constructor(pageConfig = {}) {
        // 系统配置
        this.config = {
            totalQuestions: 50,
            autoNext: true,
            showExplanation: true,
            soundEffects: false,
            theme: 'auto',
            stage: 'beginner',
            questionsFile: './questions.json',
            ...pageConfig  // 合并页面特定配置
        };
        
        // 答题状态
        this.state = {
            currentQuestion: 0,
            questions: [],
            userAnswers: {},
            correctAnswers: {},
            startTime: null,
            endTime: null,
            bookmarkedQuestions: new Set(),
            skippedQuestions: new Set()
        };
        
        // DOM 元素缓存
        this.elements = {};
        
        // 防止重复跳转的标志
        this.isNavigating = false;
        this.autoNextTimer = null;
        
        // 初始化系统
        this.init();
    }
    
    /**
     * 系统初始化
     */
    async init() {
        try {
            // 缓存DOM元素
            this.cacheElements();
            
            // 加载题库数据
            await this.loadQuestions();
            
            // 初始化界面
            this.initializeUI();
            
            // 绑定事件监听器
            this.bindEventListeners();
            
            // 加载用户设置
            this.loadSettings();
            
            // 开始答题
            this.startQuiz();
            
            console.log('Quiz system initialized successfully');
        } catch (error) {
            console.error('Failed to initialize quiz system:', error);
            this.showError('系统初始化失败，请刷新页面重试');
        }
    }
    
    /**
     * 缓存DOM元素
     */
    cacheElements() {
        this.elements = {
            // 进度相关
            currentQuestion: document.getElementById('current-question'),
            totalQuestions: document.getElementById('total-questions'),
            progressFill: document.getElementById('progress-fill'),
            
            // 统计相关
            answeredCount: document.getElementById('answered-count'),
            correctCount: document.getElementById('correct-count'),
            remainingCount: document.getElementById('remaining-count'),
            
            // 题目相关
            questionNumber: document.getElementById('question-number'),
            questionTitle: document.getElementById('question-title'),
            questionDescription: document.getElementById('question-description'),
            codeBlock: document.getElementById('code-block'),
            questionOptions: document.getElementById('question-options'),
            questionExplanation: document.getElementById('question-explanation'),
            questionDifficulty: document.getElementById('question-difficulty'),
            questionCategory: document.getElementById('question-category'),
            
            // 导航相关
            questionNav: document.getElementById('question-nav'),
            
            // 控制按钮
            submitBtn: document.getElementById('submit-btn'),
            nextBtn: document.getElementById('next-btn'),
            skipBtn: document.getElementById('skip-btn'),
            hintBtn: document.getElementById('hint-btn'),
            
            // 结果面板
            resultsPanel: document.getElementById('results-panel'),
            finalScore: document.getElementById('final-score'),
            finalCorrect: document.getElementById('final-correct'),
            finalAccuracy: document.getElementById('final-accuracy'),
            finalTime: document.getElementById('final-time'),
            
            // 模态框
            helpModal: document.getElementById('help-modal'),
            settingsModal: document.getElementById('settings-modal')
        };
    }
    
    /**
     * 加载题库数据
     */
    async loadQuestions() {
        try {
            // 首先尝试使用嵌入的JavaScript数据（解决CORS问题）
            const embeddedData = this.tryLoadEmbeddedData();
            if (embeddedData) {
                console.log('✅ 使用嵌入的JavaScript数据，避免CORS问题');
                this.state.questions = embeddedData.questions || [];
                this.updateTotalQuestions();
                return;
            }
            
            // 检测当前协议，如果是file://协议则显示提示信息
            const isFileProtocol = window.location.protocol === 'file:';
            if (isFileProtocol) {
                console.warn('检测到file://协议，且未找到嵌入数据，无法通过fetch加载本地JSON文件');
                this.showFileProtocolWarning();
                // 使用模拟数据作为后备方案
                this.state.questions = this.generateSampleQuestions();
                this.updateTotalQuestions();
                return;
            }
            
            // 从当前页面URL获取阶段信息
            const currentPath = window.location.pathname;
            console.log('Current path:', currentPath);
            
            // 更灵活的路径匹配，支持不同的URL格式
            let stage = null;
            const stageMatch = currentPath.match(/\/stages\/(\w+)\//); 
            
            if (stageMatch) {
                stage = stageMatch[1];
            } else if (currentPath.includes('/practical/')) {
                stage = 'practical';
            } else if (currentPath.includes('/beginner/')) {
                stage = 'beginner';
            } else if (currentPath.includes('/intermediate/')) {
                stage = 'intermediate';
            } else if (currentPath.includes('/advanced/')) {
                stage = 'advanced';
            } else if (currentPath.includes('/interview/')) {
                stage = 'interview';
            }
            
            if (stage) {
                const questionsUrl = `./questions.json`;
                
                console.log(`Loading questions from: ${questionsUrl} for stage: ${stage}`);
                
                const response = await fetch(questionsUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                this.state.questions = data.questions || [];
                
                console.log(`Successfully loaded ${this.state.questions.length} questions for stage: ${stage}`);
            } else {
                // 如果无法确定阶段，使用模拟数据
                console.warn('Could not determine stage from URL, using sample questions');
                this.state.questions = this.generateSampleQuestions();
            }
            
            // 验证题目数据格式
            if (this.state.questions.length === 0) {
                throw new Error('没有找到题目数据');
            }
            
            // 验证第一道题目的格式
            const firstQuestion = this.state.questions[0];
            if (!firstQuestion.options || !Array.isArray(firstQuestion.options)) {
                throw new Error('题目数据格式不正确：缺少选项数据');
            }
            
            console.log('Sample question options:', firstQuestion.options);

            this.updateTotalQuestions();

        } catch (error) {
            console.error('Failed to load questions:', error);
            console.error('Error details:', error.message);
            
            // 如果加载失败，使用模拟数据作为后备
            console.warn('Falling back to sample questions');
            this.state.questions = this.generateSampleQuestions();
            this.updateTotalQuestions();

            // 更新总题数显示
            if (this.elements.totalQuestions) {
                this.elements.totalQuestions.textContent = this.state.questions.length;
            }

            this.config.totalQuestions = this.state.questions.length;
        }
    }
    
    /**
     * 更新总题数显示
     */
    /**
     * 尝试加载嵌入的JavaScript数据
     * 根据当前页面路径确定阶段，然后查找对应的全局数据变量
     * @returns {Object|null} 题库数据对象或null
     */
    tryLoadEmbeddedData() {
        try {
            // 从当前页面URL获取阶段信息
            const currentPath = window.location.pathname;
            let stage = null;
            
            // 更灵活的路径匹配，支持不同的URL格式
            const stageMatch = currentPath.match(/\/stages\/(\w+)\//); 
            
            if (stageMatch) {
                stage = stageMatch[1];
            } else if (currentPath.includes('/practical/')) {
                stage = 'practical';
            } else if (currentPath.includes('/beginner/')) {
                stage = 'beginner';
            } else if (currentPath.includes('/intermediate/')) {
                stage = 'intermediate';
            } else if (currentPath.includes('/advanced/')) {
                stage = 'advanced';
            } else if (currentPath.includes('/interview/')) {
                stage = 'interview';
            }
            
            if (!stage) {
                console.log('无法确定当前阶段，跳过嵌入数据加载');
                return null;
            }
            
            // 根据阶段查找对应的全局数据变量
            const dataVariables = {
                'beginner': 'BEGINNER_QUESTIONS_DATA',
                'intermediate': 'INTERMEDIATE_QUESTIONS_DATA', 
                'advanced': 'ADVANCED_QUESTIONS_DATA',
                'practical': 'PRACTICAL_QUESTIONS_DATA',
                'interview': 'INTERVIEW_QUESTIONS_DATA'
            };
            
            const variableName = dataVariables[stage];
            if (variableName && window[variableName]) {
                console.log(`找到嵌入数据: ${variableName}，包含 ${window[variableName].questions.length} 道题目`);
                return window[variableName];
            }
            
            console.log(`未找到阶段 ${stage} 的嵌入数据变量: ${variableName}`);
            return null;
            
        } catch (error) {
            console.error('加载嵌入数据时出错:', error);
            return null;
        }
    }

    updateTotalQuestions() {
        if (this.elements.totalQuestions) {
            this.elements.totalQuestions.textContent = this.state.questions.length;
        }
        this.config.totalQuestions = this.state.questions.length;
    }

    /**
     * 显示file://协议警告信息
     */
    showFileProtocolWarning() {
        const warningMessage = `
            <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 20px; margin: 20px 0; color: #856404;">
                <h3 style="margin: 0 0 15px 0; color: #856404;">⚠️ 题库加载提示</h3>
                <p style="margin: 0 0 10px 0; line-height: 1.6;">检测到您正在通过文件资源管理器直接打开网页，由于浏览器安全限制，无法加载本地题库文件。</p>
                <p style="margin: 0 0 15px 0; line-height: 1.6;"><strong>解决方案：</strong></p>
                <ul style="margin: 0 0 15px 20px; line-height: 1.6;">
                    <li>使用本地服务器（如Live Server、http-server等）打开网页</li>
                    <li>或者将文件部署到Web服务器上访问</li>
                </ul>
                <p style="margin: 0; line-height: 1.6; font-size: 14px; opacity: 0.8;">当前将使用示例题目进行演示。</p>
            </div>
        `;
        
        // 在题目区域显示警告信息
        const questionContent = document.querySelector('.question-content');
        if (questionContent) {
            questionContent.innerHTML = warningMessage;
        }
        
        // 同时在控制台输出详细信息
        console.group('📋 题库加载问题诊断');
        console.warn('当前协议:', window.location.protocol);
        console.warn('当前URL:', window.location.href);
        console.info('推荐解决方案:');
        console.info('1. 使用 Live Server 扩展（VS Code）');
        console.info('2. 使用 http-server: npm install -g http-server && http-server');
        console.info('3. 使用 Python: python -m http.server 8000');
        console.groupEnd();
    }
    
    /**
     * 生成示例题目数据
     */
    generateSampleQuestions() {
        const questions = [];
        const categories = ['类型系统', '接口定义', '泛型编程', '装饰器', '模块系统'];
        const difficulties = ['基础', '中级', '高级'];
        
        for (let i = 1; i <= 50; i++) {
            questions.push({
                id: i,
                title: `TypeScript 基础题目 ${i}`,
                description: `这是第 ${i} 道关于 TypeScript 的题目。请根据题目描述选择正确答案。`,
                code: i % 3 === 0 ? `// TypeScript 代码示例\ninterface User {\n  id: number;\n  name: string;\n  email?: string;\n}\n\nconst user: User = {\n  id: 1,\n  name: 'John Doe'\n};` : null,
                options: [
                    { id: 'A', text: `选项 A - 这是第 ${i} 题的第一个选项` },
                    { id: 'B', text: `选项 B - 这是第 ${i} 题的第二个选项` },
                    { id: 'C', text: `选项 C - 这是第 ${i} 题的第三个选项` },
                    { id: 'D', text: `选项 D - 这是第 ${i} 题的第四个选项` }
                ],
                correctAnswer: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)],
                explanation: `这道题的正确答案解析：题目 ${i} 考查的是 TypeScript 的基础概念，正确答案的原因是...`,
                category: categories[Math.floor(Math.random() * categories.length)],
                difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
                hint: `提示：这道题考查的是 TypeScript 的基础语法，注意观察代码中的类型定义。`
            });
        }
        
        return questions;
    }
    
    /**
     * 初始化用户界面
     */
    initializeUI() {
        // 生成题目导航
        this.generateQuestionNavigation();
        
        // 初始化统计显示
        this.updateStatistics();
        
        // 设置初始进度
        this.updateProgress();
    }
    
    /**
     * 生成题目导航按钮
     */
    generateQuestionNavigation() {
        if (!this.elements.questionNav) return;
        
        this.elements.questionNav.innerHTML = '';
        
        for (let i = 0; i < this.config.totalQuestions; i++) {
            const button = document.createElement('button');
            button.className = `nav-btn btn-animated animate-scale-in animate-delay-${(i % 10) * 50}`;
            button.textContent = i + 1;
            button.setAttribute('data-question', i);
            button.addEventListener('click', () => this.goToQuestion(i));
            
            if (i === 0) {
                button.classList.add('current');
            }
            
            this.elements.questionNav.appendChild(button);
        }
    }
    
    /**
     * 绑定事件监听器
     */
    bindEventListeners() {
        // 键盘快捷键
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // 选项点击事件
        if (this.elements.questionOptions) {
            this.elements.questionOptions.addEventListener('click', (e) => {
                if (e.target.closest('.option')) {
                    this.selectOption(e.target.closest('.option'));
                }
            });
        }
        
        // 控制按钮事件
        if (this.elements.submitBtn) {
            this.elements.submitBtn.addEventListener('click', () => this.submitAnswer());
        }
        
        if (this.elements.nextBtn) {
            this.elements.nextBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        if (this.elements.skipBtn) {
            this.elements.skipBtn.addEventListener('click', () => this.skipQuestion());
        }
        
        if (this.elements.hintBtn) {
            this.elements.hintBtn.addEventListener('click', () => this.showHint());
        }
    }
    
    /**
     * 开始答题
     */
    startQuiz() {
        this.state.startTime = new Date();
        this.loadQuestion(0);
    }
    
    /**
     * 加载指定题目
     */
    loadQuestion(index) {
        if (index < 0 || index >= this.state.questions.length) {
            console.error('Invalid question index:', index);
            return;
        }
        
        this.state.currentQuestion = index;
        const question = this.state.questions[index];
        
        // 更新题目内容
        this.updateQuestionContent(question);
        
        // 更新导航状态
        this.updateNavigationState();
        
        // 更新进度
        this.updateProgress();
        
        // 重置控制按钮状态
        this.resetControlButtons();
        
        // 隐藏解析
        this.hideExplanation();
        
        // 恢复用户之前的选择
        this.restoreUserSelection();
    }
    
    /**
     * 更新题目内容
     */
    updateQuestionContent(question) {
        // 更新题目编号
        if (this.elements.questionNumber) {
            this.elements.questionNumber.textContent = this.state.currentQuestion + 1;
        }
        
        // 更新题目标题
        if (this.elements.questionTitle) {
            this.elements.questionTitle.textContent = question.title;
        }
        
        // 更新题目描述
        if (this.elements.questionDescription) {
            this.elements.questionDescription.textContent = question.description;
        }
        
        // 更新代码块
        if (this.elements.codeBlock) {
            if (question.code) {
                this.elements.codeBlock.innerHTML = `<pre><code>${this.escapeHtml(question.code)}</code></pre>`;
                this.elements.codeBlock.style.display = 'block';
            } else {
                this.elements.codeBlock.style.display = 'none';
            }
        }
        
        // 更新题目标签
        if (this.elements.questionDifficulty) {
            this.elements.questionDifficulty.textContent = question.difficulty;
        }
        
        if (this.elements.questionCategory) {
            this.elements.questionCategory.textContent = question.category;
        }
        
        // 更新选项
        this.updateQuestionOptions(question.options);
    }
    
    /**
     * 更新题目选项
     */
    updateQuestionOptions(options) {
        if (!this.elements.questionOptions) return;
        
        this.elements.questionOptions.innerHTML = '';
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = `option option-animated animate-fade-in-up animate-delay-${(index + 1) * 100}`;
            optionElement.setAttribute('data-option', option.id);
            
            optionElement.innerHTML = `
                <div class="option-label">${option.id}</div>
                <div class="option-text">${this.escapeHtml(option.text)}</div>
                <div class="option-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
            `;
            
            this.elements.questionOptions.appendChild(optionElement);
        });
    }
    
    /**
     * 选择选项
     */
    selectOption(optionElement) {
        if (!optionElement) return;
        
        // 移除其他选项的选中状态
        const allOptions = this.elements.questionOptions.querySelectorAll('.option');
        allOptions.forEach(option => option.classList.remove('selected'));
        
        // 选中当前选项
        optionElement.classList.add('selected');
        
        // 启用提交按钮
        if (this.elements.submitBtn) {
            this.elements.submitBtn.disabled = false;
        }
        
        // 记录用户选择
        const selectedOption = optionElement.getAttribute('data-option');
        this.state.userAnswers[this.state.currentQuestion] = selectedOption;
    }
    
    /**
     * 提交答案
     */
    submitAnswer() {
        const currentQuestion = this.state.questions[this.state.currentQuestion];
        const userAnswer = this.state.userAnswers[this.state.currentQuestion];
        
        if (!userAnswer) {
            this.showMessage('请选择一个答案', 'warning');
            return;
        }
        
        // 记录正确答案
        this.state.correctAnswers[this.state.currentQuestion] = currentQuestion.correctAnswer;
        
        // 显示答案结果
        this.showAnswerResult(userAnswer, currentQuestion.correctAnswer);
        
        // 显示解析
        if (this.config.showExplanation) {
            this.showExplanation(currentQuestion.explanation);
        }
        
        // 更新统计
        this.updateStatistics();
        
        // 更新导航状态
        this.updateQuestionNavStatus();
        
        // 更新控制按钮
        this.updateControlButtonsAfterSubmit();
        
        // 播放音效
        if (this.config.soundEffects) {
            this.playSound(userAnswer === currentQuestion.correctAnswer ? 'correct' : 'incorrect');
        }
        
        // 可控的自动跳转功能
        // 如果开启了自动进入下一题，且不是最后一题，则2秒后自动跳转
        if (this.config.autoNext && this.state.currentQuestion < this.state.questions.length - 1) {
            // 清除之前的定时器
            if (this.autoNextTimer) {
                clearTimeout(this.autoNextTimer);
            }
            
            this.autoNextTimer = setTimeout(() => {
                // 再次检查是否还在当前题目（防止用户手动跳转）
                if (!this.isNavigating && this.state.currentQuestion < this.state.questions.length - 1) {
                    this.nextQuestion();
                }
                this.autoNextTimer = null;
            }, 2000);
        }
    }
    
    /**
     * 显示答案结果
     */
    showAnswerResult(userAnswer, correctAnswer) {
        const allOptions = this.elements.questionOptions.querySelectorAll('.option');
        
        allOptions.forEach(option => {
            const optionId = option.getAttribute('data-option');
            
            if (optionId === correctAnswer) {
                option.classList.add('correct');
            } else if (optionId === userAnswer && userAnswer !== correctAnswer) {
                option.classList.add('incorrect');
            }
        });
    }
    
    /**
     * 显示题目解析
     */
    showExplanation(explanation) {
        if (!this.elements.questionExplanation) return;
        
        const explanationContent = this.elements.questionExplanation.querySelector('.explanation-content');
        if (explanationContent) {
            explanationContent.textContent = explanation;
        }
        
        this.elements.questionExplanation.style.display = 'block';
        
        // 平滑滚动到解析区域
        setTimeout(() => {
            this.elements.questionExplanation.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }, 100);
    }
    
    /**
     * 隐藏题目解析
     */
    hideExplanation() {
        if (this.elements.questionExplanation) {
            this.elements.questionExplanation.style.display = 'none';
        }
    }
    
    /**
     * 下一题
     */
    nextQuestion() {
        // 防止重复跳转
        if (this.isNavigating) {
            return;
        }
        
        this.isNavigating = true;
        
        // 清除自动跳转定时器
        if (this.autoNextTimer) {
            clearTimeout(this.autoNextTimer);
            this.autoNextTimer = null;
        }
        
        if (this.state.currentQuestion < this.state.questions.length - 1) {
            this.loadQuestion(this.state.currentQuestion + 1);
        } else {
            this.finishQuiz();
        }
        
        // 重置导航标志
        setTimeout(() => {
            this.isNavigating = false;
        }, 100);
    }
    
    /**
     * 跳过题目
     */
    skipQuestion() {
        this.state.skippedQuestions.add(this.state.currentQuestion);
        this.updateQuestionNavStatus();
        this.nextQuestion();
    }
    
    /**
     * 返回主页
     */
    goBack() {
        if (confirm('确定要返回主页吗？当前进度将会丢失。')) {
            window.location.href = '../../index.html';
        }
    }
    
    /**
     * 跳转到指定题目
     */
    goToQuestion(index) {
        // 防止重复跳转
        if (this.isNavigating) {
            return;
        }
        
        if (index >= 0 && index < this.state.questions.length) {
            this.isNavigating = true;
            
            // 清除自动跳转定时器
            if (this.autoNextTimer) {
                clearTimeout(this.autoNextTimer);
                this.autoNextTimer = null;
            }
            
            this.loadQuestion(index);
            
            // 重置导航标志
            setTimeout(() => {
                this.isNavigating = false;
            }, 100);
        }
    }
    
    /**
     * 显示提示
     */
    showHint() {
        const currentQuestion = this.state.questions[this.state.currentQuestion];
        if (currentQuestion.hint) {
            this.showMessage(currentQuestion.hint, 'info');
        } else {
            this.showMessage('此题暂无提示', 'info');
        }
    }
    
    /**
     * 更新进度
     */
    updateProgress() {
        const progress = ((this.state.currentQuestion + 1) / this.config.totalQuestions) * 100;
        
        if (this.elements.progressFill) {
            this.elements.progressFill.style.width = `${progress}%`;
        }
        
        if (this.elements.currentQuestion) {
            this.animateNumber(this.elements.currentQuestion, this.state.currentQuestion + 1);
        }
    }
    
    /**
     * 更新统计信息
     */
    updateStatistics() {
        const answeredCount = Object.keys(this.state.userAnswers).length;
        const correctCount = this.getCorrectAnswersCount();
        const remainingCount = this.config.totalQuestions - answeredCount;
        
        if (this.elements.answeredCount) {
            this.animateNumber(this.elements.answeredCount, answeredCount);
        }
        
        if (this.elements.correctCount) {
            this.animateNumber(this.elements.correctCount, correctCount);
        }
        
        if (this.elements.remainingCount) {
            this.animateNumber(this.elements.remainingCount, remainingCount);
        }
    }
    
    /**
     * 获取正确答案数量
     */
    getCorrectAnswersCount() {
        let count = 0;
        for (const questionIndex in this.state.userAnswers) {
            const userAnswer = this.state.userAnswers[questionIndex];
            const correctAnswer = this.state.correctAnswers[questionIndex];
            if (userAnswer === correctAnswer) {
                count++;
            }
        }
        return count;
    }
    
    /**
     * 更新导航状态
     */
    updateNavigationState() {
        const navButtons = this.elements.questionNav.querySelectorAll('.nav-btn');
        
        navButtons.forEach((button, index) => {
            button.classList.remove('current');
            
            if (index === this.state.currentQuestion) {
                button.classList.add('current');
            }
        });
    }
    
    /**
     * 更新题目导航状态
     */
    updateQuestionNavStatus() {
        const navButtons = this.elements.questionNav.querySelectorAll('.nav-btn');
        const currentButton = navButtons[this.state.currentQuestion];
        
        if (currentButton) {
            currentButton.classList.remove('current');
            
            if (this.state.skippedQuestions.has(this.state.currentQuestion)) {
                currentButton.classList.add('skipped');
            } else if (this.state.userAnswers[this.state.currentQuestion]) {
                const userAnswer = this.state.userAnswers[this.state.currentQuestion];
                const correctAnswer = this.state.correctAnswers[this.state.currentQuestion];
                
                if (userAnswer === correctAnswer) {
                    currentButton.classList.add('answered');
                } else {
                    currentButton.classList.add('incorrect');
                }
            }
        }
    }
    
    /**
     * 重置控制按钮状态
     */
    resetControlButtons() {
        if (this.elements.submitBtn) {
            this.elements.submitBtn.disabled = true;
            this.elements.submitBtn.style.display = 'flex';
        }
        
        if (this.elements.nextBtn) {
            this.elements.nextBtn.style.display = 'none';
        }
    }
    
    /**
     * 更新提交后的控制按钮
     */
    updateControlButtonsAfterSubmit() {
        if (this.elements.submitBtn) {
            this.elements.submitBtn.style.display = 'none';
        }
        
        if (this.elements.nextBtn) {
            this.elements.nextBtn.style.display = 'flex';
            
            if (this.state.currentQuestion === this.state.questions.length - 1) {
                this.elements.nextBtn.innerHTML = `
                    <span>完成答题</span>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                `;
            }
        }
    }
    
    /**
     * 恢复用户选择
     */
    restoreUserSelection() {
        const userAnswer = this.state.userAnswers[this.state.currentQuestion];
        if (userAnswer) {
            const optionElement = this.elements.questionOptions.querySelector(`[data-option="${userAnswer}"]`);
            if (optionElement) {
                this.selectOption(optionElement);
            }
        }
    }
    
    /**
     * 完成答题
     */
    finishQuiz() {
        this.state.endTime = new Date();
        this.showResults();
    }
    
    /**
     * 显示结果
     */
    showResults() {
        const answeredCount = Object.keys(this.state.userAnswers).length;
        const correctCount = this.getCorrectAnswersCount();
        const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
        const totalTime = Math.round((this.state.endTime - this.state.startTime) / 1000 / 60);
        const score = Math.round((correctCount / this.config.totalQuestions) * 100);
        
        // 显示结果面板
        if (this.elements.resultsPanel) {
            this.elements.resultsPanel.style.display = 'flex';
        }
        
        // 延迟显示结果数据，配合动画效果
        setTimeout(() => {
            // 为统计卡片添加动画类
            const statCards = this.elements.resultsPanel.querySelectorAll('.stat-card');
            statCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('animate');
                }, index * 150); // 每个卡片延迟150ms出现
            });
            
            // 更新结果显示 - 使用动画效果
            if (this.elements.finalScore) {
                this.animateNumber(this.elements.finalScore, score);
            }
            
            if (this.elements.finalCorrect) {
                this.animateNumberWithSuffix(this.elements.finalCorrect, correctCount, `/${this.config.totalQuestions}`);
            }
            
            if (this.elements.finalAccuracy) {
                this.animateNumberWithSuffix(this.elements.finalAccuracy, accuracy, '%');
            }
            
            if (this.elements.finalTime) {
                this.animateNumberWithSuffix(this.elements.finalTime, totalTime, '分钟');
            }
        }, 500); // 等待面板动画完成
        
        // 保存结果到本地存储
        this.saveResults({
            score,
            correctCount,
            totalQuestions: this.config.totalQuestions,
            accuracy,
            totalTime,
            completedAt: new Date().toISOString()
        });
    }
    
    /**
     * 处理键盘按键
     */
    handleKeyPress(event) {
        // 防止在模态框打开时响应快捷键
        if (document.querySelector('.modal.show')) {
            return;
        }
        
        switch (event.key) {
            case '1':
            case '2':
            case '3':
            case '4':
                event.preventDefault();
                this.selectOptionByNumber(parseInt(event.key));
                break;
            case 'Enter':
                event.preventDefault();
                if (this.elements.submitBtn && !this.elements.submitBtn.disabled) {
                    this.submitAnswer();
                } else if (this.elements.nextBtn && this.elements.nextBtn.style.display !== 'none') {
                    this.nextQuestion();
                }
                break;
            case ' ':
                event.preventDefault();
                this.skipQuestion();
                break;
            case 'h':
            case 'H':
                event.preventDefault();
                this.showHint();
                break;
        }
    }
    
    /**
     * 通过数字选择选项
     */
    selectOptionByNumber(number) {
        const options = this.elements.questionOptions.querySelectorAll('.option');
        if (options[number - 1]) {
            this.selectOption(options[number - 1]);
        }
    }
    
    /**
     * 显示消息
     */
    showMessage(message, type = 'info') {
        // 创建消息元素
        const messageElement = document.createElement('div');
        messageElement.className = `message message-${type}`;
        messageElement.textContent = message;
        
        // 添加样式
        Object.assign(messageElement.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            animation: 'slideInRight 0.3s ease',
            maxWidth: '300px'
        });
        
        // 设置背景色
        const colors = {
            info: '#3b82f6',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444'
        };
        messageElement.style.backgroundColor = colors[type] || colors.info;
        
        // 添加到页面
        document.body.appendChild(messageElement);
        
        // 自动移除
        setTimeout(() => {
            messageElement.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.parentNode.removeChild(messageElement);
                }
            }, 300);
        }, 3000);
    }
    
    /**
     * 显示错误
     */
    showError(message) {
        this.showMessage(message, 'error');
    }
    
    /**
     * 播放音效
     */
    playSound(type) {
        if (!this.config.soundEffects) return;
        
        // 这里可以添加实际的音效播放逻辑
        console.log(`Playing ${type} sound`);
    }
    
    /**
     * 转义HTML
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    /**
     * 加载用户设置
     */
    loadSettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('quiz-settings') || '{}');
            
            // 应用设置
            this.config.autoNext = settings.autoNext !== undefined ? settings.autoNext : true;
            this.config.showExplanation = settings.showExplanation !== undefined ? settings.showExplanation : true;
            this.config.soundEffects = settings.soundEffects !== undefined ? settings.soundEffects : false;
            this.config.theme = settings.theme || 'auto';
            
            // 同步UI设置
            this.syncSettingsToUI();
            
            console.log('Settings loaded:', this.config);
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    }
    
    /**
     * 保存用户设置
     */
    saveSettings() {
        try {
            const settings = {
                autoNext: this.config.autoNext,
                showExplanation: this.config.showExplanation,
                soundEffects: this.config.soundEffects,
                theme: this.config.theme
            };
            
            localStorage.setItem('quiz-settings', JSON.stringify(settings));
            console.log('Settings saved:', settings);
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    }
    
    /**
     * 同步设置到UI界面
     */
    syncSettingsToUI() {
        const autoNextCheckbox = document.getElementById('auto-next');
        const showExplanationCheckbox = document.getElementById('show-explanation');
        const soundEffectsCheckbox = document.getElementById('sound-effects');
        const themeSelect = document.getElementById('theme-mode');
        
        if (autoNextCheckbox) {
            autoNextCheckbox.checked = this.config.autoNext;
        }
        if (showExplanationCheckbox) {
            showExplanationCheckbox.checked = this.config.showExplanation;
        }
        if (soundEffectsCheckbox) {
            soundEffectsCheckbox.checked = this.config.soundEffects;
        }
        if (themeSelect) {
            themeSelect.value = this.config.theme;
        }
    }
    
    /**
     * 数字动画效果
     */
    animateNumber(element, targetValue) {
        if (!element) return;
        
        const currentValue = parseInt(element.textContent) || 0;
        const increment = targetValue > currentValue ? 1 : -1;
        const duration = 800; // 动画持续时间
        const steps = Math.abs(targetValue - currentValue);
        const stepDuration = steps > 0 ? duration / steps : 0;
        
        if (steps === 0) return;
        
        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current;
            
            if (current === targetValue) {
                clearInterval(timer);
            }
        }, stepDuration);
    }
    
    /**
     * 带后缀的数字动画效果
     */
    animateNumberWithSuffix(element, targetValue, suffix) {
        if (!element) return;
        
        const currentText = element.textContent.replace(suffix, '');
        const currentValue = parseInt(currentText) || 0;
        const increment = targetValue > currentValue ? 1 : -1;
        const duration = 800; // 动画持续时间
        const steps = Math.abs(targetValue - currentValue);
        const stepDuration = steps > 0 ? duration / steps : 0;
        
        if (steps === 0) {
            element.textContent = targetValue + suffix;
            return;
        }
        
        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current + suffix;
            
            if (current === targetValue) {
                clearInterval(timer);
            }
        }, stepDuration);
    }
    
    /**
     * 保存答题结果
     */
    saveResults(results) {
        try {
            const savedResults = JSON.parse(localStorage.getItem('quiz-results') || '[]');
            savedResults.push(results);
            
            // 只保留最近10次结果
            if (savedResults.length > 10) {
                savedResults.splice(0, savedResults.length - 10);
            }
            
            localStorage.setItem('quiz-results', JSON.stringify(savedResults));
        } catch (error) {
            console.error('Failed to save results:', error);
        }
    }
}

// 页面加载完成后初始化答题系统（仅在答题页面）
document.addEventListener('DOMContentLoaded', async () => {
    // 检查是否在答题页面（通过检查关键元素是否存在）
    const quizContainer = document.querySelector('.quiz-container');
    const questionTitle = document.getElementById('question-title');
    
    if (quizContainer || questionTitle) {
        // 使用页面配置（如果存在）
        const config = window.quizConfig || {};
        const quizSystem = new QuizSystem(config);
        
        // 设置全局引用
        window.currentQuiz = quizSystem;
        
        // 初始化答题系统
        await quizSystem.init();
    }
});

// 全局函数
function goBack() {
    if (confirm('确定要返回主页吗？当前进度将会丢失。')) {
        window.location.href = '../../index.html';
    }
}

function toggleBookmark() {
    if (!window.currentQuiz) return;
    
    const currentQuestion = window.currentQuiz.state.currentQuestion;
    const bookmarkBtn = document.querySelector('.bookmark-btn');
    
    if (window.currentQuiz.state.bookmarkedQuestions.has(currentQuestion)) {
        window.currentQuiz.state.bookmarkedQuestions.delete(currentQuestion);
        bookmarkBtn.classList.remove('active');
        window.currentQuiz.showMessage('已取消收藏', 'info');
    } else {
        window.currentQuiz.state.bookmarkedQuestions.add(currentQuestion);
        bookmarkBtn.classList.add('active');
        window.currentQuiz.showMessage('已收藏题目', 'success');
    }
}

function submitAnswer() {
    if (window.currentQuiz) {
        window.currentQuiz.submitAnswer();
    }
}

function nextQuestion() {
    if (window.currentQuiz) {
        window.currentQuiz.nextQuestion();
    }
}

function skipQuestion() {
    if (window.currentQuiz) {
        window.currentQuiz.skipQuestion();
    }
}

function showHint() {
    if (window.currentQuiz) {
        window.currentQuiz.showHint();
    }
}

function showHelp() {
    const modal = document.getElementById('help-modal');
    if (modal) {
        modal.classList.add('show');
    }
}

function showSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.add('show');
        
        // 同步当前设置到界面
        if (window.currentQuiz) {
            window.currentQuiz.syncSettingsToUI();
        }
        
        // 绑定设置变更事件监听器
        bindSettingsEventListeners();
    }
}

/**
 * 绑定设置界面的事件监听器
 */
function bindSettingsEventListeners() {
    const autoNextCheckbox = document.getElementById('auto-next');
    const showExplanationCheckbox = document.getElementById('show-explanation');
    const soundEffectsCheckbox = document.getElementById('sound-effects');
    const themeSelect = document.getElementById('theme-mode');
    
    // 移除之前的事件监听器（防止重复绑定）
    if (autoNextCheckbox) {
        autoNextCheckbox.removeEventListener('change', handleAutoNextChange);
        autoNextCheckbox.addEventListener('change', handleAutoNextChange);
    }
    
    if (showExplanationCheckbox) {
        showExplanationCheckbox.removeEventListener('change', handleShowExplanationChange);
        showExplanationCheckbox.addEventListener('change', handleShowExplanationChange);
    }
    
    if (soundEffectsCheckbox) {
        soundEffectsCheckbox.removeEventListener('change', handleSoundEffectsChange);
        soundEffectsCheckbox.addEventListener('change', handleSoundEffectsChange);
    }
    
    if (themeSelect) {
        themeSelect.removeEventListener('change', handleThemeChange);
        themeSelect.addEventListener('change', handleThemeChange);
    }
}

/**
 * 处理自动进入下一题设置变更
 */
function handleAutoNextChange(event) {
    if (window.currentQuiz) {
        window.currentQuiz.config.autoNext = event.target.checked;
        window.currentQuiz.saveSettings();
        console.log('Auto next setting changed:', event.target.checked);
    }
}

/**
 * 处理显示解析设置变更
 */
function handleShowExplanationChange(event) {
    if (window.currentQuiz) {
        window.currentQuiz.config.showExplanation = event.target.checked;
        window.currentQuiz.saveSettings();
        console.log('Show explanation setting changed:', event.target.checked);
    }
}

/**
 * 处理音效设置变更
 */
function handleSoundEffectsChange(event) {
    if (window.currentQuiz) {
        window.currentQuiz.config.soundEffects = event.target.checked;
        window.currentQuiz.saveSettings();
        console.log('Sound effects setting changed:', event.target.checked);
    }
}

/**
 * 处理主题设置变更
 */
function handleThemeChange(event) {
    if (window.currentQuiz) {
        window.currentQuiz.config.theme = event.target.value;
        window.currentQuiz.saveSettings();
        console.log('Theme setting changed:', event.target.value);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        
        // 如果是设置模态框，保存设置
        if (modalId === 'settings-modal' && window.currentQuiz) {
            const autoNextCheckbox = document.getElementById('auto-next');
            const showExplanationCheckbox = document.getElementById('show-explanation');
            const soundEffectsCheckbox = document.getElementById('sound-effects');
            const themeModeSelect = document.getElementById('theme-mode');
            
            if (autoNextCheckbox) window.currentQuiz.config.autoNext = autoNextCheckbox.checked;
            if (showExplanationCheckbox) window.currentQuiz.config.showExplanation = showExplanationCheckbox.checked;
            if (soundEffectsCheckbox) window.currentQuiz.config.soundEffects = soundEffectsCheckbox.checked;
            if (themeModeSelect) window.currentQuiz.config.theme = themeModeSelect.value;
            
            window.currentQuiz.saveSettings();
        }
    }
}

function reviewMistakes() {
    if (!window.currentQuiz) return;
    
    // 找到第一个错误的题目
    for (let i = 0; i < window.currentQuiz.state.questions.length; i++) {
        const userAnswer = window.currentQuiz.state.userAnswers[i];
        const correctAnswer = window.currentQuiz.state.correctAnswers[i];
        
        if (userAnswer && userAnswer !== correctAnswer) {
            window.currentQuiz.goToQuestion(i);
            closeModal('results-panel');
            return;
        }
    }
    
    window.currentQuiz.showMessage('没有错误的题目', 'info');
}

function restartQuiz() {
    if (confirm('确定要重新开始答题吗？当前进度将会丢失。')) {
        location.reload();
    }
}

function goToNextStage() {
    if (confirm('确定要进入下一阶段吗？')) {
        // 这里应该跳转到下一个阶段
        window.currentQuiz.showMessage('下一阶段功能正在开发中', 'info');
    }
}

// 点击模态框背景关闭
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);