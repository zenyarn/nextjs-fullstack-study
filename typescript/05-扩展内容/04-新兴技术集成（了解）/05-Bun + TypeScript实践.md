# WebAssembly + TypeScript实践

## 概述

WebAssembly (WASM) 是一种低级的类汇编语言，具有紧凑的二进制格式，可以在现代Web浏览器中以接近原生的性能运行。结合TypeScript，我们可以构建高性能的Web应用程序，特别适用于计算密集型任务。

### 核心优势

- **高性能**：接近原生代码的执行速度
- **跨平台**：在所有现代浏览器中运行
- **安全性**：在沙箱环境中执行
- **语言无关**：支持多种编程语言编译到WASM
- **渐进增强**：可以与现有JavaScript代码无缝集成
- **类型安全**：TypeScript提供强类型支持

## 环境配置

### 安装必要工具

```bash
# 安装Emscripten（C/C++到WASM编译器）
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk
./emsdk install latest
./emsdk activate latest
source ./emsdk_env.sh

# 安装AssemblyScript（TypeScript-like语言到WASM）
npm install -g assemblyscript

# 安装Rust工具链（可选）
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
cargo install wasm-pack
```

### 项目初始化

```json
// package.json
{
  "name": "wasm-typescript-project",
  "version": "1.0.0",
  "description": "WebAssembly + TypeScript实践项目",
  "main": "dist/index.js",
  "scripts": {
    "build:wasm": "asc assembly/index.ts --target release --outFile build/optimized.wasm --textFile build/optimized.wat --sourceMap",
    "build:ts": "tsc",
    "build": "npm run build:wasm && npm run build:ts",
    "dev": "webpack serve --mode development",
    "test": "jest",
    "benchmark": "node dist/benchmark.js"
  },
  "devDependencies": {
    "@assemblyscript/loader": "^0.27.5",
    "assemblyscript": "^0.27.5",
    "typescript": "^5.3.0",
    "webpack": "^5.89.0",
    "webpack-cli": "^5.1.4",
    "webpack-dev-server": "^4.15.1",
    "ts-loader": "^9.5.1",
    "jest": "^29.7.0",
    "@types/jest": "^29.5.8"
  },
  "dependencies": {
    "@types/emscripten": "^1.39.10"
  }
}
```

### 图像处理服务

```typescript
// src/services/image-service.ts
import { WasmLoader } from '../wasm/loader';
import { WasmMemoryManager } from '../wasm/memory-manager';
import { ImageProcessingParams, FilterType, WasmModule } from '../types/common';

/**
 * 图像处理服务
 */
export class ImageService {
  private wasmModule: WasmModule | null = null;
  private memoryManager: WasmMemoryManager | null = null;
  
  /**
   * 初始化服务
   */
  async initialize(): Promise<void> {
    this.wasmModule = await WasmLoader.loadModule({
      wasmUrl: '/build/release.wasm',
      memoryPages: 512 // 图像处理需要更多内存
    });
    
    this.memoryManager = new WasmMemoryManager(this.wasmModule);
  }
  
  /**
   * 处理图像数据
   */
  async processImage(
    imageData: ImageData,
    params: ImageProcessingParams
  ): Promise<{
    javascript: { result: ImageData; executionTime: number };
    webassembly: { result: ImageData; executionTime: number };
  }> {
    if (!this.wasmModule || !this.memoryManager) {
      throw new Error('Image service not initialized');
    }
    
    const { width, height, filter = FilterType.BLUR, intensity = 1.0 } = params;
    
    // 创建副本用于不同的处理方法
    const jsImageData = new ImageData(
      new Uint8ClampedArray(imageData.data),
      width,
      height
    );
    const wasmImageData = new ImageData(
      new Uint8ClampedArray(imageData.data),
      width,
      height
    );
    
    // JavaScript处理
    const jsStart = performance.now();
    this.processImageJS(jsImageData, filter, intensity);
    const jsEnd = performance.now();
    
    // WebAssembly处理
    const wasmStart = performance.now();
    await this.processImageWasm(wasmImageData, filter, intensity);
    const wasmEnd = performance.now();
    
    return {
      javascript: {
        result: jsImageData,
        executionTime: jsEnd - jsStart
      },
      webassembly: {
        result: wasmImageData,
        executionTime: wasmEnd - wasmStart
      }
    };
  }
  
  /**
   * JavaScript图像处理实现
   */
  private processImageJS(
    imageData: ImageData,
    filter: FilterType,
    intensity: number
  ): void {
    const { data, width, height } = imageData;
    
    switch (filter) {
      case FilterType.GRAYSCALE:
        this.convertToGrayscaleJS(data);
        break;
      case FilterType.BLUR:
        this.applyBlurJS(data, width, height, intensity);
        break;
      case FilterType.SHARPEN:
        this.applySharpenJS(data, width, height, intensity);
        break;
      case FilterType.EDGE_DETECT:
        this.applyEdgeDetectionJS(data, width, height);
        break;
    }
  }
  
  /**
   * WebAssembly图像处理实现
   */
  private async processImageWasm(
    imageData: ImageData,
    filter: FilterType,
    intensity: number
  ): Promise<void> {
    if (!this.wasmModule || !this.memoryManager) return;
    
    const { data, width, height } = imageData;
    
    // 分配WASM内存并复制图像数据
    const imagePtr = this.memoryManager.allocate(data.length);
    const memoryView = WasmLoader.getMemoryView(this.wasmModule);
    const uint8View = memoryView.uint8;
    
    // 复制数据到WASM内存
    for (let i = 0; i < data.length; i++) {
      uint8View[imagePtr + i] = data[i];
    }
    
    try {
      switch (filter) {
        case FilterType.GRAYSCALE: {
          const convertToGrayscale = WasmLoader.getFunction<[number, number, number], void>(
            this.wasmModule,
            'convertToGrayscale'
          );
          convertToGrayscale(imagePtr, width, height);
          break;
        }
        case FilterType.BLUR: {
          const applyGaussianBlur = WasmLoader.getFunction<[number, number, number, number], void>(
            this.wasmModule,
            'applyGaussianBlur'
          );
          applyGaussianBlur(imagePtr, width, height, intensity * 2);
          break;
        }
        case FilterType.SHARPEN: {
          const applySharpen = WasmLoader.getFunction<[number, number, number, number], void>(
            this.wasmModule,
            'applySharpen'
          );
          applySharpen(imagePtr, width, height, intensity);
          break;
        }
        case FilterType.EDGE_DETECT: {
          const applyEdgeDetection = WasmLoader.getFunction<[number, number, number], void>(
            this.wasmModule,
            'applyEdgeDetection'
          );
          applyEdgeDetection(imagePtr, width, height);
          break;
        }
      }
      
      // 复制处理后的数据回JavaScript
      for (let i = 0; i < data.length; i++) {
        data[i] = uint8View[imagePtr + i];
      }
    } finally {
      // 释放内存
      this.memoryManager.deallocate(imagePtr);
    }
  }
  
  /**
   * JavaScript灰度转换
   */
  private convertToGrayscaleJS(data: Uint8ClampedArray): void {
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      
      data[i] = gray;
      data[i + 1] = gray;
      data[i + 2] = gray;
      // alpha通道保持不变
    }
  }
  
  /**
   * JavaScript模糊效果
   */
  private applyBlurJS(
    data: Uint8ClampedArray,
    width: number,
    height: number,
    radius: number
  ): void {
    const tempData = new Uint8ClampedArray(data);
    const kernelSize = Math.ceil(radius) * 2 + 1;
    const halfKernel = Math.floor(kernelSize / 2);
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          let count = 0;
          
          for (let ky = -halfKernel; ky <= halfKernel; ky++) {
            for (let kx = -halfKernel; kx <= halfKernel; kx++) {
              const sampleX = x + kx;
              const sampleY = y + ky;
              
              if (sampleX >= 0 && sampleX < width && sampleY >= 0 && sampleY < height) {
                const pixelIndex = (sampleY * width + sampleX) * 4 + c;
                sum += tempData[pixelIndex];
                count++;
              }
            }
          }
          
          const resultIndex = (y * width + x) * 4 + c;
          data[resultIndex] = Math.round(sum / count);
        }
      }
    }
  }
  
  /**
   * JavaScript锐化效果
   */
  private applySharpenJS(
    data: Uint8ClampedArray,
    width: number,
    height: number,
    intensity: number
  ): void {
    const tempData = new Uint8ClampedArray(data);
    const kernel = [
      0, -intensity, 0,
      -intensity, 1 + 4 * intensity, -intensity,
      0, -intensity, 0
    ];
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          
          for (let ky = 0; ky < 3; ky++) {
            for (let kx = 0; kx < 3; kx++) {
              const sampleX = x + kx - 1;
              const sampleY = y + ky - 1;
              const pixelIndex = (sampleY * width + sampleX) * 4 + c;
              const kernelIndex = ky * 3 + kx;
              sum += tempData[pixelIndex] * kernel[kernelIndex];
            }
          }
          
          const resultIndex = (y * width + x) * 4 + c;
          data[resultIndex] = Math.max(0, Math.min(255, Math.round(sum)));
        }
      }
    }
  }
  
  /**
   * JavaScript边缘检测
   */
  private applyEdgeDetectionJS(
    data: Uint8ClampedArray,
    width: number,
    height: number
  ): void {
    const tempData = new Uint8ClampedArray(data);
    const kernel = [
      -1, -1, -1,
      -1,  8, -1,
      -1, -1, -1
    ];
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          
          for (let ky = 0; ky < 3; ky++) {
            for (let kx = 0; kx < 3; kx++) {
              const sampleX = x + kx - 1;
              const sampleY = y + ky - 1;
              const pixelIndex = (sampleY * width + sampleX) * 4 + c;
              const kernelIndex = ky * 3 + kx;
              sum += tempData[pixelIndex] * kernel[kernelIndex];
            }
          }
          
          const resultIndex = (y * width + x) * 4 + c;
          data[resultIndex] = Math.max(0, Math.min(255, Math.round(sum)));
        }
      }
    }
  }
}
```

