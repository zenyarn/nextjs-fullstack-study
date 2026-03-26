# Node.js后端集成

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 掌握Node.js与TypeScript的深度集成
- 学会Express/Fastify框架的TypeScript配置
- 理解数据库ORM的类型安全实现
- 掌握API设计的类型安全最佳实践
- 学会中间件和插件的TypeScript开发
- 理解微服务架构的TypeScript实现
- 掌握测试和部署的TypeScript配置
- 学会性能优化和监控技巧

## 🚀 项目初始化与配置

### 基础项目结构

```typescript
// package.json - 项目依赖配置
{
  "name": "typescript-node-api",
  "version": "1.0.0",
  "description": "TypeScript Node.js API Server",
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix",
    "format": "prettier --write src/**/*.ts",
    "typecheck": "tsc --noEmit",
    "docker:build": "docker build -t typescript-node-api .",
    "docker:run": "docker run -p 3000:3000 typescript-node-api"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "compression": "^1.7.4",
    "morgan": "^1.10.0",
    "dotenv": "^16.3.1",
    "joi": "^17.11.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "prisma": "^5.6.0",
    "@prisma/client": "^5.6.0",
    "redis": "^4.6.10",
    "winston": "^3.11.0",
    "swagger-jsdoc": "^6.2.8",
    "swagger-ui-express": "^5.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.8.10",
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "@types/compression": "^1.7.5",
    "@types/morgan": "^1.9.9",
    "@types/bcryptjs": "^2.4.6",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/swagger-jsdoc": "^6.0.4",
    "@types/swagger-ui-express": "^4.1.6",
    "@types/jest": "^29.5.8",
    "@types/supertest": "^2.0.16",
    "typescript": "^5.2.2",
    "tsx": "^4.1.4",
    "jest": "^29.7.0",
    "ts-jest": "^29.1.1",
    "supertest": "^6.3.3",
    "eslint": "^8.53.0",
    "@typescript-eslint/parser": "^6.10.0",
    "@typescript-eslint/eslint-plugin": "^6.10.0",
    "prettier": "^3.0.3",
    "husky": "^8.0.3",
    "lint-staged": "^15.0.2"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=8.0.0"
  }
}
```

```typescript
// tsconfig.json - TypeScript配置
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "CommonJS",
    "moduleResolution": "node",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "removeComments": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "allowUnusedLabels": false,
    "allowUnreachableCode": false,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@/config/*": ["src/config/*"],
      "@/controllers/*": ["src/controllers/*"],
      "@/middleware/*": ["src/middleware/*"],
      "@/models/*": ["src/models/*"],
      "@/routes/*": ["src/routes/*"],
      "@/services/*": ["src/services/*"],
      "@/utils/*": ["src/utils/*"],
      "@/types/*": ["src/types/*"]
    },
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  },
  "include": [
    "src/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "**/*.test.ts",
    "**/*.spec.ts"
  ]
}
```

### 环境配置

