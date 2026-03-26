# Edge Computing + TypeScript实践

## 概述

Edge Computing（边缘计算）是一种分布式计算架构，将计算和数据存储更接近数据源和用户。结合TypeScript，我们可以构建高性能、类型安全的边缘应用。

## 核心优势

### 1. 性能优势
- **低延迟**：计算更接近用户，减少网络延迟
- **高可用性**：分布式架构提供更好的容错能力
- **带宽优化**：减少数据传输，节省带宽成本

### 2. TypeScript优势
- **类型安全**：编译时错误检查
- **开发效率**：智能提示和重构支持
- **代码质量**：更好的可维护性和可读性

## 环境配置

### 项目初始化

```json
// package.json
{
  "name": "edge-computing-typescript",
  "version": "1.0.0",
  "description": "Edge Computing with TypeScript",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "dev": "tsx watch src/index.ts",
    "start": "node dist/index.js",
    "test": "jest",
    "lint": "eslint src/**/*.ts",
    "deploy:cloudflare": "wrangler publish",
    "deploy:vercel": "vercel --prod",
    "deploy:netlify": "netlify deploy --prod"
  },
  "dependencies": {
    "@cloudflare/workers-types": "^4.20231218.0",
    "@vercel/edge": "^1.1.1",
    "@netlify/edge-functions": "^2.4.1",
    "hono": "^3.12.0",
    "itty-router": "^4.0.23",
    "zod": "^3.22.4",
    "jose": "^5.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.6",
    "typescript": "^5.3.3",
    "tsx": "^4.7.0",
    "jest": "^29.7.0",
    "@types/jest": "^29.5.11",
    "eslint": "^8.56.0",
    "@typescript-eslint/eslint-plugin": "^6.18.1",
    "@typescript-eslint/parser": "^6.18.1",
    "wrangler": "^3.22.1",
    "vercel": "^33.0.1",
    "netlify-cli": "^17.15.4"
  }
}
```

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "WebWorker"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "removeComments": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "types": ["@cloudflare/workers-types", "@types/jest"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

## 核心类型定义

### 通用类型

```typescript
// src/types/common.ts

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
 * 响应状态码枚举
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
  INTERNAL_SERVER_ERROR = 500,
  BAD_GATEWAY = 502,
  SERVICE_UNAVAILABLE = 503
}

/**
 * 边缘环境类型
 */
export enum EdgeEnvironment {
  CLOUDFLARE_WORKERS = 'cloudflare-workers',
  VERCEL_EDGE = 'vercel-edge',
  NETLIFY_EDGE = 'netlify-edge',
  DENO_DEPLOY = 'deno-deploy'
}

/**
 * 请求上下文接口
 */
export interface RequestContext {
  requestId: string;
  timestamp: number;
  userAgent?: string;
  ip?: string;
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
  environment: EdgeEnvironment;
}

/**
 * API响应接口
 */
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    requestId: string;
    timestamp: number;
    processingTime: number;
  };
}

/**
 * 缓存配置接口
 */
export interface CacheConfig {
  ttl: number; // 生存时间（秒）
  staleWhileRevalidate?: number; // 过期后仍可使用的时间
  tags?: string[]; // 缓存标签
  vary?: string[]; // 变化头
}

/**
 * 地理位置信息接口
 */
export interface GeoLocation {
  country: string;
  region: string;
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
  asn: number;
  organization: string;
}
```

### 边缘函数类型

```typescript
// src/types/edge.ts

/**
 * 边缘函数处理器类型
 */
export type EdgeHandler = (
  request: Request,
  context: RequestContext
) => Promise<Response> | Response;

/**
 * 中间件函数类型
 */
export type Middleware = (
  request: Request,
  context: RequestContext,
  next: () => Promise<Response>
) => Promise<Response>;

/**
 * 路由配置接口
 */
export interface RouteConfig {
  path: string;
  method: HttpMethod;
  handler: EdgeHandler;
  middleware?: Middleware[];
  cache?: CacheConfig;
  rateLimit?: {
    requests: number;
    window: number; // 时间窗口（秒）
  };
}

/**
 * 边缘应用配置接口
 */
export interface EdgeAppConfig {
  cors?: {
    origin: string | string[];
    methods: HttpMethod[];
    headers: string[];
    credentials: boolean;
  };
  security?: {
    contentSecurityPolicy?: string;
    xFrameOptions?: string;
    xContentTypeOptions?: boolean;
    referrerPolicy?: string;
  };
  logging?: {
    level: 'debug' | 'info' | 'warn' | 'error';
    structured: boolean;
  };
}
```

## Cloudflare Workers实现

### 基础框架

```typescript
// src/platforms/cloudflare/worker.ts
import { EdgeHandler, Middleware, RouteConfig, RequestContext, EdgeEnvironment } from '../../types';
import { Router } from './router';
import { Logger } from '../../utils/logger';
import { ResponseBuilder } from '../../utils/response';

/**
 * Cloudflare Workers边缘应用
 */
export class CloudflareWorkerApp {
  private router: Router;
  private middleware: Middleware[];
  private logger: Logger;

  constructor() {
    this.router = new Router();
    this.middleware = [];
    this.logger = new Logger('cloudflare-worker');
  }

  /**
   * 添加全局中间件
   */
  use(middleware: Middleware): void {
    this.middleware.push(middleware);
  }

  /**
   * 添加路由
   */
  route(config: RouteConfig): void {
    this.router.add(config);
  }

  /**
   * 处理请求
   */
  async handle(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    const startTime = Date.now();
    const requestId = crypto.randomUUID();
    
    // 创建请求上下文
    const context: RequestContext = {
      requestId,
      timestamp: startTime,
      userAgent: request.headers.get('User-Agent') || undefined,
      ip: request.headers.get('CF-Connecting-IP') || undefined,
      country: request.headers.get('CF-IPCountry') || undefined,
      region: request.headers.get('CF-Region') || undefined,
      city: request.headers.get('CF-City') || undefined,
      timezone: request.headers.get('CF-Timezone') || undefined,
      environment: EdgeEnvironment.CLOUDFLARE_WORKERS
    };

    try {
      // 记录请求日志
      this.logger.info('Request received', {
        method: request.method,
        url: request.url,
        requestId,
        ip: context.ip,
        country: context.country
      });

      // 查找路由
      const route = this.router.match(request);
      if (!route) {
        return ResponseBuilder.notFound('Route not found');
      }

      // 执行中间件链
      const response = await this.executeMiddleware(
        request,
        context,
        [...this.middleware, ...(route.middleware || [])],
        route.handler
      );

      // 记录响应日志
      const processingTime = Date.now() - startTime;
      this.logger.info('Request completed', {
        requestId,
        status: response.status,
        processingTime
      });

      return response;
    } catch (error) {
      this.logger.error('Request failed', error, { requestId });
      return ResponseBuilder.internalServerError('Internal server error');
    }
  }

  /**
   * 执行中间件链
   */
  private async executeMiddleware(
    request: Request,
    context: RequestContext,
    middleware: Middleware[],
    handler: EdgeHandler
  ): Promise<Response> {
    let index = 0;

    const next = async (): Promise<Response> => {
      if (index < middleware.length) {
        const currentMiddleware = middleware[index++];
        return await currentMiddleware(request, context, next);
      } else {
        return await handler(request, context);
      }
    };

    return await next();
  }
}

/**
 * 路由器实现
 */
class Router {
  private routes: RouteConfig[] = [];

  /**
   * 添加路由
   */
  add(config: RouteConfig): void {
    this.routes.push(config);
  }

  /**
   * 匹配路由
   */
  match(request: Request): RouteConfig | null {
    const url = new URL(request.url);
    const method = request.method as HttpMethod;

    for (const route of this.routes) {
      if (route.method === method && this.matchPath(route.path, url.pathname)) {
        return route;
      }
    }

    return null;
  }

  /**
   * 路径匹配
   */
  private matchPath(pattern: string, path: string): boolean {
    // 简单的路径匹配实现
    const patternParts = pattern.split('/');
    const pathParts = path.split('/');

    if (patternParts.length !== pathParts.length) {
      return false;
    }

    for (let i = 0; i < patternParts.length; i++) {
      const patternPart = patternParts[i];
      const pathPart = pathParts[i];

      if (patternPart.startsWith(':')) {
        // 参数匹配
        continue;
      }

      if (patternPart !== pathPart) {
        return false;
      }
    }

    return true;
  }
}
```

### 中间件实现

```typescript
// src/middleware/cors.ts
import { Middleware } from '../types';

/**
 * CORS中间件配置
 */
export interface CorsOptions {
  origin?: string | string[] | ((origin: string) => boolean);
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

  return async (request, context, next) => {
    const requestOrigin = request.headers.get('Origin');
    
    // 处理预检请求
    if (request.method === 'OPTIONS') {
      const response = new Response(null, { status: 204 });
      
      // 设置CORS头
      setCorsHeaders(response, {
        origin: getOrigin(origin, requestOrigin),
        methods,
        allowedHeaders,
        exposedHeaders,
        credentials,
        maxAge
      });
      
      return response;
    }

    // 处理实际请求
    const response = await next();
    
    // 设置CORS头
    setCorsHeaders(response, {
      origin: getOrigin(origin, requestOrigin),
      methods,
      allowedHeaders,
      exposedHeaders,
      credentials
    });

    return response;
  };
}

/**
 * 设置CORS头
 */
function setCorsHeaders(response: Response, options: any): void {
  if (options.origin) {
    response.headers.set('Access-Control-Allow-Origin', options.origin);
  }
  
  if (options.methods.length > 0) {
    response.headers.set('Access-Control-Allow-Methods', options.methods.join(', '));
  }
  
  if (options.allowedHeaders.length > 0) {
    response.headers.set('Access-Control-Allow-Headers', options.allowedHeaders.join(', '));
  }
  
  if (options.exposedHeaders.length > 0) {
    response.headers.set('Access-Control-Expose-Headers', options.exposedHeaders.join(', '));
  }
  
  if (options.credentials) {
    response.headers.set('Access-Control-Allow-Credentials', 'true');
  }
  
  if (options.maxAge) {
    response.headers.set('Access-Control-Max-Age', options.maxAge.toString());
  }
}

/**
 * 获取允许的源
 */
function getOrigin(origin: any, requestOrigin: string | null): string | null {
  if (origin === '*') {
    return '*';
  }
  
  if (typeof origin === 'string') {
    return origin;
  }
  
  if (Array.isArray(origin)) {
    return origin.includes(requestOrigin || '') ? requestOrigin : null;
  }
  
  if (typeof origin === 'function') {
    return origin(requestOrigin || '') ? requestOrigin : null;
  }
  
  return null;
}
```

```typescript
// src/middleware/auth.ts
import { Middleware } from '../types';
import { ResponseBuilder } from '../utils/response';
import { JWTService } from '../services/jwt';

/**
 * JWT认证中间件
 */
export function jwtAuth(secret: string): Middleware {
  const jwtService = new JWTService(secret);

  return async (request, context, next) => {
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ResponseBuilder.unauthorized('Missing or invalid authorization header');
    }

    const token = authHeader.substring(7);
    
    try {
      const payload = await jwtService.verify(token);
      
      // 将用户信息添加到上下文
      (context as any).user = payload;
      
      return await next();
    } catch (error) {
      return ResponseBuilder.unauthorized('Invalid token');
    }
  };
}

/**
 * API密钥认证中间件
 */
export function apiKeyAuth(validKeys: string[]): Middleware {
  return async (request, context, next) => {
    const apiKey = request.headers.get('X-API-Key');
    
    if (!apiKey || !validKeys.includes(apiKey)) {
      return ResponseBuilder.unauthorized('Invalid API key');
    }
    
    return await next();
  };
}

/**
 * 基础认证中间件
 */
export function basicAuth(username: string, password: string): Middleware {
  const credentials = btoa(`${username}:${password}`);
  
  return async (request, context, next) => {
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Basic ')) {
      return new Response('Unauthorized', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Secure Area"'
        }
      });
    }

    const providedCredentials = authHeader.substring(6);
    
    if (providedCredentials !== credentials) {
      return new Response('Unauthorized', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Secure Area"'
        }
      });
    }
    
    return await next();
  };
}
```

```typescript
// src/middleware/rate-limit.ts
import { Middleware } from '../types';
import { ResponseBuilder } from '../utils/response';

/**
 * 速率限制配置
 */
export interface RateLimitConfig {
  requests: number; // 允许的请求数
  window: number; // 时间窗口（秒）
  keyGenerator?: (request: Request, context: any) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

/**
 * 内存存储的速率限制器
 */
class MemoryRateLimiter {
  private store = new Map<string, { count: number; resetTime: number }>();

  /**
   * 检查是否超过限制
   */
  async isAllowed(key: string, limit: number, window: number): Promise<{
    allowed: boolean;
    count: number;
    remaining: number;
    resetTime: number;
  }> {
    const now = Date.now();
    const windowMs = window * 1000;
    
    let record = this.store.get(key);
    
    if (!record || now > record.resetTime) {
      record = {
        count: 0,
        resetTime: now + windowMs
      };
    }
    
    record.count++;
    this.store.set(key, record);
    
    const allowed = record.count <= limit;
    const remaining = Math.max(0, limit - record.count);
    
    return {
      allowed,
      count: record.count,
      remaining,
      resetTime: record.resetTime
    };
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

/**
 * 速率限制中间件
 */
export function rateLimit(config: RateLimitConfig): Middleware {
  const {
    requests,
    window,
    keyGenerator = (request, context) => context.ip || 'anonymous',
    skipSuccessfulRequests = false,
    skipFailedRequests = false
  } = config;
  
  const limiter = new MemoryRateLimiter();
  
  // 定期清理过期记录
  setInterval(() => limiter.cleanup(), window * 1000);

  return async (request, context, next) => {
    const key = keyGenerator(request, context);
    const result = await limiter.isAllowed(key, requests, window);
    
    if (!result.allowed) {
      return new Response('Too Many Requests', {
        status: 429,
        headers: {
          'X-RateLimit-Limit': requests.toString(),
          'X-RateLimit-Remaining': result.remaining.toString(),
          'X-RateLimit-Reset': Math.ceil(result.resetTime / 1000).toString(),
          'Retry-After': Math.ceil((result.resetTime - Date.now()) / 1000).toString()
        }
      });
    }
    
    const response = await next();
    
    // 添加速率限制头
    response.headers.set('X-RateLimit-Limit', requests.toString());
    response.headers.set('X-RateLimit-Remaining', result.remaining.toString());
    response.headers.set('X-RateLimit-Reset', Math.ceil(result.resetTime / 1000).toString());
    
    return response;
  };
}
```

## 服务层实现

### JWT服务

```typescript
// src/services/jwt.ts
import { SignJWT, jwtVerify, JWTPayload } from 'jose';

/**
 * JWT载荷接口
 */
export interface JWTUserPayload extends JWTPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * JWT服务
 */
export class JWTService {
  private secret: Uint8Array;
  private algorithm = 'HS256';

  constructor(secret: string) {
    this.secret = new TextEncoder().encode(secret);
  }

  /**
   * 生成JWT令牌
   */
  async sign(payload: JWTUserPayload, expiresIn: string = '1h'): Promise<string> {
    const jwt = new SignJWT(payload)
      .setProtectedHeader({ alg: this.algorithm })
      .setIssuedAt()
      .setExpirationTime(expiresIn);

    return await jwt.sign(this.secret);
  }

  /**
   * 验证JWT令牌
   */
  async verify(token: string): Promise<JWTUserPayload> {
    const { payload } = await jwtVerify(token, this.secret);
    return payload as JWTUserPayload;
  }

  /**
   * 解码JWT令牌（不验证）
   */
  decode(token: string): JWTUserPayload | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }

      const payload = JSON.parse(atob(parts[1]));
      return payload as JWTUserPayload;
    } catch {
      return null;
    }
  }

  /**
   * 刷新令牌
   */
  async refresh(token: string, expiresIn: string = '1h'): Promise<string> {
    const payload = await this.verify(token);
    
    // 移除时间相关的声明
    delete payload.iat;
    delete payload.exp;
    delete payload.nbf;
    
    return await this.sign(payload as JWTUserPayload, expiresIn);
  }
}
```

### 缓存服务

```typescript
// src/services/cache.ts
import { CacheConfig } from '../types';

/**
 * 缓存键接口
 */
export interface CacheKey {
  key: string;
  tags?: string[];
}

/**
 * 缓存项接口
 */
export interface CacheItem<T = any> {
  value: T;
  expiresAt: number;
  tags: string[];
  createdAt: number;
}

/**
 * 边缘缓存服务
 */
export class EdgeCacheService {
  private cache = new Map<string, CacheItem>();
  private tagIndex = new Map<string, Set<string>>();

  /**
   * 获取缓存项
   */
  async get<T>(key: string): Promise<T | null> {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    if (Date.now() > item.expiresAt) {
      this.delete(key);
      return null;
    }
    
    return item.value as T;
  }

  /**
   * 设置缓存项
   */
  async set<T>(key: string, value: T, config: CacheConfig): Promise<void> {
    const now = Date.now();
    const expiresAt = now + (config.ttl * 1000);
    const tags = config.tags || [];
    
    const item: CacheItem<T> = {
      value,
      expiresAt,
      tags,
      createdAt: now
    };
    
    this.cache.set(key, item);
    
    // 更新标签索引
    for (const tag of tags) {
      if (!this.tagIndex.has(tag)) {
        this.tagIndex.set(tag, new Set());
      }
      this.tagIndex.get(tag)!.add(key);
    }
  }

  /**
   * 删除缓存项
   */
  async delete(key: string): Promise<boolean> {
    const item = this.cache.get(key);
    
    if (!item) {
      return false;
    }
    
    // 从标签索引中移除
    for (const tag of item.tags) {
      const tagKeys = this.tagIndex.get(tag);
      if (tagKeys) {
        tagKeys.delete(key);
        if (tagKeys.size === 0) {
          this.tagIndex.delete(tag);
        }
      }
    }
    
    return this.cache.delete(key);
  }

  /**
   * 根据标签删除缓存项
   */
  async deleteByTag(tag: string): Promise<number> {
    const keys = this.tagIndex.get(tag);
    
    if (!keys) {
      return 0;
    }
    
    let deletedCount = 0;
    for (const key of keys) {
      if (await this.delete(key)) {
        deletedCount++;
      }
    }
    
    return deletedCount;
  }

  /**
   * 清空所有缓存
   */
  async clear(): Promise<void> {
    this.cache.clear();
    this.tagIndex.clear();
  }

  /**
   * 获取缓存统计信息
   */
  getStats(): {
    size: number;
    tags: number;
    hitRate: number;
    memoryUsage: number;
  } {
    return {
      size: this.cache.size,
      tags: this.tagIndex.size,
      hitRate: 0, // 需要实现命中率统计
      memoryUsage: 0 // 需要实现内存使用统计
    };
  }

  /**
   * 清理过期缓存
   */
  cleanup(): void {
    const now = Date.now();
    const expiredKeys: string[] = [];
    
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expiresAt) {
        expiredKeys.push(key);
      }
    }
    
    for (const key of expiredKeys) {
      this.delete(key);
    }
  }
}

/**
 * 缓存装饰器
 */
export function cached(config: CacheConfig) {
  const cacheService = new EdgeCacheService();
  
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value;
    
    descriptor.value = async function (...args: any[]) {
      const cacheKey = `${target.constructor.name}:${propertyName}:${JSON.stringify(args)}`;
      
      // 尝试从缓存获取
      const cachedResult = await cacheService.get(cacheKey);
      if (cachedResult !== null) {
        return cachedResult;
      }
      
      // 执行原方法
      const result = await method.apply(this, args);
      
      // 存储到缓存
      await cacheService.set(cacheKey, result, config);
      
      return result;
    };
  };
}
```

## 工具类实现

### 响应构建器

```typescript
// src/utils/response.ts
import { APIResponse, StatusCode } from '../types';

/**
 * 响应构建器
 */
export class ResponseBuilder {
  /**
   * 成功响应
   */
  static success<T>(data: T, meta?: any): Response {
    const response: APIResponse<T> = {
      success: true,
      data,
      meta
    };
    
    return new Response(JSON.stringify(response), {
      status: StatusCode.OK,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 创建成功响应
   */
  static created<T>(data: T, meta?: any): Response {
    const response: APIResponse<T> = {
      success: true,
      data,
      meta
    };
    
    return new Response(JSON.stringify(response), {
      status: StatusCode.CREATED,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 无内容响应
   */
  static noContent(): Response {
    return new Response(null, {
      status: StatusCode.NO_CONTENT
    });
  }

  /**
   * 错误响应
   */
  static error(message: string, status: number = StatusCode.BAD_REQUEST, code: string = 'ERROR'): Response {
    const response: APIResponse = {
      success: false,
      error: {
        code,
        message
      }
    };
    
    return new Response(JSON.stringify(response), {
      status,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 验证错误响应
   */
  static validationError(details: any[]): Response {
    const response: APIResponse = {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details
      }
    };
    
    return new Response(JSON.stringify(response), {
      status: StatusCode.BAD_REQUEST,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * 未授权响应
   */
  static unauthorized(message: string = 'Unauthorized'): Response {
    return ResponseBuilder.error(message, StatusCode.UNAUTHORIZED, 'UNAUTHORIZED');
  }

  /**
   * 禁止访问响应
   */
  static forbidden(message: string = 'Forbidden'): Response {
    return ResponseBuilder.error(message, StatusCode.FORBIDDEN, 'FORBIDDEN');
  }

  /**
   * 未找到响应
   */
  static notFound(message: string = 'Not found'): Response {
    return ResponseBuilder.error(message, StatusCode.NOT_FOUND, 'NOT_FOUND');
  }

  /**
   * 内部服务器错误响应
   */
  static internalServerError(message: string = 'Internal server error'): Response {
    return ResponseBuilder.error(message, StatusCode.INTERNAL_SERVER_ERROR, 'INTERNAL_ERROR');
  }

  /**
   * 重定向响应
   */
  static redirect(url: string, permanent: boolean = false): Response {
    return new Response(null, {
      status: permanent ? 301 : 302,
      headers: {
        'Location': url
      }
    });
  }

  /**
   * 文件响应
   */
  static file(content: ArrayBuffer | Uint8Array | string, contentType: string, filename?: string): Response {
    const headers: Record<string, string> = {
      'Content-Type': contentType
    };
    
    if (filename) {
      headers['Content-Disposition'] = `attachment; filename="${filename}"`;
    }
    
    return new Response(content, { headers });
  }

  /**
   * 流响应
   */
  static stream(stream: ReadableStream, contentType: string = 'application/octet-stream'): Response {
    return new Response(stream, {
      headers: {
        'Content-Type': contentType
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
 * 日志条目接口
 */
export interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  context?: string;
  meta?: any;
  requestId?: string;
}

/**
 * 边缘日志器
 */
export class Logger {
  private context: string;
  private level: LogLevel;

  constructor(context: string = 'EdgeApp', level: LogLevel = LogLevel.INFO) {
    this.context = context;
    this.level = level;
  }

  /**
   * 调试日志
   */
  debug(message: string, meta?: any): void {
    if (this.level <= LogLevel.DEBUG) {
      this.log(LogLevel.DEBUG, message, meta);
    }
  }

  /**
   * 信息日志
   */
  info(message: string, meta?: any): void {
    if (this.level <= LogLevel.INFO) {
      this.log(LogLevel.INFO, message, meta);
    }
  }

  /**
   * 警告日志
   */
  warn(message: string, meta?: any): void {
    if (this.level <= LogLevel.WARN) {
      this.log(LogLevel.WARN, message, meta);
    }
  }

  /**
   * 错误日志
   */
  error(message: string, error?: Error | any, meta?: any): void {
    if (this.level <= LogLevel.ERROR) {
      const errorMeta = error instanceof Error ? {
        name: error.name,
        message: error.message,
        stack: error.stack,
        ...meta
      } : { error, ...meta };
      
      this.log(LogLevel.ERROR, message, errorMeta);
    }
  }

  /**
   * 记录日志
   */
  private log(level: LogLevel, message: string, meta?: any): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: LogLevel[level],
      message,
      context: this.context,
      meta
    };

    console.log(JSON.stringify(entry));
  }

  /**
   * 创建子日志器
   */
  child(context: string): Logger {
    return new Logger(`${this.context}:${context}`, this.level);
  }

  /**
   * 设置日志级别
   */
  setLevel(level: LogLevel): void {
    this.level = level;
  }
}
```

## 实际应用示例

### API服务示例

```typescript
// src/handlers/api.ts
import { CloudflareWorkerApp } from '../platforms/cloudflare/worker';
import { cors } from '../middleware/cors';
import { jwtAuth } from '../middleware/auth';
import { rateLimit } from '../middleware/rate-limit';
import { HttpMethod } from '../types';
import { ResponseBuilder } from '../utils/response';
import { UserService } from '../services/user';
import { z } from 'zod';

// 创建应用实例
const app = new CloudflareWorkerApp();

// 添加全局中间件
app.use(cors({
  origin: ['https://example.com', 'https://app.example.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(rateLimit({
  requests: 100,
  window: 60 // 1分钟
}));

// 用户数据验证模式
const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
  age: z.number().min(0).max(150).optional()
});

const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  age: z.number().min(0).max(150).optional()
});

// 用户服务实例
const userService = new UserService();

// 公开路由
app.route({
  path: '/api/health',
  method: HttpMethod.GET,
  handler: async (request, context) => {
    return ResponseBuilder.success({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      environment: context.environment,
      region: context.country
    });
  }
});

// 用户注册
app.route({
  path: '/api/users',
  method: HttpMethod.POST,
  handler: async (request, context) => {
    try {
      const body = await request.json();
      const validatedData = createUserSchema.parse(body);
      
      const user = await userService.createUser(validatedData);
      
      return ResponseBuilder.created(user, {
        requestId: context.requestId,
        timestamp: context.timestamp
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return ResponseBuilder.validationError(error.errors);
      }
      throw error;
    }
  },
  rateLimit: {
    requests: 5,
    window: 60 // 注册限制更严格
  }
});

// 受保护的路由
app.route({
  path: '/api/users/:id',
  method: HttpMethod.GET,
  middleware: [jwtAuth('your-secret-key')],
  handler: async (request, context) => {
    const url = new URL(request.url);
    const userId = url.pathname.split('/').pop();
    
    if (!userId) {
      return ResponseBuilder.badRequest('User ID is required');
    }
    
    const user = await userService.getUserById(userId);
    
    if (!user) {
      return ResponseBuilder.notFound('User not found');
    }
    
    return ResponseBuilder.success(user);
  },
  cache: {
    ttl: 300, // 5分钟缓存
    tags: ['user']
  }
});

app.route({
  path: '/api/users/:id',
  method: HttpMethod.PUT,
  middleware: [jwtAuth('your-secret-key')],
  handler: async (request, context) => {
    try {
      const url = new URL(request.url);
      const userId = url.pathname.split('/').pop();
      
      if (!userId) {
        return ResponseBuilder.badRequest('User ID is required');
      }
      
      const body = await request.json();
      const validatedData = updateUserSchema.parse(body);
      
      const user = await userService.updateUser(userId, validatedData);
      
      if (!user) {
        return ResponseBuilder.notFound('User not found');
      }
      
      return ResponseBuilder.success(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return ResponseBuilder.validationError(error.errors);
      }
      throw error;
    }
  }
});

app.route({
  path: '/api/users/:id',
  method: HttpMethod.DELETE,
  middleware: [jwtAuth('your-secret-key')],
  handler: async (request, context) => {
    const url = new URL(request.url);
    const userId = url.pathname.split('/').pop();
    
    if (!userId) {
      return ResponseBuilder.badRequest('User ID is required');
    }
    
    const deleted = await userService.deleteUser(userId);
    
    if (!deleted) {
      return ResponseBuilder.notFound('User not found');
    }
    
    return ResponseBuilder.noContent();
  }
});

// 导出处理器
export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    return app.handle(request, env, ctx);
  }
};
```

### 图像处理服务

```typescript
// src/handlers/image-processor.ts
import { CloudflareWorkerApp } from '../platforms/cloudflare/worker';
import { HttpMethod } from '../types';
import { ResponseBuilder } from '../utils/response';
import { ImageProcessor } from '../services/image-processor';

const app = new CloudflareWorkerApp();
const imageProcessor = new ImageProcessor();

// 图像调整大小
app.route({
  path: '/api/images/resize',
  method: HttpMethod.POST,
  handler: async (request, context) => {
    try {
      const formData = await request.formData();
      const file = formData.get('image') as File;
      const width = parseInt(formData.get('width') as string);
      const height = parseInt(formData.get('height') as string);
      
      if (!file || !width || !height) {
        return ResponseBuilder.badRequest('Missing required parameters');
      }
      
      const imageBuffer = await file.arrayBuffer();
      const resizedImage = await imageProcessor.resize(imageBuffer, width, height);
      
      return ResponseBuilder.file(
        resizedImage,
        'image/jpeg',
        `resized_${file.name}`
      );
    } catch (error) {
      return ResponseBuilder.internalServerError('Image processing failed');
    }
  },
  rateLimit: {
    requests: 10,
    window: 60
  }
});

// 图像格式转换
app.route({
  path: '/api/images/convert',
  method: HttpMethod.POST,
  handler: async (request, context) => {
    try {
      const formData = await request.formData();
      const file = formData.get('image') as File;
      const format = formData.get('format') as string;
      
      if (!file || !format) {
        return ResponseBuilder.badRequest('Missing required parameters');
      }
      
      const imageBuffer = await file.arrayBuffer();
      const convertedImage = await imageProcessor.convert(imageBuffer, format);
      
      return ResponseBuilder.file(
        convertedImage,
        `image/${format}`,
        `converted_${file.name.split('.')[0]}.${format}`
      );
    } catch (error) {
      return ResponseBuilder.internalServerError('Image conversion failed');
    }
  }
});

export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    return app.handle(request, env, ctx);
  }
};
```

## 部署配置

### Cloudflare Workers配置

```toml
# wrangler.toml
name = "edge-computing-typescript"
main = "src/index.ts"
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

[build]
command = "npm run build"

[env.production]
name = "edge-computing-typescript-prod"
vars = { ENVIRONMENT = "production" }

[env.staging]
name = "edge-computing-typescript-staging"
vars = { ENVIRONMENT = "staging" }

[[kv_namespaces]]
binding = "CACHE"
id = "your-kv-namespace-id"
preview_id = "your-preview-kv-namespace-id"

[[r2_buckets]]
binding = "STORAGE"
bucket_name = "your-r2-bucket"
preview_bucket_name = "your-preview-r2-bucket"
```

### Vercel Edge配置

```json
// vercel.json
{
  "functions": {
    "api/edge/**/*.ts": {
      "runtime": "edge"
    }
  },
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/edge/$1"
    }
  ]
}
```

### Netlify Edge配置

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[edge_functions]]
  function = "api"
  path = "/api/*"

