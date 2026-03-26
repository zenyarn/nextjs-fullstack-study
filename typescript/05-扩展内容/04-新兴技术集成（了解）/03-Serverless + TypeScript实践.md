# Bun + TypeScript实践

## 概述

Bun是一个现代的JavaScript运行时，专为速度而设计。它提供了快速的启动时间、内置的打包器、测试运行器和包管理器。结合TypeScript，Bun为现代Web开发提供了极致的性能体验。

### 核心优势

1. **极快的启动速度**：比Node.js快3-4倍的启动时间
2. **内置TypeScript支持**：无需额外配置即可运行TypeScript
3. **一体化工具链**：集成打包器、测试运行器、包管理器
4. **Web标准兼容**：支持Fetch、WebStreams等Web API
5. **高性能**：基于JavaScriptCore引擎，性能优异

## 环境配置

### 安装Bun

```bash
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"

# macOS/Linux
curl -fsSL https://bun.sh/install | bash

# 验证安装
bun --version
```

### 项目初始化

```bash
# 创建新项目
bun create typescript my-bun-app
cd my-bun-app

# 或者在现有项目中初始化
bun init
```

### package.json配置

```json
{
  "name": "bun-typescript-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "bun run --watch src/index.ts",
    "build": "bun build src/index.ts --outdir ./dist --target node",
    "start": "bun run dist/index.js",
    "test": "bun test",
    "test:watch": "bun test --watch",
    "lint": "eslint src/**/*.ts",
    "format": "prettier --write src/**/*.ts"
  },
  "dependencies": {
    "@types/node": "^20.0.0"
  },
  "devDependencies": {
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "typescript": "^5.0.0"
  }
}
```

### tsconfig.json配置

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/types/*": ["./src/types/*"],
      "@/utils/*": ["./src/utils/*"],
      "@/services/*": ["./src/services/*"]
    },
    "types": ["bun-types"]
  },
  "include": [
    "src/**/*",
    "tests/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist"
  ]
}
```

## 核心类型定义

### 通用类型

```typescript
// src/types/common.ts

/**
 * 通用响应接口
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
 * 环境变量类型
 */
export interface Environment {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  REDIS_URL?: string;
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
}
```

### HTTP相关类型

```typescript
// src/types/http.ts

/**
 * HTTP方法枚举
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
  METHOD_NOT_ALLOWED = 405,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  INTERNAL_SERVER_ERROR = 500,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503
}

/**
 * 路由处理器类型
 */
export type RouteHandler = (
  request: Request,
  params?: Record<string, string>
) => Promise<Response> | Response;

/**
 * 中间件类型
 */
export type Middleware = (
  request: Request,
  next: () => Promise<Response>
) => Promise<Response>;

/**
 * 路由配置
 */
export interface RouteConfig {
  path: string;
  method: HttpMethod;
  handler: RouteHandler;
  middlewares?: Middleware[];
}
```

## HTTP服务器实现

### 基础服务器框架

```typescript
// src/server/app.ts
import { HttpMethod, RouteConfig, Middleware, StatusCode } from '@/types/http';
import { ApiResponse } from '@/types/common';
import { Logger } from '@/utils/logger';

/**
 * Bun HTTP服务器应用
 */
export class BunApp {
  private routes: Map<string, RouteConfig> = new Map();
  private globalMiddlewares: Middleware[] = [];
  private logger: Logger;
  private server?: Server;

  constructor() {
    this.logger = new Logger('BunApp');
  }

  /**
   * 添加全局中间件
   */
  use(middleware: Middleware): void {
    this.globalMiddlewares.push(middleware);
  }

  /**
   * 注册路由
   */
  route(config: RouteConfig): void {
    const key = `${config.method}:${config.path}`;
    this.routes.set(key, config);
    this.logger.debug(`Route registered: ${key}`);
  }

  /**
   * GET路由快捷方法
   */
  get(path: string, handler: RouteHandler, middlewares?: Middleware[]): void {
    this.route({ path, method: HttpMethod.GET, handler, middlewares });
  }

  /**
   * POST路由快捷方法
   */
  post(path: string, handler: RouteHandler, middlewares?: Middleware[]): void {
    this.route({ path, method: HttpMethod.POST, handler, middlewares });
  }

  /**
   * PUT路由快捷方法
   */
  put(path: string, handler: RouteHandler, middlewares?: Middleware[]): void {
    this.route({ path, method: HttpMethod.PUT, handler, middlewares });
  }

  /**
   * DELETE路由快捷方法
   */
  delete(path: string, handler: RouteHandler, middlewares?: Middleware[]): void {
    this.route({ path, method: HttpMethod.DELETE, handler, middlewares });
  }

  /**
   * 启动服务器
   */
  listen(port: number = 3000): void {
    this.server = Bun.serve({
      port,
      fetch: this.handleRequest.bind(this),
      error: this.handleError.bind(this)
    });

    this.logger.info(`Server listening on port ${port}`);
    this.logger.info(`Server URL: http://localhost:${port}`);
  }

  /**
   * 停止服务器
   */
  close(): void {
    if (this.server) {
      this.server.stop();
      this.logger.info('Server stopped');
    }
  }

  /**
   * 处理HTTP请求
   */
  private async handleRequest(request: Request): Promise<Response> {
    const startTime = Date.now();
    const method = request.method as HttpMethod;
    const url = new URL(request.url);
    const pathname = url.pathname;

    try {
      // 查找匹配的路由
      const route = this.findRoute(method, pathname);
      if (!route) {
        return this.createErrorResponse('Route not found', StatusCode.NOT_FOUND);
      }

      // 提取路径参数
      const params = this.extractParams(route.path, pathname);

      // 构建中间件链
      const middlewares = [
        ...this.globalMiddlewares,
        ...(route.middlewares || [])
      ];

      // 执行中间件链和路由处理器
      const response = await this.executeMiddlewares(
        request,
        middlewares,
        () => route.handler(request, params)
      );

      // 记录请求日志
      const responseTime = Date.now() - startTime;
      this.logger.info(`${method} ${pathname} - ${response.status} - ${responseTime}ms`);

      return response;
    } catch (error) {
      this.logger.error('Request handling error:', error);
      return this.createErrorResponse(
        'Internal server error',
        StatusCode.INTERNAL_SERVER_ERROR
      );
    }
  }

  /**
   * 查找匹配的路由
   */
  private findRoute(method: HttpMethod, pathname: string): RouteConfig | null {
    // 精确匹配
    const exactKey = `${method}:${pathname}`;
    if (this.routes.has(exactKey)) {
      return this.routes.get(exactKey)!;
    }

    // 参数匹配
    for (const [key, route] of this.routes) {
      const [routeMethod, routePath] = key.split(':');
      if (routeMethod === method && this.matchPath(routePath, pathname)) {
        return route;
      }
    }

    return null;
  }