```typescript
// src/config/env.ts - 环境变量配置
import dotenv from 'dotenv';
import Joi from 'joi';

// 加载环境变量
dotenv.config();

/**
 * 环境变量验证模式
 */
const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(3000),
  HOST: Joi.string().default('localhost'),
  
  // 数据库配置
  DATABASE_URL: Joi.string().required(),
  
  // Redis配置
  REDIS_URL: Joi.string().default('redis://localhost:6379'),
  
  // JWT配置
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().default('7d'),
  JWT_REFRESH_SECRET: Joi.string().required(),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('30d'),
  
  // 加密配置
  BCRYPT_ROUNDS: Joi.number().default(12),
  
  // API配置
  API_PREFIX: Joi.string().default('/api/v1'),
  API_RATE_LIMIT_WINDOW: Joi.number().default(15 * 60 * 1000), // 15分钟
  API_RATE_LIMIT_MAX: Joi.number().default(100),
  
  // 文件上传配置
  UPLOAD_MAX_SIZE: Joi.number().default(10 * 1024 * 1024), // 10MB
  UPLOAD_ALLOWED_TYPES: Joi.string().default('image/jpeg,image/png,image/gif'),
  
  // 邮件配置
  SMTP_HOST: Joi.string(),
  SMTP_PORT: Joi.number().default(587),
  SMTP_USER: Joi.string(),
  SMTP_PASS: Joi.string(),
  
  // 日志配置
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info'),
  LOG_FILE: Joi.string().default('logs/app.log'),
  
  // 监控配置
  SENTRY_DSN: Joi.string(),
  PROMETHEUS_PORT: Joi.number().default(9090)
}).unknown();

/**
 * 验证环境变量
 */
const { error, value: envVars } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

/**
 * 环境配置接口
 */
interface Config {
  env: 'development' | 'production' | 'test';
  port: number;
  host: string;
  
  database: {
    url: string;
  };
  
  redis: {
    url: string;
  };
  
  jwt: {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
  };
  
  bcrypt: {
    rounds: number;
  };
  
  api: {
    prefix: string;
    rateLimit: {
      windowMs: number;
      max: number;
    };
  };
  
  upload: {
    maxSize: number;
    allowedTypes: string[];
  };
  
  smtp: {
    host?: string;
    port: number;
    user?: string;
    pass?: string;
  };
  
  log: {
    level: string;
    file: string;
  };
  
  monitoring: {
    sentryDsn?: string;
    prometheusPort: number;
  };
}

/**
 * 导出配置
 */
export const config: Config = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  host: envVars.HOST,
  
  database: {
    url: envVars.DATABASE_URL
  },
  
  redis: {
    url: envVars.REDIS_URL
  },
  
  jwt: {
    secret: envVars.JWT_SECRET,
    expiresIn: envVars.JWT_EXPIRES_IN,
    refreshSecret: envVars.JWT_REFRESH_SECRET,
    refreshExpiresIn: envVars.JWT_REFRESH_EXPIRES_IN
  },
  
  bcrypt: {
    rounds: envVars.BCRYPT_ROUNDS
  },
  
  api: {
    prefix: envVars.API_PREFIX,
    rateLimit: {
      windowMs: envVars.API_RATE_LIMIT_WINDOW,
      max: envVars.API_RATE_LIMIT_MAX
    }
  },
  
  upload: {
    maxSize: envVars.UPLOAD_MAX_SIZE,
    allowedTypes: envVars.UPLOAD_ALLOWED_TYPES.split(',')
  },
  
  smtp: {
    host: envVars.SMTP_HOST,
    port: envVars.SMTP_PORT,
    user: envVars.SMTP_USER,
    pass: envVars.SMTP_PASS
  },
  
  log: {
    level: envVars.LOG_LEVEL,
    file: envVars.LOG_FILE
  },
  
  monitoring: {
    sentryDsn: envVars.SENTRY_DSN,
    prometheusPort: envVars.PROMETHEUS_PORT
  }
};
```

## 🌐 Express框架集成

### 应用程序设置

```typescript
// src/app.ts - Express应用配置
import express, { type Application, type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import { config } from '@/config/env';
import { logger } from '@/utils/logger';
import { errorHandler } from '@/middleware/errorHandler';
import { rateLimiter } from '@/middleware/rateLimiter';
import { authMiddleware } from '@/middleware/auth';
import { validationMiddleware } from '@/middleware/validation';
import { routes } from '@/routes';
import { ApiError } from '@/utils/ApiError';
import { httpStatus } from '@/utils/httpStatus';

/**
 * 创建Express应用
 */
function createApp(): Application {
  const app = express();
  
  // 基础中间件
  app.use(helmet()); // 安全头
  app.use(cors()); // 跨域
  app.use(compression()); // 压缩
  app.use(express.json({ limit: '10mb' })); // JSON解析
  app.use(express.urlencoded({ extended: true, limit: '10mb' })); // URL编码解析
  
  // 日志中间件
  if (config.env !== 'test') {
    app.use(morgan('combined', {
      stream: {
        write: (message: string) => logger.info(message.trim())
      }
    }));
  }
  
  // 限流中间件
  app.use(rateLimiter);
  
  // API文档
  if (config.env === 'development') {
    const swaggerOptions = {
      definition: {
        openapi: '3.0.0',
        info: {
          title: 'TypeScript Node.js API',
          version: '1.0.0',
          description: 'A TypeScript Node.js API with Express'
        },
        servers: [
          {
            url: `http://${config.host}:${config.port}${config.api.prefix}`,
            description: 'Development server'
          }
        ],
        components: {
          securitySchemes: {
            bearerAuth: {
              type: 'http',
              scheme: 'bearer',
              bearerFormat: 'JWT'
            }
          }
        }
      },
      apis: ['./src/routes/*.ts', './src/controllers/*.ts']
    };
    
    const swaggerSpec = swaggerJsdoc(swaggerOptions);
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  }
  
  // 健康检查
  app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.env
    });
  });
  
  // API路由
  app.use(config.api.prefix, routes);
  
  // 404处理
  app.use('*', (req: Request, res: Response, next: NextFunction) => {
    next(new ApiError(httpStatus.NOT_FOUND, 'Route not found'));
  });
  
  // 错误处理中间件
  app.use(errorHandler);
  
  return app;
}

