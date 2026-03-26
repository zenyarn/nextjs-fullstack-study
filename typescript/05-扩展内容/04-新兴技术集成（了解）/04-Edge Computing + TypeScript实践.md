# Deno + TypeScript实践

## 概述

Deno是一个现代的JavaScript和TypeScript运行时，由Node.js的创始人Ryan Dahl开发。它解决了Node.js的许多设计问题，提供了更安全、更现代的开发体验。

### 核心优势

1. **原生TypeScript支持**：无需配置即可运行TypeScript代码
2. **安全优先**：默认沙箱环境，需要显式授权访问文件、网络等
3. **现代Web标准**：支持ES模块、Web API、Fetch等
4. **内置工具链**：包含测试、格式化、打包等工具
5. **去中心化模块**：直接从URL导入模块，无需package.json
6. **标准库丰富**：提供高质量的标准库

## 环境配置

### 安装Deno

```bash
# Windows (PowerShell)
iwr https://deno.land/install.ps1 -useb | iex

# macOS/Linux
curl -fsSL https://deno.land/install.sh | sh

# 使用包管理器
# Homebrew (macOS)
brew install deno

# Chocolatey (Windows)
choco install deno

# Scoop (Windows)
scoop install deno
```

### 验证安装

```bash
deno --version
```

### 项目结构

```
deno-typescript-project/
├── src/
│   ├── main.ts
│   ├── server/
│   │   ├── app.ts
│   │   └── router.ts
│   ├── middleware/
│   │   ├── cors.ts
│   │   ├── auth.ts
│   │   └── logger.ts
│   ├── controllers/
│   │   ├── user.ts
│   │   └── auth.ts
│   ├── services/
│   │   ├── database.ts
│   │   └── jwt.ts
│   ├── utils/
│   │   ├── validator.ts
│   │   └── response.ts
│   └── types/
│       ├── common.ts
│       └── http.ts
├── tests/
│   ├── unit/
│   └── integration/
├── static/
├── deno.json
├── import_map.json
└── README.md
```

### 配置文件

#### deno.json

```json
{
  "compilerOptions": {
    "allowJs": true,
    "lib": ["deno.window"],
    "strict": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  },
  "lint": {
    "files": {
      "include": ["src/"],
      "exclude": ["src/testdata/"]
    },
    "rules": {
      "tags": ["recommended"]
    }
  },
  "fmt": {
    "files": {
      "include": ["src/"],
      "exclude": ["src/testdata/"]
    },
    "options": {
      "useTabs": false,
      "lineWidth": 80,
      "indentWidth": 2,
      "singleQuote": true,
      "proseWrap": "preserve"
    }
  },
  "test": {
    "files": {
      "include": ["tests/"]
    }
  },
  "tasks": {
    "dev": "deno run --allow-net --allow-read --allow-env --watch src/main.ts",
    "start": "deno run --allow-net --allow-read --allow-env src/main.ts",
    "test": "deno test --allow-net --allow-read --allow-env",
    "fmt": "deno fmt",
    "lint": "deno lint",
    "check": "deno check src/main.ts"
  },
  "importMap": "import_map.json"
}
```

#### import_map.json

```json
{
  "imports": {
    "std/": "https://deno.land/std@0.208.0/",
    "oak/": "https://deno.land/x/oak@v12.6.1/",
    "djwt/": "https://deno.land/x/djwt@v3.0.1/",
    "bcrypt/": "https://deno.land/x/bcrypt@v0.4.1/",
    "sqlite/": "https://deno.land/x/sqlite@v3.8.0/",
    "zod/": "https://deno.land/x/zod@v3.22.4/"
  }
}
```

## 核心类型定义

### 通用类型

```typescript
// src/types/common.ts

/**
 * 通用API响应接口
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: number;
  requestId: string;
}

/**
 * 分页参数接口
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * 分页响应接口
 */
export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/**
 * 环境变量接口
 */
export interface Environment {
  PORT: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
  NODE_ENV: 'development' | 'production' | 'test';
}

/**
 * 用户接口
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

/**
 * JWT载荷接口
 */
export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}
```

### HTTP类型

```typescript
// src/types/http.ts
import { Context } from 'oak/';

/**
 * HTTP状态码枚举
 */
export enum StatusCode {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  INTERNAL_SERVER_ERROR = 500
}

/**
 * HTTP方法枚举
 */
export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
  OPTIONS = 'OPTIONS'
}

/**
 * 路由处理器类型
 */
export type RouteHandler = (ctx: Context) => Promise<void> | void;

/**
 * 中间件类型
 */
export type Middleware = (ctx: Context, next: () => Promise<unknown>) => Promise<unknown> | unknown;

/**
 * 路由配置接口
 */
export interface RouteConfig {
  method: HttpMethod;
  path: string;
  handler: RouteHandler;
  middleware?: Middleware[];
}
```

## HTTP服务器实现

### 基础应用框架

```typescript
// src/server/app.ts
import { Application, Router } from 'oak/';
import { oakCors } from 'https://deno.land/x/cors@v1.2.2/mod.ts';
import { RouteConfig, Middleware } from '../types/http.ts';
import { Logger } from '../utils/logger.ts';

/**
 * Deno应用程序类
 */
export class DenoApp {
  private app: Application;
  private router: Router;
  private logger: Logger;
  private middlewares: Middleware[] = [];

  constructor() {
    this.app = new Application();
    this.router = new Router();
    this.logger = new Logger('DenoApp');
    
    this.setupDefaultMiddleware();
  }

  /**
   * 设置默认中间件
   */
  private setupDefaultMiddleware(): void {
    // 错误处理中间件
    this.app.use(async (ctx, next) => {
      try {
        await next();
      } catch (error) {
        this.logger.error('Unhandled error', error);
        
        ctx.response.status = error.status || 500;
        ctx.response.body = {
          success: false,
          error: {
            code: error.code || 'INTERNAL_SERVER_ERROR',
            message: error.message || 'Internal server error'
          },
          timestamp: Date.now(),
          requestId: crypto.randomUUID()
        };
      }
    });

    // 请求日志中间件
    this.app.use(async (ctx, next) => {
      const start = Date.now();
      const requestId = crypto.randomUUID();
      
      ctx.state.requestId = requestId;
      
      this.logger.info(
        `${ctx.request.method} ${ctx.request.url.pathname}`,
        undefined,
        { requestId, userAgent: ctx.request.headers.get('user-agent') }
      );
      
      await next();
      
      const duration = Date.now() - start;
      this.logger.info(
        `${ctx.request.method} ${ctx.request.url.pathname} - ${ctx.response.status} (${duration}ms)`,
        undefined,
        { requestId, duration, status: ctx.response.status }
      );
    });

    // CORS中间件
    this.app.use(oakCors({
      origin: true,
      credentials: true
    }));
  }

  /**
   * 添加全局中间件
   */
  use(middleware: Middleware): void {
    this.middlewares.push(middleware);
    this.app.use(middleware);
  }

  /**
   * 注册GET路由
   */
  get(path: string, handler: RouteHandler, middleware: Middleware[] = []): void {
    this.router.get(path, ...middleware, handler);
  }

  /**
   * 注册POST路由
   */
  post(path: string, handler: RouteHandler, middleware: Middleware[] = []): void {
    this.router.post(path, ...middleware, handler);
  }

  /**
   * 注册PUT路由
   */
  put(path: string, handler: RouteHandler, middleware: Middleware[] = []): void {
    this.router.put(path, ...middleware, handler);
  }

  /**
   * 注册DELETE路由
   */
  delete(path: string, handler: RouteHandler, middleware: Middleware[] = []): void {
    this.router.delete(path, ...middleware, handler);
  }

  /**
   * 批量注册路由
   */
  registerRoutes(routes: RouteConfig[]): void {
    for (const route of routes) {
      const middleware = route.middleware || [];
      
      switch (route.method) {
        case 'GET':
          this.get(route.path, route.handler, middleware);
          break;
        case 'POST':
          this.post(route.path, route.handler, middleware);
          break;
        case 'PUT':
          this.put(route.path, route.handler, middleware);
          break;
        case 'DELETE':
          this.delete(route.path, route.handler, middleware);
          break;
        default:
          throw new Error(`Unsupported HTTP method: ${route.method}`);
      }
    }
  }

  /**
   * 启动服务器
   */
  async listen(port: number = 8000): Promise<void> {
    // 注册路由
    this.app.use(this.router.routes());
    this.app.use(this.router.allowedMethods());

    this.logger.info(`Server starting on port ${port}`);
    
    try {
      await this.app.listen({ port });
    } catch (error) {
      this.logger.error('Failed to start server', error);
      throw error;
    }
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

## 中间件实现

### CORS中间件

```typescript
// src/middleware/cors.ts
import { Context } from 'oak/';
import { Middleware } from '../types/http.ts';