  /**
   * 路径匹配
   */
  private matchPath(routePath: string, pathname: string): boolean {
    const routeSegments = routePath.split('/');
    const pathSegments = pathname.split('/');

    if (routeSegments.length !== pathSegments.length) {
      return false;
    }

    return routeSegments.every((segment, index) => {
      return segment.startsWith(':') || segment === pathSegments[index];
    });
  }

  /**
   * 提取路径参数
   */
  private extractParams(routePath: string, pathname: string): Record<string, string> {
    const params: Record<string, string> = {};
    const routeSegments = routePath.split('/');
    const pathSegments = pathname.split('/');

    routeSegments.forEach((segment, index) => {
      if (segment.startsWith(':')) {
        const paramName = segment.slice(1);
        params[paramName] = pathSegments[index];
      }
    });

    return params;
  }

  /**
   * 执行中间件链
   */
  private async executeMiddlewares(
    request: Request,
    middlewares: Middleware[],
    finalHandler: () => Promise<Response> | Response
  ): Promise<Response> {
    let index = 0;

    const next = async (): Promise<Response> => {
      if (index >= middlewares.length) {
        return await finalHandler();
      }

      const middleware = middlewares[index++];
      return await middleware(request, next);
    };

    return await next();
  }

  /**
   * 创建错误响应
   */
  private createErrorResponse(message: string, status: StatusCode): Response {
    const response: ApiResponse = {
      success: false,
      error: {
        code: StatusCode[status],
        message
      },
      timestamp: Date.now(),
      requestId: crypto.randomUUID()
    };

    return new Response(JSON.stringify(response), {
      status,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 处理服务器错误
   */
  private handleError(error: Error): Response {
    this.logger.error('Server error:', error);
    return this.createErrorResponse(
      'Internal server error',
      StatusCode.INTERNAL_SERVER_ERROR
    );
  }
}
```

### 中间件实现

```typescript
// src/middleware/cors.ts
import { Middleware } from '@/types/http';

/**
 * CORS中间件配置
 */
export interface CorsOptions {
  origin?: string | string[] | boolean;
  methods?: string[];
  allowedHeaders?: string[];
  exposedHeaders?: string[];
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
    exposedHeaders = [],
    credentials = false,
    maxAge = 86400
  } = options;

  return async (request: Request, next: () => Promise<Response>): Promise<Response> => {
    const response = await next();

    // 设置CORS头
    const headers = new Headers(response.headers);

    // Origin
    if (typeof origin === 'string') {
      headers.set('Access-Control-Allow-Origin', origin);
    } else if (Array.isArray(origin)) {
      const requestOrigin = request.headers.get('Origin');
      if (requestOrigin && origin.includes(requestOrigin)) {
        headers.set('Access-Control-Allow-Origin', requestOrigin);
      }
    } else if (origin === true) {
      const requestOrigin = request.headers.get('Origin');
      if (requestOrigin) {
        headers.set('Access-Control-Allow-Origin', requestOrigin);
      }
    }

    // Methods
    headers.set('Access-Control-Allow-Methods', methods.join(', '));

    // Headers
    headers.set('Access-Control-Allow-Headers', allowedHeaders.join(', '));

    // Exposed Headers
    if (exposedHeaders.length > 0) {
      headers.set('Access-Control-Expose-Headers', exposedHeaders.join(', '));
    }

    // Credentials
    if (credentials) {
      headers.set('Access-Control-Allow-Credentials', 'true');
    }

    // Max Age
    headers.set('Access-Control-Max-Age', maxAge.toString());

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  };
}
```

```typescript
// src/middleware/auth.ts
import { Middleware } from '@/types/http';
import { StatusCode } from '@/types/http';
import { JwtService } from '@/services/jwt';
import { ApiResponse } from '@/types/common';

/**
 * JWT认证中间件
 */
export function jwtAuth(): Middleware {
  return async (request: Request, next: () => Promise<Response>): Promise<Response> => {
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return createUnauthorizedResponse('Missing or invalid authorization header');
    }

    const token = authHeader.slice(7); // Remove 'Bearer ' prefix
    
    try {
      const payload = await JwtService.verify(token);
      
      // 将用户信息添加到请求上下文（通过headers传递）
      const modifiedRequest = new Request(request.url, {
        method: request.method,
        headers: {
          ...Object.fromEntries(request.headers.entries()),
          'X-User-Id': payload.userId,
          'X-User-Email': payload.email
        },
        body: request.body
      });
      
      return await next();
    } catch (error) {
      return createUnauthorizedResponse('Invalid or expired token');
    }
  };
}

/**
 * API密钥认证中间件
 */
export function apiKeyAuth(validApiKeys: string[]): Middleware {
  return async (request: Request, next: () => Promise<Response>): Promise<Response> => {
    const apiKey = request.headers.get('X-API-Key');
    
    if (!apiKey || !validApiKeys.includes(apiKey)) {
      return createUnauthorizedResponse('Invalid API key');
    }
    
    return await next();
  };
}

/**
 * 创建未授权响应
 */
function createUnauthorizedResponse(message: string): Response {
  const response: ApiResponse = {
    success: false,
    error: {
      code: 'UNAUTHORIZED',
      message
    },
    timestamp: Date.now(),
    requestId: crypto.randomUUID()
  };

  return new Response(JSON.stringify(response), {
    status: StatusCode.UNAUTHORIZED,
    headers: {
      'Content-Type': 'application/json'
    }
  });
}
```

```typescript
// src/middleware/rate-limit.ts
import { Middleware } from '@/types/http';
import { StatusCode } from '@/types/http';
import { ApiResponse } from '@/types/common';

/**
 * 速率限制配置
 */
export interface RateLimitOptions {
  windowMs: number; // 时间窗口（毫秒）
  maxRequests: number; // 最大请求数
  keyGenerator?: (request: Request) => string; // 键生成器
  skipSuccessfulRequests?: boolean; // 是否跳过成功请求
  skipFailedRequests?: boolean; // 是否跳过失败请求
}

/**
 * 速率限制存储
 */
class RateLimitStore {
  private store = new Map<string, { count: number; resetTime: number }>();

  /**
   * 获取或创建限制记录
   */
  get(key: string, windowMs: number): { count: number; resetTime: number } {
    const now = Date.now();
    const existing = this.store.get(key);
    
    if (!existing || now > existing.resetTime) {
      const record = { count: 0, resetTime: now + windowMs };
      this.store.set(key, record);
      return record;
    }
    
    return existing;
  }

  /**
   * 增加计数
   */
  increment(key: string): void {
    const record = this.store.get(key);
    if (record) {
      record.count++;
    }
  }