## 性能基准测试

### 基准测试框架

```typescript
// src/benchmark/benchmark.ts
import { MathService } from '../services/math-service';
import { ImageService } from '../services/image-service';
import { BenchmarkResult, FilterType } from '../types/common';

/**
 * 性能基准测试类
 */
export class BenchmarkSuite {
  private mathService = new MathService();
  private imageService = new ImageService();
  
  /**
   * 初始化基准测试
   */
  async initialize(): Promise<void> {
    await this.mathService.initialize();
    await this.imageService.initialize();
  }
  
  /**
   * 运行所有基准测试
   */
  async runAllBenchmarks(): Promise<BenchmarkResult[]> {
    const results: BenchmarkResult[] = [];
    
    console.log('🚀 开始运行WebAssembly性能基准测试...');
    
    // 数学运算测试
    results.push(...await this.runMathBenchmarks());
    
    // 图像处理测试
    results.push(...await this.runImageBenchmarks());
    
    return results;
  }
  
  /**
   * 数学运算基准测试
   */
  private async runMathBenchmarks(): Promise<BenchmarkResult[]> {
    const results: BenchmarkResult[] = [];
    
    console.log('📊 运行数学运算基准测试...');
    
    // 斐波那契数列测试
    console.log('  - 斐波那契数列计算 (n=40)');
    const fibResult = await this.mathService.fibonacciComparison(40);
    results.push({
      name: 'Fibonacci (n=40)',
      jsTime: fibResult.javascript.executionTime,
      wasmTime: fibResult.webassembly.executionTime,
      speedup: fibResult.javascript.executionTime / fibResult.webassembly.executionTime,
      iterations: 1
    });
    
    // 质数计算测试
    console.log('  - 质数计算 (max=100000)');
    const primeResult = await this.mathService.primeCountComparison(100000);
    results.push({
      name: 'Prime Count (max=100000)',
      jsTime: primeResult.javascript.executionTime,
      wasmTime: primeResult.webassembly.executionTime,
      speedup: primeResult.javascript.executionTime / primeResult.webassembly.executionTime,
      iterations: 1
    });
    
    // 矩阵乘法测试
    console.log('  - 矩阵乘法 (500x500)');
    const matrixA = this.generateRandomMatrix(500, 500);
    const matrixB = this.generateRandomMatrix(500, 500);
    const matrixResult = await this.mathService.matrixMultiplyComparison(matrixA, matrixB);
    results.push({
      name: 'Matrix Multiply (500x500)',
      jsTime: matrixResult.javascript.executionTime,
      wasmTime: matrixResult.webassembly.executionTime,
      speedup: matrixResult.javascript.executionTime / matrixResult.webassembly.executionTime,
      iterations: 1
    });
    
    return results;
  }
  
  /**
   * 图像处理基准测试
   */
  private async runImageBenchmarks(): Promise<BenchmarkResult[]> {
    const results: BenchmarkResult[] = [];
    
    console.log('🖼️ 运行图像处理基准测试...');
    
    // 创建测试图像
    const testImage = this.generateTestImage(1920, 1080);
    
    // 灰度转换测试
    console.log('  - 灰度转换 (1920x1080)');
    const grayscaleResult = await this.imageService.processImage(testImage, {
      width: 1920,
      height: 1080,
      channels: 4,
      filter: FilterType.GRAYSCALE
    });
    results.push({
      name: 'Grayscale Conversion (1920x1080)',
      jsTime: grayscaleResult.javascript.executionTime,
      wasmTime: grayscaleResult.webassembly.executionTime,
      speedup: grayscaleResult.javascript.executionTime / grayscaleResult.webassembly.executionTime,
      iterations: 1
    });
    
    // 模糊效果测试
    console.log('  - 高斯模糊 (1920x1080)');
    const blurResult = await this.imageService.processImage(testImage, {
      width: 1920,
      height: 1080,
      channels: 4,
      filter: FilterType.BLUR,
      intensity: 2.0
    });
    results.push({
      name: 'Gaussian Blur (1920x1080)',
      jsTime: blurResult.javascript.executionTime,
      wasmTime: blurResult.webassembly.executionTime,
      speedup: blurResult.javascript.executionTime / blurResult.webassembly.executionTime,
      iterations: 1
    });
    
    // 锐化效果测试
    console.log('  - 锐化滤镜 (1920x1080)');
    const sharpenResult = await this.imageService.processImage(testImage, {
      width: 1920,
      height: 1080,
      channels: 4,
      filter: FilterType.SHARPEN,
      intensity: 1.5
    });
    results.push({
      name: 'Sharpen Filter (1920x1080)',
      jsTime: sharpenResult.javascript.executionTime,
      wasmTime: sharpenResult.webassembly.executionTime,
      speedup: sharpenResult.javascript.executionTime / sharpenResult.webassembly.executionTime,
      iterations: 1
    });
    
    return results;
  }
  
  /**
   * 生成随机矩阵
   */
  private generateRandomMatrix(rows: number, cols: number): number[][] {
    const matrix: number[][] = [];
    for (let i = 0; i < rows; i++) {
      matrix[i] = [];
      for (let j = 0; j < cols; j++) {
        matrix[i][j] = Math.random() * 100;
      }
    }
    return matrix;
  }
  
  /**
   * 生成测试图像
   */
  private generateTestImage(width: number, height: number): ImageData {
    const data = new Uint8ClampedArray(width * height * 4);
    
    for (let i = 0; i < data.length; i += 4) {
      data[i] = Math.random() * 255;     // R
      data[i + 1] = Math.random() * 255; // G
      data[i + 2] = Math.random() * 255; // B
      data[i + 3] = 255;                 // A
    }
    
    return new ImageData(data, width, height);
  }
  
  /**
   * 打印基准测试结果
   */
  printResults(results: BenchmarkResult[]): void {
    console.log('\n📈 基准测试结果:');
    console.log('=' .repeat(80));
    console.log('测试名称'.padEnd(30) + 'JS时间(ms)'.padEnd(12) + 'WASM时间(ms)'.padEnd(14) + '加速比'.padEnd(10));
    console.log('-'.repeat(80));
    
    results.forEach(result => {
      const speedupColor = result.speedup > 1 ? '🚀' : '🐌';
      console.log(
        result.name.padEnd(30) +
        result.jsTime.toFixed(2).padEnd(12) +
        result.wasmTime.toFixed(2).padEnd(14) +
        `${speedupColor} ${result.speedup.toFixed(2)}x`.padEnd(10)
      );
    });
    
    console.log('-'.repeat(80));
    
    const avgSpeedup = results.reduce((sum, r) => sum + r.speedup, 0) / results.length;
    console.log(`平均加速比: ${avgSpeedup.toFixed(2)}x`);
    
    const fastestTest = results.reduce((max, r) => r.speedup > max.speedup ? r : max);
    console.log(`最快测试: ${fastestTest.name} (${fastestTest.speedup.toFixed(2)}x)`);
  }
}
```