export { createApp };
```

### 类型安全的中间件

```typescript
// src/middleware/auth.ts - 认证中间件
import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '@/config/env';
import { ApiError } from '@/utils/ApiError';
import { httpStatus } from '@/utils/httpStatus';
import { userService } from '@/services/userService';

/**
 * JWT载荷接口
 */
interface JwtPayload {
  userId: number;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

/**
 * 扩展Request接口
 */
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        role: string;
      };
    }
  }
}

/**
 * 认证中间件
 */
export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'Access token is required');
    }
    
    const token = authHeader.substring(7);
    
    try {
      const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
      
      // 验证用户是否存在
      const user = await userService.findById(decoded.userId);
      if (!user) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'User not found');
      }
      
      // 将用户信息添加到请求对象
      req.user = {
        id: user.id,
        email: user.email,
        role: user.role
      };
      
      next();
    } catch (jwtError) {
      if (jwtError instanceof jwt.TokenExpiredError) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Token expired');
      } else if (jwtError instanceof jwt.JsonWebTokenError) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid token');
      } else {
        throw jwtError;
      }
    }
  } catch (error) {
    next(error);
  }
};

/**
 * 权限检查中间件工厂
 */
export const requirePermissions = (...permissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Authentication required');
      }
      
      // 管理员拥有所有权限
      if (req.user.role === 'admin') {
        return next();
      }
      
      // 检查用户权限
      const userPermissions = await userService.getUserPermissions(req.user.id);
      const hasPermission = permissions.some(permission => 
        userPermissions.includes(permission)
      );
      
      if (!hasPermission) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Insufficient permissions');
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * 角色检查中间件工厂
 */
export const requireRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Authentication required');
      }
      
      if (!roles.includes(req.user.role)) {
        throw new ApiError(httpStatus.FORBIDDEN, 'Insufficient role');
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};
```

```typescript
// src/middleware/validation.ts - 验证中间件
import { type Request, type Response, type NextFunction } from 'express';
import Joi, { type Schema } from 'joi';
import { ApiError } from '@/utils/ApiError';
import { httpStatus } from '@/utils/httpStatus';

/**
 * 验证选项
 */
interface ValidationOptions {
  body?: Schema;
  query?: Schema;
  params?: Schema;
  headers?: Schema;
}

/**
 * 验证中间件工厂
 */
export const validate = (schemas: ValidationOptions) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: string[] = [];
    
    // 验证请求体
    if (schemas.body) {
      const { error } = schemas.body.validate(req.body);
      if (error) {
        errors.push(`Body: ${error.details.map(d => d.message).join(', ')}`);
      }
    }
    
    // 验证查询参数
    if (schemas.query) {
      const { error } = schemas.query.validate(req.query);
      if (error) {
        errors.push(`Query: ${error.details.map(d => d.message).join(', ')}`);
      }
    }
    
    // 验证路径参数
    if (schemas.params) {
      const { error } = schemas.params.validate(req.params);
      if (error) {
        errors.push(`Params: ${error.details.map(d => d.message).join(', ')}`);
      }
    }
    
    // 验证请求头
    if (schemas.headers) {
      const { error } = schemas.headers.validate(req.headers);
      if (error) {
        errors.push(`Headers: ${error.details.map(d => d.message).join(', ')}`);
      }
    }
    
    if (errors.length > 0) {
      throw new ApiError(httpStatus.BAD_REQUEST, `Validation error: ${errors.join('; ')}`);
    }
    
    next();
  };
};

/**
 * 常用验证模式
 */
export const validationSchemas = {
  // 分页参数
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    sortBy: Joi.string(),
    sortOrder: Joi.string().valid('asc', 'desc').default('asc')
  }),
  
  // ID参数
  id: Joi.object({
    id: Joi.number().integer().positive().required()
  }),
  
  // 用户注册
  userRegister: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).required(),
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required()
  }),
  
  // 用户登录
  userLogin: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),
  
  // 用户更新
  userUpdate: Joi.object({
    firstName: Joi.string().min(2).max(50),
    lastName: Joi.string().min(2).max(50),
    avatar: Joi.string().uri()
  })
};
```

### 控制器设计

```typescript
// src/controllers/userController.ts - 用户控制器
import { type Request, type Response, type NextFunction } from 'express';
import { userService } from '@/services/userService';
import { ApiError } from '@/utils/ApiError';
import { httpStatus } from '@/utils/httpStatus';
import { catchAsync } from '@/utils/catchAsync';
import { ApiResponse } from '@/utils/ApiResponse';