  /**
   * 清理过期记录
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.store) {
      if (now > record.resetTime) {
        this.store.delete(key);
      }
    }
  }
}

/**
 * 速率限制中间件
 */
export function rateLimit(options: RateLimitOptions): Middleware {
  const {
    windowMs,
    maxRequests,
    keyGenerator = (request) => getClientIP(request),
    skipSuccessfulRequests = false,
    skipFailedRequests = false
  } = options;

  const store = new RateLimitStore();

  // 定期清理过期记录
  setInterval(() => store.cleanup(), windowMs);

  return async (request: Request, next: () => Promise<Response>): Promise<Response> => {
    const key = keyGenerator(request);
    const record = store.get(key, windowMs);

    // 检查是否超过限制
    if (record.count >= maxRequests) {
      const response: ApiResponse = {
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many requests'
        },
        timestamp: Date.now(),
        requestId: crypto.randomUUID()
      };

      return new Response(JSON.stringify(response), {
        status: StatusCode.TOO_MANY_REQUESTS,
        headers: {
          'Content-Type': 'application/json',
          'X-RateLimit-Limit': maxRequests.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': Math.ceil(record.resetTime / 1000).toString()
        }
      });
    }

    // 执行下一个中间件
    const response = await next();

    // 根据配置决定是否增加计数
    const shouldCount = (
      (!skipSuccessfulRequests || response.status >= 400) &&
      (!skipFailedRequests || response.status < 400)
    );

    if (shouldCount) {
      store.increment(key);
    }

    // 添加速率限制头
    const remaining = Math.max(0, maxRequests - record.count - (shouldCount ? 1 : 0));
    response.headers.set('X-RateLimit-Limit', maxRequests.toString());
    response.headers.set('X-RateLimit-Remaining', remaining.toString());
    response.headers.set('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000).toString());

    return response;
  };
}

/**
 * 获取客户端IP地址
 */
function getClientIP(request: Request): string {
  // 尝试从各种头部获取真实IP
  const headers = [
    'CF-Connecting-IP', // Cloudflare
    'X-Forwarded-For',
    'X-Real-IP',
    'X-Client-IP'
  ];

  for (const header of headers) {
    const value = request.headers.get(header);
    if (value) {
      // X-Forwarded-For可能包含多个IP，取第一个
      return value.split(',')[0].trim();
    }
  }

  // 如果没有找到，返回默认值
  return 'unknown';
}
```

## 服务层实现

### JWT服务

```typescript
// src/services/jwt.ts

/**
 * JWT载荷接口
 */
export interface JwtPayload {
  userId: string;
  email: string;
  role?: string;
  iat?: number;
  exp?: number;
}

/**
 * JWT服务
 */
export class JwtService {
  private static readonly algorithm = 'HS256';
  private static secret: string;

  /**
   * 初始化JWT服务
   */
  static initialize(secret: string): void {
    this.secret = secret;
  }