[context.production.environment]
  NODE_ENV = "production"

[context.deploy-preview.environment]
  NODE_ENV = "staging"
```

## 性能优化

### 1. 冷启动优化

```typescript
// src/utils/warm-up.ts

/**
 * 预热管理器
 */
export class WarmUpManager {
  private static initialized = false;
  private static initPromise: Promise<void> | null = null;

  /**
   * 初始化应用
   */
  static async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = this.doInitialize();
    await this.initPromise;
  }

  /**
   * 执行初始化
   */
  private static async doInitialize(): Promise<void> {
    // 预加载配置
    await this.preloadConfig();
    
    // 预热服务
    await this.warmUpServices();
    
    // 预编译正则表达式
    await this.precompileRegex();
    
    this.initialized = true;
  }

  /**
   * 预加载配置
   */
  private static async preloadConfig(): Promise<void> {
    // 预加载环境变量和配置
  }

  /**
   * 预热服务
   */
  private static async warmUpServices(): Promise<void> {
    // 预热数据库连接、缓存等
  }

  /**
   * 预编译正则表达式
   */
  private static async precompileRegex(): Promise<void> {
    // 预编译常用的正则表达式
  }
}
```

### 2. 内存优化

```typescript
// src/utils/memory-optimizer.ts

/**
 * 内存优化器
 */