### 基准测试运行器

```typescript
// src/benchmark/runner.ts
import { BenchmarkSuite } from './benchmark';

/**
 * 基准测试运行器
 */
export class BenchmarkRunner {
  private suite = new BenchmarkSuite();
  
  /**
   * 运行基准测试
   */
  async run(): Promise<void> {
    try {
      console.log('🔧 初始化WebAssembly模块...');
      await this.suite.initialize();
      
      console.log('✅ 初始化完成，开始基准测试...');
      const results = await this.suite.runAllBenchmarks();
      
      this.suite.printResults(results);
      
      // 生成HTML报告
      this.generateHtmlReport(results);
      
      console.log('\n🎉 基准测试完成！');
    } catch (error) {
      console.error('❌ 基准测试失败:', error);
    }
  }
  
  /**
   * 生成HTML报告
   */
  private generateHtmlReport(results: any[]): void {
    const html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WebAssembly性能基准测试报告</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            padding: 30px;
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .summary-card {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
        }
        .summary-card h3 {
            margin: 0 0 10px 0;
            font-size: 1.2em;
        }
        .summary-card .value {
            font-size: 2em;
            font-weight: bold;
        }
        .chart-container {
            margin: 30px 0;
            height: 400px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        th {
            background-color: #f8f9fa;
            font-weight: 600;
        }
        .speedup {
            font-weight: bold;
        }
        .speedup.fast {
            color: #28a745;
        }
        .speedup.slow {
            color: #dc3545;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 WebAssembly性能基准测试报告</h1>
        
        <div class="summary">
            <div class="summary-card">
                <h3>测试项目</h3>
                <div class="value">${results.length}</div>
            </div>
            <div class="summary-card">
                <h3>平均加速比</h3>
                <div class="value">${(results.reduce((sum, r) => sum + r.speedup, 0) / results.length).toFixed(2)}x</div>
            </div>
            <div class="summary-card">
                <h3>最高加速比</h3>
                <div class="value">${Math.max(...results.map(r => r.speedup)).toFixed(2)}x</div>
            </div>
        </div>
        
        <div class="chart-container">
            <canvas id="speedupChart"></canvas>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>测试名称</th>
                    <th>JavaScript时间 (ms)</th>
                    <th>WebAssembly时间 (ms)</th>
                    <th>加速比</th>
                </tr>
            </thead>
            <tbody>
                ${results.map(result => `
                    <tr>
                        <td>${result.name}</td>
                        <td>${result.jsTime.toFixed(2)}</td>
                        <td>${result.wasmTime.toFixed(2)}</td>
                        <td class="speedup ${result.speedup > 1 ? 'fast' : 'slow'}">
                            ${result.speedup.toFixed(2)}x
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>
    
    <script>
        const ctx = document.getElementById('speedupChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ${JSON.stringify(results.map(r => r.name))},
                datasets: [{
                    label: '加速比',
                    data: ${JSON.stringify(results.map(r => r.speedup))},
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: '加速比'
                        }
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'WebAssembly vs JavaScript 性能对比'
                    }
                }
            }
        });
    </script>