  /**
   * 生成JWT令牌
   */
  static async sign(payload: Omit<JwtPayload, 'iat' | 'exp'>, expiresIn: number = 3600): Promise<string> {
    if (!this.secret) {
      throw new Error('JWT secret not initialized');
    }

    const now = Math.floor(Date.now() / 1000);
    const fullPayload: JwtPayload = {
      ...payload,
      iat: now,
      exp: now + expiresIn
    };

    // 创建JWT头部
    const header = {
      alg: this.algorithm,
      typ: 'JWT'
    };

    // Base64URL编码
    const encodedHeader = this.base64UrlEncode(JSON.stringify(header));
    const encodedPayload = this.base64UrlEncode(JSON.stringify(fullPayload));

    // 创建签名
    const signature = await this.createSignature(`${encodedHeader}.${encodedPayload}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  /**
   * 验证JWT令牌
   */
  static async verify(token: string): Promise<JwtPayload> {
    if (!this.secret) {
      throw new Error('JWT secret not initialized');
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }

    const [encodedHeader, encodedPayload, signature] = parts;

    // 验证签名
    const expectedSignature = await this.createSignature(`${encodedHeader}.${encodedPayload}`);
    if (signature !== expectedSignature) {
      throw new Error('Invalid token signature');
    }

    // 解码载荷
    const payload: JwtPayload = JSON.parse(this.base64UrlDecode(encodedPayload));

    // 检查过期时间
    if (payload.exp && Date.now() / 1000 > payload.exp) {
      throw new Error('Token expired');
    }

    return payload;
  }

  /**
   * 创建签名
   */
  private static async createSignature(data: string): Promise<string> {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(this.secret);
    const messageData = encoder.encode(data);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
    return this.base64UrlEncode(new Uint8Array(signature));
  }

  /**
   * Base64URL编码
   */
  private static base64UrlEncode(data: string | Uint8Array): string {
    let base64: string;
    
    if (typeof data === 'string') {
      base64 = btoa(data);
    } else {
      base64 = btoa(String.fromCharCode(...data));
    }
    
    return base64
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  /**
   * Base64URL解码
   */
  private static base64UrlDecode(data: string): string {
    let base64 = data
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    
    // 添加填充
    while (base64.length % 4) {
      base64 += '=';
    }
    
    return atob(base64);
  }
}
```

### 数据库服务

```typescript
// src/services/database.ts
import { Database } from 'bun:sqlite';

/**
 * 数据库连接配置
 */
export interface DatabaseConfig {
  filename: string;
  create?: boolean;
  readwrite?: boolean;
  readonly?: boolean;
}

/**
 * 数据库服务
 */
export class DatabaseService {
  private static instance: DatabaseService;
  private db: Database;

  private constructor(config: DatabaseConfig) {
    this.db = new Database(config.filename, config);
    this.initialize();
  }

  /**
   * 获取数据库实例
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
    // 创建用户表
    this.db.exec(`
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
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        expires_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
      )
    `);

    // 创建索引
    this.db.exec('CREATE INDEX IF NOT EXISTS idx_users_email ON users (email)');
    this.db.exec('CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id)');
    this.db.exec('CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at)');
  }

  /**
   * 执行查询
   */
  query<T = any>(sql: string, params?: any[]): T[] {
    const stmt = this.db.prepare(sql);
    return stmt.all(params) as T[];
  }

  /**
   * 执行单个查询
   */
  queryOne<T = any>(sql: string, params?: any[]): T | null {
    const stmt = this.db.prepare(sql);
    return (stmt.get(params) as T) || null;
  }

  /**
   * 执行更新/插入/删除
   */
  execute(sql: string, params?: any[]): { changes: number; lastInsertRowid: number } {
    const stmt = this.db.prepare(sql);
    return stmt.run(params);
  }

  /**
   * 开始事务
   */
  transaction<T>(callback: () => T): T {
    return this.db.transaction(callback)();
  }

  /**
   * 关闭数据库连接
   */
  close(): void {
    this.db.close();
  }

  /**
   * 获取原始数据库实例
   */
  getRawDatabase(): Database {
    return this.db;
  }
}
```

### 缓存服务

```typescript
// src/services/cache.ts

/**
 * 缓存项接口
 */
interface CacheItem<T> {
  value: T;
  expiresAt: number;
}

/**
 * 内存缓存服务
 */
export class CacheService {
  private static instance: CacheService;
  private cache = new Map<string, CacheItem<any>>();
  private cleanupInterval: Timer;

  private constructor() {
    // 每分钟清理一次过期缓存
    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, 60000);
  }

  /**
   * 获取缓存实例
   */
  static getInstance(): CacheService {
    if (!this.instance) {
      this.instance = new CacheService();
    }
    return this.instance;
  }

  /**
   * 设置缓存
   */
  set<T>(key: string, value: T, ttlSeconds: number = 300): void {
    const expiresAt = Date.now() + (ttlSeconds * 1000);
    this.cache.set(key, { value, expiresAt });
  }

  /**
   * 获取缓存
   */
  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  /**
   * 删除缓存
   */
  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  /**
   * 检查缓存是否存在
   */
  has(key: string): boolean {
    const item = this.cache.get(key);
    
    if (!item) {
      return false;
    }
    
    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }

  /**
   * 清空所有缓存
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * 获取缓存大小
   */
  size(): number {
    return this.cache.size;
  }

  /**
   * 获取或设置缓存（如果不存在则执行回调）
   */
  async getOrSet<T>(
    key: string,
    factory: () => Promise<T> | T,
    ttlSeconds: number = 300
  ): Promise<T> {
    const cached = this.get<T>(key);
    
    if (cached !== null) {
      return cached;
    }
    
    const value = await factory();
    this.set(key, value, ttlSeconds);
    
    return value;
  }

  /**
   * 清理过期缓存
   */
  private cleanup(): void {
    const now = Date.now();
    
    for (const [key, item] of this.cache) {
      if (now > item.expiresAt) {
        this.cache.delete(key);
      }
    }
  }

  /**
   * 销毁缓存服务
   */
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
    this.cache.clear();
  }
}

/**
 * 缓存装饰器
 */
export function cached(ttlSeconds: number = 300) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value;
    const cache = CacheService.getInstance();
    
    descriptor.value = async function (...args: any[]) {
      // 生成缓存键
      const cacheKey = `${target.constructor.name}:${propertyName}:${JSON.stringify(args)}`;
      
      return await cache.getOrSet(
        cacheKey,
        () => method.apply(this, args),
        ttlSeconds
      );
    };
  };
}
```

## 工具类实现

### 响应构建器

```typescript
// src/utils/response.ts
import { ApiResponse } from '@/types/common';
import { StatusCode } from '@/types/http';

/**
 * 响应构建器
 */
export class ResponseBuilder {
  /**
   * 创建成功响应
   */
  static success<T>(data: T, status: StatusCode = StatusCode.OK): Response {
    const response: ApiResponse<T> = {
      success: true,
      data,
      timestamp: Date.now(),
      requestId: crypto.randomUUID()
    };

    return new Response(JSON.stringify(response), {
      status,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 创建错误响应
   */
  static error(
    message: string,
    code: string = 'UNKNOWN_ERROR',
    status: StatusCode = StatusCode.BAD_REQUEST,
    details?: any
  ): Response {
    const response: ApiResponse = {
      success: false,
      error: {
        code,
        message,
        details
      },
      timestamp: Date.now(),
      requestId: crypto.randomUUID()
    };

    return new Response(JSON.stringify(response), {
      status,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 创建验证错误响应
   */
  static validationError(errors: Record<string, string[]>): Response {
    return this.error(
      'Validation failed',
      'VALIDATION_ERROR',
      StatusCode.UNPROCESSABLE_ENTITY,
      errors
    );
  }

  /**
   * 创建未找到响应
   */
  static notFound(message: string = 'Resource not found'): Response {
    return this.error(message, 'NOT_FOUND', StatusCode.NOT_FOUND);
  }

  /**
   * 创建未授权响应
   */
  static unauthorized(message: string = 'Unauthorized'): Response {
    return this.error(message, 'UNAUTHORIZED', StatusCode.UNAUTHORIZED);
  }

  /**
   * 创建禁止访问响应
   */
  static forbidden(message: string = 'Forbidden'): Response {
    return this.error(message, 'FORBIDDEN', StatusCode.FORBIDDEN);
  }

  /**
   * 创建内部服务器错误响应
   */
  static internalServerError(message: string = 'Internal server error'): Response {
    return this.error(message, 'INTERNAL_SERVER_ERROR', StatusCode.INTERNAL_SERVER_ERROR);
  }

  /**
   * 创建分页响应
   */
  static paginated<T>(
    items: T[],
    page: number,
    limit: number,
    total: number
  ): Response {
    const totalPages = Math.ceil(total / limit);
    
    const response: ApiResponse<any> = {
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      },
      timestamp: Date.now(),
      requestId: crypto.randomUUID()
    };

    return new Response(JSON.stringify(response), {
      status: StatusCode.OK,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 创建文件响应
   */
  static file(
    content: ArrayBuffer | Uint8Array | string,
    filename: string,
    contentType?: string
  ): Response {
    const headers: Record<string, string> = {
      'Content-Disposition': `attachment; filename="${filename}"`
    };

    if (contentType) {
      headers['Content-Type'] = contentType;
    }

    return new Response(content, { headers });
  }

  /**
   * 创建重定向响应
   */
  static redirect(url: string, permanent: boolean = false): Response {
    return new Response(null, {
      status: permanent ? StatusCode.MOVED_PERMANENTLY : StatusCode.FOUND,
      headers: {
        'Location': url
      }
    });
  }
}
```

### 日志工具

```typescript
// src/utils/logger.ts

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

  constructor(
    context: string,
    level: LogLevel = LogLevel.INFO,
    structured: boolean = true
  ) {
    this.context = context;
    this.level = level;
    this.structured = structured;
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
  private log(level: LogLevel, message: string, error?: Error, context?: LogContext): void {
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
      const prefix = `[${timestamp}] [${levelName}] [${this.context}]`;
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
   * 创建子日志记录器
   */
  child(context: string): Logger {
    return new Logger(`${this.context}:${context}`, this.level, this.structured);
  }
}
```

### 验证工具

```typescript
// src/utils/validator.ts

/**
 * 验证规则接口
 */
export interface ValidationRule {
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'email' | 'url';
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
}

/**
 * 验证结果接口
 */
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string[]>;
}

/**
 * 验证器
 */
export class Validator {
  /**
   * 验证对象
   */
  static validate(
    data: Record<string, any>,
    rules: Record<string, ValidationRule>
  ): ValidationResult {
    const errors: Record<string, string[]> = {};

    for (const [field, rule] of Object.entries(rules)) {
      const value = data[field];
      const fieldErrors = this.validateField(field, value, rule);
      
      if (fieldErrors.length > 0) {
        errors[field] = fieldErrors;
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
  private static validateField(
    field: string,
    value: any,
    rule: ValidationRule
  ): string[] {
    const errors: string[] = [];

    // 必填验证
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.push(`${field} is required`);
      return errors; // 如果必填验证失败，不继续其他验证
    }

    // 如果值为空且不是必填，跳过其他验证
    if (value === undefined || value === null || value === '') {
      return errors;
    }

    // 类型验证
    if (rule.type) {
      const typeError = this.validateType(field, value, rule.type);
      if (typeError) {
        errors.push(typeError);
      }
    }

    // 长度验证（字符串）
    if (typeof value === 'string') {
      if (rule.minLength && value.length < rule.minLength) {
        errors.push(`${field} must be at least ${rule.minLength} characters`);
      }
      if (rule.maxLength && value.length > rule.maxLength) {
        errors.push(`${field} must be at most ${rule.maxLength} characters`);
      }
    }

    // 数值范围验证
    if (typeof value === 'number') {
      if (rule.min !== undefined && value < rule.min) {
        errors.push(`${field} must be at least ${rule.min}`);
      }
      if (rule.max !== undefined && value > rule.max) {
        errors.push(`${field} must be at most ${rule.max}`);
      }
    }

    // 正则表达式验证
    if (rule.pattern && typeof value === 'string') {
      if (!rule.pattern.test(value)) {
        errors.push(`${field} format is invalid`);
      }
    }

    // 自定义验证
    if (rule.custom) {
      const result = rule.custom(value);
      if (result !== true) {
        errors.push(typeof result === 'string' ? result : `${field} is invalid`);
      }
    }

    return errors;
  }

  /**
   * 类型验证
   */
  private static validateType(
    field: string,
    value: any,
    type: ValidationRule['type']
  ): string | null {
    switch (type) {
      case 'string':
        return typeof value !== 'string' ? `${field} must be a string` : null;
      
      case 'number':
        return typeof value !== 'number' || isNaN(value) ? `${field} must be a number` : null;
      
      case 'boolean':
        return typeof value !== 'boolean' ? `${field} must be a boolean` : null;
      
      case 'email':
        if (typeof value !== 'string') {
          return `${field} must be a string`;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? `${field} must be a valid email` : null;
      
      case 'url':
        if (typeof value !== 'string') {
          return `${field} must be a string`;
        }
        try {
          new URL(value);
          return null;
        } catch {
          return `${field} must be a valid URL`;
        }
      
      default:
        return null;
    }
  }

  /**
   * 验证中间件
   */
  static middleware(rules: Record<string, ValidationRule>) {
    return async (request: Request, next: () => Promise<Response>): Promise<Response> => {
      try {
        const contentType = request.headers.get('Content-Type');
        let data: Record<string, any> = {};

        if (contentType?.includes('application/json')) {
          data = await request.json();
        } else if (contentType?.includes('application/x-www-form-urlencoded')) {
          const formData = await request.formData();
          data = Object.fromEntries(formData.entries());
        }

        const validation = this.validate(data, rules);
        
        if (!validation.isValid) {
          return ResponseBuilder.validationError(validation.errors);
        }

        return await next();
      } catch (error) {
        return ResponseBuilder.error('Invalid request body', 'INVALID_BODY');
      }
    };
  }
}
```

## 实际应用示例

### 用户管理API

```typescript
// src/controllers/user.ts
import { RouteHandler } from '@/types/http';
import { ResponseBuilder } from '@/utils/response';
import { DatabaseService } from '@/services/database';
import { JwtService } from '@/services/jwt';
import { CacheService } from '@/services/cache';
import { Logger } from '@/utils/logger';
import { Validator } from '@/utils/validator';
import { PaginationParams } from '@/types/common';

/**
 * 用户接口
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: number;
  updatedAt: number;
}

/**
 * 用户控制器
 */
export class UserController {
  private db: DatabaseService;
  private cache: CacheService;
  private logger: Logger;

  constructor() {
    this.db = DatabaseService.getInstance();
    this.cache = CacheService.getInstance();
    this.logger = new Logger('UserController');
  }

  /**
   * 获取用户列表
   */
  getUsers: RouteHandler = async (request) => {
    try {
      const url = new URL(request.url);
      const page = parseInt(url.searchParams.get('page') || '1');
      const limit = parseInt(url.searchParams.get('limit') || '10');
      const sortBy = url.searchParams.get('sortBy') || 'createdAt';
      const sortOrder = url.searchParams.get('sortOrder') || 'desc';

      // 验证分页参数
      if (page < 1 || limit < 1 || limit > 100) {
        return ResponseBuilder.error('Invalid pagination parameters');
      }

      const offset = (page - 1) * limit;
      
      // 获取用户列表
      const users = this.db.query<User>(
        `SELECT id, email, name, role, created_at as createdAt, updated_at as updatedAt 
         FROM users 
         ORDER BY ${sortBy} ${sortOrder.toUpperCase()} 
         LIMIT ? OFFSET ?`,
        [limit, offset]
      );

      // 获取总数
      const totalResult = this.db.queryOne<{ count: number }>(
        'SELECT COUNT(*) as count FROM users'
      );
      const total = totalResult?.count || 0;

      return ResponseBuilder.paginated(users, page, limit, total);
    } catch (error) {
      this.logger.error('Failed to get users', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 获取单个用户
   */
  getUser: RouteHandler = async (request, params) => {
    try {
      const userId = params?.id;
      if (!userId) {
        return ResponseBuilder.error('User ID is required');
      }

      // 尝试从缓存获取
      const cacheKey = `user:${userId}`;
      let user = this.cache.get<User>(cacheKey);

      if (!user) {
        // 从数据库获取
        user = this.db.queryOne<User>(
          `SELECT id, email, name, role, created_at as createdAt, updated_at as updatedAt 
           FROM users WHERE id = ?`,
          [userId]
        );

        if (!user) {
          return ResponseBuilder.notFound('User not found');
        }

        // 缓存用户信息
        this.cache.set(cacheKey, user, 300); // 5分钟缓存
      }

      return ResponseBuilder.success(user);
    } catch (error) {
      this.logger.error('Failed to get user', error as Error, { userId: params?.id });
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 创建用户
   */
  createUser: RouteHandler = async (request) => {
    try {
      const data = await request.json();
      
      // 验证输入
      const validation = Validator.validate(data, {
        email: { required: true, type: 'email' },
        name: { required: true, type: 'string', minLength: 2, maxLength: 50 },
        password: { required: true, type: 'string', minLength: 8 },
        role: { type: 'string', custom: (value) => ['user', 'admin'].includes(value) }
      });

      if (!validation.isValid) {
        return ResponseBuilder.validationError(validation.errors);
      }

      // 检查邮箱是否已存在
      const existingUser = this.db.queryOne(
        'SELECT id FROM users WHERE email = ?',
        [data.email]
      );

      if (existingUser) {
        return ResponseBuilder.error('Email already exists', 'EMAIL_EXISTS', 409);
      }

      // 创建用户
      const userId = crypto.randomUUID();
      const passwordHash = await Bun.password.hash(data.password);
      const now = Date.now();

      this.db.execute(
        `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          data.email,
          passwordHash,
          data.name,
          data.role || 'user',
          now,
          now
        ]
      );