export class MemoryOptimizer {
  private static readonly MAX_CACHE_SIZE = 100;
  private static cache = new Map<string, any>();
  private static accessCount = new Map<string, number>();

  /**
   * 智能缓存
   */
  static set(key: string, value: any): void {
    // 如果缓存已满，清理最少使用的项
    if (this.cache.size >= this.MAX_CACHE_SIZE) {
      this.evictLeastUsed();
    }

    this.cache.set(key, value);
    this.accessCount.set(key, 0);
  }

  /**
   * 获取缓存
   */
  static get(key: string): any {
    const value = this.cache.get(key);
    if (value !== undefined) {
      // 增加访问计数
      const count = this.accessCount.get(key) || 0;
      this.accessCount.set(key, count + 1);
    }
    return value;
  }

  /**
   * 清理最少使用的项
   */
  private static evictLeastUsed(): void {
    let leastUsedKey = '';
    let leastUsedCount = Infinity;

    for (const [key, count] of this.accessCount.entries()) {
      if (count < leastUsedCount) {
        leastUsedCount = count;
        leastUsedKey = key;
      }
    }

    if (leastUsedKey) {
      this.cache.delete(leastUsedKey);
      this.accessCount.delete(leastUsedKey);
    }
  }

  /**
   * 清理内存
   */
  static cleanup(): void {
    this.cache.clear();
    this.accessCount.clear();
  }