/**
 * 用户控制器类
 */
class UserController {
  /**
   * 获取用户列表
   */
  getUsers = catchAsync(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search, role } = req.query;
    
    const options = {
      page: Number(page),
      limit: Number(limit),
      search: search as string,
      role: role as string
    };
    
    const result = await userService.getUsers(options);
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'Users retrieved successfully', result)
    );
  });
  
  /**
   * 根据ID获取用户
   */
  getUserById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await userService.findById(Number(id));
    
    if (!user) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'User retrieved successfully', user)
    );
  });
  
  /**
   * 创建用户
   */
  createUser = catchAsync(async (req: Request, res: Response) => {
    const userData = req.body;
    const user = await userService.createUser(userData);
    
    res.status(httpStatus.CREATED).json(
      new ApiResponse(httpStatus.CREATED, 'User created successfully', user)
    );
  });
  
  /**
   * 更新用户
   */
  updateUser = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const updateData = req.body;
    
    const user = await userService.updateUser(Number(id), updateData);
    
    if (!user) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'User updated successfully', user)
    );
  });
  
  /**
   * 删除用户
   */
  deleteUser = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const deleted = await userService.deleteUser(Number(id));
    
    if (!deleted) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    
    res.status(httpStatus.NO_CONTENT).send();
  });
  
  /**
   * 获取当前用户信息
   */
  getCurrentUser = catchAsync(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'User not authenticated');
    }
    
    const user = await userService.findById(req.user.id);
    
    if (!user) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'Current user retrieved successfully', user)
    );
  });
  
  /**
   * 更新当前用户信息
   */
  updateCurrentUser = catchAsync(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'User not authenticated');
    }
    
    const updateData = req.body;
    const user = await userService.updateUser(req.user.id, updateData);
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'Profile updated successfully', user)
    );
  });
  
  /**
   * 更改密码
   */
  changePassword = catchAsync(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'User not authenticated');
    }
    
    const { currentPassword, newPassword } = req.body;
    
    await userService.changePassword(req.user.id, currentPassword, newPassword);
    
    res.status(httpStatus.OK).json(
      new ApiResponse(httpStatus.OK, 'Password changed successfully')
    );
  });
}

export const userController = new UserController();
```

## 🗄️ 数据库集成（Prisma）

### Prisma Schema定义

```prisma
// prisma/schema.prisma - 数据库模式
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  password  String
  firstName String
  lastName  String
  avatar    String?
  role      Role     @default(USER)
  status    UserStatus @default(ACTIVE)
  
  // 关联
  posts     Post[]
  comments  Comment[]
  profile   Profile?
  
  // 时间戳
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("users")
}

model Profile {
  id       Int     @id @default(autoincrement())
  bio      String?
  website  String?
  location String?
  
  // 关联
  userId   Int     @unique
  user     User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // 时间戳
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("profiles")
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String
  published Boolean  @default(false)
  
  // 关联
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  comments  Comment[]
  tags      Tag[]    @relation("PostTags")
  
  // 时间戳
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("posts")
}

model Comment {
  id      Int    @id @default(autoincrement())
  content String
  
  // 关联
  postId  Int
  post    Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  authorId Int
  author  User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  
  // 时间戳
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("comments")
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[] @relation("PostTags")
  
  // 时间戳
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("tags")
}

enum Role {
  USER
  ADMIN
  MODERATOR
}

