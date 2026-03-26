# Monorepo 架构实践

## 学习目标

通过本章学习，你将掌握：
- Monorepo 架构的核心概念和优势
- Lerna、Nx、Rush 等主流工具的使用
- TypeScript 在 Monorepo 中的最佳实践
- 依赖管理和版本控制策略
- 构建优化和 CI/CD 流程
- 实际项目中的 Monorepo 架构设计

## 1. Monorepo 基础概念

### 1.1 什么是 Monorepo

Monorepo（单一仓库）是一种软件开发策略，将多个相关项目存储在同一个版本控制仓库中。与传统的多仓库（Polyrepo）方式相比，Monorepo 提供了更好的代码共享、依赖管理和协作体验。

### 1.2 Monorepo vs Polyrepo

| 特性 | Monorepo | Polyrepo |
|------|----------|----------|
| 代码共享 | 容易 | 困难 |
| 依赖管理 | 统一 | 分散 |
| 版本控制 | 统一 | 独立 |
| 构建复杂度 | 高 | 低 |
| 团队协作 | 紧密 | 松散 |
| 权限控制 | 粗粒度 | 细粒度 |

### 1.3 适用场景

```typescript
// 典型的 Monorepo 项目结构
/*
my-monorepo/
├── packages/
│   ├── shared/           # 共享工具库
│   │   ├── utils/
│   │   ├── types/
│   │   └── constants/
│   ├── ui-components/    # UI 组件库
│   │   ├── button/
│   │   ├── input/
│   │   └── modal/
│   ├── web-app/         # Web 应用
│   │   ├── src/
│   │   └── public/
│   ├── mobile-app/      # 移动应用
│   │   ├── src/
│   │   └── assets/
│   └── api-server/      # API 服务
│       ├── src/
│       └── config/
├── tools/               # 构建工具
│   ├── build-scripts/
│   └── linters/
├── docs/               # 文档
└── scripts/            # 脚本
*/

// 项目间依赖关系示例
interface ProjectDependencies {
  'web-app': ['shared', 'ui-components'];
  'mobile-app': ['shared', 'ui-components'];
  'api-server': ['shared'];
  'ui-components': ['shared'];
  'shared': [];
}
```

## 2. Lerna 实践

### 2.1 Lerna 基础配置

```json
// lerna.json
{
  "version": "independent",
  "npmClient": "npm",
  "command": {
    "publish": {
      "conventionalCommits": true,
      "message": "chore(release): publish",
      "registry": "https://registry.npmjs.org/"
    },
    "bootstrap": {
      "ignore": "component-*",
      "npmClientArgs": ["--no-package-lock"]
    },
    "version": {
      "allowBranch": ["master", "release/*"],
      "conventionalCommits": true
    }
  },
  "packages": [
    "packages/*"
  ],
  "ignoreChanges": [
    "**/__fixtures__/**",
    "**/__tests__/**",
    "**/*.test.ts",
    "**/*.spec.ts",
    "**/*.md"
  ]
}
```

```json
// package.json (根目录)
{
  "name": "my-monorepo",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "devDependencies": {
    "lerna": "^6.0.0",
    "@typescript-eslint/eslint-plugin": "^5.0.0",
    "@typescript-eslint/parser": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^2.0.0",
    "typescript": "^4.9.0",
    "jest": "^29.0.0",
    "@types/jest": "^29.0.0",
    "ts-jest": "^29.0.0"
  },
  "scripts": {
    "bootstrap": "lerna bootstrap",
    "clean": "lerna clean",
    "build": "lerna run build",
    "test": "lerna run test",
    "lint": "lerna run lint",
    "publish": "lerna publish",
    "version": "lerna version",
    "changed": "lerna changed",
    "diff": "lerna diff"
  }
}
```

### 2.2 TypeScript 配置

```json
// tsconfig.json (根目录)
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "composite": true,
    "incremental": true,
    "tsBuildInfoFile": "./.tsbuildinfo"
  },
  "references": [
    { "path": "./packages/shared" },
    { "path": "./packages/ui-components" },
    { "path": "./packages/web-app" },
    { "path": "./packages/api-server" }
  ],
  "files": []
}
```

```json
// packages/shared/tsconfig.json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "composite": true,
    "declaration": true
  },
  "include": [
    "src/**/*"
  ],
  "exclude": [
    "**/*.test.ts",
    "**/*.spec.ts",
    "dist"
  ]
}
```

```json
// packages/ui-components/tsconfig.json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "jsx": "react-jsx"
  },
  "references": [
    { "path": "../shared" }
  ],
  "include": [
    "src/**/*"
  ]
}
```

### 2.3 包管理和依赖

```json
// packages/shared/package.json
{
  "name": "@my-org/shared",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsc -b",
    "clean": "rm -rf dist",
    "test": "jest",
    "lint": "eslint src --ext .ts,.tsx"
  },
  "dependencies": {
    "lodash": "^4.17.21",
    "date-fns": "^2.29.0"
  },
  "devDependencies": {
    "@types/lodash": "^4.14.0"
  }
}
```

```json
// packages/ui-components/package.json
{
  "name": "@my-org/ui-components",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "dependencies": {
    "@my-org/shared": "^1.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  },
  "peerDependencies": {
    "react": ">=16.8.0",
    "react-dom": ">=16.8.0"
  }
}
```

### 2.4 构建脚本优化