  /**
   * 获取内存使用情况
   */
  static getMemoryUsage(): {
    cacheSize: number;
    maxCacheSize: number;
    utilizationRate: number;
  } {
    return {
      cacheSize: this.cache.size,
      maxCacheSize: this.MAX_CACHE_SIZE,
      utilizationRate: this.cache.size / this.MAX_CACHE_SIZE
    };
  }
}
```

## 监控和调试

### 性能监控

```typescript
// src/utils/performance-monitor.ts

/**
 * 性能指标接口
 */
export interface PerformanceMetrics {
  requestCount: number;
  averageResponseTime: number;
  errorRate: number;
  memoryUsage: number;
  cacheHitRate: number;
}

/**
 * 性能监控器
 */
export class PerformanceMonitor {
  private static metrics: PerformanceMetrics = {
    requestCount: 0,
    averageResponseTime: 0,
    errorRate: 0,
    memoryUsage: 0,
    cacheHitRate: 0
  };
  
  private static responseTimes: number[] = [];
  private static errorCount = 0;
  private static cacheHits = 0;
  private static cacheMisses = 0;

  /**
   * 记录请求
   */
  static recordRequest(responseTime: number, isError: boolean = false): void {
    this.metrics.requestCount++;
    this.responseTimes.push(responseTime);
    
    if (isError) {
      this.errorCount++;
    }
    
    // 保持最近1000个响应时间
    if (this.responseTimes.length > 1000) {
      this.responseTimes.shift();
    }
    
    this.updateMetrics();
  }

