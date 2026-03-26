/**
 * TypeScript 学习系统 - 主页面交互脚本
 * 负责页面交互、阶段选择、动画效果等功能
 */

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * 初始化应用程序
 */
function initializeApp() {
    // 初始化动画效果
    initializeAnimations();
    
    // 初始化阶段卡片交互
    initializeStageCards();
    
    // 初始化页面滚动效果
    initializeScrollEffects();
    
    // 显示欢迎动画
    showWelcomeAnimation();
}

/**
 * 初始化动画效果
 */
function initializeAnimations() {
    // 为所有卡片添加进入动画
    const cards = document.querySelectorAll('.intro-card, .stage-card');
    
    // 使用 Intersection Observer 实现滚动触发动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // 初始化卡片状态并观察
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

/**
 * 初始化阶段卡片交互
 */
function initializeStageCards() {
    const stageCards = document.querySelectorAll('.stage-card');
    
    stageCards.forEach(card => {
        // 添加鼠标悬停效果
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // 添加点击波纹效果
        card.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
}

/**
 * 创建点击波纹效果
 * @param {Event} e - 点击事件
 * @param {Element} element - 目标元素
 */
function createRippleEffect(e, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    // 移除波纹元素
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

/**
 * 初始化滚动效果
 */
function initializeScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.background-decoration');
        
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

/**
 * 显示欢迎动画
 */
function showWelcomeAnimation() {
    const header = document.querySelector('.main-header');
    const introCard = document.querySelector('.intro-card');
    
    // 头部淡入动画
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // 介绍卡片动画
    if (introCard) {
        setTimeout(() => {
            introCard.style.opacity = '1';
            introCard.style.transform = 'translateY(0)';
        }, 400);
    }
}

/**
 * 开始学习阶段
 * @param {number|string} stageId - 阶段ID或名称
 */
function startStage(stageId) {
    // 阶段ID到文件夹名称的映射表
    const stageMapping = {
        1: 'beginner',      // 基础入门
        2: 'intermediate',  // 进阶提升
        3: 'advanced',      // 高级应用
        4: 'practical',     // 实战练习
        5: 'interview',     // 面试准备
        6: 'project'        // 项目实战
    };
    
    // 获取实际的文件夹名称
    const stageName = typeof stageId === 'number' ? stageMapping[stageId] : stageId;
    
    if (!stageName) {
        console.error('无效的阶段ID:', stageId);
        showErrorMessage('无效的学习阶段');
        return;
    }
    
    // 显示加载动画
    showLoadingAnimation();
    
    // 保存用户选择的阶段
    localStorage.setItem('selectedStage', stageName);
    localStorage.setItem('startTime', new Date().toISOString());
    
    // 延迟跳转以显示动画效果
    setTimeout(() => {
        window.location.href = `stages/${stageName}/index.html`;
    }, 1000);
}

/**
 * 显示加载动画
 */
function showLoadingAnimation() {
    // 创建加载遮罩
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <p class="loading-text">正在准备学习内容...</p>
        </div>
    `;
    
    // 添加加载样式
    const style = document.createElement('style');
    style.textContent = `
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(102, 126, 234, 0.95);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        }
        
        .loading-content {
            text-align: center;
            color: white;
        }
        
        .loading-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid white;
            border-radius: 50%;
            margin: 0 auto 20px;
            animation: spin 1s linear infinite;
        }
        
        .loading-text {
            font-size: 1.1rem;
            font-weight: 500;
            margin: 0;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loadingOverlay);
}

/**
 * 获取学习进度数据
 * @param {string} stage - 阶段名称
 * @returns {Object} 进度数据
 */
function getStageProgress(stage) {
    const progressKey = `progress_${stage}`;
    const savedProgress = localStorage.getItem(progressKey);
    
    if (savedProgress) {
        return JSON.parse(savedProgress);
    }
    
    return {
        completed: 0,
        total: 50,
        correctAnswers: 0,
        lastAccessed: null
    };
}

/**
 * 更新阶段进度显示
 */
function updateStageProgressDisplay() {
    const stageCards = document.querySelectorAll('.stage-card');
    
    stageCards.forEach(card => {
        const stage = card.dataset.stage;
        const progress = getStageProgress(stage);
        
        if (progress.completed > 0) {
            // 添加进度指示器
            const progressIndicator = document.createElement('div');
            progressIndicator.className = 'progress-indicator';
            progressIndicator.innerHTML = `
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(progress.completed / progress.total) * 100}%"></div>
                </div>
                <span class="progress-text">${progress.completed}/${progress.total} 完成</span>
            `;
            
            const stageContent = card.querySelector('.stage-content');
            stageContent.appendChild(progressIndicator);
            
            // 更新按钮文本
            const startBtn = card.querySelector('.start-btn span');
            if (progress.completed === progress.total) {
                startBtn.textContent = '重新学习';
                card.classList.add('completed');
            } else {
                startBtn.textContent = '继续学习';
                card.classList.add('in-progress');
            }
        }
    });
}

/**
 * 添加键盘导航支持
 */
function initializeKeyboardNavigation() {
    const stageCards = document.querySelectorAll('.stage-card');
    let currentIndex = 0;
    
    // 为卡片添加 tabindex
    stageCards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `选择${card.querySelector('h3').textContent}阶段`);
    });
    
    // 键盘事件处理
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            currentIndex = (currentIndex + 1) % stageCards.length;
            stageCards[currentIndex].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            currentIndex = (currentIndex - 1 + stageCards.length) % stageCards.length;
            stageCards[currentIndex].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
            const focusedCard = document.activeElement;
            if (focusedCard.classList.contains('stage-card')) {
                e.preventDefault();
                const stage = focusedCard.dataset.stage;
                startStage(stage);
            }
        }
    });
}

/**
 * 初始化性能监控
 */
function initializePerformanceMonitoring() {
    // 页面加载性能监控
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`页面加载时间: ${loadTime.toFixed(2)}ms`);
        
        // 可以发送到分析服务
        if (loadTime > 3000) {
            console.warn('页面加载时间较长，建议优化');
        }
    });
    
    // 内存使用监控（如果支持）
    if ('memory' in performance) {
        setInterval(() => {
            const memory = performance.memory;
            if (memory.usedJSHeapSize > 50 * 1024 * 1024) { // 50MB
                console.warn('内存使用量较高');
            }
        }, 30000); // 每30秒检查一次
    }
}

/**
 * 错误处理和用户反馈
 */
function initializeErrorHandling() {
    window.addEventListener('error', function(e) {
        console.error('页面错误:', e.error);
        showErrorMessage('页面出现错误，请刷新重试');
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('未处理的Promise错误:', e.reason);
        showErrorMessage('操作失败，请重试');
    });
}

/**
 * 显示错误消息
 * @param {string} message - 错误消息
 */
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// 在页面加载时初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    updateStageProgressDisplay();
    initializeKeyboardNavigation();
    initializePerformanceMonitoring();
    initializeErrorHandling();
});

// 导出函数供全局使用
window.startStage = startStage;