      // 返回创建的用户（不包含密码）
      const user: User = {
        id: userId,
        email: data.email,
        name: data.name,
        role: data.role || 'user',
        createdAt: now,
        updatedAt: now
      };

      this.logger.info('User created', undefined, { userId, email: data.email });
      return ResponseBuilder.success(user, 201);
    } catch (error) {
      this.logger.error('Failed to create user', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 更新用户
   */
  updateUser: RouteHandler = async (request, params) => {
    try {
      const userId = params?.id;
      if (!userId) {
        return ResponseBuilder.error('User ID is required');
      }

      const data = await request.json();
      
      // 验证输入
      const validation = Validator.validate(data, {
        name: { type: 'string', minLength: 2, maxLength: 50 },
        role: { type: 'string', custom: (value) => ['user', 'admin'].includes(value) }
      });

      if (!validation.isValid) {
        return ResponseBuilder.validationError(validation.errors);
      }

      // 检查用户是否存在
      const existingUser = this.db.queryOne('SELECT id FROM users WHERE id = ?', [userId]);
      if (!existingUser) {
        return ResponseBuilder.notFound('User not found');
      }

      // 构建更新字段
      const updateFields: string[] = [];
      const updateValues: any[] = [];

      if (data.name) {
        updateFields.push('name = ?');
        updateValues.push(data.name);
      }

      if (data.role) {
        updateFields.push('role = ?');
        updateValues.push(data.role);
      }

      if (updateFields.length === 0) {
        return ResponseBuilder.error('No fields to update');
      }

      updateFields.push('updated_at = ?');
      updateValues.push(Date.now());
      updateValues.push(userId);

      // 执行更新
      this.db.execute(
        `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
        updateValues
      );

      // 清除缓存
      this.cache.delete(`user:${userId}`);

      // 获取更新后的用户
      const updatedUser = this.db.queryOne<User>(
        `SELECT id, email, name, role, created_at as createdAt, updated_at as updatedAt 
         FROM users WHERE id = ?`,
        [userId]
      );

      this.logger.info('User updated', undefined, { userId });
      return ResponseBuilder.success(updatedUser);
    } catch (error) {
      this.logger.error('Failed to update user', error as Error, { userId: params?.id });
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 删除用户
   */
  deleteUser: RouteHandler = async (request, params) => {
    try {
      const userId = params?.id;
      if (!userId) {
        return ResponseBuilder.error('User ID is required');
      }

      // 检查用户是否存在
      const existingUser = this.db.queryOne('SELECT id FROM users WHERE id = ?', [userId]);
      if (!existingUser) {
        return ResponseBuilder.notFound('User not found');
      }

      // 删除用户
      this.db.execute('DELETE FROM users WHERE id = ?', [userId]);

      // 清除缓存
      this.cache.delete(`user:${userId}`);

      this.logger.info('User deleted', undefined, { userId });
      return ResponseBuilder.success({ message: 'User deleted successfully' });
    } catch (error) {
      this.logger.error('Failed to delete user', error as Error, { userId: params?.id });
      return ResponseBuilder.internalServerError();
    }
  };
}
```

### 认证API

```typescript
// src/controllers/auth.ts
import { RouteHandler } from '@/types/http';
import { ResponseBuilder } from '@/utils/response';
import { DatabaseService } from '@/services/database';
import { JwtService } from '@/services/jwt';
import { Logger } from '@/utils/logger';
import { Validator } from '@/utils/validator';

/**
 * 认证控制器
 */
export class AuthController {
  private db: DatabaseService;
  private logger: Logger;

  constructor() {
    this.db = DatabaseService.getInstance();
    this.logger = new Logger('AuthController');
  }

  /**
   * 用户登录
   */
  login: RouteHandler = async (request) => {
    try {
      const data = await request.json();
      
      // 验证输入
      const validation = Validator.validate(data, {
        email: { required: true, type: 'email' },
        password: { required: true, type: 'string' }
      });

      if (!validation.isValid) {
        return ResponseBuilder.validationError(validation.errors);
      }

      // 查找用户
      const user = this.db.queryOne<{
        id: string;
        email: string;
        password_hash: string;
        name: string;
        role: string;
      }>(
        'SELECT id, email, password_hash, name, role FROM users WHERE email = ?',
        [data.email]
      );

      if (!user) {
        return ResponseBuilder.unauthorized('Invalid credentials');
      }

      // 验证密码
      const isValidPassword = await Bun.password.verify(data.password, user.password_hash);
      if (!isValidPassword) {
        return ResponseBuilder.unauthorized('Invalid credentials');
      }

      // 生成JWT令牌
      const token = await JwtService.sign({
        userId: user.id,
        email: user.email,
        role: user.role
      }, 3600); // 1小时过期

      // 创建会话记录
      const sessionId = crypto.randomUUID();
      const expiresAt = Date.now() + (3600 * 1000); // 1小时后过期
      
      this.db.execute(
        'INSERT INTO sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
        [sessionId, user.id, expiresAt, Date.now()]
      );

      this.logger.info('User logged in', undefined, { userId: user.id, email: user.email });
      
      return ResponseBuilder.success({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        },
        expiresAt
      });
    } catch (error) {
      this.logger.error('Login failed', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 用户注册
   */
  register: RouteHandler = async (request) => {
    try {
      const data = await request.json();
      
      // 验证输入
      const validation = Validator.validate(data, {
        email: { required: true, type: 'email' },
        password: { required: true, type: 'string', minLength: 8 },
        name: { required: true, type: 'string', minLength: 2, maxLength: 50 }
      });

      if (!validation.isValid) {
        return ResponseBuilder.validationError(validation.errors);
      }

      // 检查邮箱是否已存在
      const existingUser = this.db.queryOne(
        'SELECT id FROM users WHERE email = ?',
        [data.email]
      );

      if (existingUser) {
        return ResponseBuilder.error('Email already exists', 'EMAIL_EXISTS', 409);
      }

      // 创建用户
      const userId = crypto.randomUUID();
      const passwordHash = await Bun.password.hash(data.password);
      const now = Date.now();

      this.db.execute(
        `INSERT INTO users (id, email, password_hash, name, role, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, data.email, passwordHash, data.name, 'user', now, now]
      );

      // 生成JWT令牌
      const token = await JwtService.sign({
        userId,
        email: data.email,
        role: 'user'
      }, 3600);

      // 创建会话记录
      const sessionId = crypto.randomUUID();
      const expiresAt = Date.now() + (3600 * 1000);
      
      this.db.execute(
        'INSERT INTO sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
        [sessionId, userId, expiresAt, Date.now()]
      );

      this.logger.info('User registered', undefined, { userId, email: data.email });
      
      return ResponseBuilder.success({
        token,
        user: {
          id: userId,
          email: data.email,
          name: data.name,
          role: 'user'
        },
        expiresAt
      }, 201);
    } catch (error) {
      this.logger.error('Registration failed', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 用户登出
   */
  logout: RouteHandler = async (request) => {
    try {
      const authHeader = request.headers.get('Authorization');
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return ResponseBuilder.unauthorized('Missing authorization header');
      }

      const token = authHeader.slice(7);
      
      try {
        const payload = await JwtService.verify(token);
        
        // 删除所有用户会话
        this.db.execute('DELETE FROM sessions WHERE user_id = ?', [payload.userId]);
        
        this.logger.info('User logged out', undefined, { userId: payload.userId });
        
        return ResponseBuilder.success({ message: 'Logged out successfully' });
      } catch (error) {
        return ResponseBuilder.unauthorized('Invalid token');
      }
    } catch (error) {
      this.logger.error('Logout failed', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };

  /**
   * 刷新令牌
   */
  refresh: RouteHandler = async (request) => {
    try {
      const authHeader = request.headers.get('Authorization');
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return ResponseBuilder.unauthorized('Missing authorization header');
      }

      const token = authHeader.slice(7);
      
      try {
        const payload = await JwtService.verify(token);
        
        // 检查会话是否存在
        const session = this.db.queryOne(
          'SELECT id FROM sessions WHERE user_id = ? AND expires_at > ?',
          [payload.userId, Date.now()]
        );

        if (!session) {
          return ResponseBuilder.unauthorized('Session expired');
        }

        // 生成新令牌
        const newToken = await JwtService.sign({
          userId: payload.userId,
          email: payload.email,
          role: payload.role
        }, 3600);

        // 更新会话过期时间
        const newExpiresAt = Date.now() + (3600 * 1000);
        this.db.execute(
          'UPDATE sessions SET expires_at = ? WHERE user_id = ?',
          [newExpiresAt, payload.userId]
        );

        return ResponseBuilder.success({
          token: newToken,
          expiresAt: newExpiresAt
        });
      } catch (error) {
        return ResponseBuilder.unauthorized('Invalid token');
      }
    } catch (error) {
      this.logger.error('Token refresh failed', error as Error);
      return ResponseBuilder.internalServerError();
    }
  };
}
```

### 应用入口

```typescript
// src/index.ts
import { BunApp } from './server/app';
import { UserController } from './controllers/user';
import { AuthController } from './controllers/auth';
import { DatabaseService } from './services/database';
import { JwtService } from './services/jwt';
import { cors } from './middleware/cors';
import { jwtAuth } from './middleware/auth';
import { rateLimit } from './middleware/rate-limit';
import { Logger } from './utils/logger';
import { Environment } from './types/common';

/**
 * 应用程序主类
 */
class Application {
  private app: BunApp;
  private logger: Logger;
  private userController: UserController;
  private authController: AuthController;

  constructor() {
    this.app = new BunApp();
    this.logger = new Logger('Application');
    this.userController = new UserController();
    this.authController = new AuthController();
  }

  /**
   * 初始化应用
   */
  async initialize(): Promise<void> {
    try {
      // 加载环境变量
      const env = process.env as unknown as Environment;
      
      // 初始化数据库
      DatabaseService.getInstance({
        filename: env.DATABASE_URL || './database.sqlite',
        create: true,
        readwrite: true
      });

      // 初始化JWT服务
      JwtService.initialize(env.JWT_SECRET || 'default-secret');

      // 配置全局中间件
      this.setupMiddleware();

      // 配置路由
      this.setupRoutes();

      this.logger.info('Application initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize application', error as Error);
      throw error;
    }
  }

  /**
   * 配置中间件
   */
  private setupMiddleware(): void {
    // CORS中间件
    this.app.use(cors({
      origin: ['http://localhost:3000', 'http://localhost:5173'],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true
    }));

    // 全局速率限制
    this.app.use(rateLimit({
      windowMs: 60 * 1000, // 1分钟
      maxRequests: 100 // 每分钟最多100个请求
    }));
  }

  /**
   * 配置路由
   */
  private setupRoutes(): void {
    // 认证路由（无需认证）
    this.app.post('/api/auth/login', this.authController.login, [
      rateLimit({
        windowMs: 60 * 1000,
        maxRequests: 5 // 登录限制更严格
      })
    ]);
    this.app.post('/api/auth/register', this.authController.register);
    
    // 需要认证的认证路由
    this.app.post('/api/auth/logout', this.authController.logout, [jwtAuth()]);
    this.app.post('/api/auth/refresh', this.authController.refresh, [jwtAuth()]);

    // 用户路由（需要认证）
    this.app.get('/api/users', this.userController.getUsers, [jwtAuth()]);
    this.app.get('/api/users/:id', this.userController.getUser, [jwtAuth()]);
    this.app.post('/api/users', this.userController.createUser, [jwtAuth()]);
    this.app.put('/api/users/:id', this.userController.updateUser, [jwtAuth()]);
    this.app.delete('/api/users/:id', this.userController.deleteUser, [jwtAuth()]);

    // 健康检查路由
    this.app.get('/health', async () => {
      return new Response(JSON.stringify({
        status: 'ok',
        timestamp: Date.now(),
        uptime: process.uptime()
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    });
  }

  /**
   * 启动应用
   */
  start(port: number = 3000): void {
    this.app.listen(port);
    this.logger.info(`Application started on port ${port}`);
  }

  /**
   * 停止应用
   */
  stop(): void {
    this.app.close();
    this.logger.info('Application stopped');
  }
}

// 启动应用
const app = new Application();

app.initialize()
  .then(() => {
    const port = parseInt(process.env.PORT || '3000');
    app.start(port);
  })
  .catch((error) => {
    console.error('Failed to start application:', error);
    process.exit(1);
  });

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT, shutting down gracefully...');
  app.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM, shutting down gracefully...');
  app.stop();
  process.exit(0);
});
```

## 测试实现

### 单元测试

```typescript
// tests/utils/validator.test.ts
import { describe, it, expect } from 'bun:test';
import { Validator } from '../../src/utils/validator';

describe('Validator', () => {
  describe('validate', () => {
    it('should validate required fields', () => {
      const data = {};
      const rules = {
        name: { required: true }
      };

      const result = Validator.validate(data, rules);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toContain('name is required');
    });

    it('should validate email format', () => {
      const data = { email: 'invalid-email' };
      const rules = {
        email: { required: true, type: 'email' as const }
      };

      const result = Validator.validate(data, rules);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toContain('email must be a valid email');
    });

    it('should validate string length', () => {
      const data = { name: 'a' };
      const rules = {
        name: { required: true, type: 'string' as const, minLength: 2 }
      };

      const result = Validator.validate(data, rules);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toContain('name must be at least 2 characters');
    });

    it('should validate custom rules', () => {
      const data = { role: 'invalid' };
      const rules = {
        role: {
          required: true,
          custom: (value: string) => ['user', 'admin'].includes(value) || 'Invalid role'
        }
      };

      const result = Validator.validate(data, rules);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.role).toContain('Invalid role');
    });

    it('should pass valid data', () => {
      const data = {
        email: 'test@example.com',
        name: 'John Doe',
        age: 25
      };
      const rules = {
        email: { required: true, type: 'email' as const },
        name: { required: true, type: 'string' as const, minLength: 2 },
        age: { required: true, type: 'number' as const, min: 18 }
      };

      const result = Validator.validate(data, rules);
      
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });
  });
});
```

### 集成测试

```typescript
// tests/controllers/auth.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'bun:test';
import { BunApp } from '../../src/server/app';
import { AuthController } from '../../src/controllers/auth';
import { DatabaseService } from '../../src/services/database';
import { JwtService } from '../../src/services/jwt';

describe('AuthController', () => {
  let app: BunApp;
  let authController: AuthController;
  let db: DatabaseService;

  beforeEach(() => {
    // 使用内存数据库进行测试
    db = DatabaseService.getInstance({
      filename: ':memory:',
      create: true,
      readwrite: true
    });
    
    JwtService.initialize('test-secret');
    
    app = new BunApp();
    authController = new AuthController();
    
    app.post('/api/auth/register', authController.register);
    app.post('/api/auth/login', authController.login);
  });

  afterEach(() => {
    db.close();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      };

      const request = new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      const response = await authController.register(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.success).toBe(true);
      expect(data.data.token).toBeDefined();
      expect(data.data.user.email).toBe(userData.email);
      expect(data.data.user.name).toBe(userData.name);
    });

    it('should reject duplicate email', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      };

      // 第一次注册
      await authController.register(new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      }));

      // 第二次注册相同邮箱
      const request = new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      const response = await authController.register(request);
      const data = await response.json();

      expect(response.status).toBe(409);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe('EMAIL_EXISTS');
    });

    it('should validate input data', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: '123', // 太短
        name: '' // 空名称
      };

      const request = new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invalidData)
      });

      const response = await authController.register(request);
      const data = await response.json();

      expect(response.status).toBe(422);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe('VALIDATION_ERROR');
      expect(data.error.details).toBeDefined();
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // 创建测试用户
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      };

      await authController.register(new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      }));
    });

    it('should login with valid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const request = new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const response = await authController.login(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.data.token).toBeDefined();
      expect(data.data.user.email).toBe(loginData.email);
    });

    it('should reject invalid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      const request = new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const response = await authController.login(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.success).toBe(false);
      expect(data.error.code).toBe('UNAUTHORIZED');
    });
  });
});
```

### 性能测试

```typescript
// tests/performance/benchmark.test.ts
import { describe, it, expect } from 'bun:test';
import { BunApp } from '../../src/server/app';
import { ResponseBuilder } from '../../src/utils/response';