/**
 * CORS配置接口
 */
export interface CorsOptions {
  origin?: string | string[] | boolean;
  methods?: string[];
  allowedHeaders?: string[];
  credentials?: boolean;
  maxAge?: number;
}

/**
 * CORS中间件
 */
export function cors(options: CorsOptions = {}): Middleware {
  const {
    origin = '*',
    methods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders = ['Content-Type', 'Authorization'],
    credentials = false,
    maxAge = 86400
  } = options;

  return async (ctx: Context, next) => {
    const requestOrigin = ctx.request.headers.get('origin');
    
    // 设置Access-Control-Allow-Origin
    if (origin === true) {
      ctx.response.headers.set('Access-Control-Allow-Origin', requestOrigin || '*');
    } else if (typeof origin === 'string') {
      ctx.response.headers.set('Access-Control-Allow-Origin', origin);
    } else if (Array.isArray(origin)) {
      if (requestOrigin && origin.includes(requestOrigin)) {
        ctx.response.headers.set('Access-Control-Allow-Origin', requestOrigin);
      }
    }

    // 设置其他CORS头
    ctx.response.headers.set('Access-Control-Allow-Methods', methods.join(', '));
    ctx.response.headers.set('Access-Control-Allow-Headers', allowedHeaders.join(', '));
    
    if (credentials) {
      ctx.response.headers.set('Access-Control-Allow-Credentials', 'true');
    }
    
    if (maxAge) {
      ctx.response.headers.set('Access-Control-Max-Age', maxAge.toString());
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

### JWT认证中间件

```typescript
// src/middleware/auth.ts
import { Context } from 'oak/';
import { verify } from 'djwt/';
import { Middleware } from '../types/http.ts';
import { JwtPayload } from '../types/common.ts';
import { ResponseBuilder } from '../utils/response.ts';

/**
 * JWT认证中间件
 */
export function jwtAuth(options: { secret?: string; optional?: boolean } = {}): Middleware {
  const { secret = Deno.env.get('JWT_SECRET') || 'default-secret', optional = false } = options;
  
  return async (ctx: Context, next) => {
    const authHeader = ctx.request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      if (optional) {
        await next();
        return;
      }
      
      ResponseBuilder.unauthorized(ctx, 'Missing authorization header');
      return;
    }

    const token = authHeader.slice(7);
    
    try {
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign', 'verify']
      );
      
      const payload = await verify(token, key) as JwtPayload;
      
      // 将用户信息添加到上下文
      ctx.state.user = payload;
      
      await next();
    } catch (error) {
      if (optional) {
        await next();
        return;
      }
      
      ResponseBuilder.unauthorized(ctx, 'Invalid token');
    }
  };
}

/**
 * 角色检查中间件
 */
export function requireRole(roles: string | string[]): Middleware {
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  
  return async (ctx: Context, next) => {
    const user = ctx.state.user as JwtPayload;
    
    if (!user) {
      ResponseBuilder.unauthorized(ctx, 'Authentication required');
      return;
    }
    
    if (!allowedRoles.includes(user.role)) {
      ResponseBuilder.forbidden(ctx, 'Insufficient permissions');
      return;
    }
    
    await next();
  };
}
```

### 速率限制中间件

```typescript
// src/middleware/rate-limit.ts
import { Context } from 'oak/';
import { Middleware } from '../types/http.ts';
import { ResponseBuilder } from '../utils/response.ts';

/**
 * 速率限制配置接口
 */
export interface RateLimitOptions {
  windowMs: number; // 时间窗口（毫秒）
  maxRequests: number; // 最大请求数
  keyGenerator?: (ctx: Context) => string; // 键生成器
  skipSuccessfulRequests?: boolean; // 跳过成功请求
  skipFailedRequests?: boolean; // 跳过失败请求
}

/**
 * 速率限制存储
 */
class RateLimitStore {
  private store = new Map<string, { count: number; resetTime: number }>();

  /**
   * 获取请求计数
   */
  get(key: string): { count: number; resetTime: number } | undefined {
    const record = this.store.get(key);
    
    if (record && Date.now() > record.resetTime) {
      this.store.delete(key);
      return undefined;
    }
    
    return record;
  }

  /**
   * 增加请求计数
   */
  increment(key: string, windowMs: number): { count: number; resetTime: number } {
    const now = Date.now();
    const existing = this.get(key);
    
    if (existing) {
      existing.count++;
      this.store.set(key, existing);
      return existing;
    } else {
      const record = { count: 1, resetTime: now + windowMs };
      this.store.set(key, record);
      return record;
    }
  }

  /**
   * 清理过期记录
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.store.entries()) {
      if (now > record.resetTime) {
        this.store.delete(key);
      }
    }
  }
}

// 全局存储实例
const globalStore = new RateLimitStore();

// 定期清理过期记录
setInterval(() => {
  globalStore.cleanup();
}, 60000); // 每分钟清理一次

/**
 * 速率限制中间件
 */
export function rateLimit(options: RateLimitOptions): Middleware {
  const {
    windowMs,
    maxRequests,
    keyGenerator = (ctx) => ctx.request.ip || 'unknown',
    skipSuccessfulRequests = false,
    skipFailedRequests = false
  } = options;

  return async (ctx: Context, next) => {
    const key = keyGenerator(ctx);
    const record = globalStore.increment(key, windowMs);
    
    // 设置速率限制头
    ctx.response.headers.set('X-RateLimit-Limit', maxRequests.toString());
    ctx.response.headers.set('X-RateLimit-Remaining', Math.max(0, maxRequests - record.count).toString());
    ctx.response.headers.set('X-RateLimit-Reset', new Date(record.resetTime).toISOString());
    
    if (record.count > maxRequests) {
      ResponseBuilder.error(
        ctx,
        'Too many requests',
        'RATE_LIMIT_EXCEEDED',
        429,
        {
          retryAfter: Math.ceil((record.resetTime - Date.now()) / 1000)
        }
      );
      return;
    }
    
    await next();
    
    // 根据配置决定是否计入请求
    const shouldSkip = (
      (skipSuccessfulRequests && ctx.response.status < 400) ||
      (skipFailedRequests && ctx.response.status >= 400)
    );
    
    if (shouldSkip) {
      // 减少计数
      const currentRecord = globalStore.get(key);
      if (currentRecord) {
        currentRecord.count = Math.max(0, currentRecord.count - 1);
      }
    }
  };
}
```

## 服务层实现

### JWT服务

```typescript
// src/services/jwt.ts
import { create, verify, getNumericDate } from 'djwt/';
import { JwtPayload } from '../types/common.ts';

/**
 * JWT服务类
 */
export class JwtService {
  private static secret: string;
  private static key: CryptoKey;

  /**
   * 初始化JWT服务
   */
  static async initialize(secret: string): Promise<void> {
    this.secret = secret;
    this.key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign', 'verify']
    );
  }

  /**
   * 生成JWT令牌
   */
  static async sign(payload: Omit<JwtPayload, 'iat' | 'exp'>, expiresIn: number = 3600): Promise<string> {
    if (!this.key) {
      throw new Error('JWT service not initialized');
    }

    const now = Math.floor(Date.now() / 1000);
    const fullPayload: JwtPayload = {
      ...payload,
      iat: now,
      exp: now + expiresIn
    };

    return await create({ alg: 'HS256', typ: 'JWT' }, fullPayload, this.key);
  }

  /**
   * 验证JWT令牌
   */
  static async verify(token: string): Promise<JwtPayload> {
    if (!this.key) {
      throw new Error('JWT service not initialized');
    }

    try {
      const payload = await verify(token, this.key) as JwtPayload;
      
      // 检查过期时间
      if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
        throw new Error('Token expired');
      }
      
      return payload;
    } catch (error) {
      throw new Error(`Invalid token: ${error.message}`);
    }
  }

  /**
   * 刷新JWT令牌
   */
  static async refresh(token: string, expiresIn: number = 3600): Promise<string> {
    const payload = await this.verify(token);
    
    // 移除时间戳字段
    const { iat, exp, ...refreshPayload } = payload;
    
    return await this.sign(refreshPayload, expiresIn);
  }

  /**
   * 解码JWT令牌（不验证）
   */
  static decode(token: string): JwtPayload {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid token format');
      }
      
      const payload = JSON.parse(atob(parts[1]));
      return payload as JwtPayload;
    } catch (error) {
      throw new Error(`Failed to decode token: ${error.message}`);
    }
  }
}
```

### 数据库服务

```typescript
// src/services/database.ts
import { DB } from 'sqlite/';
import { Logger } from '../utils/logger.ts';

/**
 * 数据库配置接口
 */
export interface DatabaseConfig {
  path: string;
  memory?: boolean;
}

/**
 * 数据库服务类
 */
export class DatabaseService {
  private static instance: DatabaseService;
  private db: DB;
  private logger: Logger;

  private constructor(config: DatabaseConfig) {
    this.logger = new Logger('DatabaseService');
    
    if (config.memory) {
      this.db = new DB();
    } else {
      this.db = new DB(config.path);
    }
    
    this.initialize();
  }

  /**
   * 获取数据库服务实例
   */
  static getInstance(config?: DatabaseConfig): DatabaseService {
    if (!this.instance) {
      if (!config) {
        throw new Error('Database config required for first initialization');
      }
      this.instance = new DatabaseService(config);
    }
    return this.instance;
  }

  /**
   * 初始化数据库
   */
  private initialize(): void {
    try {
      // 创建用户表
      this.db.execute(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          name TEXT NOT NULL,
          role TEXT DEFAULT 'user',
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        )
      `);

      // 创建会话表
      this.db.execute(`
        CREATE TABLE IF NOT EXISTS sessions (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          expires_at INTEGER NOT NULL,
          created_at INTEGER NOT NULL,
          FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
        )
      `);

      // 创建索引
      this.db.execute('CREATE INDEX IF NOT EXISTS idx_users_email ON users (email)');
      this.db.execute('CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id)');
      this.db.execute('CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at)');

      this.logger.info('Database initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize database', error);
      throw error;
    }
  }

  /**
   * 执行查询
   */
  query<T = any>(sql: string, params: any[] = []): T[] {
    try {
      const result = this.db.query(sql, params);
      return result.map(row => {
        const obj: any = {};
        result.columns.forEach((column, index) => {
          obj[column.name] = row[index];
        });
        return obj as T;
      });
    } catch (error) {
      this.logger.error('Query failed', error, { sql, params });
      throw error;
    }
  }

  /**
   * 执行查询并返回单个结果
   */
  queryOne<T = any>(sql: string, params: any[] = []): T | undefined {
    const results = this.query<T>(sql, params);
    return results[0];
  }

  /**
   * 执行更新/插入/删除
   */
  execute(sql: string, params: any[] = []): number {
    try {
      const result = this.db.query(sql, params);
      return this.db.changes;
    } catch (error) {
      this.logger.error('Execute failed', error, { sql, params });
      throw error;
    }
  }

  /**
   * 开始事务
   */
  beginTransaction(): void {
    this.db.execute('BEGIN TRANSACTION');
  }

  /**
   * 提交事务
   */
  commit(): void {
    this.db.execute('COMMIT');
  }

  /**
   * 回滚事务
   */
  rollback(): void {
    this.db.execute('ROLLBACK');
  }

  /**
   * 执行事务
   */
  async transaction<T>(callback: () => Promise<T> | T): Promise<T> {
    this.beginTransaction();
    
    try {
      const result = await callback();
      this.commit();
      return result;
    } catch (error) {
      this.rollback();
      throw error;
    }
  }

  /**
   * 关闭数据库连接
   */
  close(): void {
    this.db.close();
    this.logger.info('Database connection closed');
  }

  /**
   * 获取数据库实例
   */
  getDb(): DB {
    return this.db;
  }
}
```

## 工具类实现

### 响应构建器

```typescript
// src/utils/response.ts
import { Context } from 'oak/';
import { ApiResponse, PaginatedResponse } from '../types/common.ts';
import { StatusCode } from '../types/http.ts';

