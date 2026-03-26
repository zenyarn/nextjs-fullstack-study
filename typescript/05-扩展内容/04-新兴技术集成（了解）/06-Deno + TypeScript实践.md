# Deno + TypeScript 实践指南

## 目录

1. [Deno概述](#1-deno概述)
2. [环境配置](#2-环境配置)
3. [核心类型定义](#3-核心类型定义)
4. [HTTP服务器实现](#4-http服务器实现)
5. [中间件实现](#5-中间件实现)
6. [服务层实现](#6-服务层实现)
7. [工具类实现](#7-工具类实现)
8. [控制器实现](#8-控制器实现)
9. [应用入口](#9-应用入口)
10. [测试实现](#10-测试实现)
11. [部署配置](#11-部署配置)
12. [总结](#12-总结)

## 1. Deno概述

### 1.1 核心优势

```typescript
/**
 * Deno 核心优势
 * 1. 原生 TypeScript 支持 - 无需额外配置
 * 2. 安全模型 - 默认沙箱环境
 * 3. Web 标准 API - 兼容浏览器 API
 * 4. 内置工具链 - 格式化、测试、打包
 * 5. ES 模块系统 - 现代模块加载
 * 6. 去中心化包管理 - 直接从 URL 导入
 */

// Deno 权限系统
interface DenoPermissions {
  // 网络访问权限
  net?: boolean | string[];
  // 文件系统读取权限
  read?: boolean | string[];
  // 文件系统写入权限
  write?: boolean | string[];
  // 环境变量访问权限
  env?: boolean | string[];
  // 子进程运行权限
  run?: boolean | string[];
  // 插件加载权限
  plugin?: boolean;
  // 高精度时间权限
  hrtime?: boolean;
}

// Deno 运行时配置
interface DenoConfig {
  // 编译选项
  compilerOptions?: {
    allowJs?: boolean;
    checkJs?: boolean;
    strict?: boolean;
    target?: string;
    lib?: string[];
  };
  // 导入映射
  importMap?: string;
  // 任务定义
  tasks?: Record<string, string>;
  // 格式化配置
  fmt?: {
    files?: {
      include?: string[];
      exclude?: string[];
    };
    options?: {
      useTabs?: boolean;
      lineWidth?: number;
      indentWidth?: number;
      singleQuote?: boolean;
    };
  };
  // 代码检查配置
  lint?: {
    files?: {
      include?: string[];
      exclude?: string[];
    };
    rules?: {
      tags?: string[];
      include?: string[];
      exclude?: string[];
    };
  };
}
```

## 2. 环境配置

### 2.1 安装和验证

```bash
# 安装 Deno (Windows)
curl -fsSL https://deno.land/x/install/install.sh | sh

# 或使用 PowerShell
iwr https://deno.land/x/install/install.ps1 -useb | iex

# 验证安装
deno --version

# 升级 Deno
deno upgrade

# 查看帮助
deno help
```

### 2.2 项目结构

```
deno-typescript-app/
├── deno.json                 # Deno 配置文件
├── import_map.json          # 导入映射
├── src/
│   ├── types/               # 类型定义
│   │   ├── common.ts
│   │   ├── http.ts
│   │   └── database.ts
│   ├── middleware/          # 中间件
│   │   ├── cors.ts
│   │   ├── auth.ts
│   │   └── logger.ts
│   ├── services/            # 服务层
│   │   ├── jwt.ts
│   │   ├── database.ts
│   │   └── user.ts
│   ├── controllers/         # 控制器
│   │   ├── auth.ts
│   │   └── user.ts
│   ├── utils/               # 工具类
│   │   ├── response.ts
│   │   ├── logger.ts
│   │   └── validator.ts
│   ├── app.ts               # 应用框架
│   └── main.ts              # 应用入口
├── tests/                   # 测试文件
│   ├── unit/
│   ├── integration/
│   └── performance/
├── docker/                  # Docker 配置
│   ├── Dockerfile
│   └── docker-compose.yml
└── scripts/                 # 部署脚本
    └── deploy.sh
```

### 2.3 配置文件

```json
// deno.json
{
  "compilerOptions": {
    "allowJs": true,
    "strict": true,
    "target": "ES2022",
    "lib": ["DOM", "ES2022", "deno.ns"]
  },
  "importMap": "./import_map.json",
  "tasks": {
    "dev": "deno run --allow-net --allow-read --allow-env --watch src/main.ts",
    "start": "deno run --allow-net --allow-read --allow-env src/main.ts",
    "test": "deno test --allow-net --allow-read --allow-env tests/",
    "fmt": "deno fmt src/ tests/",
    "lint": "deno lint src/ tests/",
    "bundle": "deno bundle src/main.ts dist/app.js",
    "compile": "deno compile --allow-net --allow-read --allow-env --output dist/app src/main.ts"
  },
  "fmt": {
    "files": {
      "include": ["src/", "tests/"]
    },
    "options": {
      "useTabs": false,
      "lineWidth": 100,
      "indentWidth": 2,
      "singleQuote": true
    }
  },
  "lint": {
    "files": {
      "include": ["src/", "tests/"]
    },
    "rules": {
      "tags": ["recommended"]
    }
  }
}
```

```json
// import_map.json
{
  "imports": {
    "std/": "https://deno.land/std@0.208.0/",
    "oak": "https://deno.land/x/oak@v12.6.1/mod.ts",
    "djwt": "https://deno.land/x/djwt@v3.0.1/mod.ts",
    "bcrypt": "https://deno.land/x/bcrypt@v0.4.1/mod.ts",
    "sqlite": "https://deno.land/x/sqlite@v3.8.0/mod.ts",
    "zod": "https://deno.land/x/zod@v3.22.4/mod.ts",
    "cors": "https://deno.land/x/cors@v1.2.2/mod.ts"
  }
}
```

## 3. 核心类型定义

### 3.1 通用类型

```typescript
// src/types/common.ts

/**
 * 通用响应接口
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  timestamp: string;
  requestId?: string;
}

/**
 * 分页参数
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * 分页响应
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * 用户信息
 */
export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  isActive: boolean;
}

/**
 * 用户角色
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator'
}

/**
 * JWT 载荷
 */
export interface JwtPayload {
  userId: string;
  username: string;
  role: UserRole;
  iat: number;
  exp: number;
}

/**
 * 环境配置
 */
export interface AppConfig {
  port: number;
  host: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  dbPath: string;
  corsOrigins: string[];
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
}

/**
 * 日志级别
 */
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3
}

/**
 * 日志条目
 */
export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: Date;
  context?: Record<string, unknown>;
  error?: Error;
}
```

### 3.2 HTTP类型

```typescript
// src/types/http.ts

import { Context, Next } from 'oak';

/**
 * 中间件函数类型
 */
export type MiddlewareFunction = (ctx: Context, next: Next) => Promise<void>;

/**
 * 路由处理器类型
 */
export type RouteHandler = (ctx: Context) => Promise<void>;

/**
 * HTTP 方法
 */
export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
  OPTIONS = 'OPTIONS',
  HEAD = 'HEAD'
}

/**
 * 路由定义
 */
export interface RouteDefinition {
  method: HttpMethod;
  path: string;
  handler: RouteHandler;
  middleware?: MiddlewareFunction[];
}

/**
 * 请求验证规则
 */
export interface ValidationRule {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'email' | 'url';
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: unknown) => boolean | string;
}

/**
 * 认证请求
 */
export interface AuthRequest {
  username: string;
  password: string;
}

/**
 * 注册请求
 */
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/**
 * 用户更新请求
 */
export interface UpdateUserRequest {
  username?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
}

/**
 * 错误响应
 */
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  details?: Record<string, unknown>;
}
```

## 4. HTTP服务器实现

### 4.1 基础应用框架

```typescript
// src/app.ts

import { Application, Router, Context, Next } from 'oak';
import { oakCors } from 'cors';
import { AppConfig, LogLevel } from './types/common.ts';
import { MiddlewareFunction, RouteDefinition } from './types/http.ts';
import { Logger } from './utils/logger.ts';
import { ResponseBuilder } from './utils/response.ts';

/**
 * Deno 应用框架类
 */
export class DenoApp {
  private app: Application;
  private router: Router;
  private config: AppConfig;
  private logger: Logger;

  constructor(config: AppConfig) {
    this.app = new Application();
    this.router = new Router();
    this.config = config;
    this.logger = new Logger(config.logLevel);
    
    this.setupMiddleware();
  }

  /**
   * 设置全局中间件
   */
  private setupMiddleware(): void {
    // 错误处理中间件
    this.app.use(async (ctx: Context, next: Next) => {
      try {
        await next();
      } catch (error) {
        this.logger.error('Request error:', { error, path: ctx.request.url.pathname });
        
        const statusCode = error.status || 500;
        const message = error.message || 'Internal Server Error';
        
        ctx.response.status = statusCode;
        ctx.response.body = ResponseBuilder.error(message, statusCode);
      }
    });

    // 请求日志中间件
    this.app.use(async (ctx: Context, next: Next) => {
      const start = Date.now();
      await next();
      const duration = Date.now() - start;
      
      this.logger.info('Request completed', {
        method: ctx.request.method,
        path: ctx.request.url.pathname,
        status: ctx.response.status,
        duration: `${duration}ms`
      });
    });

    // CORS 中间件
    this.app.use(oakCors({
      origin: this.config.corsOrigins,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));

    // 请求体解析中间件
    this.app.use(async (ctx: Context, next: Next) => {
      if (ctx.request.hasBody) {
        try {
          const body = await ctx.request.body();
          if (body.type === 'json') {
            ctx.state.body = await body.value;
          }
        } catch (error) {
          this.logger.warn('Failed to parse request body:', { error });
        }
      }
      await next();
    });
  }

  /**
   * 添加中间件
   */
  use(middleware: MiddlewareFunction): void {
    this.app.use(middleware);
  }

  /**
   * 注册路由
   */
  registerRoute(route: RouteDefinition): void {
    const { method, path, handler, middleware = [] } = route;
    
    // 应用路由级中间件
    const routeHandler = async (ctx: Context, next: Next) => {
      // 执行中间件链
      for (const mw of middleware) {
        await mw(ctx, next);
      }
      // 执行处理器
      await handler(ctx);
    };

    switch (method) {
      case 'GET':
        this.router.get(path, routeHandler);
        break;
      case 'POST':
        this.router.post(path, routeHandler);
        break;
      case 'PUT':
        this.router.put(path, routeHandler);
        break;
      case 'DELETE':
        this.router.delete(path, routeHandler);
        break;
      case 'PATCH':
        this.router.patch(path, routeHandler);
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }

    this.logger.info(`Route registered: ${method} ${path}`);
  }

  /**
   * 批量注册路由
   */
  registerRoutes(routes: RouteDefinition[]): void {
    routes.forEach(route => this.registerRoute(route));
  }

  /**
   * 启动服务器
   */
  async listen(): Promise<void> {
    // 注册路由到应用
    this.app.use(this.router.routes());
    this.app.use(this.router.allowedMethods());

    // 404 处理
    this.app.use((ctx: Context) => {
      ctx.response.status = 404;
      ctx.response.body = ResponseBuilder.error('Not Found', 404);
    });

    this.logger.info(`Server starting on ${this.config.host}:${this.config.port}`);
    
    await this.app.listen({ 
      hostname: this.config.host, 
      port: this.config.port 
    });
  }

  /**
   * 优雅关闭
   */
  async shutdown(): Promise<void> {
    this.logger.info('Server shutting down...');
    // 这里可以添加清理逻辑
    // 比如关闭数据库连接、清理定时器等
  }

  /**
   * 获取应用实例
   */
  getApp(): Application {
    return this.app;
  }

  /**
   * 获取路由实例
   */
  getRouter(): Router {
    return this.router;
  }
}
```

## 5. 中间件实现

### 5.1 CORS中间件

```typescript
// src/middleware/cors.ts

import { Context, Next } from 'oak';
import { MiddlewareFunction } from '../types/http.ts';

/**
 * CORS 配置选项
 */
export interface CorsOptions {
  origins: string[];
  methods: string[];
  allowedHeaders: string[];
  credentials: boolean;
  maxAge?: number;
}

/**
 * 创建 CORS 中间件
 */
export function createCorsMiddleware(options: CorsOptions): MiddlewareFunction {
  return async (ctx: Context, next: Next): Promise<void> => {
    const origin = ctx.request.headers.get('origin');
    
    // 检查来源是否被允许
    if (origin && (options.origins.includes('*') || options.origins.includes(origin))) {
      ctx.response.headers.set('Access-Control-Allow-Origin', origin);
    }
    
    // 设置允许的方法
    ctx.response.headers.set('Access-Control-Allow-Methods', options.methods.join(', '));
    
    // 设置允许的头部
    ctx.response.headers.set('Access-Control-Allow-Headers', options.allowedHeaders.join(', '));
    
    // 设置是否允许凭证
    if (options.credentials) {
      ctx.response.headers.set('Access-Control-Allow-Credentials', 'true');
    }
    
    // 设置预检请求缓存时间
    if (options.maxAge) {
      ctx.response.headers.set('Access-Control-Max-Age', options.maxAge.toString());
    }
    
    // 处理预检请求
    if (ctx.request.method === 'OPTIONS') {
      ctx.response.status = 204;
      return;
    }
    
    await next();
  };
}
```

### 5.2 JWT认证中间件

```typescript
// src/middleware/auth.ts

import { Context, Next } from 'oak';
import { verify } from 'djwt';
import { MiddlewareFunction } from '../types/http.ts';
import { JwtPayload, UserRole } from '../types/common.ts';
import { ResponseBuilder } from '../utils/response.ts';

/**
 * JWT 认证中间件
 */
export function createAuthMiddleware(jwtSecret: string): MiddlewareFunction {
  return async (ctx: Context, next: Next): Promise<void> => {
    const authHeader = ctx.request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      ctx.response.status = 401;
      ctx.response.body = ResponseBuilder.error('Missing or invalid authorization header', 401);
      return;
    }
    
    const token = authHeader.substring(7); // 移除 'Bearer ' 前缀
    
    try {
      const payload = await verify(token, jwtSecret) as JwtPayload;
      
      // 检查令牌是否过期
      if (payload.exp < Date.now() / 1000) {
        ctx.response.status = 401;
        ctx.response.body = ResponseBuilder.error('Token expired', 401);
        return;
      }
      
      // 将用户信息添加到上下文
      ctx.state.user = payload;
      
      await next();
    } catch (error) {
      ctx.response.status = 401;
      ctx.response.body = ResponseBuilder.error('Invalid token', 401);
    }
  };
}

/**
 * 角色检查中间件
 */
export function createRoleMiddleware(requiredRoles: UserRole[]): MiddlewareFunction {
  return async (ctx: Context, next: Next): Promise<void> => {
    const user = ctx.state.user as JwtPayload;
    
    if (!user) {
      ctx.response.status = 401;
      ctx.response.body = ResponseBuilder.error('Authentication required', 401);
      return;
    }
    
    if (!requiredRoles.includes(user.role)) {
      ctx.response.status = 403;
      ctx.response.body = ResponseBuilder.error('Insufficient permissions', 403);
      return;
    }
    
    await next();
  };
}
```

### 5.3 速率限制中间件

```typescript
// src/middleware/rateLimit.ts

import { Context, Next } from 'oak';
import { MiddlewareFunction } from '../types/http.ts';
import { ResponseBuilder } from '../utils/response.ts';

/**
 * 速率限制配置
 */
export interface RateLimitOptions {
  windowMs: number; // 时间窗口（毫秒）
  maxRequests: number; // 最大请求数
  keyGenerator?: (ctx: Context) => string; // 键生成器
  skipSuccessfulRequests?: boolean; // 是否跳过成功请求
  skipFailedRequests?: boolean; // 是否跳过失败请求
}

/**
 * 请求记录
 */
interface RequestRecord {
  count: number;
  resetTime: number;
}

/**
 * 创建速率限制中间件
 */
export function createRateLimitMiddleware(options: RateLimitOptions): MiddlewareFunction {
  const store = new Map<string, RequestRecord>();
  
  // 默认键生成器（使用IP地址）
  const defaultKeyGenerator = (ctx: Context): string => {
    return ctx.request.ip || 'unknown';
  };
  
  const keyGenerator = options.keyGenerator || defaultKeyGenerator;
  
  return async (ctx: Context, next: Next): Promise<void> => {
    const key = keyGenerator(ctx);
    const now = Date.now();
    
    let record = store.get(key);
    
    // 如果记录不存在或已过期，创建新记录
    if (!record || now > record.resetTime) {
      record = {
        count: 0,
        resetTime: now + options.windowMs
      };
      store.set(key, record);
    }
    
    // 检查是否超过限制
    if (record.count >= options.maxRequests) {
      const resetTime = Math.ceil((record.resetTime - now) / 1000);
      
      ctx.response.status = 429;
      ctx.response.headers.set('X-RateLimit-Limit', options.maxRequests.toString());
      ctx.response.headers.set('X-RateLimit-Remaining', '0');
      ctx.response.headers.set('X-RateLimit-Reset', resetTime.toString());
      ctx.response.body = ResponseBuilder.error('Too many requests', 429);
      return;
    }
    
    // 增加请求计数
    record.count++;
    
    // 设置响应头
    const remaining = Math.max(0, options.maxRequests - record.count);
    const resetTime = Math.ceil((record.resetTime - now) / 1000);
    
    ctx.response.headers.set('X-RateLimit-Limit', options.maxRequests.toString());
    ctx.response.headers.set('X-RateLimit-Remaining', remaining.toString());
    ctx.response.headers.set('X-RateLimit-Reset', resetTime.toString());
    
    await next();
    
    // 根据配置决定是否计入失败请求
    const isSuccessful = ctx.response.status < 400;
    const shouldSkip = (isSuccessful && options.skipSuccessfulRequests) ||
                      (!isSuccessful && options.skipFailedRequests);
    
    if (shouldSkip) {
      record.count--;
    }
  };
}
```

## 6. 服务层实现

### 6.1 JWT服务

```typescript
// src/services/jwt.ts

import { create, verify, getNumericDate } from 'djwt';
import { JwtPayload, User } from '../types/common.ts';

/**
 * JWT 服务类
 */
export class JwtService {
  private secret: string;
  private expiresIn: string;

  constructor(secret: string, expiresIn: string = '24h') {
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  /**
   * 生成访问令牌
   */
  async generateAccessToken(user: User): Promise<string> {
    const payload: JwtPayload = {
      userId: user.id,
      username: user.username,
      role: user.role,
      iat: getNumericDate(new Date()),
      exp: getNumericDate(new Date(Date.now() + this.parseExpiresIn(this.expiresIn)))
    };

    return await create({ alg: 'HS256', typ: 'JWT' }, payload, this.secret);
  }

  /**
   * 生成刷新令牌
   */
  async generateRefreshToken(userId: string): Promise<string> {
    const payload = {
      userId,
      type: 'refresh',
      iat: getNumericDate(new Date()),
      exp: getNumericDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)) // 7天
    };

    return await create({ alg: 'HS256', typ: 'JWT' }, payload, this.secret);
  }

  /**
   * 验证令牌
   */
  async verifyToken(token: string): Promise<JwtPayload> {
    try {
      const payload = await verify(token, this.secret) as JwtPayload;
      
      // 检查令牌是否过期
      if (payload.exp < Date.now() / 1000) {
        throw new Error('Token expired');
      }
      
      return payload;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  /**
   * 刷新访问令牌
   */
  async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = await verify(refreshToken, this.secret) as any;
      
      if (payload.type !== 'refresh') {
        throw new Error('Invalid refresh token');
      }
      
      // 这里应该从数据库获取用户信息
      // 为了示例，我们假设有一个用户服务
      // const user = await this.userService.findById(payload.userId);
      
      // 生成新的令牌对
      const newAccessToken = await this.generateAccessToken({
        id: payload.userId,
        username: '', // 从数据库获取
        email: '', // 从数据库获取
        role: payload.role,
        createdAt: new Date(),
        updatedAt: new Date(),
        isActive: true
      });
      
      const newRefreshToken = await this.generateRefreshToken(payload.userId);
      
      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      };
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  /**
   * 解析过期时间字符串
   */
  private parseExpiresIn(expiresIn: string): number {
    const unit = expiresIn.slice(-1);
    const value = parseInt(expiresIn.slice(0, -1));
    
    switch (unit) {
      case 's': return value * 1000;
      case 'm': return value * 60 * 1000;
      case 'h': return value * 60 * 60 * 1000;
      case 'd': return value * 24 * 60 * 60 * 1000;
      default: throw new Error('Invalid expires in format');
    }
  }
}
```

### 6.2 SQLite数据库服务

```typescript
// src/services/database.ts

import { DB } from 'sqlite';
import { User, UserRole } from '../types/common.ts';
import { hash, compare } from 'bcrypt';

/**
 * 数据库服务类
 */
export class DatabaseService {
  private db: DB;

  constructor(dbPath: string) {
    this.db = new DB(dbPath);
    this.initTables();
  }

  /**
   * 初始化数据表
   */
  private initTables(): void {
    // 创建用户表
    this.db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login_at DATETIME,
        is_active BOOLEAN DEFAULT 1
      )
    `);

    // 创建刷新令牌表
    this.db.execute(`
      CREATE TABLE IF NOT EXISTS refresh_tokens (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        token_hash TEXT NOT NULL,
        expires_at DATETIME NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
      )
    `);

    // 创建索引
    this.db.execute('CREATE INDEX IF NOT EXISTS idx_users_username ON users (username)');
    this.db.execute('CREATE INDEX IF NOT EXISTS idx_users_email ON users (email)');
    this.db.execute('CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_id ON refresh_tokens (user_id)');
  }

  /**
   * 创建用户
   */
  async createUser(userData: {
    username: string;
    email: string;
    password: string;
    role?: UserRole;
  }): Promise<User> {
    const id = crypto.randomUUID();
    const passwordHash = await hash(userData.password, 12);
    const role = userData.role || UserRole.USER;
    const now = new Date();

    this.db.query(
      `INSERT INTO users (id, username, email, password_hash, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, userData.username, userData.email, passwordHash, role, now.toISOString(), now.toISOString()]
    );

    return {
      id,
      username: userData.username,
      email: userData.email,
      role,
      createdAt: now,
      updatedAt: now,
      isActive: true
    };
  }

  /**
   * 根据用户名查找用户
   */
  async findUserByUsername(username: string): Promise<User | null> {
    const rows = this.db.query(
      'SELECT * FROM users WHERE username = ? AND is_active = 1',
      [username]
    );

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];
    return this.mapRowToUser(row);
  }

  /**
   * 根据邮箱查找用户
   */
  async findUserByEmail(email: string): Promise<User | null> {
    const rows = this.db.query(
      'SELECT * FROM users WHERE email = ? AND is_active = 1',
      [email]
    );

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];
    return this.mapRowToUser(row);
  }

  /**
   * 根据ID查找用户
   */
  async findUserById(id: string): Promise<User | null> {
    const rows = this.db.query(
      'SELECT * FROM users WHERE id = ? AND is_active = 1',
      [id]
    );

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];
    return this.mapRowToUser(row);
  }

  /**
   * 验证用户密码
   */
  async validateUserPassword(username: string, password: string): Promise<User | null> {
    const rows = this.db.query(
      'SELECT * FROM users WHERE username = ? AND is_active = 1',
      [username]
    );

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];
    const isValid = await compare(password, row[3] as string); // password_hash

    if (!isValid) {
      return null;
    }

    // 更新最后登录时间
    this.db.query(
      'UPDATE users SET last_login_at = ? WHERE id = ?',
      [new Date().toISOString(), row[0]]
    );

    return this.mapRowToUser(row);
  }

  /**
   * 更新用户信息
   */
  async updateUser(id: string, updates: Partial<{
    username: string;
    email: string;
    password: string;
    role: UserRole;
  }>): Promise<User | null> {
    const setParts: string[] = [];
    const values: unknown[] = [];

    if (updates.username) {
      setParts.push('username = ?');
      values.push(updates.username);
    }

    if (updates.email) {
      setParts.push('email = ?');
      values.push(updates.email);
    }

    if (updates.password) {
      setParts.push('password_hash = ?');
      values.push(await hash(updates.password, 12));
    }

    if (updates.role) {
      setParts.push('role = ?');
      values.push(updates.role);
    }

    if (setParts.length === 0) {
      return this.findUserById(id);
    }

    setParts.push('updated_at = ?');
    values.push(new Date().toISOString());
    values.push(id);

    this.db.query(
      `UPDATE users SET ${setParts.join(', ')} WHERE id = ?`,
      values
    );

    return this.findUserById(id);
  }

  /**
   * 删除用户（软删除）
   */
  async deleteUser(id: string): Promise<boolean> {
    const result = this.db.query(
      'UPDATE users SET is_active = 0, updated_at = ? WHERE id = ?',
      [new Date().toISOString(), id]
    );

    return result.length > 0;
  }

  /**
   * 获取用户列表
   */
  async getUsers(page: number = 1, limit: number = 10): Promise<{
    users: User[];
    total: number;
  }> {
    const offset = (page - 1) * limit;

    // 获取总数
    const countRows = this.db.query('SELECT COUNT(*) as count FROM users WHERE is_active = 1');
    const total = countRows[0][0] as number;

    // 获取用户列表
    const rows = this.db.query(
      'SELECT * FROM users WHERE is_active = 1 ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );

    const users = rows.map(row => this.mapRowToUser(row));

    return { users, total };
  }

  /**
   * 将数据库行映射为用户对象
   */
  private mapRowToUser(row: unknown[]): User {
    return {
      id: row[0] as string,
      username: row[1] as string,
      email: row[2] as string,
      role: row[4] as UserRole,
      createdAt: new Date(row[5] as string),
      updatedAt: new Date(row[6] as string),
      lastLoginAt: row[7] ? new Date(row[7] as string) : undefined,
      isActive: Boolean(row[8])
    };
  }

  /**
   * 关闭数据库连接
   */
  close(): void {
    this.db.close();
  }
}
```

## 7. 工具类实现

### 7.1 响应构建器

```typescript
// src/utils/response.ts

import { ApiResponse, PaginatedResponse } from '../types/common.ts';

/**
 * 响应构建器工具类
 */
export class ResponseBuilder {
  /**
   * 构建成功响应
   */
  static success<T>(data?: T, message?: string): ApiResponse<T> {
    return {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
      requestId: crypto.randomUUID()
    };
  }

  /**
   * 构建错误响应
   */
  static error(error: string, statusCode?: number, details?: Record<string, unknown>): ApiResponse {
    return {
      success: false,
      error,
      message: error,
      timestamp: new Date().toISOString(),
      requestId: crypto.randomUUID(),
      ...details
    };
  }

  /**
   * 构建分页响应
   */
  static paginated<T>(
    items: T[],
    total: number,
    page: number,
    limit: number
  ): ApiResponse<PaginatedResponse<T>> {
    const totalPages = Math.ceil(total / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    return this.success({
      items,
      total,
      page,
      limit,
      totalPages,
      hasNext,
      hasPrev
    });
  }

  /**
   * 构建验证错误响应
   */
  static validationError(errors: Record<string, string[]>): ApiResponse {
    return {
      success: false,
      error: 'Validation failed',
      message: 'Request validation failed',
      timestamp: new Date().toISOString(),
      requestId: crypto.randomUUID(),
      details: { errors }
    };
  }
}
```

### 7.2 日志工具

```typescript
// src/utils/logger.ts

import { LogLevel, LogEntry } from '../types/common.ts';

/**
 * 日志工具类
 */
export class Logger {
  private level: LogLevel;
  private colors = {
    [LogLevel.DEBUG]: '\x1b[36m', // 青色
    [LogLevel.INFO]: '\x1b[32m',  // 绿色
    [LogLevel.WARN]: '\x1b[33m',  // 黄色
    [LogLevel.ERROR]: '\x1b[31m'  // 红色
  };
  private reset = '\x1b[0m';

  constructor(level: string = 'info') {
    this.level = this.parseLogLevel(level);
  }

  /**
   * 记录调试信息
   */
  debug(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.DEBUG, message, context);
  }

  /**
   * 记录信息
   */
  info(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, message, context);
  }

  /**
   * 记录警告
   */
  warn(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.WARN, message, context);
  }

  /**
   * 记录错误
   */
  error(message: string, context?: Record<string, unknown>, error?: Error): void {
    this.log(LogLevel.ERROR, message, context, error);
  }

  /**
   * 记录日志
   */
  private log(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
    error?: Error
  ): void {
    if (level < this.level) {
      return;
    }

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date(),
      context,
      error
    };

    const levelName = LogLevel[level];
    const color = this.colors[level];
    const timestamp = entry.timestamp.toISOString();
    
    let logMessage = `${color}[${timestamp}] ${levelName}${this.reset}: ${message}`;
    
    if (context && Object.keys(context).length > 0) {
      logMessage += ` ${JSON.stringify(context)}`;
    }
    
    if (error) {
      logMessage += `\n${error.stack}`;
    }

    console.log(logMessage);
  }

  /**
   * 解析日志级别
   */
  private parseLogLevel(level: string): LogLevel {
    switch (level.toLowerCase()) {
      case 'debug': return LogLevel.DEBUG;
      case 'info': return LogLevel.INFO;
      case 'warn': return LogLevel.WARN;
      case 'error': return LogLevel.ERROR;
      default: return LogLevel.INFO;
    }
  }
}
```

### 7.3 验证工具

```typescript
// src/utils/validator.ts

import { ValidationRule } from '../types/http.ts';

/**
 * 验证结果
 */
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string[]>;
}

/**
 * 验证工具类
 */
export class Validator {
  /**
   * 验证数据
   */
  static validate(data: Record<string, unknown>, rules: ValidationRule[]): ValidationResult {
    const errors: Record<string, string[]> = {};

    for (const rule of rules) {
      const fieldErrors = this.validateField(data[rule.field], rule);
      if (fieldErrors.length > 0) {
        errors[rule.field] = fieldErrors;
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  /**
   * 验证单个字段
   */
  private static validateField(value: unknown, rule: ValidationRule): string[] {
    const errors: string[] = [];

    // 必填验证
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.push(`${rule.field} is required`);
      return errors; // 如果必填验证失败，不继续其他验证
    }

    // 如果值为空且不是必填，跳过其他验证
    if (value === undefined || value === null || value === '') {
      return errors;
    }

    // 类型验证
    if (rule.type) {
      const typeError = this.validateType(value, rule.type, rule.field);
      if (typeError) {
        errors.push(typeError);
      }
    }

    // 长度验证（仅对字符串）
    if (typeof value === 'string') {
      if (rule.minLength && value.length < rule.minLength) {
        errors.push(`${rule.field} must be at least ${rule.minLength} characters long`);
      }
      if (rule.maxLength && value.length > rule.maxLength) {
        errors.push(`${rule.field} must be no more than ${rule.maxLength} characters long`);
      }
    }

    // 正则表达式验证
    if (rule.pattern && typeof value === 'string') {
      if (!rule.pattern.test(value)) {
        errors.push(`${rule.field} format is invalid`);
      }
    }

    // 自定义验证
    if (rule.custom) {
      const customResult = rule.custom(value);
      if (typeof customResult === 'string') {
        errors.push(customResult);
      } else if (!customResult) {
        errors.push(`${rule.field} is invalid`);
      }
    }

    return errors;
  }

  /**
   * 类型验证
   */
  private static validateType(
    value: unknown,
    type: string,
    fieldName: string
  ): string | null {
    switch (type) {
      case 'string':
        return typeof value !== 'string' ? `${fieldName} must be a string` : null;
      case 'number':
        return typeof value !== 'number' ? `${fieldName} must be a number` : null;
      case 'boolean':
        return typeof value !== 'boolean' ? `${fieldName} must be a boolean` : null;
      case 'email':
        if (typeof value !== 'string') {
          return `${fieldName} must be a string`;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? `${fieldName} must be a valid email` : null;
      case 'url':
        if (typeof value !== 'string') {
          return `${fieldName} must be a string`;
        }
        try {
          new URL(value);
          return null;
        } catch {
          return `${fieldName} must be a valid URL`;
        }
      default:
        return null;
    }
  }

  /**
   * 验证密码强度
   */
  static validatePassword(password: string): ValidationResult {
    const errors: string[] = [];

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }

    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return {
      isValid: errors.length === 0,
      errors: errors.length > 0 ? { password: errors } : {}
    };
  }

  /**
   * 验证用户名
   */
  static validateUsername(username: string): ValidationResult {
    const errors: string[] = [];

    if (username.length < 3) {
      errors.push('Username must be at least 3 characters long');
    }

    if (username.length > 20) {
      errors.push('Username must be no more than 20 characters long');
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.push('Username can only contain letters, numbers, and underscores');
    }

    return {
      isValid: errors.length === 0,
      errors: errors.length > 0 ? { username: errors } : {}
    };
  }
}
```

## 8. 控制器实现

### 8.1 用户控制器

```typescript
// src/controllers/user.ts

import { Context } from 'oak';
import { DatabaseService } from '../services/database.ts';
import { ResponseBuilder } from '../utils/response.ts';
import { Validator } from '../utils/validator.ts';
import { JwtPayload, UserRole } from '../types/common.ts';
import { UpdateUserRequest } from '../types/http.ts';

/**
 * 用户控制器
 */
export class UserController {
  constructor(private dbService: DatabaseService) {}

  /**
   * 获取用户列表
   */
  async getUsers(ctx: Context): Promise<void> {
    try {
      const url = new URL(ctx.request.url);
      const page = parseInt(url.searchParams.get('page') || '1');
      const limit = parseInt(url.searchParams.get('limit') || '10');

      if (page < 1 || limit < 1 || limit > 100) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.error('Invalid pagination parameters');
        return;
      }

      const result = await this.dbService.getUsers(page, limit);
      
      ctx.response.body = ResponseBuilder.paginated(
        result.users,
        result.total,
        page,
        limit
      );
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Failed to fetch users');
    }
  }

  /**
   * 获取当前用户信息
   */
  async getProfile(ctx: Context): Promise<void> {
    try {
      const user = ctx.state.user as JwtPayload;
      const userInfo = await this.dbService.findUserById(user.userId);
      
      if (!userInfo) {
        ctx.response.status = 404;
        ctx.response.body = ResponseBuilder.error('User not found');
        return;
      }

      ctx.response.body = ResponseBuilder.success(userInfo);
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Failed to fetch profile');
    }
  }

  /**
   * 更新用户信息
   */
  async updateProfile(ctx: Context): Promise<void> {
    try {
      const user = ctx.state.user as JwtPayload;
      const body = ctx.state.body as UpdateUserRequest;

      // 验证请求数据
      const validation = Validator.validate(body, [
        { field: 'username', type: 'string', minLength: 3, maxLength: 20 },
        { field: 'email', type: 'email' },
        { field: 'currentPassword', type: 'string' },
        { field: 'newPassword', type: 'string', minLength: 8 }
      ]);

      if (!validation.isValid) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.validationError(validation.errors);
        return;
      }

      // 如果要更改密码，验证当前密码
      if (body.newPassword && body.currentPassword) {
        const currentUser = await this.dbService.findUserById(user.userId);
        if (!currentUser) {
          ctx.response.status = 404;
          ctx.response.body = ResponseBuilder.error('User not found');
          return;
        }

        const isValidPassword = await this.dbService.validateUserPassword(
          currentUser.username,
          body.currentPassword
        );

        if (!isValidPassword) {
          ctx.response.status = 400;
          ctx.response.body = ResponseBuilder.error('Current password is incorrect');
          return;
        }
      }

      // 更新用户信息
      const updatedUser = await this.dbService.updateUser(user.userId, {
        username: body.username,
        email: body.email,
        password: body.newPassword
      });

      if (!updatedUser) {
        ctx.response.status = 404;
        ctx.response.body = ResponseBuilder.error('User not found');
        return;
      }

      ctx.response.body = ResponseBuilder.success(updatedUser, 'Profile updated successfully');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Failed to update profile');
    }
  }

  /**
   * 删除用户账户
   */
  async deleteAccount(ctx: Context): Promise<void> {
    try {
      const user = ctx.state.user as JwtPayload;
      const success = await this.dbService.deleteUser(user.userId);
      
      if (!success) {
        ctx.response.status = 404;
        ctx.response.body = ResponseBuilder.error('User not found');
        return;
      }

      ctx.response.body = ResponseBuilder.success(null, 'Account deleted successfully');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Failed to delete account');
    }
  }

  /**
   * 管理员删除用户
   */
  async deleteUser(ctx: Context): Promise<void> {
    try {
      const userId = ctx.params.id;
      
      if (!userId) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.error('User ID is required');
        return;
      }

      const success = await this.dbService.deleteUser(userId);
      
      if (!success) {
        ctx.response.status = 404;
        ctx.response.body = ResponseBuilder.error('User not found');
        return;
      }

      ctx.response.body = ResponseBuilder.success(null, 'User deleted successfully');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Failed to delete user');
    }
  }
}
```

### 8.2 认证控制器

```typescript
// src/controllers/auth.ts

import { Context } from 'oak';
import { DatabaseService } from '../services/database.ts';
import { JwtService } from '../services/jwt.ts';
import { ResponseBuilder } from '../utils/response.ts';
import { Validator } from '../utils/validator.ts';
import { AuthRequest, RegisterRequest } from '../types/http.ts';
import { JwtPayload } from '../types/common.ts';

/**
 * 认证控制器
 */
export class AuthController {
  constructor(
    private dbService: DatabaseService,
    private jwtService: JwtService
  ) {}

  /**
   * 用户注册
   */
  async register(ctx: Context): Promise<void> {
    try {
      const body = ctx.state.body as RegisterRequest;

      // 验证请求数据
      const validation = Validator.validate(body, [
        { field: 'username', required: true, type: 'string', minLength: 3, maxLength: 20 },
        { field: 'email', required: true, type: 'email' },
        { field: 'password', required: true, type: 'string', minLength: 8 },
        { field: 'confirmPassword', required: true, type: 'string' }
      ]);

      if (!validation.isValid) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.validationError(validation.errors);
        return;
      }

      // 验证密码确认
      if (body.password !== body.confirmPassword) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.error('Passwords do not match');
        return;
      }

      // 验证密码强度
      const passwordValidation = Validator.validatePassword(body.password);
      if (!passwordValidation.isValid) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.validationError(passwordValidation.errors);
        return;
      }

      // 验证用户名格式
      const usernameValidation = Validator.validateUsername(body.username);
      if (!usernameValidation.isValid) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.validationError(usernameValidation.errors);
        return;
      }

      // 检查用户名是否已存在
      const existingUserByUsername = await this.dbService.findUserByUsername(body.username);
      if (existingUserByUsername) {
        ctx.response.status = 409;
        ctx.response.body = ResponseBuilder.error('Username already exists');
        return;
      }

      // 检查邮箱是否已存在
      const existingUserByEmail = await this.dbService.findUserByEmail(body.email);
      if (existingUserByEmail) {
        ctx.response.status = 409;
        ctx.response.body = ResponseBuilder.error('Email already exists');
        return;
      }

      // 创建用户
      const user = await this.dbService.createUser({
        username: body.username,
        email: body.email,
        password: body.password
      });

      // 生成令牌
      const accessToken = await this.jwtService.generateAccessToken(user);
      const refreshToken = await this.jwtService.generateRefreshToken(user.id);

      ctx.response.status = 201;
      ctx.response.body = ResponseBuilder.success({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role
        },
        tokens: {
          accessToken,
          refreshToken
        }
      }, 'User registered successfully');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Registration failed');
    }
  }

  /**
   * 用户登录
   */
  async login(ctx: Context): Promise<void> {
    try {
      const body = ctx.state.body as AuthRequest;

      // 验证请求数据
      const validation = Validator.validate(body, [
        { field: 'username', required: true, type: 'string' },
        { field: 'password', required: true, type: 'string' }
      ]);

      if (!validation.isValid) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.validationError(validation.errors);
        return;
      }

      // 验证用户凭据
      const user = await this.dbService.validateUserPassword(body.username, body.password);
      if (!user) {
        ctx.response.status = 401;
        ctx.response.body = ResponseBuilder.error('Invalid username or password');
        return;
      }

      // 生成令牌
      const accessToken = await this.jwtService.generateAccessToken(user);
      const refreshToken = await this.jwtService.generateRefreshToken(user.id);

      ctx.response.body = ResponseBuilder.success({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role
        },
        tokens: {
          accessToken,
          refreshToken
        }
      }, 'Login successful');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Login failed');
    }
  }

  /**
   * 刷新令牌
   */
  async refreshToken(ctx: Context): Promise<void> {
    try {
      const body = ctx.state.body as { refreshToken: string };

      if (!body.refreshToken) {
        ctx.response.status = 400;
        ctx.response.body = ResponseBuilder.error('Refresh token is required');
        return;
      }

      const tokens = await this.jwtService.refreshAccessToken(body.refreshToken);

      ctx.response.body = ResponseBuilder.success({
        tokens
      }, 'Token refreshed successfully');
    } catch (error) {
      ctx.response.status = 401;
      ctx.response.body = ResponseBuilder.error('Invalid refresh token');
    }
  }

  /**
   * 用户登出
   */
  async logout(ctx: Context): Promise<void> {
    try {
      // 在实际应用中，这里应该将令牌加入黑名单
      // 或者从数据库中删除刷新令牌
      
      ctx.response.body = ResponseBuilder.success(null, 'Logout successful');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Logout failed');
    }
  }

  /**
   * 验证令牌
   */
  async verifyToken(ctx: Context): Promise<void> {
    try {
      const user = ctx.state.user as JwtPayload;
      
      ctx.response.body = ResponseBuilder.success({
        valid: true,
        user: {
          userId: user.userId,
          username: user.username,
          role: user.role
        }
      }, 'Token is valid');
    } catch (error) {
      ctx.response.status = 500;
      ctx.response.body = ResponseBuilder.error('Token verification failed');
    }
  }
}
```

## 9. 应用入口

### 9.1 应用类

```typescript
// src/main.ts

import { DenoApp } from './app.ts';
import { DatabaseService } from './services/database.ts';
import { JwtService } from './services/jwt.ts';
import { AuthController } from './controllers/auth.ts';
import { UserController } from './controllers/user.ts';
import { createAuthMiddleware, createRoleMiddleware } from './middleware/auth.ts';
import { createRateLimitMiddleware } from './middleware/rateLimit.ts';
import { AppConfig, UserRole } from './types/common.ts';
import { HttpMethod } from './types/http.ts';
import { Logger } from './utils/logger.ts';

/**
 * 应用程序类
 */
class Application {
  private app: DenoApp;
  private dbService: DatabaseService;
  private jwtService: JwtService;
  private authController: AuthController;
  private userController: UserController;
  private logger: Logger;
  private config: AppConfig;

  constructor() {
    this.config = this.loadConfig();
    this.logger = new Logger(this.config.logLevel);
    
    // 初始化服务
    this.dbService = new DatabaseService(this.config.dbPath);
    this.jwtService = new JwtService(this.config.jwtSecret, this.config.jwtExpiresIn);
    
    // 初始化控制器
    this.authController = new AuthController(this.dbService, this.jwtService);
    this.userController = new UserController(this.dbService);
    
    // 初始化应用
    this.app = new DenoApp(this.config);
    
    this.setupMiddleware();
    this.setupRoutes();
  }

  /**
   * 加载配置
   */
  private loadConfig(): AppConfig {
    return {
      port: parseInt(Deno.env.get('PORT') || '8000'),
      host: Deno.env.get('HOST') || 'localhost',
      jwtSecret: Deno.env.get('JWT_SECRET') || 'your-secret-key',
      jwtExpiresIn: Deno.env.get('JWT_EXPIRES_IN') || '24h',
      dbPath: Deno.env.get('DB_PATH') || './database.db',
      corsOrigins: (Deno.env.get('CORS_ORIGINS') || 'http://localhost:3000').split(','),
      logLevel: (Deno.env.get('LOG_LEVEL') || 'info') as 'debug' | 'info' | 'warn' | 'error',
      rateLimit: {
        windowMs: parseInt(Deno.env.get('RATE_LIMIT_WINDOW_MS') || '900000'), // 15分钟
        maxRequests: parseInt(Deno.env.get('RATE_LIMIT_MAX_REQUESTS') || '100')
      }
    };
  }

  /**
   * 设置中间件
   */
  private setupMiddleware(): void {
    // 速率限制中间件
    const rateLimitMiddleware = createRateLimitMiddleware({
      windowMs: this.config.rateLimit.windowMs,
      maxRequests: this.config.rateLimit.maxRequests
    });
    
    this.app.use(rateLimitMiddleware);
  }

  /**
   * 设置路由
   */
  private setupRoutes(): void {
    const authMiddleware = createAuthMiddleware(this.config.jwtSecret);
    const adminMiddleware = createRoleMiddleware([UserRole.ADMIN]);
    
    // 认证路由
    this.app.registerRoutes([
      {
        method: HttpMethod.POST,
        path: '/api/auth/register',
        handler: this.authController.register.bind(this.authController)
      },
      {
        method: HttpMethod.POST,
        path: '/api/auth/login',
        handler: this.authController.login.bind(this.authController)
      },
      {
        method: HttpMethod.POST,
        path: '/api/auth/refresh',
        handler: this.authController.refreshToken.bind(this.authController)
      },
      {
        method: HttpMethod.POST,
        path: '/api/auth/logout',
        handler: this.authController.logout.bind(this.authController),
        middleware: [authMiddleware]
      },
      {
        method: HttpMethod.GET,
        path: '/api/auth/verify',
        handler: this.authController.verifyToken.bind(this.authController),
        middleware: [authMiddleware]
      }
    ]);

    // 用户路由
    this.app.registerRoutes([
      {
        method: HttpMethod.GET,
        path: '/api/users',
        handler: this.userController.getUsers.bind(this.userController),
        middleware: [authMiddleware, adminMiddleware]
      },
      {
        method: HttpMethod.GET,
        path: '/api/users/profile',
        handler: this.userController.getProfile.bind(this.userController),
        middleware: [authMiddleware]
      },
      {
        method: HttpMethod.PUT,
        path: '/api/users/profile',
        handler: this.userController.updateProfile.bind(this.userController),
        middleware: [authMiddleware]
      },
      {
        method: HttpMethod.DELETE,
        path: '/api/users/profile',
        handler: this.userController.deleteAccount.bind(this.userController),
        middleware: [authMiddleware]
      },
      {
        method: HttpMethod.DELETE,
        path: '/api/users/:id',
        handler: this.userController.deleteUser.bind(this.userController),
        middleware: [authMiddleware, adminMiddleware]
      }
    ]);

    // 健康检查路由
    this.app.registerRoute({
      method: HttpMethod.GET,
      path: '/health',
      handler: async (ctx) => {
        ctx.response.body = {
          status: 'ok',
          timestamp: new Date().toISOString(),
          uptime: performance.now()
        };
      }
    });
  }

  /**
   * 启动应用
   */
  async start(): Promise<void> {
    try {
      this.logger.info('Starting application...');
      
      // 设置信号处理
      this.setupSignalHandlers();
      
      // 启动服务器
      await this.app.listen();
    } catch (error) {
      this.logger.error('Failed to start application:', { error });
      Deno.exit(1);
    }
  }

  /**
   * 设置信号处理器
   */
  private setupSignalHandlers(): void {
    // 处理 SIGINT (Ctrl+C)
    Deno.addSignalListener('SIGINT', () => {
      this.logger.info('Received SIGINT, shutting down gracefully...');
      this.shutdown();
    });

    // 处理 SIGTERM
    Deno.addSignalListener('SIGTERM', () => {
      this.logger.info('Received SIGTERM, shutting down gracefully...');
      this.shutdown();
    });
  }

  /**
   * 优雅关闭
   */
  private async shutdown(): Promise<void> {
    try {
      this.logger.info('Shutting down application...');
      
      // 关闭数据库连接
      this.dbService.close();
      
      // 关闭应用
      await this.app.shutdown();
      
      this.logger.info('Application shut down successfully');
      Deno.exit(0);
    } catch (error) {
      this.logger.error('Error during shutdown:', { error });
      Deno.exit(1);
    }
  }
}

// 启动应用
if (import.meta.main) {
  const app = new Application();
  await app.start();
}
```

## 10. 测试实现

### 10.1 单元测试

```typescript
// tests/unit/validator.test.ts

import { assertEquals, assertFalse, assertTrue } from 'std/testing/asserts.ts';
import { Validator } from '../../src/utils/validator.ts';

Deno.test('Validator - validate required field', () => {
  const result = Validator.validate(
    { name: '' },
    [{ field: 'name', required: true }]
  );
  
  assertFalse(result.isValid);
  assertEquals(result.errors.name, ['name is required']);
});

Deno.test('Validator - validate email format', () => {
  const result = Validator.validate(
    { email: 'invalid-email' },
    [{ field: 'email', type: 'email' }]
  );
  
  assertFalse(result.isValid);
  assertEquals(result.errors.email, ['email must be a valid email']);
});

Deno.test('Validator - validate password strength', () => {
  const result = Validator.validatePassword('weak');
  
  assertFalse(result.isValid);
  assertTrue(result.errors.password.length > 0);
});

Deno.test('Validator - validate strong password', () => {
  const result = Validator.validatePassword('StrongP@ssw0rd');
  
  assertTrue(result.isValid);
  assertEquals(Object.keys(result.errors).length, 0);
});

Deno.test('Validator - validate username format', () => {
  const result = Validator.validateUsername('valid_user123');
  
  assertTrue(result.isValid);
  assertEquals(Object.keys(result.errors).length, 0);
});
```

### 10.2 集成测试

```typescript
// tests/integration/auth.test.ts

import { assertEquals, assertExists } from 'std/testing/asserts.ts';
import { DenoApp } from '../../src/app.ts';
import { DatabaseService } from '../../src/services/database.ts';
import { JwtService } from '../../src/services/jwt.ts';
import { AuthController } from '../../src/controllers/auth.ts';
import { AppConfig } from '../../src/types/common.ts';

// 测试配置
const testConfig: AppConfig = {
  port: 8001,
  host: 'localhost',
  jwtSecret: 'test-secret',
  jwtExpiresIn: '1h',
  dbPath: ':memory:',
  corsOrigins: ['*'],
  logLevel: 'error',
  rateLimit: {
    windowMs: 60000,
    maxRequests: 100
  }
};

Deno.test('Auth Integration - User Registration', async () => {
  const dbService = new DatabaseService(testConfig.dbPath);
  const jwtService = new JwtService(testConfig.jwtSecret, testConfig.jwtExpiresIn);
  const authController = new AuthController(dbService, jwtService);
  
  // 模拟请求上下文
  const mockContext = {
    state: {
      body: {
        username: 'testuser',
        email: 'test@example.com',
        password: 'TestP@ssw0rd',
        confirmPassword: 'TestP@ssw0rd'
      }
    },
    response: {
      status: 200,
      body: null
    }
  } as any;
  
  await authController.register(mockContext);
  
  assertEquals(mockContext.response.status, 201);
  assertExists(mockContext.response.body.data.tokens.accessToken);
  
  dbService.close();
});

Deno.test('Auth Integration - User Login', async () => {
  const dbService = new DatabaseService(testConfig.dbPath);
  const jwtService = new JwtService(testConfig.jwtSecret, testConfig.jwtExpiresIn);
  const authController = new AuthController(dbService, jwtService);
  
  // 先创建用户
  await dbService.createUser({
    username: 'logintest',
    email: 'login@example.com',
    password: 'TestP@ssw0rd'
  });
  
  // 模拟登录请求
  const mockContext = {
    state: {
      body: {
        username: 'logintest',
        password: 'TestP@ssw0rd'
      }
    },
    response: {
      status: 200,
      body: null
    }
  } as any;
  
  await authController.login(mockContext);
  
  assertEquals(mockContext.response.status, 200);
  assertExists(mockContext.response.body.data.tokens.accessToken);
  
  dbService.close();
});
```

### 10.3 性能测试

```typescript
// tests/performance/benchmark.test.ts

import { assertEquals } from 'std/testing/asserts.ts';
import { JwtService } from '../../src/services/jwt.ts';
import { Validator } from '../../src/utils/validator.ts';
import { User, UserRole } from '../../src/types/common.ts';

/**
 * 性能基准测试
 */
class BenchmarkSuite {
  /**
   * JWT 签名性能测试
   */
  static async benchmarkJwtSigning(): Promise<void> {
    const jwtService = new JwtService('test-secret', '1h');
    const testUser: User = {
      id: 'test-id',
      username: 'testuser',
      email: 'test@example.com',
      role: UserRole.USER,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    };

    const iterations = 1000;
    const startTime = performance.now();

    for (let i = 0; i < iterations; i++) {
      await jwtService.generateAccessToken(testUser);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;
    const avgTime = duration / iterations;

    console.log(`JWT Signing Benchmark:`);
    console.log(`  Iterations: ${iterations}`);
    console.log(`  Total time: ${duration.toFixed(2)}ms`);
    console.log(`  Average time: ${avgTime.toFixed(2)}ms per operation`);
    console.log(`  Operations per second: ${(1000 / avgTime).toFixed(0)}`);
  }

  /**
   * 数据验证性能测试
   */
  static benchmarkValidation(): void {
    const testData = {
      username: 'testuser123',
      email: 'test@example.com',
      password: 'TestP@ssw0rd123!'
    };

    const rules = [
      { field: 'username', required: true, type: 'string' as const, minLength: 3, maxLength: 20 },
      { field: 'email', required: true, type: 'email' as const },
      { field: 'password', required: true, type: 'string' as const, minLength: 8 }
    ];

    const iterations = 10000;
    const startTime = performance.now();

    for (let i = 0; i < iterations; i++) {
      Validator.validate(testData, rules);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;
    const avgTime = duration / iterations;

    console.log(`Validation Benchmark:`);
    console.log(`  Iterations: ${iterations}`);
    console.log(`  Total time: ${duration.toFixed(2)}ms`);
    console.log(`  Average time: ${avgTime.toFixed(3)}ms per operation`);
    console.log(`  Operations per second: ${(1000 / avgTime).toFixed(0)}`);
  }

  /**
   * JSON 解析性能测试
   */
  static benchmarkJsonParsing(): void {
    const testJson = JSON.stringify({
      id: 'test-id',
      username: 'testuser',
      email: 'test@example.com',
      metadata: {
        lastLogin: new Date().toISOString(),
        preferences: {
          theme: 'dark',
          language: 'en',
          notifications: true
        }
      }
    });

    const iterations = 50000;
    const startTime = performance.now();

    for (let i = 0; i < iterations; i++) {
      JSON.parse(testJson);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;
    const avgTime = duration / iterations;

    console.log(`JSON Parsing Benchmark:`);
    console.log(`  Iterations: ${iterations}`);
    console.log(`  Total time: ${duration.toFixed(2)}ms`);
    console.log(`  Average time: ${avgTime.toFixed(3)}ms per operation`);
    console.log(`  Operations per second: ${(1000 / avgTime).toFixed(0)}`);
  }
}

Deno.test('Performance Benchmarks', async () => {
  console.log('\n=== Performance Benchmark Results ===\n');
  
  await BenchmarkSuite.benchmarkJwtSigning();
  console.log('');
  
  BenchmarkSuite.benchmarkValidation();
  console.log('');
  
  BenchmarkSuite.benchmarkJsonParsing();
  console.log('');
});
```

## 11. 部署配置

### 11.1 Dockerfile

```dockerfile
# docker/Dockerfile
FROM denoland/deno:1.38.5

# 设置工作目录
WORKDIR /app

# 复制依赖文件
COPY deno.json import_map.json ./

# 预缓存依赖
RUN deno cache --import-map=import_map.json src/main.ts

# 复制源代码
COPY src/ src/

# 创建非 root 用户
RUN groupadd -r denouser && useradd -r -g denouser denouser
RUN chown -R denouser:denouser /app
USER denouser

# 暴露端口
EXPOSE 8000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD deno run --allow-net --allow-read --allow-env healthcheck.ts

# 启动命令
CMD ["deno", "run", "--allow-net", "--allow-read", "--allow-env", "src/main.ts"]
```

### 11.2 Docker Compose

```yaml
# docker/docker-compose.yml
version: '3.8'

services:
  app:
    build:
      context: ..
      dockerfile: docker/Dockerfile
    ports:
      - "8000:8000"
    environment:
      - NODE_ENV=production
      - PORT=8000
      - HOST=0.0.0.0
      - JWT_SECRET=${JWT_SECRET}
      - JWT_EXPIRES_IN=24h
      - DB_PATH=/app/data/database.db
      - CORS_ORIGINS=https://yourdomain.com
      - LOG_LEVEL=info
      - RATE_LIMIT_WINDOW_MS=900000
      - RATE_LIMIT_MAX_REQUESTS=100
    volumes:
      - app_data:/app/data
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - app
    restart: unless-stopped

volumes:
  app_data:
```

### 11.3 部署脚本

```bash
#!/bin/bash
# scripts/deploy.sh

set -e

echo "🚀 Starting deployment..."

# 检查环境变量
if [ -z "$JWT_SECRET" ]; then
  echo "❌ JWT_SECRET environment variable is required"
  exit 1
fi

# 构建镜像
echo "📦 Building Docker image..."
docker build -t deno-typescript-app:latest -f docker/Dockerfile .

# 停止现有容器
echo "🛑 Stopping existing containers..."
docker-compose -f docker/docker-compose.yml down

# 启动新容器
echo "🔄 Starting new containers..."
docker-compose -f docker/docker-compose.yml up -d

# 等待服务启动
echo "⏳ Waiting for services to start..."
sleep 10

# 健康检查
echo "🔍 Performing health check..."
if curl -f http://localhost:8000/health; then
  echo "✅ Deployment successful!"
else
  echo "❌ Health check failed!"
  docker-compose -f docker/docker-compose.yml logs
  exit 1
fi

echo "🎉 Deployment completed successfully!"
```

## 12. 总结

这个 Deno + TypeScript 实践文档提供了完整的 Deno 应用开发指南，涵盖了以下核心内容：

### 🎯 主要特性

1. **原生 TypeScript 支持** - 无需额外配置即可运行 TypeScript
2. **安全模型** - 基于权限的沙箱环境
3. **现代 Web API** - 兼容浏览器标准 API
4. **内置工具链** - 格式化、测试、打包一体化
5. **ES 模块系统** - 现代化的模块加载机制
6. **去中心化包管理** - 直接从 URL 导入依赖

### 🛠️ 技术栈

- **运行时**: Deno 1.38+
- **语言**: TypeScript 5.0+
- **Web 框架**: Oak
- **数据库**: SQLite
- **认证**: JWT
- **测试**: Deno Test
- **部署**: Docker + Docker Compose

### 📚 学习收获

通过本文档的学习，你将掌握：

1. **Deno 环境配置和项目结构设计**
2. **类型安全的 HTTP 服务器开发**
3. **中间件系统的设计和实现**
4. **数据库集成和 ORM 操作**
5. **JWT 认证和授权机制**
6. **完整的测试策略（单元测试、集成测试、性能测试）**
7. **Docker 容器化部署**
8. **生产环境的最佳实践**

### 🔗 相关资源

- [Deno 官方文档](https://deno.land/manual)
- [Oak 框架文档](https://oakserver.github.io/oak/)
- [Deno 标准库](https://deno.land/std)
- [TypeScript 手册](https://www.typescriptlang.org/docs/)
- [JWT 规范](https://jwt.io/)

这个实践指南展示了如何利用 Deno 的现代化特性构建高质量、类型安全的后端应用，为开发者提供了完整的开发到部署的解决方案。