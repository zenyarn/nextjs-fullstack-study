# IDE配置详细指南

## 学习目标

通过本章学习，你将掌握：
- VS Code的完整配置和优化
- TypeScript开发必备插件的安装和使用
- 调试环境的搭建和配置
- 提高开发效率的快捷键和技巧
- 个性化开发环境的定制

## 1. VS Code 基础配置

### 1.1 安装和初始设置

```bash
# 下载VS Code
# 访问 https://code.visualstudio.com/ 下载最新版本

# 推荐的初始设置
{
  "editor.fontSize": 14,
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.wordWrap": "on",
  "editor.minimap.enabled": true,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000
}
```

### 1.2 TypeScript 专用配置

```json
{
  "typescript.preferences.quoteStyle": "single",
  "typescript.preferences.semicolons": "insert",
  "typescript.suggest.autoImports": true,
  "typescript.updateImportsOnFileMove.enabled": "always",
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "typescript.inlayHints.parameterNames.enabled": "all",
  "typescript.inlayHints.variableTypes.enabled": true,
  "typescript.inlayHints.functionLikeReturnTypes.enabled": true
}
```

## 2. 必备插件推荐

### 2.1 TypeScript 核心插件

#### TypeScript Importer
- **功能**: 自动导入TypeScript模块
- **安装**: `ext install pmneo.tsimporter`
- **配置**:
```json
{
  "tsimporter.filesToScan": [
    "**/*.ts",
    "**/*.tsx"
  ],
  "tsimporter.includePackageJsonAutoImports": true
}
```

#### Auto Rename Tag
- **功能**: 自动重命名配对的HTML/JSX标签
- **安装**: `ext install formulahendry.auto-rename-tag`

#### Bracket Pair Colorizer 2
- **功能**: 为括号对添加颜色区分
- **安装**: `ext install CoenraadS.bracket-pair-colorizer-2`

### 2.2 代码质量插件

#### ESLint
- **功能**: JavaScript/TypeScript代码检查
- **安装**: `ext install dbaeumer.vscode-eslint`
- **配置**:
```json
{
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ],
  "eslint.format.enable": true
}
```

#### Prettier
- **功能**: 代码格式化
- **安装**: `ext install esbenp.prettier-vscode`
- **配置**:
```json
{
  "prettier.singleQuote": true,
  "prettier.semi": true,
  "prettier.tabWidth": 2,
  "prettier.trailingComma": "es5"
}
```

### 2.3 开发效率插件

#### Path Intellisense
- **功能**: 路径自动补全
- **安装**: `ext install christian-kohler.path-intellisense`

#### GitLens
- **功能**: 增强Git功能
- **安装**: `ext install eamodio.gitlens`

#### Thunder Client
- **功能**: API测试工具
- **安装**: `ext install rangav.vscode-thunder-client`

## 3. 调试配置

### 3.1 Node.js 调试配置

创建 `.vscode/launch.json`：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch TypeScript",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/src/index.ts",
      "preLaunchTask": "tsc: build - tsconfig.json",
      "outFiles": ["${workspaceFolder}/dist/**/*.js"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "name": "Debug Current File",
      "type": "node",
      "request": "launch",
      "program": "${file}",
      "runtimeArgs": ["-r", "ts-node/register"],
      "env": {
        "TS_NODE_COMPILER_OPTIONS": "{\"module\":\"commonjs\"}"
      },
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    }
  ]
}
```

### 3.2 浏览器调试配置

```json
{
  "name": "Launch Chrome",
  "type": "chrome",
  "request": "launch",
  "url": "http://localhost:3000",
  "webRoot": "${workspaceFolder}/src",
  "sourceMapPathOverrides": {
    "webpack:///src/*": "${webRoot}/*"
  }
}
```

### 3.3 任务配置

创建 `.vscode/tasks.json`：

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "type": "typescript",
      "tsconfig": "tsconfig.json",
      "problemMatcher": ["$tsc"],
      "group": "build",
      "label": "tsc: build - tsconfig.json"
    },
    {
      "type": "shell",
      "command": "npm",
      "args": ["run", "dev"],
      "group": "build",
      "label": "npm: dev",
      "presentation": {
        "echo": true,
        "reveal": "always",
        "focus": false,
        "panel": "shared"
      }
    }
  ]
}
```

## 4. 快捷键设置

### 4.1 TypeScript 专用快捷键

```json
[
  {
    "key": "ctrl+shift+o",
    "command": "typescript.organizeImports"
  },
  {
    "key": "f12",
    "command": "editor.action.revealDefinition"
  },
  {
    "key": "shift+f12",
    "command": "editor.action.goToReferences"
  },
  {
    "key": "ctrl+shift+f12",
    "command": "editor.action.goToImplementation"
  },
  {
    "key": "alt+shift+f12",
    "command": "editor.action.peekTypeDefinition"
  }
]
```

### 4.2 常用开发快捷键

