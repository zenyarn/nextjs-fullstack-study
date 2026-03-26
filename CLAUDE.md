# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概览

这是一个全栈前端学习笔记仓库，使用 Obsidian 管理，包含 1200+ 篇 Markdown 学习笔记和多个可互动式问答网页应用。内容全部为中文。

## 内容结构

仓库按技术栈划分为 6 个顶层目录：

- **javascript/** — JavaScript 学习笔记（入门 → 基础 → 进阶 → 高级 → DOM/Web API → 精通 → 面试）
- **typescript/** — TypeScript 学习笔记（零基础入门 → 进阶 → 高阶 → 面试 → 扩展）
- **react/** — React 学习笔记（Part0-Part18，覆盖核心基础、Hooks、React19、并发、状态管理、路由、样式、表单、数据获取、动画、测试、全栈框架、工程化、安全/SEO、国际化、移动端、面试、调试）
- **nextjs/** — Next.js 16 学习笔记（12 篇，从零基础到核心原理和面试）
- **process/** — 学习流程管理（学习路线图等）
- **practice/** — 练习目录

## 笔记编号约定

笔记文件名使用数字前缀编号（如 `00-01-`, `01-05-`, `02-17-`），前两位数字表示所属篇章，后两位表示该篇内的序号。

## 可互动式问答网页

多个技术栈目录下包含独立的纯前端问答应用（`可互动式问答网页/` 或类似目录），用于学习自测：

- **技术栈**：原生 HTML + CSS + JavaScript，无构建工具，直接打开 `.html` 文件即可使用
- **架构模式**：题目数据存放在 `questions*.js` 文件中，答题引擎在 `quiz.js` / `app.js` 中实现（基于 class 的 `QuizSystem`）
- **已有实现**：javascript、nextjs、react、typescript 各有一个问答网页

## 操作提示

- 所有笔记为 Markdown 格式，使用 Obsidian 阅读和编辑
- 问答网页是纯静态页面，用浏览器直接打开即可，无需 `npm install` 或任何构建步骤
- 新增笔记时遵循已有的编号和目录结构约定
- 仓库不是 git 仓库，无版本控制