```typescript
// scripts/build.ts
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

interface PackageInfo {
  name: string;
  path: string;
  dependencies: string[];
  built: boolean;
}

class MonorepoBuildManager {
  private packages: Map<string, PackageInfo> = new Map();
  private buildOrder: string[] = [];
  
  constructor(private rootDir: string) {
    this.discoverPackages();
    this.calculateBuildOrder();
  }
  
  private discoverPackages(): void {
    const packagesDir = path.join(this.rootDir, 'packages');
    const packageDirs = fs.readdirSync(packagesDir);
    
    for (const dir of packageDirs) {
      const packagePath = path.join(packagesDir, dir);
      const packageJsonPath = path.join(packagePath, 'package.json');
      
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        
        const dependencies = Object.keys({
          ...packageJson.dependencies,
          ...packageJson.devDependencies
        }).filter(dep => dep.startsWith('@my-org/'));
        
        this.packages.set(packageJson.name, {
          name: packageJson.name,
          path: packagePath,
          dependencies,
          built: false
        });
      }
    }
  }
  
  private calculateBuildOrder(): void {
    const visited = new Set<string>();
    const visiting = new Set<string>();
    
    const visit = (packageName: string): void => {
      if (visited.has(packageName)) return;
      if (visiting.has(packageName)) {
        throw new Error(`Circular dependency detected: ${packageName}`);
      }
      
      visiting.add(packageName);
      
      const pkg = this.packages.get(packageName);
      if (pkg) {
        for (const dep of pkg.dependencies) {
          if (this.packages.has(dep)) {
            visit(dep);
          }
        }
      }
      
      visiting.delete(packageName);
      visited.add(packageName);
      this.buildOrder.push(packageName);
    };
    
    for (const packageName of this.packages.keys()) {
      visit(packageName);
    }
  }
  
  async buildAll(): Promise<void> {
    console.log('🚀 Starting monorepo build...');
    console.log(`📦 Build order: ${this.buildOrder.join(' → ')}`);
    
    for (const packageName of this.buildOrder) {
      await this.buildPackage(packageName);
    }
    
    console.log('✅ All packages built successfully!');
  }
  
  private async buildPackage(packageName: string): Promise<void> {
    const pkg = this.packages.get(packageName);
    if (!pkg || pkg.built) return;
    
    console.log(`🔨 Building ${packageName}...`);
    
    try {
      const startTime = Date.now();
      
      // 检查是否需要构建
      if (await this.shouldSkipBuild(pkg)) {
        console.log(`⏭️  Skipping ${packageName} (no changes)`);
        pkg.built = true;
        return;
      }
      
      // 执行构建
      execSync('npm run build', {
        cwd: pkg.path,
        stdio: 'inherit'
      });
      
      const duration = Date.now() - startTime;
      console.log(`✅ Built ${packageName} in ${duration}ms`);
      
      pkg.built = true;
    } catch (error) {
      console.error(`❌ Failed to build ${packageName}:`, error);
      throw error;
    }
  }
  
  private async shouldSkipBuild(pkg: PackageInfo): Promise<boolean> {
    const distPath = path.join(pkg.path, 'dist');
    const srcPath = path.join(pkg.path, 'src');
    
    if (!fs.existsSync(distPath)) return false;
    
    try {
      const distStat = fs.statSync(distPath);
      const srcStat = fs.statSync(srcPath);
      
      return distStat.mtime > srcStat.mtime;
    } catch {
      return false;
    }
  }
  
  async clean(): Promise<void> {
    console.log('🧹 Cleaning all packages...');
    
    for (const pkg of this.packages.values()) {
      const distPath = path.join(pkg.path, 'dist');
      if (fs.existsSync(distPath)) {
        fs.rmSync(distPath, { recursive: true });
        console.log(`🗑️  Cleaned ${pkg.name}`);
      }
    }
  }
  
  async test(): Promise<void> {
    console.log('🧪 Running tests for all packages...');
    
    for (const pkg of this.packages.values()) {
      console.log(`Testing ${pkg.name}...`);
      
      try {
        execSync('npm test', {
          cwd: pkg.path,
          stdio: 'inherit'
        });
        console.log(`✅ Tests passed for ${pkg.name}`);
      } catch (error) {
        console.error(`❌ Tests failed for ${pkg.name}`);
        throw error;
      }
    }
  }
}

// 使用示例
const buildManager = new MonorepoBuildManager(process.cwd());

const command = process.argv[2];

switch (command) {
  case 'build':
    buildManager.buildAll().catch(console.error);
    break;
  case 'clean':
    buildManager.clean().catch(console.error);
    break;
  case 'test':
    buildManager.test().catch(console.error);
    break;
  default:
    console.log('Usage: ts-node scripts/build.ts [build|clean|test]');
}
```

## 3. Nx 实践

### 3.1 Nx 工作空间配置

```json
// nx.json
{
  "version": 2,
  "cli": {
    "defaultCollection": "@nrwl/workspace"
  },
  "defaultProject": "web-app",
  "generators": {
    "@nrwl/react": {
      "application": {
        "babel": true
      }
    },
    "@nrwl/next": {
      "application": {
        "style": "css"
      }
    }
  },
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"]
    },
    "test": {
      "inputs": ["default", "^default"]
    }
  },
  "namedInputs": {
    "default": ["{projectRoot}/**/*", "sharedGlobals"],
    "production": [
      "default",
      "!{projectRoot}/**/?(*.)+(spec|test).[jt]s?(x)?(.snap)",
      "!{projectRoot}/tsconfig.spec.json",
      "!{projectRoot}/jest.config.[jt]s",
      "!{projectRoot}/.eslintrc.json"
    ],
    "sharedGlobals": []
  }
}
```

```json
// workspace.json
{
  "version": 2,
  "projects": {
    "shared": {
      "root": "libs/shared",
      "sourceRoot": "libs/shared/src",
      "projectType": "library",
      "targets": {
        "build": {
          "executor": "@nrwl/js:tsc",
          "outputs": ["{options.outputPath}"],
          "options": {
            "outputPath": "dist/libs/shared",
            "main": "libs/shared/src/index.ts",
            "tsConfig": "libs/shared/tsconfig.lib.json",
            "assets": ["libs/shared/*.md"]
          }
        },
        "test": {
          "executor": "@nrwl/jest:jest",
          "outputs": ["{workspaceRoot}/coverage/libs/shared"],
          "options": {
            "jestConfig": "libs/shared/jest.config.ts",
            "passWithNoTests": true
          }
        },
        "lint": {
          "executor": "@nrwl/linter:eslint",
          "options": {
            "lintFilePatterns": ["libs/shared/**/*.ts"]
          }
        }
      },
      "tags": ["scope:shared", "type:util"]
    },
    "web-app": {
      "root": "apps/web-app",
      "sourceRoot": "apps/web-app/src",
      "projectType": "application",
      "targets": {
        "build": {
          "executor": "@nrwl/webpack:webpack",
          "outputs": ["{options.outputPath}"],
          "options": {
            "outputPath": "dist/apps/web-app",
            "index": "apps/web-app/src/index.html",
            "main": "apps/web-app/src/main.tsx",
            "polyfills": "apps/web-app/src/polyfills.ts",
            "tsConfig": "apps/web-app/tsconfig.app.json",
            "assets": [
              "apps/web-app/src/favicon.ico",
              "apps/web-app/src/assets"
            ],
            "styles": ["apps/web-app/src/styles.css"],
            "scripts": []
          },
          "configurations": {
            "production": {
              "fileReplacements": [
                {
                  "replace": "apps/web-app/src/environments/environment.ts",
                  "with": "apps/web-app/src/environments/environment.prod.ts"
                }
              ],
              "optimization": true,
              "outputHashing": "all",
              "sourceMap": false,
              "namedChunks": false,
              "extractLicenses": true,
              "vendorChunk": false
            }
          }
        },
        "serve": {
          "executor": "@nrwl/webpack:dev-server",
          "options": {
            "buildTarget": "web-app:build",
            "hmr": true
          },
          "configurations": {
            "production": {
              "buildTarget": "web-app:build:production",
              "hmr": false
            }
          }
        }
      },
      "tags": ["scope:web", "type:app"]
    }
  }
}
```

### 3.2 依赖图和影响分析