  /**
   * 记录缓存命中
   */
  static recordCacheHit(): void {
    this.cacheHits++;
    this.updateMetrics();
  }

  /**
   * 记录缓存未命中
   */
  static recordCacheMiss(): void {
    this.cacheMisses++;
    this.updateMetrics();
  }

  /**
   * 更新指标
   */
  private static updateMetrics(): void {
    // 计算平均响应时间
    if (this.responseTimes.length > 0) {
      const sum = this.responseTimes.reduce((a, b) => a + b, 0);
      this.metrics.averageResponseTime = sum / this.responseTimes.length;
    }
    
    // 计算错误率
    this.metrics.errorRate = this.metrics.requestCount > 0 
      ? this.errorCount / this.metrics.requestCount 
      : 0;
    
    // 计算缓存命中率
    const totalCacheRequests = this.cacheHits + this.cacheMisses;
    this.metrics.cacheHitRate = totalCacheRequests > 0 
      ? this.cacheHits / totalCacheRequests 
      : 0;
  }

  /**
   * 获取指标
   */
  static getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  /**
   * 重置指标
   */
  static reset(): void {
    this.metrics = {
      requestCount: 0,
      averageResponseTime: 0,
      errorRate: 0,
      memoryUsage: 0,
      cacheHitRate: 0
    };
    
    this.responseTimes = [];
    this.errorCount = 0;
    this.cacheHits = 0;
    this.cacheMisses = 0;
  }
}