/**
 * 响应构建器
 */
export class ResponseBuilder {
  /**
   * 创建成功响应
   */
  static success<T>(
    ctx: Context,
    data: T,
    status: StatusCode = StatusCode.OK
  ): void {
    const response: ApiResponse<T> = {
      success: true,
      data,
      timestamp: Date.now(),
      requestId: ctx.state.requestId || crypto.randomUUID()
    };

    ctx.response.status = status;
    ctx.response.body = response;
  }

  /**
   * 创建错误响应
   */
  static error(
    ctx: Context,
    message: string,
    code: string = 'UNKNOWN_ERROR',
    status: StatusCode = StatusCode.BAD_REQUEST,
    details?: any
  ): void {
    const response: ApiResponse = {
      success: false,
      error: {
        code,
        message,
        details
      },
      timestamp: Date.now(),
      requestId: ctx.state.requestId || crypto.randomUUID()
    };

    ctx.response.status = status;
    ctx.response.body = response;
  }

  /**
   * 创建验证错误响应
   */
  static validationError(
    ctx: Context,
    errors: Record<string, string[]>
  ): void {
    this.error(
      ctx,
      'Validation failed',
      'VALIDATION_ERROR',
      StatusCode.UNPROCESSABLE_ENTITY,
      errors
    );
  }