```typescript
// tools/dependency-analyzer.ts
import { ProjectGraph, createProjectGraphAsync } from '@nrwl/devkit';
import * as fs from 'fs';
import * as path from 'path';

interface DependencyAnalysis {
  totalProjects: number;
  dependencies: Record<string, string[]>;
  reverseDependencies: Record<string, string[]>;
  circularDependencies: string[][];
  orphanedProjects: string[];
}

class NxDependencyAnalyzer {
  private projectGraph: ProjectGraph | null = null;
  
  async initialize(): Promise<void> {
    this.projectGraph = await createProjectGraphAsync();
  }
  
  async analyzeWorkspace(): Promise<DependencyAnalysis> {
    if (!this.projectGraph) {
      throw new Error('Project graph not initialized');
    }
    
    const analysis: DependencyAnalysis = {
      totalProjects: Object.keys(this.projectGraph.nodes).length,
      dependencies: {},
      reverseDependencies: {},
      circularDependencies: [],
      orphanedProjects: []
    };
    
    // 构建依赖关系
    for (const [projectName, node] of Object.entries(this.projectGraph.nodes)) {
      const deps = this.projectGraph.dependencies[projectName] || [];
      analysis.dependencies[projectName] = deps.map(dep => dep.target);
      
      // 构建反向依赖
      for (const dep of deps) {
        if (!analysis.reverseDependencies[dep.target]) {
          analysis.reverseDependencies[dep.target] = [];
        }
        analysis.reverseDependencies[dep.target].push(projectName);
      }
    }
    
    // 检测循环依赖
    analysis.circularDependencies = this.detectCircularDependencies();
    
    // 检测孤立项目
    analysis.orphanedProjects = this.findOrphanedProjects(analysis);
    
    return analysis;
  }
  
  private detectCircularDependencies(): string[][] {
    if (!this.projectGraph) return [];
    
    const cycles: string[][] = [];
    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    const currentPath: string[] = [];
    
    const dfs = (node: string): boolean => {
      if (recursionStack.has(node)) {
        // 找到循环，提取循环路径
        const cycleStart = currentPath.indexOf(node);
        if (cycleStart !== -1) {
          cycles.push([...currentPath.slice(cycleStart), node]);
        }
        return true;
      }
      
      if (visited.has(node)) return false;
      
      visited.add(node);
      recursionStack.add(node);
      currentPath.push(node);
      
      const deps = this.projectGraph!.dependencies[node] || [];
      for (const dep of deps) {
        if (dfs(dep.target)) {
          // 传播循环检测结果
        }
      }
      
      recursionStack.delete(node);
      currentPath.pop();
      return false;
    };
    
    for (const node of Object.keys(this.projectGraph.nodes)) {
      if (!visited.has(node)) {
        dfs(node);
      }
    }
    
    return cycles;
  }
  
  private findOrphanedProjects(analysis: DependencyAnalysis): string[] {
    const orphaned: string[] = [];
    
    for (const projectName of Object.keys(analysis.dependencies)) {
      const hasDependents = analysis.reverseDependencies[projectName]?.length > 0;
      const hasDependencies = analysis.dependencies[projectName]?.length > 0;
      
      if (!hasDependents && !hasDependencies) {
        orphaned.push(projectName);
      }
    }
    
    return orphaned;
  }
  
  generateReport(analysis: DependencyAnalysis): void {
    console.log('\n📊 Nx Workspace Dependency Analysis');
    console.log('=' .repeat(50));
    
    console.log(`\n📦 Total Projects: ${analysis.totalProjects}`);
    
    // 依赖统计
    const depCounts = Object.values(analysis.dependencies).map(deps => deps.length);
    const avgDeps = depCounts.reduce((a, b) => a + b, 0) / depCounts.length;
    console.log(`📈 Average Dependencies per Project: ${avgDeps.toFixed(1)}`);
    
    // 最多依赖的项目
    const maxDeps = Math.max(...depCounts);
    const projectsWithMaxDeps = Object.entries(analysis.dependencies)
      .filter(([, deps]) => deps.length === maxDeps)
      .map(([name]) => name);
    
    if (maxDeps > 0) {
      console.log(`🔗 Projects with Most Dependencies (${maxDeps}):`);
      projectsWithMaxDeps.forEach(name => console.log(`  - ${name}`));
    }
    
    // 循环依赖
    if (analysis.circularDependencies.length > 0) {
      console.log('\n⚠️  Circular Dependencies Detected:');
      analysis.circularDependencies.forEach((cycle, index) => {
        console.log(`  ${index + 1}. ${cycle.join(' → ')}`);
      });
    } else {
      console.log('\n✅ No Circular Dependencies Found');
    }
    
    // 孤立项目
    if (analysis.orphanedProjects.length > 0) {
      console.log('\n🏝️  Orphaned Projects:');
      analysis.orphanedProjects.forEach(name => console.log(`  - ${name}`));
    }
    
    // 依赖图可视化建议
    console.log('\n💡 Recommendations:');
    if (analysis.circularDependencies.length > 0) {
      console.log('  - Resolve circular dependencies to improve build performance');
    }
    if (analysis.orphanedProjects.length > 0) {
      console.log('  - Consider removing or integrating orphaned projects');
    }
    if (avgDeps > 5) {
      console.log('  - Consider breaking down projects with many dependencies');
    }
    
    console.log('\n🔍 Run "nx graph" to visualize the dependency graph');
  }
  
  async generateDependencyMatrix(): Promise<void> {
    if (!this.projectGraph) return;
    
    const projects = Object.keys(this.projectGraph.nodes).sort();
    const matrix: boolean[][] = [];
    
    // 初始化矩阵
    for (let i = 0; i < projects.length; i++) {
      matrix[i] = new Array(projects.length).fill(false);
    }
    
    // 填充依赖关系
    for (let i = 0; i < projects.length; i++) {
      const projectName = projects[i];
      const deps = this.projectGraph.dependencies[projectName] || [];
      
      for (const dep of deps) {
        const depIndex = projects.indexOf(dep.target);
        if (depIndex !== -1) {
          matrix[i][depIndex] = true;
        }
      }
    }
    
    // 生成 HTML 报告
    const html = this.generateMatrixHTML(projects, matrix);
    fs.writeFileSync('dependency-matrix.html', html);
    console.log('\n📄 Dependency matrix saved to dependency-matrix.html');
  }
  
  private generateMatrixHTML(projects: string[], matrix: boolean[][]): string {
    const cellSize = 20;
    const headerHeight = 100;
    
    let html = `