/**
 * 性能监控装饰器
 */
export function monitored(target: any, propertyName: string, descriptor: PropertyDescriptor) {
  const method = descriptor.value;
  
  descriptor.value = async function (...args: any[]) {
    const startTime = Date.now();
    let isError = false;
    
    try {
      const result = await method.apply(this, args);
      return result;
    } catch (error) {
      isError = true;
      throw error;
    } finally {
      const responseTime = Date.now() - startTime;
      PerformanceMonitor.recordRequest(responseTime, isError);
    }
  };
}
```

### 错误追踪

```typescript
// src/utils/error-tracker.ts

/**
 * 错误信息接口
 */
export interface ErrorInfo {
  id: string;
  message: string;
  stack?: string;
  timestamp: number;
  requestId?: string;
  userAgent?: string;
  url?: string;
  userId?: string;
  context?: any;
}

/**
 * 错误追踪器
 */
export class ErrorTracker {
  private static errors: ErrorInfo[] = [];
  private static readonly MAX_ERRORS = 100;

  /**
   * 记录错误
   */
  static track(error: Error, context?: any): string {
    const errorId = crypto.randomUUID();
    
    const errorInfo: ErrorInfo = {
      id: errorId,
      message: error.message,
      stack: error.stack,
      timestamp: Date.now(),
      context
    };
    
    this.errors.push(errorInfo);
    
    // 保持最近的错误记录
    if (this.errors.length > this.MAX_ERRORS) {
      this.errors.shift();
    }
    
    // 发送到外部监控服务（如果配置了）
    this.sendToMonitoring(errorInfo);
    
    return errorId;
  }