describe('Performance Benchmarks', () => {
  it('should handle high request volume', async () => {
    const app = new BunApp();
    
    app.get('/test', async () => {
      return ResponseBuilder.success({ message: 'Hello World' });
    });

    const startTime = Date.now();
    const requestCount = 1000;
    const promises: Promise<Response>[] = [];

    // 创建1000个并发请求
    for (let i = 0; i < requestCount; i++) {
      const request = new Request('http://localhost/test', { method: 'GET' });
      promises.push(app.handle(request, {}, {} as ExecutionContext));
    }

    const responses = await Promise.all(promises);
    const endTime = Date.now();
    const duration = endTime - startTime;
    const requestsPerSecond = (requestCount / duration) * 1000;

    // 验证所有请求都成功
    for (const response of responses) {
      expect(response.status).toBe(200);
    }

    console.log(`Processed ${requestCount} requests in ${duration}ms`);
    console.log(`Requests per second: ${requestsPerSecond.toFixed(2)}`);
    
    // 期望每秒至少处理1000个请求
    expect(requestsPerSecond).toBeGreaterThan(1000);
  });

  it('should have fast JSON parsing', async () => {
    const largeObject = {
      users: Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        name: `User ${i}`,
        email: `user${i}@example.com`,
        metadata: {
          created: Date.now(),
          tags: [`tag${i}`, `category${i % 10}`]
        }
      }))
    };

    const jsonString = JSON.stringify(largeObject);
    const iterations = 100;
    
    const startTime = Date.now();
    
    for (let i = 0; i < iterations; i++) {
      const parsed = JSON.parse(jsonString);
      expect(parsed.users).toHaveLength(1000);
    }
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    const operationsPerSecond = (iterations / duration) * 1000;
    
    console.log(`JSON parsing: ${operationsPerSecond.toFixed(2)} ops/sec`);
    
    // 期望每秒至少解析100次
    expect(operationsPerSecond).toBeGreaterThan(100);
  });
});
```

## 部署配置

### Dockerfile

```dockerfile
# Dockerfile
FROM oven/bun:1 as base
WORKDIR /usr/src/app