  /**
   * 创建未找到响应
   */
  static notFound(
    ctx: Context,
    message: string = 'Resource not found'
  ): void {
    this.error(ctx, message, 'NOT_FOUND', StatusCode.NOT_FOUND);
  }

  /**
   * 创建未授权响应
   */
  static unauthorized(
    ctx: Context,
    message: string = 'Unauthorized'
  ): void {
    this.error(ctx, message, 'UNAUTHORIZED', StatusCode.UNAUTHORIZED);
  }

  /**
   * 创建禁止访问响应
   */
  static forbidden(
    ctx: Context,
    message: string = 'Forbidden'
  ): void {
    this.error(ctx, message, 'FORBIDDEN', StatusCode.FORBIDDEN);
  }

  /**
   * 创建内部服务器错误响应
   */
  static internalServerError(
    ctx: Context,
    message: string = 'Internal server error'
  ): void {
    this.error(
      ctx,
      message,
      'INTERNAL_SERVER_ERROR',
      StatusCode.INTERNAL_SERVER_ERROR
    );
  }

  /**
   * 创建分页响应
   */
  static paginated<T>(
    ctx: Context,
    items: T[],
    page: number,
    limit: number,
    total: number
  ): void {
    const totalPages = Math.ceil(total / limit);
    
    const data: PaginatedResponse<T> = {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    };

    this.success(ctx, data);
  }

  /**
   * 创建文件响应
   */
  static file(
    ctx: Context,
    content: Uint8Array | string,
    filename: string,
    contentType?: string
  ): void {
    ctx.response.headers.set(
      'Content-Disposition',
      `attachment; filename="${filename}"`
    );
    
    if (contentType) {
      ctx.response.headers.set('Content-Type', contentType);
    }
    
    ctx.response.body = content;
  }

  /**
   * 创建重定向响应
   */
  static redirect(
    ctx: Context,
    url: string,
    permanent: boolean = false
  ): void {
    ctx.response.status = permanent 
      ? StatusCode.MOVED_PERMANENTLY 
      : StatusCode.FOUND;
    ctx.response.headers.set('Location', url);
  }
}
```

### 日志工具

```typescript
// src/utils/logger.ts
import { getColorEnabled } from 'std/fmt/colors.ts';
import { blue, green, yellow, red, gray } from 'std/fmt/colors.ts';

/**
 * 日志级别枚举
 */
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3
}

/**
 * 日志上下文接口
 */
export interface LogContext {
  requestId?: string;
  userId?: string;
  [key: string]: any;
}

/**
 * 日志记录器
 */
export class Logger {
  private context: string;
  private level: LogLevel;
  private structured: boolean;
  private colorEnabled: boolean;

  constructor(
    context: string,
    level: LogLevel = LogLevel.INFO,
    structured: boolean = true
  ) {
    this.context = context;
    this.level = level;
    this.structured = structured;
    this.colorEnabled = getColorEnabled();
  }

  /**
   * 设置日志级别
   */
  setLevel(level: LogLevel): void {
    this.level = level;
  }

  /**
   * 设置结构化日志
   */
  setStructured(structured: boolean): void {
    this.structured = structured;
  }

  /**
   * 调试日志
   */
  debug(message: string, error?: Error, context?: LogContext): void {
    if (this.level <= LogLevel.DEBUG) {
      this.log(LogLevel.DEBUG, message, error, context);
    }
  }

  /**
   * 信息日志
   */
  info(message: string, error?: Error, context?: LogContext): void {
    if (this.level <= LogLevel.INFO) {
      this.log(LogLevel.INFO, message, error, context);
    }
  }

  /**
   * 警告日志
   */
  warn(message: string, error?: Error, context?: LogContext): void {
    if (this.level <= LogLevel.WARN) {
      this.log(LogLevel.WARN, message, error, context);
    }
  }

  /**
   * 错误日志
   */
  error(message: string, error?: Error, context?: LogContext): void {
    if (this.level <= LogLevel.ERROR) {
      this.log(LogLevel.ERROR, message, error, context);
    }
  }

  /**
   * 记录日志
   */
  private log(
    level: LogLevel,
    message: string,
    error?: Error,
    context?: LogContext
  ): void {
    const timestamp = new Date().toISOString();
    const levelName = LogLevel[level];

    if (this.structured) {
      const logEntry = {
        timestamp,
        level: levelName,
        context: this.context,
        message,
        ...(error && {
          error: {
            name: error.name,
            message: error.message,
            stack: error.stack
          }
        }),
        ...(context && { context })
      };

      console.log(JSON.stringify(logEntry));
    } else {
      const coloredLevel = this.colorEnabled ? this.colorizeLevel(levelName) : levelName;
      const coloredContext = this.colorEnabled ? gray(`[${this.context}]`) : `[${this.context}]`;
      const prefix = `${timestamp} ${coloredLevel} ${coloredContext}`;
      
      console.log(`${prefix} ${message}`);
      
      if (error) {
        console.error(error);
      }
      
      if (context) {
        console.log('Context:', context);
      }
    }
  }

  /**
   * 为日志级别添加颜色
   */
  private colorizeLevel(level: string): string {
    switch (level) {
      case 'DEBUG':
        return blue(level);
      case 'INFO':
        return green(level);
      case 'WARN':
        return yellow(level);
      case 'ERROR':
        return red(level);
      default:
        return level;
    }
  }

  /**
   * 创建子日志记录器
   */
  child(context: string): Logger {
    return new Logger(
      `${this.context}:${context}`,
      this.level,
      this.structured
    );
  }
}
```

### 验证工具

```typescript
// src/utils/validator.ts
import { z } from 'zod/';

/**
 * 验证结果接口
 */
export interface ValidationResult {
  success: boolean;
  data?: any;
  errors?: Record<string, string[]>;
}

/**
 * 验证器类
 */