  /**
   * 获取错误列表
   */
  static getErrors(): ErrorInfo[] {
    return [...this.errors];
  }

  /**
   * 获取特定错误
   */
  static getError(id: string): ErrorInfo | null {
    return this.errors.find(error => error.id === id) || null;
  }

  /**
   * 清理错误记录
   */
  static clear(): void {
    this.errors = [];
  }

  /**
   * 发送到监控服务
   */
  private static async sendToMonitoring(errorInfo: ErrorInfo): Promise<void> {
    // 实现发送到外部监控服务的逻辑
    // 例如：Sentry, DataDog, CloudWatch等
  }
}
```

## 测试策略

### 单元测试

```typescript
// src/__tests__/response-builder.test.ts
import { ResponseBuilder } from '../utils/response';
import { StatusCode } from '../types';

describe('ResponseBuilder', () => {
  describe('success', () => {
    it('should create a successful response', async () => {
      const data = { message: 'Hello World' };
      const response = ResponseBuilder.success(data);
      
      expect(response.status).toBe(StatusCode.OK);
      expect(response.headers.get('Content-Type')).toBe('application/json');
      
      const body = await response.json();
      expect(body.success).toBe(true);
      expect(body.data).toEqual(data);
    });
  });

  describe('error', () => {
    it('should create an error response', async () => {
      const message = 'Something went wrong';
      const response = ResponseBuilder.error(message);
      
      expect(response.status).toBe(StatusCode.BAD_REQUEST);
      
      const body = await response.json();
      expect(body.success).toBe(false);
      expect(body.error.message).toBe(message);
    });
  });

  describe('notFound', () => {
    it('should create a not found response', async () => {
      const response = ResponseBuilder.notFound();
      
      expect(response.status).toBe(StatusCode.NOT_FOUND);
      
      const body = await response.json();
      expect(body.success).toBe(false);
      expect(body.error.code).toBe('NOT_FOUND');
    });
  });
});
```

### 集成测试

```typescript
// src/__tests__/api.integration.test.ts
import { CloudflareWorkerApp } from '../platforms/cloudflare/worker';
import { HttpMethod } from '../types';
import { ResponseBuilder } from '../utils/response';

describe('API Integration Tests', () => {
  let app: CloudflareWorkerApp;
  
  beforeEach(() => {
    app = new CloudflareWorkerApp();
    
    // 添加测试路由
    app.route({
      path: '/test',
      method: HttpMethod.GET,
      handler: async (request, context) => {
        return ResponseBuilder.success({ message: 'Test successful' });
      }
    });
  });

  it('should handle GET request', async () => {
    const request = new Request('https://example.com/test', {
      method: 'GET'
    });
    
    const response = await app.handle(request, {}, {} as ExecutionContext);
    
    expect(response.status).toBe(200);
    
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.message).toBe('Test successful');
  });

  it('should return 404 for unknown routes', async () => {
    const request = new Request('https://example.com/unknown', {
      method: 'GET'
    });
    
    const response = await app.handle(request, {}, {} as ExecutionContext);
    
    expect(response.status).toBe(404);
  });
});
```

### 性能测试

```typescript
// src/__tests__/performance.test.ts
import { PerformanceMonitor } from '../utils/performance-monitor';

describe('Performance Tests', () => {
  beforeEach(() => {
    PerformanceMonitor.reset();
  });

  it('should track request metrics', () => {
    // 模拟请求
    PerformanceMonitor.recordRequest(100, false);
    PerformanceMonitor.recordRequest(200, false);
    PerformanceMonitor.recordRequest(150, true);
    
    const metrics = PerformanceMonitor.getMetrics();
    
    expect(metrics.requestCount).toBe(3);
    expect(metrics.averageResponseTime).toBe(150);
    expect(metrics.errorRate).toBeCloseTo(0.33, 2);
  });

  it('should track cache metrics', () => {
    PerformanceMonitor.recordCacheHit();
    PerformanceMonitor.recordCacheHit();
    PerformanceMonitor.recordCacheMiss();
    
    const metrics = PerformanceMonitor.getMetrics();
    
    expect(metrics.cacheHitRate).toBeCloseTo(0.67, 2);
  });
});
```

## 最佳实践

### 1. 安全最佳实践

```typescript
// src/utils/security.ts