<!DOCTYPE html>
<html>
<head>
    <title>Dependency Matrix</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .matrix { border-collapse: collapse; }
        .matrix th, .matrix td { 
            width: ${cellSize}px; 
            height: ${cellSize}px; 
            border: 1px solid #ccc; 
            text-align: center;
            font-size: 10px;
        }
        .matrix th { 
            background: #f0f0f0; 
            writing-mode: vertical-rl;
            text-orientation: mixed;
            height: ${headerHeight}px;
        }
        .matrix .row-header { 
            writing-mode: horizontal-tb;
            width: 150px;
            text-align: left;
            padding-left: 5px;
        }
        .dependency { background: #4CAF50; }
        .no-dependency { background: #f9f9f9; }
    </style>
</head>
<body>
    <h1>Project Dependency Matrix</h1>
    <p>Green cells indicate dependencies (row depends on column)</p>
    <table class="matrix">
        <tr>
            <th class="row-header">Project</th>
`;
    
    // 列标题
    projects.forEach(project => {
      html += `            <th>${project}</th>\n`;
    });
    html += '        </tr>\n';
    
    // 矩阵行
    projects.forEach((project, i) => {
      html += `        <tr>\n            <th class="row-header">${project}</th>\n`;
      
      matrix[i].forEach(hasDep => {
        const className = hasDep ? 'dependency' : 'no-dependency';
        const content = hasDep ? '●' : '';
        html += `            <td class="${className}">${content}</td>\n`;
      });
      
      html += '        </tr>\n';
    });
    
    html += `    </table>
</body>
</html>`;
    
    return html;
  }
}

// 使用示例
async function analyzeDependencies() {
  const analyzer = new NxDependencyAnalyzer();
  
  try {
    await analyzer.initialize();
    const analysis = await analyzer.analyzeWorkspace();
    
    analyzer.generateReport(analysis);
    await analyzer.generateDependencyMatrix();
  } catch (error) {
    console.error('Analysis failed:', error);
  }
}

analyzeDependencies();
```

### 3.3 自定义执行器

```typescript
// tools/executors/custom-build/executor.ts
import { ExecutorContext, logger } from '@nrwl/devkit';
import { execSync } from 'child_process';
import * as path from 'path';

export interface CustomBuildExecutorOptions {
  outputPath: string;
  tsConfig: string;
  main: string;
  assets?: string[];
  optimization?: boolean;
  sourceMap?: boolean;
  watch?: boolean;
}

export default async function customBuildExecutor(
  options: CustomBuildExecutorOptions,
  context: ExecutorContext
) {
  const projectRoot = context.workspace?.projects[context.projectName!]?.root;
  if (!projectRoot) {
    throw new Error(`Project ${context.projectName} not found`);
  }
  
  logger.info(`🔨 Building ${context.projectName}...`);
  
  try {
    // 清理输出目录
    await cleanOutputDir(options.outputPath);
    
    // TypeScript 编译
    await compileTypeScript(options, projectRoot);
    
    // 复制资源文件
    if (options.assets) {
      await copyAssets(options.assets, projectRoot, options.outputPath);
    }
    
    // 优化处理
    if (options.optimization) {
      await optimizeOutput(options.outputPath);
    }
    
    logger.info(`✅ Build completed: ${options.outputPath}`);
    
    return { success: true };
  } catch (error) {
    logger.error(`❌ Build failed: ${error}`);
    return { success: false, error: error.message };
  }
}

async function cleanOutputDir(outputPath: string): Promise<void> {
  const { rmSync, existsSync } = await import('fs');
  
  if (existsSync(outputPath)) {
    rmSync(outputPath, { recursive: true });
  }
}

async function compileTypeScript(
  options: CustomBuildExecutorOptions,
  projectRoot: string
): Promise<void> {
  const tscCommand = [
    'npx tsc',
    `-p ${options.tsConfig}`,
    `--outDir ${options.outputPath}`,
    options.sourceMap ? '--sourceMap' : '--sourceMap false',
    options.watch ? '--watch' : ''
  ].filter(Boolean).join(' ');
  
  logger.info(`Running: ${tscCommand}`);
  
  execSync(tscCommand, {
    cwd: projectRoot,
    stdio: 'inherit'
  });
}

async function copyAssets(
  assets: string[],
  projectRoot: string,
  outputPath: string
): Promise<void> {
  const { copyFileSync, mkdirSync, existsSync } = await import('fs');
  const { dirname, join, relative } = await import('path');
  
  for (const asset of assets) {
    const sourcePath = join(projectRoot, asset);
    const relativePath = relative(projectRoot, sourcePath);
    const targetPath = join(outputPath, relativePath);
    
    if (existsSync(sourcePath)) {
      mkdirSync(dirname(targetPath), { recursive: true });
      copyFileSync(sourcePath, targetPath);
      logger.info(`📄 Copied: ${asset}`);
    }
  }
}

async function optimizeOutput(outputPath: string): Promise<void> {
  // 这里可以添加代码压缩、Tree Shaking 等优化逻辑
  logger.info('🚀 Applying optimizations...');
  
  // 示例：使用 terser 压缩 JavaScript 文件
  try {
    const { glob } = await import('glob');
    const { minify } = await import('terser');
    const { readFileSync, writeFileSync } = await import('fs');
    
    const jsFiles = glob.sync(`${outputPath}/**/*.js`);
    
    for (const file of jsFiles) {
      const code = readFileSync(file, 'utf8');
      const result = await minify(code, {
        compress: true,
        mangle: true
      });
      
      if (result.code) {
        writeFileSync(file, result.code);
        logger.info(`🗜️  Minified: ${path.relative(outputPath, file)}`);
      }
    }
  } catch (error) {
    logger.warn(`⚠️  Optimization failed: ${error}`);
  }
}
```

```json
// tools/executors/custom-build/schema.json
{
  "$schema": "http://json-schema.org/schema",
  "type": "object",
  "properties": {
    "outputPath": {
      "type": "string",
      "description": "The output path of the generated files."
    },
    "tsConfig": {
      "type": "string",
      "description": "The path to the Typescript configuration file."
    },
    "main": {
      "type": "string",
      "description": "The name of the main entry-point file."
    },
    "assets": {
      "type": "array",
      "description": "List of static application assets.",
      "items": {
        "type": "string"
      }
    },
    "optimization": {
      "type": "boolean",
      "description": "Enables optimization of the build output.",
      "default": false
    },
    "sourceMap": {
      "type": "boolean",
      "description": "Output sourcemaps.",
      "default": true
    },
    "watch": {
      "type": "boolean",
      "description": "Run build when files change.",
      "default": false
    }
  },
  "required": ["outputPath", "tsConfig", "main"]
}
```

## 4. Rush 实践

### 4.1 Rush 配置

```json
// rush.json
{
  "$schema": "https://developer.microsoft.com/json-schemas/rush/v5/rush.schema.json",
  "rushVersion": "5.82.0",
  "pnpmVersion": "7.14.0",
  "nodeSupportedVersionRange": ">=14.15.0 <19.0.0",
  
  "projectFolderMinDepth": 2,
  "projectFolderMaxDepth": 3,
  
  "projects": [
    {
      "packageName": "@my-org/shared",
      "projectFolder": "packages/shared",
      "reviewCategory": "libraries"
    },
    {
      "packageName": "@my-org/ui-components",
      "projectFolder": "packages/ui-components",
      "reviewCategory": "libraries"
    },
    {
      "packageName": "@my-org/web-app",
      "projectFolder": "apps/web-app",
      "reviewCategory": "applications"
    },
    {
      "packageName": "@my-org/api-server",
      "projectFolder": "apps/api-server",
      "reviewCategory": "applications"
    }
  ],
  
  "gitPolicy": {
    "allowedEmailRegExps": [
      "[^@]+@company\\.com$"
    ],
    "sampleEmail": "example@company.com"
  },
  
  "repository": {
    "url": "https://github.com/my-org/monorepo",
    "defaultBranch": "main"
  }
}
```

```json
// common/config/rush/build-cache.json
{
  "$schema": "https://developer.microsoft.com/json-schemas/rush/v5/build-cache.schema.json",
  
  "buildCacheEnabled": true,
  
  "cacheProvider": "azure-blob-storage",
  
  "azureBlobStorageConfiguration": {
    "storageAccountName": "mycompanybuildcache",
    "storageContainerName": "rush-build-cache",
    "azureEnvironment": "AzurePublicCloud",
    "blobPrefix": "rush-build-cache",
    "isCacheWriteAllowed": true
  },
  
  "projectOutputFolderNames": [
    "dist",
    "build",
    "lib"
  ]
}
```

### 4.2 自定义命令

```json
// common/config/rush/command-line.json
{
  "$schema": "https://developer.microsoft.com/json-schemas/rush/v5/command-line.schema.json",
  
  "commands": [
    {
      "name": "build",
      "commandKind": "bulk",
      "summary": "Build all projects",
      "description": "Build all projects in the monorepo with dependency order",
      "enableParallelism": true,
      "ignoreMissingScript": true,
      "ignoreDependencyOrder": false,
      "allowWarningsInSuccessfulBuild": false
    },
    {
      "name": "test",
      "commandKind": "bulk",
      "summary": "Run tests for all projects",
      "description": "Run unit tests for all projects",
      "enableParallelism": true,
      "ignoreMissingScript": true
    },
    {
      "name": "lint",
      "commandKind": "bulk",
      "summary": "Lint all projects",
      "description": "Run ESLint on all projects",
      "enableParallelism": true,
      "ignoreMissingScript": true
    },
    {
      "name": "clean",
      "commandKind": "global",
      "summary": "Clean all build outputs",
      "description": "Remove all dist, build, and node_modules folders",
      "shellCommand": "node scripts/clean.js"
    },
    {
      "name": "deploy",
      "commandKind": "phased",
      "summary": "Deploy applications",
      "description": "Deploy applications to staging/production",
      "phases": [
        {
          "name": "build",
          "dependencies": {
            "upstream": []
          },
          "ignoreMissingScript": true
        },
        {
          "name": "deploy",
          "dependencies": {
            "upstream": ["build"]
          },
          "ignoreMissingScript": true
        }
      ]
    }
  ],
  
  "parameters": [
    {
      "parameterKind": "flag",
      "longName": "--production",
      "shortName": "-p",
      "description": "Build for production",
      "associatedCommands": ["build"]
    },
    {
      "parameterKind": "choice",
      "longName": "--environment",
      "description": "Target environment",
      "associatedCommands": ["deploy"],
      "alternatives": [
        {
          "name": "staging",
          "description": "Deploy to staging environment"
        },
        {
          "name": "production",
          "description": "Deploy to production environment"
        }
      ]
    }
  ]
}
```

### 4.3 版本管理策略

```json
// common/config/rush/version-policies.json
{
  "$schema": "https://developer.microsoft.com/json-schemas/rush/v5/version-policies.schema.json",
  
  "definitionName": "rush",
  
  "versionPolicies": [
    {
      "definitionName": "lockStepVersion",
      "policyName": "core-libraries",
      "version": "1.0.0",
      "nextBump": "patch",
      "mainProject": "@my-org/shared"
    },
    {
      "definitionName": "individualVersion",
      "policyName": "applications",
      "lockedMajor": 1
    }
  ]
}
```

```typescript
// scripts/version-manager.ts
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as semver from 'semver';

interface VersionBumpOptions {
  bumpType: 'patch' | 'minor' | 'major';
  prerelease?: string;
  dryRun?: boolean;
}

class RushVersionManager {
  private rushJsonPath: string;
  private rushJson: any;
  
  constructor(private rootDir: string) {
    this.rushJsonPath = path.join(rootDir, 'rush.json');
    this.rushJson = JSON.parse(fs.readFileSync(this.rushJsonPath, 'utf8'));
  }
  
  async bumpVersions(options: VersionBumpOptions): Promise<void> {
    console.log(`🚀 Bumping versions (${options.bumpType})...`);
    
    if (options.dryRun) {
      console.log('🔍 Dry run mode - no changes will be made');
    }
    
    // 获取当前版本信息
    const currentVersions = await this.getCurrentVersions();
    
    // 计算新版本
    const newVersions = this.calculateNewVersions(currentVersions, options);
    
    // 显示版本变更
    this.displayVersionChanges(currentVersions, newVersions);
    
    if (!options.dryRun) {
      // 更新 package.json 文件
      await this.updatePackageVersions(newVersions);
      
      // 更新依赖版本
      await this.updateDependencyVersions(newVersions);
      
      // 运行 rush update
      this.runRushUpdate();
      
      console.log('✅ Version bump completed!');
    }
  }
  
  private async getCurrentVersions(): Promise<Record<string, string>> {
    const versions: Record<string, string> = {};
    
    for (const project of this.rushJson.projects) {
      const packageJsonPath = path.join(
        this.rootDir,
        project.projectFolder,
        'package.json'
      );
      
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        versions[project.packageName] = packageJson.version;
      }
    }
    
    return versions;
  }
  
  private calculateNewVersions(
    currentVersions: Record<string, string>,
    options: VersionBumpOptions
  ): Record<string, string> {
    const newVersions: Record<string, string> = {};
    
    for (const [packageName, currentVersion] of Object.entries(currentVersions)) {
      let newVersion: string;
      
      if (options.prerelease) {
        newVersion = semver.inc(currentVersion, 'prerelease', options.prerelease)!;
      } else {
        newVersion = semver.inc(currentVersion, options.bumpType)!;
      }
      
      newVersions[packageName] = newVersion;
    }
    
    return newVersions;
  }
  
  private displayVersionChanges(
    currentVersions: Record<string, string>,
    newVersions: Record<string, string>
  ): void {
    console.log('\n📋 Version Changes:');
    console.log('=' .repeat(60));
    
    for (const packageName of Object.keys(currentVersions)) {
      const current = currentVersions[packageName];
      const next = newVersions[packageName];
      
      console.log(`${packageName}: ${current} → ${next}`);
    }
    
    console.log('=' .repeat(60));
  }
  
  private async updatePackageVersions(
    newVersions: Record<string, string>
  ): Promise<void> {
    for (const project of this.rushJson.projects) {
      const packageJsonPath = path.join(
        this.rootDir,
        project.projectFolder,
        'package.json'
      );
      
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        const newVersion = newVersions[project.packageName];
        
        if (newVersion) {
          packageJson.version = newVersion;
          fs.writeFileSync(
            packageJsonPath,
            JSON.stringify(packageJson, null, 2) + '\n'
          );
          
          console.log(`📦 Updated ${project.packageName} to ${newVersion}`);
        }
      }
    }
  }
  
  private async updateDependencyVersions(
    newVersions: Record<string, string>
  ): Promise<void> {
    for (const project of this.rushJson.projects) {
      const packageJsonPath = path.join(
        this.rootDir,
        project.projectFolder,
        'package.json'
      );
      
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        let updated = false;
        
        // 更新 dependencies
        if (packageJson.dependencies) {
          for (const [depName, depVersion] of Object.entries(packageJson.dependencies)) {
            if (newVersions[depName]) {
              packageJson.dependencies[depName] = `^${newVersions[depName]}`;
              updated = true;
            }
          }
        }
        
        // 更新 devDependencies
        if (packageJson.devDependencies) {
          for (const [depName, depVersion] of Object.entries(packageJson.devDependencies)) {
            if (newVersions[depName]) {
              packageJson.devDependencies[depName] = `^${newVersions[depName]}`;
              updated = true;
            }
          }
        }
        
        if (updated) {
          fs.writeFileSync(
            packageJsonPath,
            JSON.stringify(packageJson, null, 2) + '\n'
          );
          
          console.log(`🔗 Updated dependencies for ${project.packageName}`);
        }
      }
    }
  }
  
  private runRushUpdate(): void {
    console.log('🔄 Running rush update...');
    
    try {
      execSync('rush update', {
        cwd: this.rootDir,
        stdio: 'inherit'
      });
    } catch (error) {
      console.error('❌ Rush update failed:', error);
      throw error;
    }
  }
  
  async generateChangelog(): Promise<void> {
    console.log('📝 Generating changelog...');
    
    try {
      execSync('rush change --bulk', {
        cwd: this.rootDir,
        stdio: 'inherit'
      });
      
      console.log('✅ Changelog generated successfully!');
    } catch (error) {
      console.error('❌ Changelog generation failed:', error);
      throw error;
    }
  }
}

// 使用示例
const versionManager = new RushVersionManager(process.cwd());

const command = process.argv[2];
const bumpType = process.argv[3] as 'patch' | 'minor' | 'major';
const dryRun = process.argv.includes('--dry-run');

switch (command) {
  case 'bump':
    if (!bumpType || !['patch', 'minor', 'major'].includes(bumpType)) {
      console.error('Usage: ts-node scripts/version-manager.ts bump [patch|minor|major] [--dry-run]');
      process.exit(1);
    }
    
    versionManager.bumpVersions({ bumpType, dryRun }).catch(console.error);
    break;
    
  case 'changelog':
    versionManager.generateChangelog().catch(console.error);
    break;
    
  default:
    console.log('Usage: ts-node scripts/version-manager.ts [bump|changelog]');
}
```

## 5. CI/CD 集成

### 5.1 GitHub Actions 配置

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '18'
  CACHE_VERSION: 'v1'

jobs:
  setup:
    runs-on: ubuntu-latest
    outputs:
      affected-projects: ${{ steps.affected.outputs.projects }}
      has-affected: ${{ steps.affected.outputs.has-affected }}
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Download build artifacts
        uses: actions/download-artifact@v3
        with:
          name: build-artifacts
      
      - name: Run E2E tests
        run: npx nx affected --target=e2e --parallel=1

  deploy:
    runs-on: ubuntu-latest
    needs: [lint, test, build, e2e]
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    environment: production
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Download build artifacts
        uses: actions/download-artifact@v3
        with:
          name: build-artifacts
      
      - name: Deploy to production
        run: npx nx affected --target=deploy --parallel=1
        env:
          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
```

### 5.2 性能优化策略

```typescript
// scripts/performance-monitor.ts
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

interface BuildMetrics {
  project: string;
  buildTime: number;
  bundleSize: number;
  dependencies: number;
  cacheHitRate: number;
}

class MonorepoPerformanceMonitor {
  private metricsHistory: BuildMetrics[] = [];
  private metricsFile = 'build-metrics.json';
  
  constructor(private rootDir: string) {
    this.loadMetricsHistory();
  }
  
  async measureBuildPerformance(): Promise<BuildMetrics[]> {
    console.log('📊 Measuring build performance...');
    
    const projects = this.getProjects();
    const metrics: BuildMetrics[] = [];
    
    for (const project of projects) {
      const metric = await this.measureProjectBuild(project);
      metrics.push(metric);
    }
    
    this.metricsHistory.push(...metrics);
    this.saveMetricsHistory();
    
    return metrics;
  }
  
  private async measureProjectBuild(project: string): Promise<BuildMetrics> {
    const startTime = Date.now();
    
    try {
      // 清理缓存以获得准确的构建时间
      execSync(`npx nx reset`, { cwd: this.rootDir });
      
      // 执行构建
      execSync(`npx nx build ${project}`, {
        cwd: this.rootDir,
        stdio: 'pipe'
      });
      
      const buildTime = Date.now() - startTime;
      
      // 获取其他指标
      const bundleSize = this.getBundleSize(project);
      const dependencies = this.getDependencyCount(project);
      const cacheHitRate = this.getCacheHitRate(project);
      
      return {
        project,
        buildTime,
        bundleSize,
        dependencies,
        cacheHitRate
      };
    } catch (error) {
      console.error(`❌ Failed to measure ${project}:`, error);
      throw error;
    }
  }
  
  private getProjects(): string[] {
    // 从 workspace.json 或 nx.json 获取项目列表
    const workspaceConfig = JSON.parse(
      fs.readFileSync(path.join(this.rootDir, 'workspace.json'), 'utf8')
    );
    
    return Object.keys(workspaceConfig.projects);
  }
  
  private getBundleSize(project: string): number {
    const distPath = path.join(this.rootDir, 'dist', project);
    
    if (!fs.existsSync(distPath)) return 0;
    
    let totalSize = 0;
    
    const calculateSize = (dir: string): void => {
      const files = fs.readdirSync(dir);
      
      for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
          calculateSize(filePath);
        } else {
          totalSize += stat.size;
        }
      }
    };
    
    calculateSize(distPath);
    return totalSize;
  }
  
  private getDependencyCount(project: string): number {
    const packageJsonPath = path.join(
      this.rootDir,
      'apps',
      project,
      'package.json'
    );
    
    if (!fs.existsSync(packageJsonPath)) {
      // 尝试 libs 目录
      const libPackageJsonPath = path.join(
        this.rootDir,
        'libs',
        project,
        'package.json'
      );
      
      if (!fs.existsSync(libPackageJsonPath)) return 0;
    }
    
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    const deps = Object.keys(packageJson.dependencies || {});
    const devDeps = Object.keys(packageJson.devDependencies || {});
    
    return deps.length + devDeps.length;
  }
  
  private getCacheHitRate(project: string): number {
    // 这里需要根据具体的缓存系统实现
    // 示例：从 Nx 缓存日志中提取信息
    try {
      const cacheInfo = execSync(`npx nx show project ${project} --json`, {
        cwd: this.rootDir,
        encoding: 'utf8'
      });
      
      // 解析缓存命中率（这里是示例逻辑）
      return Math.random() * 100; // 实际实现需要解析真实数据
    } catch {
      return 0;
    }
  }
  
  generatePerformanceReport(): void {
    if (this.metricsHistory.length === 0) {
      console.log('📊 No metrics data available');
      return;
    }
    
    console.log('\n📊 Monorepo Performance Report');
    console.log('=' .repeat(60));
    
    // 按项目分组
    const projectMetrics = this.groupMetricsByProject();
    
    for (const [project, metrics] of Object.entries(projectMetrics)) {
      console.log(`\n🏗️  Project: ${project}`);
      console.log('-' .repeat(40));
      
      const avgBuildTime = this.calculateAverage(metrics, 'buildTime');
      const avgBundleSize = this.calculateAverage(metrics, 'bundleSize');
      const avgCacheHitRate = this.calculateAverage(metrics, 'cacheHitRate');
      
      console.log(`⏱️  Average Build Time: ${(avgBuildTime / 1000).toFixed(2)}s`);
      console.log(`📦 Average Bundle Size: ${this.formatBytes(avgBundleSize)}`);
      console.log(`🎯 Average Cache Hit Rate: ${avgCacheHitRate.toFixed(1)}%`);
      
      // 趋势分析
      const trend = this.analyzeTrend(metrics, 'buildTime');
      console.log(`📈 Build Time Trend: ${trend}`);
    }
    
    // 整体统计
    console.log('\n🌍 Overall Statistics');
    console.log('-' .repeat(40));
    
    const totalBuildTime = this.metricsHistory.reduce(
      (sum, metric) => sum + metric.buildTime,
      0
    );
    
    console.log(`⏱️  Total Build Time: ${(totalBuildTime / 1000).toFixed(2)}s`);
    console.log(`🏗️  Projects Analyzed: ${Object.keys(projectMetrics).length}`);
    console.log(`📊 Total Measurements: ${this.metricsHistory.length}`);
  }
  
  private groupMetricsByProject(): Record<string, BuildMetrics[]> {
    const grouped: Record<string, BuildMetrics[]> = {};
    
    for (const metric of this.metricsHistory) {
      if (!grouped[metric.project]) {
        grouped[metric.project] = [];
      }
      grouped[metric.project].push(metric);
    }
    
    return grouped;
  }
  
  private calculateAverage(
    metrics: BuildMetrics[],
    field: keyof BuildMetrics
  ): number {
    const values = metrics.map(m => m[field] as number);
    return values.reduce((sum, val) => sum + val, 0) / values.length;
  }
  
  private analyzeTrend(
    metrics: BuildMetrics[],
    field: keyof BuildMetrics
  ): string {
    if (metrics.length < 2) return 'Insufficient data';
    
    const values = metrics.map(m => m[field] as number);
    const first = values[0];
    const last = values[values.length - 1];
    
    const change = ((last - first) / first) * 100;
    
    if (Math.abs(change) < 5) return 'Stable';
    return change > 0 ? `Increasing (+${change.toFixed(1)}%)` : `Decreasing (${change.toFixed(1)}%)`;
  }
  
  private formatBytes(bytes: number): string {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  }
  
  private loadMetricsHistory(): void {
    const metricsPath = path.join(this.rootDir, this.metricsFile);
    
    if (fs.existsSync(metricsPath)) {
      try {
        const data = fs.readFileSync(metricsPath, 'utf8');
        this.metricsHistory = JSON.parse(data);
      } catch (error) {
        console.warn('⚠️  Failed to load metrics history:', error);
        this.metricsHistory = [];
      }
    }
  }
  
  private saveMetricsHistory(): void {
    const metricsPath = path.join(this.rootDir, this.metricsFile);
    
    try {
      fs.writeFileSync(
        metricsPath,
        JSON.stringify(this.metricsHistory, null, 2)
      );
    } catch (error) {
      console.error('❌ Failed to save metrics history:', error);
    }
  }
}