</body>
</html>`;
    
    // 在浏览器环境中，可以创建下载链接
    if (typeof document !== 'undefined') {
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'wasm-benchmark-report.html';
      a.click();
      URL.revokeObjectURL(url);
    }
  }
}

// 如果在浏览器中运行
if (typeof window !== 'undefined') {
  window.addEventListener('load', async () => {
    const runner = new BenchmarkRunner();
    await runner.run();
  });
}

// 如果在Node.js中运行
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BenchmarkRunner };
}
```

## 部署配置

### Webpack配置

```javascript
// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: './src/index.ts',
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.wasm$/,
        type: 'webassembly/async',
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.wasm'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: 'src/index.html',
      title: 'WebAssembly + TypeScript Demo',
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'build/*.wasm', to: 'build/[name][ext]' },
        { from: 'build/*.wat', to: 'build/[name][ext]' },
      ],
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 8080,
    headers: {
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Opener-Policy': 'same-origin',
    },
  },
  experiments: {
    asyncWebAssembly: true,
  },
};
```

### Docker配置

```dockerfile
# Dockerfile
# 多阶段构建
FROM node:18-alpine AS builder

# 安装构建工具
RUN apk add --no-cache \
    build-base \
    python3 \
    git

# 设置工作目录
WORKDIR /app

# 复制package文件
COPY package*.json ./
RUN npm ci --only=production

# 复制源代码
COPY . .

# 构建AssemblyScript
RUN npm run build:wasm

# 构建TypeScript
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/build /usr/share/nginx/html/build

# 复制nginx配置
COPY nginx.conf /etc/nginx/nginx.conf

# 暴露端口
EXPOSE 80

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
```

### Nginx配置

```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;
    
    # 启用gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json
        application/wasm;
    
    server {
        listen 80;
        server_name localhost;
        
        # 设置WASM MIME类型
        location ~* \.wasm$ {
            add_header Content-Type application/wasm;
            add_header Cross-Origin-Embedder-Policy require-corp;
            add_header Cross-Origin-Opener-Policy same-origin;
        }
        
        # 设置缓存策略
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        location ~* \.wasm$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
            add_header Content-Type application/wasm;
        }
        
        # 主要内容
        location / {
            root /usr/share/nginx/html;
            index index.html index.htm;
            try_files $uri $uri/ /index.html;
            
            # 安全头
            add_header X-Frame-Options DENY;
            add_header X-Content-Type-Options nosniff;
            add_header X-XSS-Protection "1; mode=block";
            add_header Cross-Origin-Embedder-Policy require-corp;
            add_header Cross-Origin-Opener-Policy same-origin;
        }
        
        # 错误页面
        error_page 404 /404.html;
        error_page 500 502 503 504 /50x.html;
        
        location = /50x.html {
            root /usr/share/nginx/html;
        }
    }
}
```

### 部署脚本

```bash
#!/bin/bash
# deploy.sh

set -e

echo "🚀 开始部署WebAssembly + TypeScript应用..."

# 检查依赖
command -v docker >/dev/null 2>&1 || { echo "❌ Docker未安装"; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "❌ Node.js/npm未安装"; exit 1; }

# 清理旧的构建产物
echo "🧹 清理旧的构建产物..."
rm -rf dist build

# 安装依赖
echo "📦 安装依赖..."
npm ci

# 构建AssemblyScript
echo "🔧 构建WebAssembly模块..."
npm run build:wasm

# 运行测试
echo "🧪 运行测试..."
npm test

# 构建TypeScript
echo "📦 构建TypeScript应用..."
npm run build

# 构建Docker镜像
echo "🐳 构建Docker镜像..."
docker build -t wasm-typescript-app .

# 停止旧容器
echo "🛑 停止旧容器..."
docker stop wasm-app 2>/dev/null || true
docker rm wasm-app 2>/dev/null || true

# 启动新容器
echo "▶️ 启动新容器..."
docker run -d \
  --name wasm-app \
  -p 80:80 \
  --restart unless-stopped \
  wasm-typescript-app

# 等待应用启动
echo "⏳ 等待应用启动..."
sleep 5

# 健康检查
echo "🏥 执行健康检查..."
if curl -f http://localhost/; then
  echo "✅ 部署成功！"
  echo "🌐 应用访问地址: http://localhost/"
else
  echo "❌ 健康检查失败"
  docker logs wasm-app
  exit 1
fi

echo "🎉 部署完成！"
```

## 总结

通过本文档的学习，你将掌握：

1. **WebAssembly基础**：理解WASM的核心概念和优势
2. **AssemblyScript开发**：使用类TypeScript语法编写WASM模块
3. **TypeScript集成**：在TypeScript项目中加载和使用WASM模块
4. **内存管理**：高效的WASM内存分配和释放策略
5. **性能优化**：数学运算和图像处理的高性能实现
6. **基准测试**：系统性的性能对比和分析
7. **部署配置**：生产环境的容器化部署
8. **最佳实践**：WASM开发的规范和技巧

### 核心优势总结

- **性能提升**：计算密集型任务可获得2-10倍性能提升
- **跨平台兼容**：在所有现代浏览器中一致运行
- **渐进增强**：可与现有JavaScript代码无缝集成
- **类型安全**：TypeScript提供完整的类型检查
- **开发体验**：AssemblyScript提供熟悉的语法
- **生态丰富**：支持多种编程语言编译到WASM

### 适用场景

1. **图像/视频处理**：滤镜、编解码、计算机视觉
2. **数学计算**：科学计算、机器学习推理
3. **游戏开发**：物理引擎、渲染引擎
4. **加密算法**：哈希计算、加密解密
5. **数据处理**：大数据分析、压缩算法
6. **音频处理**：音频合成、效果处理

### 最佳实践

1. **合理选择**：只在计算密集型任务中使用WASM
2. **内存管理**：实现高效的内存分配策略
3. **数据传输**：最小化JS和WASM之间的数据传输
4. **错误处理**：实现完善的错误处理机制
5. **性能测试**：定期进行基准测试和性能分析
6. **渐进增强**：提供JavaScript回退方案
7. **缓存策略**：合理配置WASM模块缓存

### 发展趋势