/**
 * 安全工具类
 */
export class SecurityUtils {
  /**
   * 清理用户输入
   */
  static sanitizeInput(input: string): string {
    return input
      .replace(/[<>"'&]/g, (match) => {
        const entities: Record<string, string> = {
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#x27;',
          '&': '&amp;'
        };
        return entities[match];
      });
  }

  /**
   * 验证CSRF令牌
   */
  static validateCSRFToken(token: string, expected: string): boolean {
    return token === expected;
  }

  /**
   * 生成安全的随机字符串
   */
  static generateSecureRandom(length: number = 32): string {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  /**
   * 验证请求来源
   */
  static validateOrigin(origin: string, allowedOrigins: string[]): boolean {
    return allowedOrigins.includes(origin);
  }

  /**
   * 设置安全头
   */
  static setSecurityHeaders(response: Response): void {
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-XSS-Protection', '1; mode=block');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set('Content-Security-Policy', "default-src 'self'");
  }
}
```

### 2. 代码组织最佳实践

```typescript
// src/core/base-handler.ts

/**
 * 基础处理器抽象类
 */
export abstract class BaseHandler {
  protected logger: Logger;
  
  constructor(context: string) {
    this.logger = new Logger(context);
  }

  /**
   * 处理请求的模板方法
   */
  async handle(request: Request, context: RequestContext): Promise<Response> {
    try {
      // 预处理
      await this.preProcess(request, context);
      
      // 验证请求
      await this.validateRequest(request, context);
      
      // 执行业务逻辑
      const result = await this.execute(request, context);
      
      // 后处理
      await this.postProcess(result, context);
      
      return result;
    } catch (error) {
      return this.handleError(error, context);
    }
  }

  /**
   * 预处理钩子
   */
  protected async preProcess(request: Request, context: RequestContext): Promise<void> {
    // 子类可以重写
  }

  /**
   * 验证请求
   */
  protected async validateRequest(request: Request, context: RequestContext): Promise<void> {
    // 子类可以重写
  }

  /**
   * 执行业务逻辑（抽象方法）
   */
  protected abstract execute(request: Request, context: RequestContext): Promise<Response>;

  /**
   * 后处理钩子
   */
  protected async postProcess(response: Response, context: RequestContext): Promise<void> {
    // 子类可以重写
  }

  /**
   * 错误处理
   */
  protected handleError(error: Error, context: RequestContext): Response {
    this.logger.error('Handler error', error, { requestId: context.requestId });
    return ResponseBuilder.internalServerError('Internal server error');
  }
}
```

### 3. 配置管理最佳实践

```typescript
// src/config/app-config.ts

/**
 * 应用配置接口
 */
export interface AppConfig {
  environment: 'development' | 'staging' | 'production';
  logging: {
    level: LogLevel;
    structured: boolean;
  };
  security: {
    jwtSecret: string;
    allowedOrigins: string[];
    rateLimits: {
      global: { requests: number; window: number };
      auth: { requests: number; window: number };
    };
  };
  cache: {
    defaultTTL: number;
    maxSize: number;
  };
  monitoring: {
    enabled: boolean;
    endpoint?: string;
    apiKey?: string;
  };
}

/**
 * 配置管理器
 */
export class ConfigManager {
  private static config: AppConfig;

  /**
   * 初始化配置
   */
  static initialize(env: Record<string, string>): void {
    this.config = {
      environment: (env.ENVIRONMENT as any) || 'development',
      logging: {
        level: this.parseLogLevel(env.LOG_LEVEL),
        structured: env.STRUCTURED_LOGGING === 'true'
      },
      security: {
        jwtSecret: env.JWT_SECRET || 'default-secret',
        allowedOrigins: env.ALLOWED_ORIGINS?.split(',') || ['*'],
        rateLimits: {
          global: {
            requests: parseInt(env.GLOBAL_RATE_LIMIT_REQUESTS || '100'),
            window: parseInt(env.GLOBAL_RATE_LIMIT_WINDOW || '60')
          },
          auth: {
            requests: parseInt(env.AUTH_RATE_LIMIT_REQUESTS || '5'),
            window: parseInt(env.AUTH_RATE_LIMIT_WINDOW || '60')
          }
        }
      },
      cache: {
        defaultTTL: parseInt(env.CACHE_DEFAULT_TTL || '300'),
        maxSize: parseInt(env.CACHE_MAX_SIZE || '100')
      },
      monitoring: {
        enabled: env.MONITORING_ENABLED === 'true',
        endpoint: env.MONITORING_ENDPOINT,
        apiKey: env.MONITORING_API_KEY
      }
    };
  }

  /**
   * 获取配置
   */
  static getConfig(): AppConfig {
    if (!this.config) {
      throw new Error('Configuration not initialized');
    }
    return this.config;
  }

  /**
   * 解析日志级别
   */
  private static parseLogLevel(level?: string): LogLevel {
    switch (level?.toLowerCase()) {
      case 'debug': return LogLevel.DEBUG;
      case 'info': return LogLevel.INFO;
      case 'warn': return LogLevel.WARN;
      case 'error': return LogLevel.ERROR;
      default: return LogLevel.INFO;
    }
  }
}
```

## 总结

通过本文档的学习，你将掌握：

1. **边缘计算基础**：理解边缘计算的核心概念和优势
2. **TypeScript集成**：在边缘环境中使用TypeScript的最佳实践
3. **多平台支持**：支持Cloudflare Workers、Vercel Edge、Netlify Edge等平台
4. **中间件系统**：实现CORS、认证、速率限制等通用功能
5. **服务层设计**：JWT服务、缓存服务等核心服务的实现
6. **性能优化**：冷启动优化、内存管理、缓存策略等
7. **监控和调试**：性能监控、错误追踪、日志管理
8. **测试策略**：单元测试、集成测试、性能测试
9. **安全最佳实践**：输入验证、安全头设置、CSRF防护
10. **代码组织**：模块化设计、配置管理、错误处理

Edge Computing + TypeScript的组合为现代Web应用提供了强大的边缘计算能力，能够显著提升用户体验和应用性能。通过遵循本文档中的最佳实践，你可以构建出高性能、可扩展、类型安全的边缘应用。