// 使用示例
const monitor = new MonorepoPerformanceMonitor(process.cwd());

const command = process.argv[2];

switch (command) {
  case 'measure':
    monitor.measureBuildPerformance()
      .then(() => console.log('✅ Performance measurement completed'))
      .catch(console.error);
    break;
    
  case 'report':
    monitor.generatePerformanceReport();
    break;
    
  default:
    console.log('Usage: ts-node scripts/performance-monitor.ts [measure|report]');
}
```

## 6. 最佳实践总结

### 6.1 项目结构设计

```typescript
// 推荐的 Monorepo 项目结构
/*
monorepo-project/
├── apps/                    # 应用程序
│   ├── web-app/            # Web 应用
│   ├── mobile-app/         # 移动应用
│   ├── admin-dashboard/    # 管理后台
│   └── api-server/         # API 服务
├── libs/                   # 共享库
│   ├── shared/             # 通用工具
│   │   ├── utils/          # 工具函数
│   │   ├── types/          # 类型定义
│   │   ├── constants/      # 常量
│   │   └── validators/     # 验证器
│   ├── ui-components/      # UI 组件库
│   │   ├── atoms/          # 原子组件
│   │   ├── molecules/      # 分子组件
│   │   └── organisms/      # 有机体组件
│   ├── data-access/        # 数据访问层
│   │   ├── api/            # API 客户端
│   │   ├── store/          # 状态管理
│   │   └── models/         # 数据模型
│   └── feature/            # 功能模块
│       ├── auth/           # 认证功能
│       ├── user/           # 用户功能
│       └── product/        # 产品功能
├── tools/                  # 构建工具
│   ├── scripts/            # 脚本
│   ├── webpack/            # Webpack 配置
│   └── eslint/             # ESLint 配置
├── docs/                   # 文档
│   ├── architecture/       # 架构文档
│   ├── api/                # API 文档
│   └── guides/             # 指南
└── config/                 # 配置文件
    ├── jest/               # Jest 配置
    ├── typescript/         # TypeScript 配置
    └── ci/                 # CI/CD 配置
*/