# 安装依赖
FROM base AS install
RUN mkdir -p /temp/dev
COPY package.json bun.lockb /temp/dev/
RUN cd /temp/dev && bun install --frozen-lockfile

# 安装生产依赖
RUN mkdir -p /temp/prod
COPY package.json bun.lockb /temp/prod/
RUN cd /temp/prod && bun install --frozen-lockfile --production

# 构建应用
FROM base AS prerelease
COPY --from=install /temp/dev/node_modules node_modules
COPY . .

# 运行测试
ENV NODE_ENV=test
RUN bun test

# 构建生产版本
RUN bun run build

# 生产镜像
FROM base AS release
COPY --from=install /temp/prod/node_modules node_modules
COPY --from=prerelease /usr/src/app/dist ./dist
COPY --from=prerelease /usr/src/app/package.json .

# 创建非root用户
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 bun
USER bun

# 暴露端口
EXPOSE 3000/tcp

# 启动应用
ENTRYPOINT [ "bun", "run", "start" ]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
      - DATABASE_URL=/data/database.sqlite
      - JWT_SECRET=${JWT_SECRET}
      - LOG_LEVEL=info
    volumes:
      - ./data:/data
    depends_on:
      - redis
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped

volumes:
  redis_data:
```

### 部署脚本

```bash
#!/bin/bash
# deploy.sh