enum UserStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}
```

### 数据库服务层

```typescript
// src/services/userService.ts - 用户服务
import { PrismaClient, type User, type Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { config } from '@/config/env';
import { ApiError } from '@/utils/ApiError';
import { httpStatus } from '@/utils/httpStatus';

const prisma = new PrismaClient();

/**
 * 用户创建数据类型
 */
type CreateUserData = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * 用户更新数据类型
 */
type UpdateUserData = Partial<Omit<User, 'id' | 'email' | 'createdAt' | 'updatedAt'>>;

/**
 * 用户查询选项
 */
interface GetUsersOptions {
  page: number;
  limit: number;
  search?: string;
  role?: string;
  status?: string;
}

/**
 * 分页结果类型
 */
interface PaginatedResult<T> {
  data: T[];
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
 * 用户服务类
 */
class UserService {
  /**
   * 获取用户列表
   */
  async getUsers(options: GetUsersOptions): Promise<PaginatedResult<User>> {
    const { page, limit, search, role, status } = options;
    const skip = (page - 1) * limit;
    
    // 构建查询条件
    const where: Prisma.UserWhereInput = {};
    
    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    if (role) {
      where.role = role as any;
    }
    
    if (status) {
      where.status = status as any;
    }
    
    // 执行查询
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          avatar: true,
          role: true,
          status: true,
          createdAt: true,
          updatedAt: true
        }
      }),
      prisma.user.count({ where })
    ]);
    
    const totalPages = Math.ceil(total / limit);
    
    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    };
  }
  
  /**
   * 根据ID查找用户
   */
  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        posts: {
          select: {
            id: true,
            title: true,
            published: true,
            createdAt: true
          }
        }
      }
    });
  }
  
  /**
   * 根据邮箱查找用户
   */
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email }
    });
  }
  
  /**
   * 创建用户
   */
  async createUser(userData: CreateUserData): Promise<User> {
    // 检查邮箱是否已存在
    const existingUser = await this.findByEmail(userData.email);
    if (existingUser) {
      throw new ApiError(httpStatus.CONFLICT, 'Email already exists');
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(userData.password, config.bcrypt.rounds);
    
    // 创建用户
    return prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        avatar: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }
  
  /**
   * 更新用户
   */
  async updateUser(id: number, updateData: UpdateUserData): Promise<User | null> {
    try {
      return await prisma.user.update({
        where: { id },
        data: updateData,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          avatar: true,
          role: true,
          status: true,
          createdAt: true,
          updatedAt: true
        }
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          return null; // 用户不存在
        }
      }
      throw error;
    }
  }
  
  /**
   * 删除用户
   */
  async deleteUser(id: number): Promise<boolean> {
    try {
      await prisma.user.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          return false; // 用户不存在
        }
      }
      throw error;
    }
  }
  
  /**
   * 验证密码
   */
  async validatePassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.password);
  }
  
  /**
   * 更改密码
   */
  async changePassword(id: number, currentPassword: string, newPassword: string): Promise<void> {
    const user = await prisma.user.findUnique({ where: { id } });
    
    if (!user) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
    }
    
    const isCurrentPasswordValid = await this.validatePassword(user, currentPassword);
    if (!isCurrentPasswordValid) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Current password is incorrect');
    }
    
    const hashedNewPassword = await bcrypt.hash(newPassword, config.bcrypt.rounds);
    
    await prisma.user.update({
      where: { id },
      data: { password: hashedNewPassword }
    });
  }
  
  /**
   * 获取用户权限
   */
  async getUserPermissions(userId: number): Promise<string[]> {
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });
    
    if (!user) {
      return [];
    }
    
    // 根据角色返回权限
    switch (user.role) {
      case 'ADMIN':
        return ['user:read', 'user:write', 'user:delete', 'post:read', 'post:write', 'post:delete'];
      case 'MODERATOR':
        return ['user:read', 'post:read', 'post:write', 'post:delete'];
      case 'USER':
      default:
        return ['post:read'];
    }
  }
}

export const userService = new UserService();
```

## 🔗 相关资源

- [Node.js TypeScript Handbook](https://nodejs.org/en/docs/guides/nodejs-typescript-handbook)
- [Express TypeScript](https://expressjs.com/en/guide/typescript.html)
- [Prisma TypeScript](https://www.prisma.io/docs/concepts/components/prisma-client/working-with-prismaclient/use-custom-model-and-field-names)
- [Fastify TypeScript](https://www.fastify.io/docs/latest/Reference/TypeScript/)
- [NestJS Documentation](https://docs.nestjs.com/)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 配置Node.js + TypeScript开发环境
- [ ] 设计类型安全的Express应用架构
- [ ] 实现认证和授权中间件
- [ ] 创建类型安全的API控制器
- [ ] 集成数据库ORM（Prisma）
- [ ] 实现数据验证和错误处理
- [ ] 配置日志和监控系统
- [ ] 编写单元测试和集成测试
- [ ] 实现API文档生成
- [ ] 部署和运维Node.js应用


**下一节：** [04-微服务架构实践.md](./04-微服务架构实践.md)