- **WASI标准**：WebAssembly系统接口标准化
- **多线程支持**：SharedArrayBuffer和Atomics支持
- **垃圾回收**：自动内存管理提案
- **异常处理**：结构化异常处理支持
- **SIMD指令**：单指令多数据并行计算
- **工具链完善**：更好的调试和分析工具

WebAssembly + TypeScript的组合为Web应用提供了接近原生性能的计算能力，是构建高性能Web应用的重要技术选择。通过遵循本文档中的最佳实践，你可以充分发挥这一技术组合的优势。
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "lib": ["ES2020", "DOM", "WebWorker"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "allowSyntheticDefaultImports": true,
    "resolveJsonModule": true
  },
  "include": [
    "src/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "assembly",
    "build"
  ]
}
```

```json
// asconfig.json (AssemblyScript配置)
{
  "targets": {
    "debug": {
      "outFile": "build/debug.wasm",
      "textFile": "build/debug.wat",
      "sourceMap": true,
      "debug": true
    },
    "release": {
      "outFile": "build/release.wasm",
      "textFile": "build/release.wat",
      "sourceMap": true,
      "optimizeLevel": 3,
      "shrinkLevel": 0,
      "converge": false,
      "noAssert": false
    }
  },
  "options": {
    "bindings": "esm"
  }
}
```

## 核心类型定义

### 通用类型

```typescript
// src/types/common.ts

/**
 * WASM模块接口
 */
export interface WasmModule {
  memory: WebAssembly.Memory;
  exports: Record<string, WebAssembly.ExportValue>;
}

/**
 * WASM实例配置
 */
export interface WasmConfig {
  wasmUrl: string;
  imports?: WebAssembly.Imports;
  memoryPages?: number;
}

/**
 * 性能测试结果
 */
export interface BenchmarkResult {
  name: string;
  jsTime: number;
  wasmTime: number;
  speedup: number;
  iterations: number;
}

/**
 * 数学运算结果
 */
export interface MathResult {
  result: number;
  executionTime: number;
  method: 'javascript' | 'webassembly';
}

/**
 * 图像处理参数
 */
export interface ImageProcessingParams {
  width: number;
  height: number;
  channels: number;
  filter?: FilterType;
  intensity?: number;
}

/**
 * 滤镜类型
 */
export enum FilterType {
  BLUR = 'blur',
  SHARPEN = 'sharpen',
  EDGE_DETECT = 'edge_detect',
  EMBOSS = 'emboss',
  GRAYSCALE = 'grayscale'
}

/**
 * 内存管理器接口
 */
export interface MemoryManager {
  allocate(size: number): number;
  deallocate(ptr: number): void;
  getMemoryUsage(): MemoryUsage;
}

/**
 * 内存使用情况
 */
export interface MemoryUsage {
  totalPages: number;
  usedBytes: number;
  freeBytes: number;
  allocatedBlocks: number;
}

/**
 * WASM函数签名
 */
export type WasmFunction<T extends any[] = any[], R = any> = (...args: T) => R;

/**
 * 错误类型
 */
export enum WasmErrorType {
  LOAD_FAILED = 'LOAD_FAILED',
  INSTANTIATION_FAILED = 'INSTANTIATION_FAILED',
  FUNCTION_NOT_FOUND = 'FUNCTION_NOT_FOUND',
  MEMORY_ERROR = 'MEMORY_ERROR',
  EXECUTION_ERROR = 'EXECUTION_ERROR'
}

/**
 * WASM错误
 */
export class WasmError extends Error {
  constructor(
    public type: WasmErrorType,
    message: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'WasmError';
  }
}
```

## AssemblyScript实现

### 数学运算模块

```typescript
// assembly/math.ts

/**
 * 计算斐波那契数列（递归版本）
 */
export function fibonacci(n: i32): i64 {
  if (n <= 1) return n as i64;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * 计算斐波那契数列（迭代版本）
 */
export function fibonacciIterative(n: i32): i64 {
  if (n <= 1) return n as i64;
  
  let a: i64 = 0;
  let b: i64 = 1;
  
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  
  return b;
}

/**
 * 质数检测
 */
export function isPrime(n: i32): bool {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  
  const sqrt = Math.sqrt(n) as i32;
  for (let i = 3; i <= sqrt; i += 2) {
    if (n % i === 0) return false;
  }
  
  return true;
}

/**
 * 计算指定范围内的质数个数
 */
export function countPrimes(max: i32): i32 {
  let count = 0;
  for (let i = 2; i <= max; i++) {
    if (isPrime(i)) count++;
  }
  return count;
}

/**
 * 矩阵乘法
 */
export function matrixMultiply(
  a: Float64Array,
  b: Float64Array,
  result: Float64Array,
  rowsA: i32,
  colsA: i32,
  colsB: i32
): void {
  for (let i = 0; i < rowsA; i++) {
    for (let j = 0; j < colsB; j++) {
      let sum = 0.0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i * colsA + k] * b[k * colsB + j];
      }
      result[i * colsB + j] = sum;
    }
  }
}

/**
 * 快速排序
 */
export function quickSort(arr: Int32Array, low: i32, high: i32): void {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}

function partition(arr: Int32Array, low: i32, high: i32): i32 {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      swap(arr, i, j);
    }
  }
  
  swap(arr, i + 1, high);
  return i + 1;
}

function swap(arr: Int32Array, i: i32, j: i32): void {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

/**
 * 计算数组平均值
 */
export function average(arr: Float64Array): f64 {
  let sum = 0.0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}

/**
 * 计算标准差
 */
export function standardDeviation(arr: Float64Array): f64 {
  const avg = average(arr);
  let sum = 0.0;
  
  for (let i = 0; i < arr.length; i++) {
    const diff = arr[i] - avg;
    sum += diff * diff;
  }
  
  return Math.sqrt(sum / arr.length);
}
```

### 图像处理模块

```typescript
// assembly/image.ts

/**
 * 应用高斯模糊滤镜
 */
export function applyGaussianBlur(
  imageData: Uint8ClampedArray,
  width: i32,
  height: i32,
  radius: f32
): void {
  const kernel = generateGaussianKernel(radius);
  const kernelSize = kernel.length;
  const halfKernel = (kernelSize - 1) / 2;
  
  // 创建临时缓冲区
  const tempData = new Uint8ClampedArray(imageData.length);
  
  // 水平模糊
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < 3; c++) { // RGB通道
        let sum = 0.0;
        let weightSum = 0.0;
        
        for (let i = 0; i < kernelSize; i++) {
          const sampleX = x + i - halfKernel;
          if (sampleX >= 0 && sampleX < width) {
            const weight = kernel[i];
            const pixelIndex = (y * width + sampleX) * 4 + c;
            sum += imageData[pixelIndex] * weight;
            weightSum += weight;
          }
        }
        
        const resultIndex = (y * width + x) * 4 + c;
        tempData[resultIndex] = Math.round(sum / weightSum) as u8;
      }
      // 复制alpha通道
      tempData[(y * width + x) * 4 + 3] = imageData[(y * width + x) * 4 + 3];
    }
  }
  
  // 垂直模糊
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < 3; c++) { // RGB通道
        let sum = 0.0;
        let weightSum = 0.0;
        
        for (let i = 0; i < kernelSize; i++) {
          const sampleY = y + i - halfKernel;
          if (sampleY >= 0 && sampleY < height) {
            const weight = kernel[i];
            const pixelIndex = (sampleY * width + x) * 4 + c;
            sum += tempData[pixelIndex] * weight;
            weightSum += weight;
          }
        }
        
        const resultIndex = (y * width + x) * 4 + c;
        imageData[resultIndex] = Math.round(sum / weightSum) as u8;
      }
    }
  }
}