export class Validator {
  /**
   * 使用Zod模式验证数据
   */
  static validate<T>(schema: z.ZodSchema<T>, data: unknown): ValidationResult {
    try {
      const result = schema.parse(data);
      return {
        success: true,
        data: result
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors: Record<string, string[]> = {};
        
        for (const issue of error.issues) {
          const path = issue.path.join('.');
          if (!errors[path]) {
            errors[path] = [];
          }
          errors[path].push(issue.message);
        }
        
        return {
          success: false,
          errors
        };
      }
      
      throw error;
    }
  }

  /**
   * 安全解析（不抛出异常）
   */
  static safeParse<T>(schema: z.ZodSchema<T>, data: unknown): ValidationResult {
    const result = schema.safeParse(data);
    
    if (result.success) {
      return {
        success: true,
        data: result.data
      };
    } else {
      const errors: Record<string, string[]> = {};
      
      for (const issue of result.error.issues) {
        const path = issue.path.join('.');
        if (!errors[path]) {
          errors[path] = [];
        }
        errors[path].push(issue.message);
      }
      
      return {
        success: false,
        errors
      };
    }
  }
}

/**
 * 常用验证模式
 */
export const ValidationSchemas = {
  /**
   * 用户注册模式
   */
  userRegister: z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be at most 50 characters')
  }),

  /**
   * 用户登录模式
   */
  userLogin: z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(1, 'Password is required')
  }),

  /**
   * 用户更新模式
   */
  userUpdate: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be at most 50 characters').optional(),
    role: z.enum(['user', 'admin'], { errorMap: () => ({ message: 'Role must be user or admin' }) }).optional()
  }),

  /**
   * 分页参数模式
   */
  pagination: z.object({
    page: z.number().int().min(1, 'Page must be at least 1').default(1),
    limit: z.number().int().min(1, 'Limit must be at least 1').max(100, 'Limit must be at most 100').default(10),
    sortBy: z.string().optional(),
    sortOrder: z.enum(['asc', 'desc']).default('desc')
  })
};
```

## 控制器实现

### 用户控制器

```typescript
// src/controllers/user.ts
import { Context } from 'oak/';
import { hash, compare } from 'bcrypt/';
import { DatabaseService } from '../services/database.ts';
import { JwtService } from '../services/jwt.ts';
import { ResponseBuilder } from '../utils/response.ts';
import { Validator, ValidationSchemas } from '../utils/validator.ts';
import { User, PaginationParams } from '../types/common.ts';
import { Logger } from '../utils/logger.ts';

/**
 * 用户控制器
 */
export class UserController {
  private static db = DatabaseService.getInstance();
  private static logger = new Logger('UserController');