set -e

echo "Starting deployment..."

# 构建镜像
echo "Building Docker image..."
docker build -t bun-typescript-app .

# 停止现有容器
echo "Stopping existing containers..."
docker-compose down

# 启动新容器
echo "Starting new containers..."
docker-compose up -d

# 等待服务启动
echo "Waiting for services to start..."
sleep 10

# 健康检查
echo "Performing health check..."
if curl -f http://localhost:3000/health; then
    echo "Deployment successful!"
else
    echo "Deployment failed - health check failed"
    exit 1
fi

echo "Deployment completed successfully!"
```

## 总结

通过本文档的学习，你将掌握：

1. **Bun基础**：理解Bun的核心优势和特性
2. **TypeScript集成**：在Bun环境中使用TypeScript的最佳实践
3. **HTTP服务器**：构建高性能的HTTP服务器和API
4. **中间件系统**：实现CORS、认证、速率限制等功能
5. **数据库集成**：使用SQLite进行数据持久化
6. **缓存策略**：实现内存缓存和缓存装饰器
7. **认证授权**：JWT令牌和会话管理
8. **输入验证**：数据验证和错误处理
9. **测试策略**：单元测试、集成测试、性能测试
10. **部署实践**：Docker容器化和生产环境部署

Bun + TypeScript的组合为现代Web开发提供了极致的性能和开发体验。通过遵循本文档中的最佳实践，你可以构建出高性能、类型安全、易于维护的Web应用程序。
```