/**
 * 生成高斯核
 */
function generateGaussianKernel(radius: f32): Float32Array {
  const size = Math.ceil(radius * 2) * 2 + 1;
  const kernel = new Float32Array(size);
  const sigma = radius / 3;
  const twoSigmaSquare = 2 * sigma * sigma;
  const center = (size - 1) / 2;
  
  let sum = 0.0;
  for (let i = 0; i < size; i++) {
    const x = i - center;
    const value = Math.exp(-(x * x) / twoSigmaSquare);
    kernel[i] = value;
    sum += value;
  }
  
  // 归一化
  for (let i = 0; i < size; i++) {
    kernel[i] /= sum;
  }
  
  return kernel;
}

/**
 * 转换为灰度图像
 */
export function convertToGrayscale(
  imageData: Uint8ClampedArray,
  width: i32,
  height: i32
): void {
  for (let i = 0; i < width * height; i++) {
    const pixelIndex = i * 4;
    const r = imageData[pixelIndex];
    const g = imageData[pixelIndex + 1];
    const b = imageData[pixelIndex + 2];
    
    // 使用标准灰度转换公式
    const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b) as u8;
    
    imageData[pixelIndex] = gray;
    imageData[pixelIndex + 1] = gray;
    imageData[pixelIndex + 2] = gray;
    // alpha通道保持不变
  }
}

/**
 * 应用锐化滤镜
 */
export function applySharpen(
  imageData: Uint8ClampedArray,
  width: i32,
  height: i32,
  intensity: f32
): void {
  const kernel: f32[] = [
    0, -intensity, 0,
    -intensity, 1 + 4 * intensity, -intensity,
    0, -intensity, 0
  ];
  
  applyConvolution(imageData, width, height, kernel, 3);
}

/**
 * 应用边缘检测滤镜
 */
export function applyEdgeDetection(
  imageData: Uint8ClampedArray,
  width: i32,
  height: i32
): void {
  const kernel: f32[] = [
    -1, -1, -1,
    -1,  8, -1,
    -1, -1, -1
  ];
  
  applyConvolution(imageData, width, height, kernel, 3);
}

/**
 * 应用卷积操作
 */
function applyConvolution(
  imageData: Uint8ClampedArray,
  width: i32,
  height: i32,
  kernel: f32[],
  kernelSize: i32
): void {
  const tempData = new Uint8ClampedArray(imageData.length);
  const halfKernel = (kernelSize - 1) / 2;
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < 3; c++) { // RGB通道
        let sum = 0.0;
        
        for (let ky = 0; ky < kernelSize; ky++) {
          for (let kx = 0; kx < kernelSize; kx++) {
            const sampleX = x + kx - halfKernel;
            const sampleY = y + ky - halfKernel;
            
            if (sampleX >= 0 && sampleX < width && sampleY >= 0 && sampleY < height) {
              const pixelIndex = (sampleY * width + sampleX) * 4 + c;
              const kernelIndex = ky * kernelSize + kx;
              sum += imageData[pixelIndex] * kernel[kernelIndex];
            }
          }
        }
        
        const resultIndex = (y * width + x) * 4 + c;
        tempData[resultIndex] = Math.max(0, Math.min(255, Math.round(sum))) as u8;
      }
      // 复制alpha通道
      tempData[(y * width + x) * 4 + 3] = imageData[(y * width + x) * 4 + 3];
    }
  }
  
  // 复制结果回原数组
  for (let i = 0; i < imageData.length; i++) {
    imageData[i] = tempData[i];
  }
}
```

### 主入口文件

```typescript
// assembly/index.ts

// 导出数学运算函数
export {
  fibonacci,
  fibonacciIterative,
  isPrime,
  countPrimes,
  matrixMultiply,
  quickSort,
  average,
  standardDeviation
} from './math';

// 导出图像处理函数
export {
  applyGaussianBlur,
  convertToGrayscale,
  applySharpen,
  applyEdgeDetection
} from './image';

// 内存管理
export function allocateMemory(size: i32): i32 {
  return heap.alloc(size);
}

export function deallocateMemory(ptr: i32): void {
  heap.free(ptr);
}

// 获取内存使用情况
export function getMemoryUsage(): i32 {
  return memory.size() * 65536; // 页大小为64KB
}
```

## TypeScript WASM加载器

### WASM模块加载器

```typescript
// src/wasm/loader.ts
import { WasmModule, WasmConfig, WasmError, WasmErrorType } from '../types/common';

/**
 * WebAssembly模块加载器
 */
export class WasmLoader {
  private static instances = new Map<string, WasmModule>();
  
  /**
   * 加载WASM模块
   */
  static async loadModule(config: WasmConfig): Promise<WasmModule> {
    const { wasmUrl, imports = {}, memoryPages = 256 } = config;
    
    // 检查缓存
    if (this.instances.has(wasmUrl)) {
      return this.instances.get(wasmUrl)!;
    }
    
    try {
      // 创建内存
      const memory = new WebAssembly.Memory({ 
        initial: memoryPages,
        maximum: memoryPages * 2
      });
      
      // 准备导入对象
      const importObject: WebAssembly.Imports = {
        env: {
          memory,
          abort: (msg: number, file: number, line: number, column: number) => {
            console.error('WASM abort:', { msg, file, line, column });
            throw new WasmError(WasmErrorType.EXECUTION_ERROR, 'WASM execution aborted');
          },
          ...imports.env
        },
        ...imports
      };
      
      // 加载和实例化WASM模块
      const wasmModule = await this.instantiateFromUrl(wasmUrl, importObject);
      
      const instance: WasmModule = {
        memory,
        exports: wasmModule.exports
      };
      
      // 缓存实例
      this.instances.set(wasmUrl, instance);
      
      return instance;
    } catch (error) {
      if (error instanceof WasmError) {
        throw error;
      }
      throw new WasmError(
        WasmErrorType.LOAD_FAILED,
        `Failed to load WASM module: ${wasmUrl}`,
        error as Error
      );
    }
  }
  