  /**
   * 用户注册
   */
  static async register(ctx: Context): Promise<void> {
    try {
      const body = await ctx.request.body({ type: 'json' }).value;
      
      // 验证输入数据
      const validation = Validator.validate(ValidationSchemas.userRegister, body);
      if (!validation.success) {
        ResponseBuilder.validationError(ctx, validation.errors!);
        return;
      }

      const { email, password, name } = validation.data;

      // 检查用户是否已存在
      const existingUser = this.db.queryOne<User>(
        'SELECT id FROM users WHERE email = ?',
        [email]
      );

      if (existingUser) {
        ResponseBuilder.error(ctx, 'User already exists', 'USER_EXISTS', 409);
        return;
      }

      // 哈希密码
      const passwordHash = await hash(password);
      const userId = crypto.randomUUID();
      const now = Date.now();

      // 创建用户
      this.db.execute(
        `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, email, passwordHash, name, 'user', now, now]
      );

      // 生成JWT令牌
      const token = await JwtService.sign({
        userId,
        email,
        role: 'user'
      });

      this.logger.info(`User registered: ${email}`, undefined, { userId });

      ResponseBuilder.success(ctx, {
        user: {
          id: userId,
          email,
          name,
          role: 'user',
          createdAt: new Date(now),
          updatedAt: new Date(now)
        },
        token
      }, 201);
    } catch (error) {
      this.logger.error('Registration failed', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 用户登录
   */
  static async login(ctx: Context): Promise<void> {
    try {
      const body = await ctx.request.body({ type: 'json' }).value;
      
      // 验证输入数据
      const validation = Validator.validate(ValidationSchemas.userLogin, body);
      if (!validation.success) {
        ResponseBuilder.validationError(ctx, validation.errors!);
        return;
      }

      const { email, password } = validation.data;

      // 查找用户
      const user = this.db.queryOne<User & { password_hash: string }>(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );

      if (!user) {
        ResponseBuilder.unauthorized(ctx, 'Invalid credentials');
        return;
      }

      // 验证密码
      const isValidPassword = await compare(password, user.password_hash);
      if (!isValidPassword) {
        ResponseBuilder.unauthorized(ctx, 'Invalid credentials');
        return;
      }

      // 生成JWT令牌
      const token = await JwtService.sign({
        userId: user.id,
        email: user.email,
        role: user.role
      });

      this.logger.info(`User logged in: ${email}`, undefined, { userId: user.id });

      ResponseBuilder.success(ctx, {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          createdAt: new Date(user.created_at),
          updatedAt: new Date(user.updated_at)
        },
        token
      });
    } catch (error) {
      this.logger.error('Login failed', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 获取用户列表
   */
  static async getUsers(ctx: Context): Promise<void> {
    try {
      const query = ctx.request.url.searchParams;
      const paginationData = {
        page: parseInt(query.get('page') || '1'),
        limit: parseInt(query.get('limit') || '10'),
        sortBy: query.get('sortBy') || 'created_at',
        sortOrder: (query.get('sortOrder') || 'desc') as 'asc' | 'desc'
      };

      // 验证分页参数
      const validation = Validator.validate(ValidationSchemas.pagination, paginationData);
      if (!validation.success) {
        ResponseBuilder.validationError(ctx, validation.errors!);
        return;
      }

      const { page, limit, sortBy, sortOrder } = validation.data;
      const offset = (page - 1) * limit;

      // 获取总数
      const totalResult = this.db.queryOne<{ count: number }>(
        'SELECT COUNT(*) as count FROM users'
      );
      const total = totalResult?.count || 0;

      // 获取用户列表
      const users = this.db.query<User>(
        `SELECT id, email, name, role, created_at, updated_at 
         FROM users 
         ORDER BY ${sortBy} ${sortOrder.toUpperCase()} 
         LIMIT ? OFFSET ?`,
        [limit, offset]
      ).map(user => ({
        ...user,
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at)
      }));

      ResponseBuilder.paginated(ctx, users, page, limit, total);
    } catch (error) {
      this.logger.error('Failed to get users', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 获取当前用户信息
   */
  static async getProfile(ctx: Context): Promise<void> {
    try {
      const { userId } = ctx.state.user;

      const user = this.db.queryOne<User>(
        'SELECT id, email, name, role, created_at, updated_at FROM users WHERE id = ?',
        [userId]
      );

      if (!user) {
        ResponseBuilder.notFound(ctx, 'User not found');
        return;
      }

      ResponseBuilder.success(ctx, {
        ...user,
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at)
      });
    } catch (error) {
      this.logger.error('Failed to get profile', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 更新用户信息
   */
  static async updateProfile(ctx: Context): Promise<void> {
    try {
      const { userId } = ctx.state.user;
      const body = await ctx.request.body({ type: 'json' }).value;

      // 验证输入数据
      const validation = Validator.validate(ValidationSchemas.userUpdate, body);
      if (!validation.success) {
        ResponseBuilder.validationError(ctx, validation.errors!);
        return;
      }

      const updateData = validation.data;
      const updateFields: string[] = [];
      const updateValues: any[] = [];

      // 构建更新字段
      if (updateData.name !== undefined) {
        updateFields.push('name = ?');
        updateValues.push(updateData.name);
      }

      if (updateData.role !== undefined) {
        updateFields.push('role = ?');
        updateValues.push(updateData.role);
      }

      if (updateFields.length === 0) {
        ResponseBuilder.error(ctx, 'No fields to update', 'NO_UPDATE_FIELDS');
        return;
      }

      updateFields.push('updated_at = ?');
      updateValues.push(Date.now());
      updateValues.push(userId);

      // 执行更新
      const changes = this.db.execute(
        `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
        updateValues
      );

      if (changes === 0) {
        ResponseBuilder.notFound(ctx, 'User not found');
        return;
      }

      // 获取更新后的用户信息
      const updatedUser = this.db.queryOne<User>(
        'SELECT id, email, name, role, created_at, updated_at FROM users WHERE id = ?',
        [userId]
      );

      this.logger.info(`User updated: ${userId}`, undefined, { userId, updateData });

      ResponseBuilder.success(ctx, {
        ...updatedUser!,
        createdAt: new Date(updatedUser!.created_at),
        updatedAt: new Date(updatedUser!.updated_at)
      });
    } catch (error) {
      this.logger.error('Failed to update profile', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 删除用户
   */
  static async deleteUser(ctx: Context): Promise<void> {
    try {
      const userId = ctx.params.id;
      const currentUser = ctx.state.user;

      // 检查权限（只有管理员可以删除其他用户，用户可以删除自己）
      if (currentUser.role !== 'admin' && currentUser.userId !== userId) {
        ResponseBuilder.forbidden(ctx, 'Insufficient permissions');
        return;
      }

      // 执行删除
      const changes = this.db.execute(
        'DELETE FROM users WHERE id = ?',
        [userId]
      );

      if (changes === 0) {
        ResponseBuilder.notFound(ctx, 'User not found');
        return;
      }

      this.logger.info(`User deleted: ${userId}`, undefined, { 
        deletedBy: currentUser.userId,
        targetUser: userId 
      });

      ResponseBuilder.success(ctx, { message: 'User deleted successfully' }, 204);
    } catch (error) {
      this.logger.error('Failed to delete user', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }
}
```

### 认证控制器

```typescript
// src/controllers/auth.ts
import { Context } from 'oak/';
import { JwtService } from '../services/jwt.ts';
import { DatabaseService } from '../services/database.ts';
import { ResponseBuilder } from '../utils/response.ts';
import { Logger } from '../utils/logger.ts';

/**
 * 认证控制器
 */
export class AuthController {
  private static db = DatabaseService.getInstance();
  private static logger = new Logger('AuthController');

  /**
   * 刷新令牌
   */
  static async refreshToken(ctx: Context): Promise<void> {
    try {
      const authHeader = ctx.request.headers.get('Authorization');
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        ResponseBuilder.unauthorized(ctx, 'Missing authorization header');
        return;
      }

      const token = authHeader.slice(7);
      
      try {
        // 验证当前令牌
        const payload = await JwtService.verify(token);
        
        // 检查用户是否仍然存在
        const user = this.db.queryOne(
          'SELECT id, email, role FROM users WHERE id = ?',
          [payload.userId]
        );

        if (!user) {
          ResponseBuilder.unauthorized(ctx, 'User not found');
          return;
        }

        // 生成新令牌
        const newToken = await JwtService.sign({
          userId: user.id,
          email: user.email,
          role: user.role
        });

        this.logger.info(`Token refreshed for user: ${user.email}`, undefined, { 
          userId: user.id 
        });

        ResponseBuilder.success(ctx, { token: newToken });
      } catch (error) {
        ResponseBuilder.unauthorized(ctx, 'Invalid token');
      }
    } catch (error) {
      this.logger.error('Token refresh failed', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 用户登出
   */
  static async logout(ctx: Context): Promise<void> {
    try {
      const { userId } = ctx.state.user;

      // 在实际应用中，这里可以将令牌加入黑名单
      // 或者删除相关的会话记录
      
      this.logger.info(`User logged out`, undefined, { userId });
      
      ResponseBuilder.success(ctx, { message: 'Logged out successfully' });
    } catch (error) {
      this.logger.error('Logout failed', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }

  /**
   * 验证令牌
   */
  static async verifyToken(ctx: Context): Promise<void> {
    try {
      const { userId, email, role } = ctx.state.user;
      
      // 检查用户是否仍然存在
      const user = this.db.queryOne(
        'SELECT id, email, name, role, created_at, updated_at FROM users WHERE id = ?',
        [userId]
      );

      if (!user) {
        ResponseBuilder.unauthorized(ctx, 'User not found');
        return;
      }

      ResponseBuilder.success(ctx, {
        valid: true,
        user: {
          ...user,
          createdAt: new Date(user.created_at),
          updatedAt: new Date(user.updated_at)
        }
      });
    } catch (error) {
      this.logger.error('Token verification failed', error);
      ResponseBuilder.internalServerError(ctx);
    }
  }
}
```

## 应用入口

### 主应用

```typescript
// src/main.ts
import { DenoApp } from './server/app.ts';
import { UserController } from './controllers/user.ts';
import { AuthController } from './controllers/auth.ts';
import { DatabaseService } from './services/database.ts';
import { JwtService } from './services/jwt.ts';
import { jwtAuth, requireRole } from './middleware/auth.ts';
import { rateLimit } from './middleware/rate-limit.ts';
import { Logger } from './utils/logger.ts';
import { Environment } from './types/common.ts';

/**
 * 应用程序类
 */
class Application {
  private app: DenoApp;
  private logger: Logger;
  private config: Environment;

  constructor() {
    this.logger = new Logger('Application');
    this.config = this.loadConfig();
    this.app = new DenoApp();
  }

  /**
   * 加载配置
   */
  private loadConfig(): Environment {
    return {
      PORT: Deno.env.get('PORT') || '8000',
      DATABASE_URL: Deno.env.get('DATABASE_URL') || './database.db',
      JWT_SECRET: Deno.env.get('JWT_SECRET') || 'your-secret-key',
      LOG_LEVEL: (Deno.env.get('LOG_LEVEL') as any) || 'info',
      NODE_ENV: (Deno.env.get('NODE_ENV') as any) || 'development'
    };
  }

  /**
   * 初始化服务
   */
  private async initializeServices(): Promise<void> {
    try {
      // 初始化数据库
      DatabaseService.getInstance({
        path: this.config.DATABASE_URL,
        memory: this.config.DATABASE_URL === ':memory:'
      });

      // 初始化JWT服务
      await JwtService.initialize(this.config.JWT_SECRET);

      this.logger.info('Services initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize services', error);
      throw error;
    }
  }

  /**
   * 配置中间件
   */
  private setupMiddleware(): void {
    // 全局速率限制
    this.app.use(rateLimit({
      windowMs: 15 * 60 * 1000, // 15分钟
      maxRequests: 100 // 每个IP最多100个请求
    }));
  }

  /**
   * 配置路由
   */
  private setupRoutes(): void {
    // 健康检查
    this.app.get('/health', (ctx) => {
      ctx.response.body = {
        status: 'ok',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      };
    });

    // 认证路由
    this.app.post('/api/auth/register', UserController.register);
    this.app.post('/api/auth/login', UserController.login);
    this.app.post('/api/auth/refresh', AuthController.refreshToken);
    this.app.post('/api/auth/logout', AuthController.logout, [jwtAuth()]);
    this.app.get('/api/auth/verify', AuthController.verifyToken, [jwtAuth()]);

    // 用户路由
    this.app.get('/api/users', UserController.getUsers, [
      jwtAuth(),
      requireRole('admin')
    ]);
    this.app.get('/api/users/profile', UserController.getProfile, [jwtAuth()]);
    this.app.put('/api/users/profile', UserController.updateProfile, [jwtAuth()]);
    this.app.delete('/api/users/:id', UserController.deleteUser, [jwtAuth()]);

    // API文档路由
    this.app.get('/api/docs', (ctx) => {
      ctx.response.body = {
        name: 'Deno TypeScript API',
        version: '1.0.0',
        endpoints: {
          auth: {
            'POST /api/auth/register': 'User registration',
            'POST /api/auth/login': 'User login',
            'POST /api/auth/refresh': 'Refresh JWT token',
            'POST /api/auth/logout': 'User logout',
            'GET /api/auth/verify': 'Verify JWT token'
          },
          users: {
            'GET /api/users': 'Get users list (admin only)',
            'GET /api/users/profile': 'Get current user profile',
            'PUT /api/users/profile': 'Update current user profile',
            'DELETE /api/users/:id': 'Delete user'
          }
        }
      };
    });
  }

  /**
   * 启动应用
   */
  async start(): Promise<void> {
    try {
      await this.initializeServices();
      this.setupMiddleware();
      this.setupRoutes();

      const port = parseInt(this.config.PORT);
      
      this.logger.info(`Starting application in ${this.config.NODE_ENV} mode`);
      await this.app.listen(port);
    } catch (error) {
      this.logger.error('Failed to start application', error);
      Deno.exit(1);
    }
  }

  /**
   * 优雅关闭
   */
  async shutdown(): Promise<void> {
    this.logger.info('Shutting down application...');
    
    try {
      // 关闭数据库连接
      DatabaseService.getInstance().close();
      
      this.logger.info('Application shutdown complete');
    } catch (error) {
      this.logger.error('Error during shutdown', error);
    }
  }
}

// 启动应用
if (import.meta.main) {
  const app = new Application();
  
  // 处理优雅关闭
  const handleShutdown = async () => {
    await app.shutdown();
    Deno.exit(0);
  };
  
  // 监听关闭信号
  Deno.addSignalListener('SIGINT', handleShutdown);
  Deno.addSignalListener('SIGTERM', handleShutdown);
  
  // 启动应用
  await app.start();
}
```

## 测试实现

### 单元测试

```typescript
// tests/unit/validator.test.ts
import { assertEquals, assertExists } from 'std/testing/asserts.ts';
import { Validator, ValidationSchemas } from '../../src/utils/validator.ts';

Deno.test('Validator - 用户注册验证', async (t) => {
  await t.step('有效数据应该通过验证', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User'
    };

    const result = Validator.validate(ValidationSchemas.userRegister, validData);
    
    assertEquals(result.success, true);
    assertEquals(result.data, validData);
  });

  await t.step('无效邮箱应该失败', () => {
    const invalidData = {
      email: 'invalid-email',
      password: 'password123',
      name: 'Test User'
    };

    const result = Validator.validate(ValidationSchemas.userRegister, invalidData);
    
    assertEquals(result.success, false);
    assertExists(result.errors?.email);
  });

  await t.step('短密码应该失败', () => {
    const invalidData = {
      email: 'test@example.com',
      password: '123',
      name: 'Test User'
    };

    const result = Validator.validate(ValidationSchemas.userRegister, invalidData);
    
    assertEquals(result.success, false);
    assertExists(result.errors?.password);
  });
});

Deno.test('Validator - 分页参数验证', async (t) => {
  await t.step('默认值应该正确设置', () => {
    const result = Validator.validate(ValidationSchemas.pagination, {});
    
    assertEquals(result.success, true);
    assertEquals(result.data?.page, 1);
    assertEquals(result.data?.limit, 10);
    assertEquals(result.data?.sortOrder, 'desc');
  });

  await t.step('无效页码应该失败', () => {
    const result = Validator.validate(ValidationSchemas.pagination, { page: 0 });
    
    assertEquals(result.success, false);
    assertExists(result.errors?.page);
  });
});
```

### 集成测试

```typescript
// tests/integration/auth.test.ts
import { assertEquals, assertExists } from 'std/testing/asserts.ts';
import { DenoApp } from '../../src/server/app.ts';
import { DatabaseService } from '../../src/services/database.ts';
import { JwtService } from '../../src/services/jwt.ts';
import { UserController } from '../../src/controllers/user.ts';
import { AuthController } from '../../src/controllers/auth.ts';
import { jwtAuth } from '../../src/middleware/auth.ts';

// 测试应用设置
let app: DenoApp;
let testServer: Deno.HttpServer;
let baseUrl: string;

Deno.test('认证集成测试', async (t) => {
  // 设置测试环境
  await t.step('设置测试环境', async () => {
    // 初始化内存数据库
    DatabaseService.getInstance({ path: ':memory:', memory: true });
    
    // 初始化JWT服务
    await JwtService.initialize('test-secret');
    
    // 创建测试应用
    app = new DenoApp();
    
    // 配置路由
    app.post('/api/auth/register', UserController.register);
    app.post('/api/auth/login', UserController.login);
    app.post('/api/auth/refresh', AuthController.refreshToken);
    app.get('/api/users/profile', UserController.getProfile, [jwtAuth()]);
    
    // 启动测试服务器
    const controller = new AbortController();
    testServer = Deno.serve(
      { port: 0, signal: controller.signal },
      app.getApp().fetch
    );
    
    // 等待服务器启动
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const addr = testServer.addr as Deno.NetAddr;
    baseUrl = `http://localhost:${addr.port}`;
  });

  await t.step('用户注册', async () => {
    const response = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      })
    });

    assertEquals(response.status, 201);
    
    const data = await response.json();
    assertEquals(data.success, true);
    assertExists(data.data.user);
    assertExists(data.data.token);
  });

  await t.step('用户登录', async () => {
    const response = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });

    assertEquals(response.status, 200);
    
    const data = await response.json();
    assertEquals(data.success, true);
    assertExists(data.data.token);
  });

  await t.step('获取用户资料', async () => {
    // 先登录获取令牌
    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });
    
    const loginData = await loginResponse.json();
    const token = loginData.data.token;
    
    // 使用令牌获取用户资料
    const profileResponse = await fetch(`${baseUrl}/api/users/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    assertEquals(profileResponse.status, 200);
    
    const profileData = await profileResponse.json();
    assertEquals(profileData.success, true);
    assertEquals(profileData.data.email, 'test@example.com');
  });

  await t.step('清理测试环境', () => {
    testServer?.shutdown();
    DatabaseService.getInstance().close();
  });
});
```

### 性能测试

```typescript
// tests/performance/benchmark.test.ts
import { assertEquals } from 'std/testing/asserts.ts';
import { JwtService } from '../../src/services/jwt.ts';
import { Validator, ValidationSchemas } from '../../src/utils/validator.ts';

Deno.test('性能基准测试', async (t) => {
  await t.step('JWT签名性能', async () => {
    await JwtService.initialize('test-secret');
    
    const iterations = 1000;
    const payload = {
      userId: 'test-user-id',
      email: 'test@example.com',
      role: 'user'
    };
    
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
      await JwtService.sign(payload);
    }
    
    const end = performance.now();
    const duration = end - start;
    const avgTime = duration / iterations;
    
    console.log(`JWT签名平均时间: ${avgTime.toFixed(2)}ms`);
    
    // 确保平均时间在合理范围内（小于10ms）
    assertEquals(avgTime < 10, true);
  });

  await t.step('数据验证性能', () => {
    const iterations = 10000;
    const validData = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User'
    };
    
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
      Validator.validate(ValidationSchemas.userRegister, validData);
    }
    
    const end = performance.now();
    const duration = end - start;
    const avgTime = duration / iterations;
    
    console.log(`数据验证平均时间: ${avgTime.toFixed(4)}ms`);
    
    // 确保平均时间在合理范围内（小于1ms）
    assertEquals(avgTime < 1, true);
  });

  await t.step('JSON解析性能', () => {
    const iterations = 10000;
    const jsonString = JSON.stringify({
      id: 'test-id',
      email: 'test@example.com',
      name: 'Test User',
      role: 'user',
      createdAt: new Date().toISOString(),
      metadata: {
        lastLogin: new Date().toISOString(),
        preferences: {
          theme: 'dark',
          language: 'en'
        }
      }
    });
    
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
      JSON.parse(jsonString);
    }
    
    const end = performance.now();
    const duration = end - start;
    const avgTime = duration / iterations;
    
    console.log(`JSON解析平均时间: ${avgTime.toFixed(4)}ms`);
    
    // 确保平均时间在合理范围内（小于0.1ms）
    assertEquals(avgTime < 0.1, true);
  });
});
```

## 部署配置

### Docker配置

```dockerfile
# Dockerfile
FROM denoland/deno:1.38.5

# 设置工作目录
WORKDIR /app

# 复制依赖文件
COPY deno.json import_map.json ./

# 缓存依赖
COPY src/ ./src/
RUN deno cache src/main.ts

# 复制应用代码
COPY . .

# 设置权限
RUN deno cache --reload src/main.ts

# 暴露端口
EXPOSE 8000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

# 启动应用
CMD ["deno", "run", "--allow-net", "--allow-read", "--allow-env", "src/main.ts"]
```

### Docker Compose配置

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "8000:8000"
    environment:
      - NODE_ENV=production
      - PORT=8000
      - DATABASE_URL=/data/database.db
      - JWT_SECRET=${JWT_SECRET}
      - LOG_LEVEL=info
    volumes:
      - ./data:/data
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
  data:
```

### 部署脚本

```bash
#!/bin/bash
# deploy.sh

set -e

echo "🚀 开始部署 Deno TypeScript 应用..."

# 检查环境变量
if [ -z "$JWT_SECRET" ]; then
  echo "❌ 错误: JWT_SECRET 环境变量未设置"
  exit 1
fi

# 构建应用
echo "📦 构建 Docker 镜像..."
docker-compose build

# 运行测试
echo "🧪 运行测试..."
deno test --allow-net --allow-read --allow-env

# 检查代码质量
echo "🔍 检查代码质量..."
deno fmt --check
deno lint

# 停止旧容器
echo "🛑 停止旧容器..."
docker-compose down

# 启动新容器
echo "▶️ 启动新容器..."
docker-compose up -d

# 等待应用启动
echo "⏳ 等待应用启动..."
sleep 10

# 健康检查
echo "🏥 执行健康检查..."
if curl -f http://localhost:8000/health; then
  echo "✅ 部署成功！"
else
  echo "❌ 健康检查失败，回滚部署..."
  docker-compose down
  exit 1
fi

echo "🎉 部署完成！"
```

## 总结

通过本文档的学习，你将掌握：

1. **Deno基础**：理解Deno的核心优势和特性
2. **TypeScript原生支持**：在Deno环境中直接使用TypeScript
3. **安全模型**：理解Deno的权限系统和安全特性
4. **现代Web标准**：使用Fetch API、Web Crypto等现代API
5. **HTTP服务器**：使用Oak框架构建高性能Web应用
6. **中间件系统**：实现CORS、认证、速率限制等功能
7. **数据库集成**：使用SQLite进行数据持久化
8. **JWT认证**：实现安全的用户认证系统
9. **输入验证**：使用Zod进行类型安全的数据验证
10. **测试和部署**：Deno内置工具的使用
11. **生产部署**：Docker容器化和CI/CD流程
12. **性能优化**：基准测试和性能监控

Deno + TypeScript的组合为现代Web开发提供了安全、高效、开发友好的解决方案。通过遵循本文档中的最佳实践，你可以构建出安全、高性能、易于维护的Web应用程序。

### 核心优势总结

- **开发体验**：原生TypeScript支持，无需复杂配置
- **安全性**：默认沙箱环境，显式权限控制
- **现代化**：支持最新Web标准和ES模块
- **工具链**：内置测试、格式化、打包等工具
- **性能**：V8引擎驱动，高性能运行时
- **生态系统**：去中心化模块系统，丰富的标准库

### 最佳实践

1. **权限最小化**：只授予应用必需的权限
2. **类型安全**：充分利用TypeScript的类型系统
3. **错误处理**：实现完善的错误处理和日志记录
4. **测试覆盖**：编写全面的单元测试和集成测试
5. **安全防护**：实施认证、授权和速率限制
6. **性能监控**：定期进行性能基准测试
7. **代码质量**：使用内置的格式化和代码检查工具

### 发展趋势

- **企业采用**：越来越多的企业开始采用Deno
- **生态成熟**：第三方模块和工具不断丰富
- **标准兼容**：更好的Web标准兼容性
- **性能提升**：持续的性能优化和改进
- **工具完善**：开发工具和IDE支持不断完善