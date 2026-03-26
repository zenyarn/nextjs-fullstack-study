/**
 * JSON 转 JavaScript 数据文件转换脚本
 * 用于将 questions.json 文件转换为可直接嵌入的 JavaScript 数据文件
 * 解决 file:// 协议下的 CORS 问题
 */

const fs = require('fs');
const path = require('path');

// 阶段配置
const stages = [
  { name: 'beginner', title: '零基础入门', globalVar: 'BEGINNER_QUESTIONS_DATA', funcName: 'getBeginnerQuestionsData' },
  { name: 'intermediate', title: '进阶提升', globalVar: 'INTERMEDIATE_QUESTIONS_DATA', funcName: 'getIntermediateQuestionsData' },
  { name: 'advanced', title: '高阶精进', globalVar: 'ADVANCED_QUESTIONS_DATA', funcName: 'getAdvancedQuestionsData' },
  { name: 'practical', title: '项目实践', globalVar: 'PRACTICAL_QUESTIONS_DATA', funcName: 'getPracticalQuestionsData' },
  { name: 'interview', title: '面试高频', globalVar: 'INTERVIEW_QUESTIONS_DATA', funcName: 'getInterviewQuestionsData' }
];

/**
 * 转换单个阶段的数据
 * @param {Object} stageConfig 阶段配置
 */
function convertStageData(stageConfig) {
  const { name, title, globalVar, funcName } = stageConfig;
  const jsonPath = path.join(__dirname, 'stages', name, 'questions.json');
  const jsPath = path.join(__dirname, 'stages', name, 'questions-data.js');
  
  try {
    // 检查 JSON 文件是否存在
    if (!fs.existsSync(jsonPath)) {
      console.log(`⚠️  跳过 ${name}: JSON 文件不存在`);
      return;
    }
    
    // 读取 JSON 数据
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    
    // 生成 JavaScript 文件内容
    const jsContent = `/**
 * ${title} 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: ${new Date().toLocaleString('zh-CN')}
 * 题目数量: ${jsonData.questions ? jsonData.questions.length : 0}
 */

window.${globalVar} = ${JSON.stringify(jsonData, null, 2)};

// 提供一个全局访问函数
window.${funcName} = function() {
  return window.${globalVar};
};

console.log('${title} questions data loaded:', window.${globalVar}.questions.length, 'questions');
`;
    
    // 写入 JavaScript 文件
    fs.writeFileSync(jsPath, jsContent, 'utf8');
    
    console.log(`✅ ${name}: 成功转换 ${jsonData.questions ? jsonData.questions.length : 0} 道题目`);
    
  } catch (error) {
    console.error(`❌ ${name}: 转换失败 -`, error.message);
  }
}

/**
 * 主函数：转换所有阶段的数据
 */
function convertAllStages() {
  console.log('🚀 开始转换 JSON 数据为 JavaScript 格式...');
  console.log('=' .repeat(50));
  
  stages.forEach(convertStageData);
  
  console.log('=' .repeat(50));
  console.log('✨ 转换完成！');
  console.log('');
  console.log('📝 使用说明:');
  console.log('1. 在 HTML 文件中引入对应的 questions-data.js 文件');
  console.log('2. 修改 quiz.js 优先使用嵌入的数据而不是 fetch 请求');
  console.log('3. 这样就可以在 file:// 协议下正常加载题库了');
}

// 如果直接运行此脚本
if (require.main === module) {
  convertAllStages();
}

module.exports = { convertAllStages, convertStageData };