// 依赖关系设计原则
interface DependencyRules {
  // 应用可以依赖任何库
  apps: {
    canDependOn: ['libs/**'];
    cannotDependOn: ['apps/**'];
  };
  
  // 功能库只能依赖共享库和数据访问库
  'libs/feature': {
    canDependOn: ['libs/shared/**', 'libs/data-access/**', 'libs/ui-components/**'];
    cannotDependOn: ['apps/**', 'libs/feature/**'];
  };
  
  // UI 组件库只能依赖共享库
  'libs/ui-components': {
    canDependOn: ['libs/shared/**'];
    cannotDependOn: ['apps/**', 'libs/feature/**', 'libs/data-access/**'];
  };
  
  // 共享库不能依赖其他任何库
  'libs/shared': {
    canDependOn: [];
    cannotDependOn: ['apps/**', 'libs/**'];
  };
}
```

### 6.2 开发工作流

```typescript
// scripts/dev-workflow.ts
import { execSync } from 'child_process';
import * as inquirer from 'inquirer';

class MonorepoDevWorkflow {
  async startDevelopment(): Promise<void> {
    console.log('🚀 Starting Monorepo Development Workflow');
    
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          'Start development server',
          'Run tests',
          'Build projects',
          'Create new project',
          'Analyze dependencies',
          'Performance check'
        ]
      }
    ]);
    
    switch (answers.action) {
      case 'Start development server':
        await this.startDevServer();
        break;
      case 'Run tests':
        await this.runTests();
        break;
      case 'Build projects':
        await this.buildProjects();
        break;
      case 'Create new project':
        await this.createProject();
        break;
      case 'Analyze dependencies':
        await this.analyzeDependencies();
        break;
      case 'Performance check':
        await this.performanceCheck();
        break;
    }
  }
  
  private async startDevServer(): Promise<void> {
    const projects = this.getAvailableProjects();
    
    const { selectedProjects } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'selectedProjects',
        message: 'Select projects to serve:',
        choices: projects
      }
    ]);
    
    console.log('🔥 Starting development servers...');
    
    for (const project of selectedProjects) {
      console.log(`Starting ${project}...`);
      
      // 在后台启动开发服务器
      execSync(`npx nx serve ${project}`, {
        stdio: 'inherit',
        detached: true
      });
    }
  }
  
  private async runTests(): Promise<void> {
    const { testType } = await inquirer.prompt([
      {
        type: 'list',
        name: 'testType',
        message: 'What type of tests to run?',
        choices: [
          'All tests',
          'Unit tests only',
          'E2E tests only',
          'Affected tests only',
          'Specific project tests'
        ]
      }
    ]);
    
    let command = '';
    
    switch (testType) {
      case 'All tests':
        command = 'npx nx run-many --target=test --all';
        break;
      case 'Unit tests only':
        command = 'npx nx run-many --target=test --all --exclude=*-e2e';
        break;
      case 'E2E tests only':
        command = 'npx nx run-many --target=e2e --all';
        break;
      case 'Affected tests only':
        command = 'npx nx affected --target=test';
        break;
      case 'Specific project tests':
        const projects = this.getAvailableProjects();
        const { project } = await inquirer.prompt([
          {
            type: 'list',
            name: 'project',
            message: 'Select project:',
            choices: projects
          }
        ]);
        command = `npx nx test ${project}`;
        break;
    }
    
    console.log(`🧪 Running tests: ${command}`);
    execSync(command, { stdio: 'inherit' });
  }
  
  private async buildProjects(): Promise<void> {
    const { buildType } = await inquirer.prompt([
      {
        type: 'list',
        name: 'buildType',
        message: 'What to build?',
        choices: [
          'All projects',
          'Affected projects only',
          'Specific projects',
          'Production build'
        ]
      }
    ]);
    
    let command = '';
    
    switch (buildType) {
      case 'All projects':
        command = 'npx nx run-many --target=build --all';
        break;
      case 'Affected projects only':
        command = 'npx nx affected --target=build';
        break;
      case 'Specific projects':
        const projects = this.getAvailableProjects();
        const { selectedProjects } = await inquirer.prompt([
          {
            type: 'checkbox',
            name: 'selectedProjects',
            message: 'Select projects to build:',
            choices: projects
          }
        ]);
        command = `npx nx run-many --target=build --projects=${selectedProjects.join(',')}`;
        break;
      case 'Production build':
        command = 'npx nx run-many --target=build --all --configuration=production';
        break;
    }
    
    console.log(`🔨 Building: ${command}`);
    execSync(command, { stdio: 'inherit' });
  }
  
  private async createProject(): Promise<void> {
    const { projectType } = await inquirer.prompt([
      {
        type: 'list',
        name: 'projectType',
        message: 'What type of project?',
        choices: [
          'React Application',
          'Node.js Application',
          'Library',
          'React Component Library'
        ]
      }
    ]);
    
    const { projectName } = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        validate: (input) => {
          if (!input) return 'Project name is required';
          if (!/^[a-z0-9-]+$/.test(input)) {
            return 'Project name must contain only lowercase letters, numbers, and hyphens';
          }
          return true;
        }
      }
    ]);
    
    let command = '';
    
    switch (projectType) {
      case 'React Application':
        command = `npx nx generate @nrwl/react:application ${projectName}`;
        break;
      case 'Node.js Application':
        command = `npx nx generate @nrwl/node:application ${projectName}`;
        break;
      case 'Library':
        command = `npx nx generate @nrwl/js:library ${projectName}`;
        break;
      case 'React Component Library':
        command = `npx nx generate @nrwl/react:library ${projectName}`;
        break;
    }
    
    console.log(`🏗️  Creating project: ${command}`);
    execSync(command, { stdio: 'inherit' });
  }
  
  private async analyzeDependencies(): Promise<void> {
    console.log('🔍 Analyzing dependencies...');
    
    // 生成依赖图
    execSync('npx nx graph', { stdio: 'inherit' });
    
    // 显示受影响的项目
    console.log('\n📊 Affected projects since last commit:');
    execSync('npx nx affected:graph', { stdio: 'inherit' });
  }
  
  private async performanceCheck(): Promise<void> {
    console.log('⚡ Running performance checks...');
    
    // 构建性能分析
    console.log('🔨 Build performance:');
    execSync('npx nx run-many --target=build --all --verbose', { stdio: 'inherit' });
    
    // 包大小分析
    console.log('\n📦 Bundle size analysis:');
    execSync('npx nx run-many --target=analyze --all', { stdio: 'inherit' });
  }
  
  private getAvailableProjects(): string[] {
    try {
      const output = execSync('npx nx list', { encoding: 'utf8' });
      // 解析输出获取项目列表
      return output.split('\n').filter(line => line.trim() && !line.startsWith('>'))
        .map(line => line.trim());
    } catch {
      return ['web-app', 'api-server', 'shared', 'ui-components']; // 默认项目
    }
  }
}