| 快捷键 | 功能 | 说明 |
|--------|------|------|
| `Ctrl + Shift + P` | 命令面板 | 执行VS Code命令 |
| `Ctrl + P` | 快速打开文件 | 按文件名搜索 |
| `Ctrl + Shift + O` | 整理导入 | 自动排序和清理导入 |
| `F2` | 重命名符号 | 重命名变量、函数等 |
| `Ctrl + .` | 快速修复 | 显示可用的代码修复 |
| `Ctrl + Space` | 触发建议 | 手动触发智能提示 |
| `Ctrl + Shift + Space` | 参数提示 | 显示函数参数信息 |

## 5. 代码片段配置

### 5.1 TypeScript 代码片段

创建自定义代码片段（`File > Preferences > Configure User Snippets > typescript`）：

```json
{
  "TypeScript Interface": {
    "prefix": "tsi",
    "body": [
      "interface ${1:InterfaceName} {",
      "  ${2:property}: ${3:type};",
      "}"
    ],
    "description": "Create TypeScript interface"
  },
  "TypeScript Type": {
    "prefix": "tst",
    "body": [
      "type ${1:TypeName} = ${2:type};"
    ],
    "description": "Create TypeScript type alias"
  },
  "TypeScript Function": {
    "prefix": "tsf",
    "body": [
      "function ${1:functionName}(${2:params}): ${3:returnType} {",
      "  ${4:// implementation}",
      "  return ${5:value};",
      "}"
    ],
    "description": "Create TypeScript function"
  },
  "TypeScript Class": {
    "prefix": "tsc",
    "body": [
      "class ${1:ClassName} {",
      "  constructor(${2:params}) {",
      "    ${3:// initialization}",
      "  }",
      "",
      "  ${4:method}(): ${5:returnType} {",
      "    ${6:// implementation}",
      "  }",
      "}"
    ],
    "description": "Create TypeScript class"
  }
}
```

## 6. 主题和外观配置

### 6.1 推荐主题

- **One Dark Pro**: `ext install zhuangtongfa.Material-theme`
- **Dracula**: `ext install dracula-theme.theme-dracula`
- **Night Owl**: `ext install sdras.night-owl`

### 6.2 图标主题

- **Material Icon Theme**: `ext install PKief.material-icon-theme`
- **VSCode Icons**: `ext install vscode-icons-team.vscode-icons`

## 7. 工作区配置

### 7.1 多根工作区

创建 `.code-workspace` 文件：

```json
{
  "folders": [
    {
      "name": "Frontend",
      "path": "./frontend"
    },
    {
      "name": "Backend",
      "path": "./backend"
    }
  ],
  "settings": {
    "typescript.preferences.quoteStyle": "single",
    "editor.formatOnSave": true
  },
  "extensions": {
    "recommendations": [
      "ms-vscode.vscode-typescript-next",
      "dbaeumer.vscode-eslint",
      "esbenp.prettier-vscode"
    ]
  }
}
```

## 8. 性能优化

### 8.1 TypeScript 性能优化

```json
{
  "typescript.disableAutomaticTypeAcquisition": false,
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "typescript.suggest.autoImports": true,
  "typescript.suggest.enabled": true,
  "typescript.validate.enable": true,
  "typescript.format.enable": true
}
```

### 8.2 编辑器性能优化

```json
{
  "files.exclude": {
    "**/node_modules": true,
    "**/dist": true,
    "**/.git": true,
    "**/.DS_Store": true
  },
  "search.exclude": {
    "**/node_modules": true,
    "**/dist": true
  },
  "files.watcherExclude": {
    "**/node_modules/**": true,
    "**/dist/**": true
  }
}
```

## 9. 团队协作配置

### 9.1 共享配置

创建 `.vscode/settings.json`（项目级别）：

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.organizeImports": true
  },
  "typescript.preferences.quoteStyle": "single",
  "prettier.singleQuote": true,
  "prettier.semi": true
}
```

### 9.2 推荐扩展

创建 `.vscode/extensions.json`：

```json
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-json"
  ]
}
```

## 10. 故障排除

### 10.1 常见问题解决

#### TypeScript 服务重启
```
Ctrl + Shift + P -> TypeScript: Restart TS Server
```

#### 清除缓存
```bash
# 清除 TypeScript 缓存
rm -rf node_modules/.cache
npm run clean
```

#### 重新加载窗口
```
Ctrl + Shift + P -> Developer: Reload Window
```

### 10.2 性能问题诊断

```
Ctrl + Shift + P -> TypeScript: Open TS Server Log
```

## 实践练习

### 练习1：配置开发环境
1. 安装推荐的插件
2. 配置代码格式化
3. 设置调试环境
4. 创建自定义代码片段

### 练习2：团队配置
1. 创建工作区配置文件
2. 设置共享的代码规范
3. 配置推荐扩展列表

## 总结

通过本章的学习，你已经掌握了：
- VS Code的完整配置和优化技巧
- TypeScript开发的必备插件和工具
- 高效的调试环境搭建
- 团队协作的配置管理
- 性能优化和故障排除方法

这些配置将大大提高你的TypeScript开发效率，为后续的学习和项目开发打下坚实的基础。