  /**
   * 从URL实例化WASM模块
   */
  private static async instantiateFromUrl(
    url: string,
    imports: WebAssembly.Imports
  ): Promise<WebAssembly.Instance> {
    if (typeof WebAssembly.instantiateStreaming === 'function') {
      try {
        const result = await WebAssembly.instantiateStreaming(fetch(url), imports);
        return result.instance;
      } catch (error) {
        console.warn('instantiateStreaming failed, falling back to instantiate:', error);
      }
    }
    
    // 回退到传统方法
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch WASM: ${response.statusText}`);
    }
    
    const bytes = await response.arrayBuffer();
    const result = await WebAssembly.instantiate(bytes, imports);
    return result.instance;
  }
  
  /**
   * 获取WASM函数
   */
  static getFunction<T extends any[] = any[], R = any>(
    module: WasmModule,
    functionName: string
  ): (...args: T) => R {
    const func = module.exports[functionName];
    
    if (typeof func !== 'function') {
      throw new WasmError(
        WasmErrorType.FUNCTION_NOT_FOUND,
        `Function '${functionName}' not found in WASM module`
      );
    }
    
    return func as (...args: T) => R;
  }
  
  /**
   * 清除缓存
   */
  static clearCache(): void {
    this.instances.clear();
  }
  
  /**
   * 获取内存视图
   */
  static getMemoryView(module: WasmModule): {
    uint8: Uint8Array;
    uint16: Uint16Array;
    uint32: Uint32Array;
    int8: Int8Array;
    int16: Int16Array;
    int32: Int32Array;
    float32: Float32Array;
    float64: Float64Array;
  } {
    const buffer = module.memory.buffer;
    
    return {
      uint8: new Uint8Array(buffer),
      uint16: new Uint16Array(buffer),
      uint32: new Uint32Array(buffer),
      int8: new Int8Array(buffer),
      int16: new Int16Array(buffer),
      int32: new Int32Array(buffer),
      float32: new Float32Array(buffer),
      float64: new Float64Array(buffer)
    };
  }
}
```

### 内存管理器

```typescript
// src/wasm/memory-manager.ts
import { WasmModule, MemoryManager, MemoryUsage, WasmError, WasmErrorType } from '../types/common';

/**
 * WASM内存管理器
 */
export class WasmMemoryManager implements MemoryManager {
  private allocatedBlocks = new Map<number, number>();
  private freeBlocks: Array<{ ptr: number; size: number }> = [];
  private nextPtr = 1024; // 从1KB开始分配，避免与栈冲突
  
  constructor(private module: WasmModule) {}
  
  /**
   * 分配内存
   */
  allocate(size: number): number {
    // 对齐到8字节边界
    const alignedSize = Math.ceil(size / 8) * 8;
    
    // 尝试从空闲块中找到合适的内存
    const freeBlockIndex = this.freeBlocks.findIndex(block => block.size >= alignedSize);
    
    if (freeBlockIndex !== -1) {
      const freeBlock = this.freeBlocks[freeBlockIndex];
      this.freeBlocks.splice(freeBlockIndex, 1);
      
      // 如果空闲块太大，分割它
      if (freeBlock.size > alignedSize + 16) {
        this.freeBlocks.push({
          ptr: freeBlock.ptr + alignedSize,
          size: freeBlock.size - alignedSize
        });
      }
      
      this.allocatedBlocks.set(freeBlock.ptr, alignedSize);
      return freeBlock.ptr;
    }
    
    // 检查是否需要扩展内存
    const currentSize = this.module.memory.buffer.byteLength;
    const requiredSize = this.nextPtr + alignedSize;
    
    if (requiredSize > currentSize) {
      const additionalPages = Math.ceil((requiredSize - currentSize) / 65536);
      try {
        this.module.memory.grow(additionalPages);
      } catch (error) {
        throw new WasmError(
          WasmErrorType.MEMORY_ERROR,
          `Failed to grow memory by ${additionalPages} pages`,
          error as Error
        );
      }
    }
    
    const ptr = this.nextPtr;
    this.nextPtr += alignedSize;
    this.allocatedBlocks.set(ptr, alignedSize);
    
    return ptr;
  }
  
  /**
   * 释放内存
   */
  deallocate(ptr: number): void {
    const size = this.allocatedBlocks.get(ptr);
    
    if (!size) {
      throw new WasmError(
        WasmErrorType.MEMORY_ERROR,
        `Attempting to deallocate invalid pointer: ${ptr}`
      );
    }
    
    this.allocatedBlocks.delete(ptr);
    
    // 将释放的内存块添加到空闲列表
    this.freeBlocks.push({ ptr, size });
    
    // 合并相邻的空闲块
    this.coalesceFreeBlocks();
  }
  
  /**
   * 获取内存使用情况
   */
  getMemoryUsage(): MemoryUsage {
    const totalPages = this.module.memory.buffer.byteLength / 65536;
    const usedBytes = Array.from(this.allocatedBlocks.values()).reduce((sum, size) => sum + size, 0);
    const freeBytes = this.freeBlocks.reduce((sum, block) => sum + block.size, 0);
    
    return {
      totalPages,
      usedBytes,
      freeBytes,
      allocatedBlocks: this.allocatedBlocks.size
    };
  }
  
  /**
   * 合并相邻的空闲块
   */
  private coalesceFreeBlocks(): void {
    this.freeBlocks.sort((a, b) => a.ptr - b.ptr);
    
    for (let i = 0; i < this.freeBlocks.length - 1; i++) {
      const current = this.freeBlocks[i];
      const next = this.freeBlocks[i + 1];
      
      if (current.ptr + current.size === next.ptr) {
        // 合并相邻块
        current.size += next.size;
        this.freeBlocks.splice(i + 1, 1);
        i--; // 重新检查当前位置
      }
    }
  }
  
  /**
   * 重置内存管理器
   */
  reset(): void {
    this.allocatedBlocks.clear();
    this.freeBlocks = [];
    this.nextPtr = 1024;
  }
}
```

## 高级应用示例

### 数学计算服务

```typescript
// src/services/math-service.ts
import { WasmLoader } from '../wasm/loader';
import { WasmMemoryManager } from '../wasm/memory-manager';
import { MathResult, WasmModule } from '../types/common';

/**
 * 数学计算服务
 */
export class MathService {
  private wasmModule: WasmModule | null = null;
  private memoryManager: WasmMemoryManager | null = null;
  
  /**
   * 初始化服务
   */
  async initialize(): Promise<void> {
    this.wasmModule = await WasmLoader.loadModule({
      wasmUrl: '/build/release.wasm',
      memoryPages: 256
    });
    
    this.memoryManager = new WasmMemoryManager(this.wasmModule);
  }
  
  /**
   * 计算斐波那契数列（性能对比）
   */
  async fibonacciComparison(n: number): Promise<{
    javascript: MathResult;
    webassembly: MathResult;
  }> {
    if (!this.wasmModule) {
      throw new Error('WASM module not initialized');
    }
    
    // JavaScript实现
    const jsStart = performance.now();
    const jsResult = this.fibonacciJS(n);
    const jsEnd = performance.now();
    
    // WebAssembly实现
    const wasmStart = performance.now();
    const wasmFib = WasmLoader.getFunction<[number], number>(
      this.wasmModule,
      'fibonacciIterative'
    );
    const wasmResult = wasmFib(n);
    const wasmEnd = performance.now();
    
    return {
      javascript: {
        result: jsResult,
        executionTime: jsEnd - jsStart,
        method: 'javascript'
      },
      webassembly: {
        result: wasmResult,
        executionTime: wasmEnd - wasmStart,
        method: 'webassembly'
      }
    };
  }
  
  /**
   * JavaScript斐波那契实现
   */
  private fibonacciJS(n: number): number {
    if (n <= 1) return n;
    
    let a = 0;
    let b = 1;
    
    for (let i = 2; i <= n; i++) {
      const temp = a + b;
      a = b;
      b = temp;
    }
    
    return b;
  }
  
  /**
   * 质数计算性能对比
   */
  async primeCountComparison(max: number): Promise<{
    javascript: MathResult;
    webassembly: MathResult;
  }> {
    if (!this.wasmModule) {
      throw new Error('WASM module not initialized');
    }
    
    // JavaScript实现
    const jsStart = performance.now();
    const jsResult = this.countPrimesJS(max);
    const jsEnd = performance.now();
    
    // WebAssembly实现
    const wasmStart = performance.now();
    const wasmCountPrimes = WasmLoader.getFunction<[number], number>(
      this.wasmModule,
      'countPrimes'
    );
    const wasmResult = wasmCountPrimes(max);
    const wasmEnd = performance.now();
    
    return {
      javascript: {
        result: jsResult,
        executionTime: jsEnd - jsStart,
        method: 'javascript'
      },
      webassembly: {
        result: wasmResult,
        executionTime: wasmEnd - wasmStart,
        method: 'webassembly'
      }
    };
  }
  
  /**
   * JavaScript质数计算实现
   */
  private countPrimesJS(max: number): number {
    let count = 0;
    
    for (let i = 2; i <= max; i++) {
      if (this.isPrimeJS(i)) count++;
    }
    
    return count;
  }
  
  private isPrimeJS(n: number): boolean {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    const sqrt = Math.sqrt(n);
    for (let i = 3; i <= sqrt; i += 2) {
      if (n % i === 0) return false;
    }
    
    return true;
  }
  
  /**
   * 矩阵乘法性能对比
   */
  async matrixMultiplyComparison(
    matrixA: number[][],
    matrixB: number[][]
  ): Promise<{
    javascript: { result: number[][]; executionTime: number };
    webassembly: { result: number[][]; executionTime: number };
  }> {
    if (!this.wasmModule || !this.memoryManager) {
      throw new Error('WASM module not initialized');
    }
    
    const rowsA = matrixA.length;
    const colsA = matrixA[0].length;
    const colsB = matrixB[0].length;
    
    // JavaScript实现
    const jsStart = performance.now();
    const jsResult = this.matrixMultiplyJS(matrixA, matrixB);
    const jsEnd = performance.now();
    
    // WebAssembly实现
    const wasmStart = performance.now();
    
    // 分配内存并复制数据
    const flatA = matrixA.flat();
    const flatB = matrixB.flat();
    const resultSize = rowsA * colsB;
    
    const ptrA = this.memoryManager.allocate(flatA.length * 8);
    const ptrB = this.memoryManager.allocate(flatB.length * 8);
    const ptrResult = this.memoryManager.allocate(resultSize * 8);
    
    const memoryView = WasmLoader.getMemoryView(this.wasmModule);
    
    // 复制数据到WASM内存
    const float64View = memoryView.float64;
    flatA.forEach((val, i) => float64View[ptrA / 8 + i] = val);
    flatB.forEach((val, i) => float64View[ptrB / 8 + i] = val);
    
    // 调用WASM函数
    const wasmMatrixMultiply = WasmLoader.getFunction<[number, number, number, number, number, number], void>(
      this.wasmModule,
      'matrixMultiply'
    );
    
    wasmMatrixMultiply(ptrA, ptrB, ptrResult, rowsA, colsA, colsB);
    
    // 读取结果
    const wasmResult: number[][] = [];
    for (let i = 0; i < rowsA; i++) {
      wasmResult[i] = [];
      for (let j = 0; j < colsB; j++) {
        wasmResult[i][j] = float64View[ptrResult / 8 + i * colsB + j];
      }
    }
    
    // 释放内存
    this.memoryManager.deallocate(ptrA);
    this.memoryManager.deallocate(ptrB);
    this.memoryManager.deallocate(ptrResult);
    
    const wasmEnd = performance.now();
    
    return {
      javascript: {
        result: jsResult,
        executionTime: jsEnd - jsStart
      },
      webassembly: {
        result: wasmResult,
        executionTime: wasmEnd - wasmStart
      }
    };
  }
  
  /**
   * JavaScript矩阵乘法实现
   */
  private matrixMultiplyJS(a: number[][], b: number[][]): number[][] {
    const rowsA = a.length;
    const colsA = a[0].length;
    const colsB = b[0].length;
    const result: number[][] = [];
    
    for (let i = 0; i < rowsA; i++) {
      result[i] = [];
      for (let j = 0; j < colsB; j++) {
        let sum = 0;
        for (let k = 0; k < colsA; k++) {
          sum += a[i][k] * b[k][j];
        }
        result[i][j] = sum;
      }
    }
    
    return result;
  }
  
  /**
   * 获取内存使用情况
   */
  getMemoryUsage() {
    return this.memoryManager?.getMemoryUsage();
  }
}
```