// 启动开发工作流
const workflow = new MonorepoDevWorkflow();
workflow.startDevelopment().catch(console.error);
```

### 6.3 代码质量保证

```json
// .eslintrc.json (根目录)
{
  "root": true,
  "ignorePatterns": ["**/*"],
  "plugins": ["@nrwl/nx"],
  "overrides": [
    {
      "files": ["*.ts", "*.tsx", "*.js", "*.jsx"],
      "rules": {
        "@nrwl/nx/enforce-module-boundaries": [
          "error",
          {
            "enforceBuildableLibDependency": true,
            "allow": [],
            "depConstraints": [
              {
                "sourceTag": "scope:shared",
                "onlyDependOnLibsWithTags": []
              },
              {
                "sourceTag": "scope:feature",
                "onlyDependOnLibsWithTags": [
                  "scope:shared",
                  "scope:data-access",
                  "scope:ui"
                ]
              },
              {
                "sourceTag": "scope:ui",
                "onlyDependOnLibsWithTags": ["scope:shared"]
              },
              {
                "sourceTag": "scope:data-access",
                "onlyDependOnLibsWithTags": ["scope:shared"]
              },
              {
                "sourceTag": "type:app",
                "onlyDependOnLibsWithTags": [
                  "scope:shared",
                  "scope:feature",
                  "scope:ui",
                  "scope:data-access"
                ]
              }
            ]
          }
        ]
      }
    }
  ]
}
```

## 7. 学习资源和工具

### 7.1 推荐工具

- **Lerna**: 经典的 Monorepo 管理工具
- **Nx**: 现代化的构建系统和开发工具
- **Rush**: 微软开源的大型 Monorepo 管理工具
- **Yarn Workspaces**: Yarn 内置的工作空间功能
- **pnpm**: 高效的包管理器，支持工作空间

### 7.2 学习路径

1. **基础概念理解** (1-2 周)
   - Monorepo vs Polyrepo
   - 依赖管理原理
   - 构建系统基础

2. **工具实践** (2-3 周)
   - 选择合适的工具
   - 配置开发环境
   - 创建示例项目

3. **高级特性** (2-4 周)
   - 增量构建
   - 缓存策略
   - CI/CD 集成

4. **生产实践** (持续)
   - 性能优化
   - 团队协作
   - 维护和扩展

### 7.3 常见问题解决

**Q: 如何处理版本冲突？**
A: 使用 resolutions 字段统一版本，或者使用工具的版本策略功能。

**Q: 构建时间过长怎么办？**
A: 启用增量构建、使用构建缓存、优化依赖关系。

**Q: 如何管理大型团队的权限？**
A: 使用 CODEOWNERS 文件、设置分支保护规则、实施代码审查流程。

通过本章的学习，你应该能够：
- 理解 Monorepo 架构的优势和挑战
- 熟练使用主流 Monorepo 工具
- 设计合理的项目结构和依赖关系
- 实施高效的开发和部署流程
- 解决常见的 Monorepo 问题

Monorepo 是现代大型项目开发的重要架构模式，掌握这些技能将大大提升你的项目管理和团队协作能力。-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Determine affected projects
        id: affected
        run: |
          if [ "${{ github.event_name }}" = "pull_request" ]; then
            BASE="origin/${{ github.base_ref }}"
          else
            BASE="HEAD~1"
          fi
          
          # 使用 Nx 检测受影响的项目
          AFFECTED=$(npx nx print-affected --base=$BASE --select=projects)
          echo "projects=$AFFECTED" >> $GITHUB_OUTPUT
          
          if [ "$AFFECTED" != "" ]; then
            echo "has-affected=true" >> $GITHUB_OUTPUT
          else
            echo "has-affected=false" >> $GITHUB_OUTPUT
          fi

  lint:
    runs-on: ubuntu-latest
    needs: setup
    if: needs.setup.outputs.has-affected == 'true'
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run ESLint
        run: npx nx affected --target=lint --parallel=3
      
      - name: Run Prettier
        run: npx prettier --check "**/*.{ts,tsx,js,jsx,json,md}"

  test:
    runs-on: ubuntu-latest
    needs: setup
    if: needs.setup.outputs.has-affected == 'true'
    strategy:
      matrix:
        node-version: [16, 18, 20]
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npx nx affected --target=test --parallel=3 --coverage
      
      - name: Upload coverage to Codecov
        if: matrix.node-version == 18
        uses: codecov/codecov-action@v3
        with:
          directory: ./coverage

  build:
    runs-on: ubuntu-latest
    needs: [setup, lint, test]
    if: needs.setup.outputs.has-affected == 'true'
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build affected projects
        run: npx nx affected --target=build --parallel=3
      
      - name: Upload build artifacts
        uses: actions/upload-artifact@v3
        with:
          name: build-artifacts
          path: |
            dist/
            packages/*/dist/
            apps/*/dist/
          retention-days: 7

  e2e:
    runs-on: ubuntu-latest
    needs: [setup, build]
    if: needs.setup.outputs.has-affected == 'true'
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup