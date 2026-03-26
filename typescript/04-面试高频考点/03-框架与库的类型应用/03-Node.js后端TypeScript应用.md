# Node.js后端TypeScript应用

> 掌握Node.js后端开发中TypeScript的深度应用，包括Express、Koa、NestJS等主流框架的类型集成

## 📋 本章内容

- [Express框架TypeScript集成](#express框架typescript集成)
- [Koa框架类型应用](#koa框架类型应用)
- [NestJS企业级应用](#nestjs企业级应用)
- [数据库ORM类型集成](#数据库orm类型集成)
- [API文档与类型生成](#api文档与类型生成)
- [中间件类型设计](#中间件类型设计)
- [错误处理与类型安全](#错误处理与类型安全)
- [经典面试题解析](#经典面试题解析)

## Express框架TypeScript集成

### 基础类型定义

```typescript
import express, { Request, Response, NextFunction, Application } from 'express';
import { ParamsDictionary, Query } from 'express-serve-static-core';

// 扩展Request类型
interface CustomRequest<
  P = ParamsDictionary,
  ResBody = any,
  ReqBody = any,
  ReqQuery = Query,
  Locals extends Record<string, any> = Record<string, any>
> extends Request<P, ResBody, ReqBody, ReqQuery, Locals> {
  user?: {
    id: string;
    email: string;
    role: 'admin' | 'user';
  };
  startTime?: number;
}

// 扩展Response类型
interface CustomResponse<ResBody = any, Locals extends Record<string, any> = Record<string, any>> 
  extends Response<ResBody, Locals> {
  success: (data?: any, message?: string) => void;
  error: (message: string, code?: number) => void;
}

// 中间件类型定义
type Middleware<
  P = ParamsDictionary,
  ResBody = any,
  ReqBody = any,
  ReqQuery = Query,
  Locals extends Record<string, any> = Record<string, any>
> = (
  req: CustomRequest<P, ResBody, ReqBody, ReqQuery, Locals>,
  res: CustomResponse<ResBody, Locals>,
  next: NextFunction
) => void | Promise<void>;

// 路由处理器类型
type RouteHandler<
  P = ParamsDictionary,
  ResBody = any,
  ReqBody = any,
  ReqQuery = Query
> = (
  req: CustomRequest<P, ResBody, ReqBody, ReqQuery>,
  res: CustomResponse<ResBody>
) => void | Promise<void>;
```

### 实际应用示例

```typescript
// 用户相关类型定义
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
}

interface UpdateUserRequest {
  name?: string;
  email?: string;
}

interface UserParams {
  id: string;
}

interface UserQuery {
  page?: string;
  limit?: string;
  search?: string;
  role?: 'admin' | 'user';
}

// 认证中间件
const authMiddleware: Middleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Token required' });
    }
    
    // 验证token并获取用户信息
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      email: string;
      role: 'admin' | 'user';
    };
    
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role
    };
    
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// 权限检查中间件
const requireRole = (roles: Array<'admin' | 'user'>): Middleware => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// 用户控制器
class UserController {
  // 获取用户列表
  static getUsers: RouteHandler<{}, User[], {}, UserQuery> = async (req, res) => {
    try {
      const { page = '1', limit = '10', search, role } = req.query;
      
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);
      
      // 构建查询条件
      const where: any = {};
      if (search) {
        where.name = { $regex: search, $options: 'i' };
      }
      if (role) {
        where.role = role;
      }
      
      const users = await User.find(where)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .sort({ createdAt: -1 });
      
      const total = await User.countDocuments(where);
      
      res.json({
        data: users,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  };
  
  // 获取单个用户
  static getUser: RouteHandler<UserParams, User> = async (req, res) => {
    try {
      const { id } = req.params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const user = await User.findById(id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json({ data: user });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  };
  
  // 创建用户
  static createUser: RouteHandler<{}, User, CreateUserRequest> = async (req, res) => {
    try {
      const { email, name, password } = req.body;
      
      // 验证输入
      if (!email || !name || !password) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      
      // 检查邮箱是否已存在
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ error: 'Email already exists' });
      }
      
      // 创建用户
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({
        email,
        name,
        password: hashedPassword,
        role: 'user'
      });
      
      await user.save();
      
      // 移除密码字段
      const { password: _, ...userWithoutPassword } = user.toObject();
      
      res.status(201).json({ data: userWithoutPassword });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create user' });
    }
  };
  
  // 更新用户
  static updateUser: RouteHandler<UserParams, User, UpdateUserRequest> = async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      // 权限检查：只能更新自己的信息或管理员可以更新任何人
      if (req.user!.role !== 'admin' && req.user!.id !== id) {
        return res.status(403).json({ error: 'Permission denied' });
      }
      
      const user = await User.findByIdAndUpdate(
        id,
        { $set: updates, updatedAt: new Date() },
        { new: true, runValidators: true }
      );
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json({ data: user });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update user' });
    }
  };
  
  // 删除用户
  static deleteUser: RouteHandler<UserParams> = async (req, res) => {
    try {
      const { id } = req.params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const user = await User.findByIdAndDelete(id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete user' });
    }
  };
}

// 路由定义
const userRouter = express.Router();

// 应用中间件
userRouter.use(authMiddleware);

// 定义路由
userRouter.get('/', UserController.getUsers);
userRouter.get('/:id', UserController.getUser);
userRouter.post('/', requireRole(['admin']), UserController.createUser);
userRouter.put('/:id', UserController.updateUser);
userRouter.delete('/:id', requireRole(['admin']), UserController.deleteUser);

export { userRouter };
```

## Koa框架类型应用

### Koa基础类型定义

```typescript
import Koa, { Context, Next, Middleware } from 'koa';
import Router from '@koa/router';

// 扩展Koa Context
interface CustomContext extends Context {
  user?: {
    id: string;
    email: string;
    role: 'admin' | 'user';
  };
  
  // 添加便捷方法
  success: (data?: any, message?: string) => void;
  error: (message: string, code?: number) => void;
  validate: <T>(schema: any) => T;
}

// 自定义中间件类型
type CustomMiddleware = Middleware<any, CustomContext>;

// 路由处理器类型
type RouteHandler = (ctx: CustomContext, next: Next) => Promise<void> | void;

// 扩展Context原型
const extendContext = (): CustomMiddleware => {
  return async (ctx, next) => {
    // 成功响应方法
    ctx.success = (data?: any, message = 'Success') => {
      ctx.status = 200;
      ctx.body = {
        success: true,
        message,
        data
      };
    };
    
    // 错误响应方法
    ctx.error = (message: string, code = 400) => {
      ctx.status = code;
      ctx.body = {
        success: false,
        message,
        error: message
      };
    };
    
    // 验证方法
    ctx.validate = <T>(schema: any): T => {
      const { error, value } = schema.validate(ctx.request.body);
      if (error) {
        ctx.throw(400, error.details[0].message);
      }
      return value;
    };
    
    await next();
  };
};
```

### Koa应用示例

```typescript
import Joi from 'joi';

// 验证模式定义
const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  name: Joi.string().min(2).max(50).required(),
  password: Joi.string().min(6).required()
});

const updateUserSchema = Joi.object({
  email: Joi.string().email(),
  name: Joi.string().min(2).max(50)
}).min(1);

// 认证中间件
const authMiddleware: CustomMiddleware = async (ctx, next) => {
  try {
    const token = ctx.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      ctx.throw(401, 'Token required');
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
      email: string;
      role: 'admin' | 'user';
    };
    
    ctx.user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role
    };
    
    await next();
  } catch (error) {
    ctx.throw(401, 'Invalid token');
  }
};

// 权限检查中间件
const requireRole = (roles: Array<'admin' | 'user'>): CustomMiddleware => {
  return async (ctx, next) => {
    if (!ctx.user) {
      ctx.throw(401, 'Authentication required');
    }
    
    if (!roles.includes(ctx.user.role)) {
      ctx.throw(403, 'Insufficient permissions');
    }
    
    await next();
  };
};

// 用户控制器
class UserController {
  static async getUsers(ctx: CustomContext) {
    try {
      const { page = 1, limit = 10, search, role } = ctx.query;
      
      const pageNum = Number(page);
      const limitNum = Number(limit);
      
      const where: any = {};
      if (search) {
        where.name = { $regex: search, $options: 'i' };
      }
      if (role) {
        where.role = role;
      }
      
      const [users, total] = await Promise.all([
        User.find(where)
          .skip((pageNum - 1) * limitNum)
          .limit(limitNum)
          .sort({ createdAt: -1 }),
        User.countDocuments(where)
      ]);
      
      ctx.success({
        users,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      });
    } catch (error) {
      ctx.error('Failed to fetch users', 500);
    }
  }
  
  static async getUser(ctx: CustomContext) {
    try {
      const { id } = ctx.params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return ctx.error('Invalid user ID');
      }
      
      const user = await User.findById(id);
      
      if (!user) {
        return ctx.error('User not found', 404);
      }
      
      ctx.success(user);
    } catch (error) {
      ctx.error('Failed to fetch user', 500);
    }
  }
  
  static async createUser(ctx: CustomContext) {
    try {
      const userData = ctx.validate<CreateUserRequest>(createUserSchema);
      
      // 检查邮箱是否已存在
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        return ctx.error('Email already exists', 409);
      }
      
      // 创建用户
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        ...userData,
        password: hashedPassword,
        role: 'user'
      });
      
      await user.save();
      
      const { password, ...userWithoutPassword } = user.toObject();
      
      ctx.status = 201;
      ctx.success(userWithoutPassword, 'User created successfully');
    } catch (error) {
      ctx.error('Failed to create user', 500);
    }
  }
  
  static async updateUser(ctx: CustomContext) {
    try {
      const { id } = ctx.params;
      const updates = ctx.validate<UpdateUserRequest>(updateUserSchema);
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return ctx.error('Invalid user ID');
      }
      
      // 权限检查
      if (ctx.user!.role !== 'admin' && ctx.user!.id !== id) {
        return ctx.error('Permission denied', 403);
      }
      
      const user = await User.findByIdAndUpdate(
        id,
        { $set: { ...updates, updatedAt: new Date() } },
        { new: true, runValidators: true }
      );
      
      if (!user) {
        return ctx.error('User not found', 404);
      }
      
      ctx.success(user, 'User updated successfully');
    } catch (error) {
      ctx.error('Failed to update user', 500);
    }
  }
  
  static async deleteUser(ctx: CustomContext) {
    try {
      const { id } = ctx.params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return ctx.error('Invalid user ID');
      }
      
      const user = await User.findByIdAndDelete(id);
      
      if (!user) {
        return ctx.error('User not found', 404);
      }
      
      ctx.status = 204;
    } catch (error) {
      ctx.error('Failed to delete user', 500);
    }
  }
}

// 路由定义
const router = new Router<any, CustomContext>();

// 用户路由
router.get('/users', authMiddleware, UserController.getUsers);
router.get('/users/:id', authMiddleware, UserController.getUser);
router.post('/users', authMiddleware, requireRole(['admin']), UserController.createUser);
router.put('/users/:id', authMiddleware, UserController.updateUser);
router.delete('/users/:id', authMiddleware, requireRole(['admin']), UserController.deleteUser);

// 应用设置
const app = new Koa<any, CustomContext>();

// 应用中间件
app.use(extendContext());
app.use(router.routes());
app.use(router.allowedMethods());

export { app };
```

## NestJS企业级应用

### NestJS基础类型定义

```typescript
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query, 
  UseGuards, 
  UseInterceptors,
  Injectable,
  CanActivate,
  ExecutionContext,
  NestInterceptor,
  CallHandler
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiParam, 
  ApiQuery, 
  ApiBearerAuth 
} from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// DTO类型定义
class CreateUserDto {
  @ApiProperty({ description: '用户邮箱', example: 'user@example.com' })
  @IsEmail({}, { message: '请输入有效的邮箱地址' })
  email: string;

  @ApiProperty({ description: '用户姓名', example: 'John Doe' })
  @IsString({ message: '姓名必须是字符串' })
  @MinLength(2, { message: '姓名至少2个字符' })
  name: string;

  @ApiProperty({ description: '用户密码', example: 'password123' })
  @IsString({ message: '密码必须是字符串' })
  @MinLength(6, { message: '密码至少6个字符' })
  password: string;

  @ApiProperty({ description: '用户角色', enum: ['admin', 'user'], example: 'user' })
  @IsEnum(['admin', 'user'], { message: '角色必须是admin或user' })
  @IsOptional()
  role?: 'admin' | 'user' = 'user';
}

class UpdateUserDto {
  @ApiProperty({ description: '用户邮箱', example: 'user@example.com', required: false })
  @IsEmail({}, { message: '请输入有效的邮箱地址' })
  @IsOptional()
  email?: string;

  @ApiProperty({ description: '用户姓名', example: 'John Doe', required: false })
  @IsString({ message: '姓名必须是字符串' })
  @MinLength(2, { message: '姓名至少2个字符' })
  @IsOptional()
  name?: string;
}

class UserQueryDto {
  @ApiProperty({ description: '页码', example: 1, required: false })
  @Transform(({ value }) => parseInt(value))
  @IsOptional()
  page?: number = 1;

  @ApiProperty({ description: '每页数量', example: 10, required: false })
  @Transform(({ value }) => parseInt(value))
  @IsOptional()
  limit?: number = 10;

  @ApiProperty({ description: '搜索关键词', required: false })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiProperty({ description: '用户角色', enum: ['admin', 'user'], required: false })
  @IsEnum(['admin', 'user'])
  @IsOptional()
  role?: 'admin' | 'user';
}

// 实体类型定义
class User {
  @ApiProperty({ description: '用户ID', example: '507f1f77bcf86cd799439011' })
  id: string;

  @ApiProperty({ description: '用户邮箱', example: 'user@example.com' })
  email: string;

  @ApiProperty({ description: '用户姓名', example: 'John Doe' })
  name: string;

  @ApiProperty({ description: '用户角色', enum: ['admin', 'user'], example: 'user' })
  role: 'admin' | 'user';

  @ApiProperty({ description: '创建时间', example: '2023-01-01T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ description: '更新时间', example: '2023-01-01T00:00:00.000Z' })
  updatedAt: Date;
}

// 响应类型定义
class ApiResponse<T = any> {
  @ApiProperty({ description: '是否成功', example: true })
  success: boolean;

  @ApiProperty({ description: '响应消息', example: 'Success' })
  message: string;

  @ApiProperty({ description: '响应数据' })
  data?: T;

  @ApiProperty({ description: '错误信息' })
  error?: string;
}

class PaginatedResponse<T = any> extends ApiResponse<T> {
  @ApiProperty({ description: '分页信息' })
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
```

### NestJS守卫和拦截器

```typescript
// JWT认证守卫
@Injectable()
class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    if (!token) {
      throw new UnauthorizedException('Token required');
    }
    
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET
      });
      
      request.user = {
        id: payload.userId,
        email: payload.email,
        role: payload.role
      };
      
      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}

// 角色权限守卫
@Injectable()
class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) {
      return true;
    }
    
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    if (!user) {
      throw new UnauthorizedException('Authentication required');
    }
    
    const hasRole = requiredRoles.includes(user.role);
    if (!hasRole) {
      throw new ForbiddenException('Insufficient permissions');
    }
    
    return true;
  }
}

// 响应转换拦截器
@Injectable()
class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map(data => ({
        success: true,
        message: 'Success',
        data
      }))
    );
  }
}

// 错误处理拦截器
@Injectable()
class ErrorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError(error => {
        const response = context.switchToHttp().getResponse();
        const status = error instanceof HttpException 
          ? error.getStatus() 
          : HttpStatus.INTERNAL_SERVER_ERROR;
        
        const message = error instanceof HttpException 
          ? error.message 
          : 'Internal server error';
        
        response.status(status).json({
          success: false,
          message,
          error: message,
          timestamp: new Date().toISOString(),
          path: context.switchToHttp().getRequest().url
        });
        
        return throwError(() => error);
      })
    );
  }
}
```

## API文档生成与类型安全

### Swagger/OpenAPI集成

```typescript
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsString, IsOptional, IsEnum, IsBoolean, IsUUID, IsArray, IsInt, Min, Max } from 'class-validator';
import { Transform, Type } from 'class-transformer';

// Swagger DTO定义
export class CreateUserDto {
  @ApiProperty({
    description: '用户邮箱',
    example: 'user@example.com',
    format: 'email'
  })
  @IsEmail({}, { message: '请输入有效的邮箱地址' })
  email: string;

  @ApiProperty({
    description: '用户姓名',
    example: '张三',
    minLength: 2,
    maxLength: 50
  })
  @IsString({ message: '姓名必须是字符串' })
  name: string;

  @ApiProperty({
    description: '用户密码',
    example: 'password123',
    minLength: 6,
    maxLength: 20
  })
  @IsString({ message: '密码必须是字符串' })
  password: string;

  @ApiPropertyOptional({
    description: '用户角色',
    enum: ['admin', 'user'],
    default: 'user'
  })
  @IsOptional()
  @IsEnum(['admin', 'user'], { message: '角色必须是admin或user' })
  role?: 'admin' | 'user';
}

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: '用户邮箱',
    example: 'user@example.com',
    format: 'email'
  })
  @IsOptional()
  @IsEmail({}, { message: '请输入有效的邮箱地址' })
  email?: string;

  @ApiPropertyOptional({
    description: '用户姓名',
    example: '张三',
    minLength: 2,
    maxLength: 50
  })
  @IsOptional()
  @IsString({ message: '姓名必须是字符串' })
  name?: string;

  @ApiPropertyOptional({
    description: '用户角色',
    enum: ['admin', 'user']
  })
  @IsOptional()
  @IsEnum(['admin', 'user'], { message: '角色必须是admin或user' })
  role?: 'admin' | 'user';

  @ApiPropertyOptional({
    description: '用户状态',
    example: true
  })
  @IsOptional()
  @IsBoolean({ message: '状态必须是布尔值' })
  isActive?: boolean;
}

export class UserQueryDto {
  @ApiPropertyOptional({
    description: '页码',
    example: 1,
    minimum: 1
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: '页码必须是整数' })
  @Min(1, { message: '页码最小为1' })
  page?: number = 1;

  @ApiPropertyOptional({
    description: '每页数量',
    example: 10,
    minimum: 1,
    maximum: 100
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: '每页数量必须是整数' })
  @Min(1, { message: '每页数量最小为1' })
  @Max(100, { message: '每页数量最大为100' })
  limit?: number = 10;

  @ApiPropertyOptional({
    description: '搜索关键词',
    example: '张三'
  })
  @IsOptional()
  @IsString({ message: '搜索关键词必须是字符串' })
  search?: string;

  @ApiPropertyOptional({
    description: '用户角色',
    enum: ['admin', 'user']
  })
  @IsOptional()
  @IsEnum(['admin', 'user'], { message: '角色必须是admin或user' })
  role?: 'admin' | 'user';

  @ApiPropertyOptional({
    description: '用户状态',
    example: true
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: '状态必须是布尔值' })
  isActive?: boolean;
}

// 响应DTO
export class UserResponseDto {
  @ApiProperty({
    description: '用户ID',
    example: 'uuid-string'
  })
  id: string;

  @ApiProperty({
    description: '用户邮箱',
    example: 'user@example.com'
  })
  email: string;

  @ApiProperty({
    description: '用户姓名',
    example: '张三'
  })
  name: string;

  @ApiProperty({
    description: '用户角色',
    enum: ['admin', 'user']
  })
  role: 'admin' | 'user';

  @ApiProperty({
    description: '用户状态',
    example: true
  })
  isActive: boolean;

  @ApiProperty({
    description: '创建时间',
    example: '2023-01-01T00:00:00.000Z'
  })
  createdAt: Date;

  @ApiProperty({
    description: '更新时间',
    example: '2023-01-01T00:00:00.000Z'
  })
  updatedAt: Date;
}

export class PaginatedUserResponseDto {
  @ApiProperty({
    description: '用户列表',
    type: [UserResponseDto]
  })
  users: UserResponseDto[];

  @ApiProperty({
    description: '总数量',
    example: 100
  })
  total: number;

  @ApiProperty({
    description: '当前页码',
    example: 1
  })
  page: number;

  @ApiProperty({
    description: '每页数量',
    example: 10
  })
  limit: number;

  @ApiProperty({
    description: '总页数',
    example: 10
  })
  totalPages: number;
}

// 文章相关DTO
export class CreatePostDto {
  @ApiProperty({
    description: '文章标题',
    example: '我的第一篇文章',
    minLength: 1,
    maxLength: 200
  })
  @IsString({ message: '标题必须是字符串' })
  title: string;

  @ApiProperty({
    description: '文章内容',
    example: '这是文章的内容...'
  })
  @IsString({ message: '内容必须是字符串' })
  content: string;

  @ApiPropertyOptional({
    description: '文章摘要',
    example: '这是文章摘要',
    maxLength: 500
  })
  @IsOptional()
  @IsString({ message: '摘要必须是字符串' })
  summary?: string;

  @ApiPropertyOptional({
    description: '文章状态',
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  })
  @IsOptional()
  @IsEnum(['draft', 'published', 'archived'], { 
    message: '状态必须是draft、published或archived' 
  })
  status?: 'draft' | 'published' | 'archived';

  @ApiPropertyOptional({
    description: '文章标签',
    example: ['技术', 'TypeScript'],
    type: [String]
  })
  @IsOptional()
  @IsArray({ message: '标签必须是数组' })
  @IsString({ each: true, message: '每个标签必须是字符串' })
  tags?: string[];
}

// 控制器中的Swagger装饰器使用
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpStatus
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
  ApiBody
} from '@nestjs/swagger';

@ApiTags('用户管理')
@Controller('users')
@ApiBearerAuth()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ 
    summary: '获取用户列表',
    description: '分页获取用户列表，支持搜索和筛选' 
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: '获取成功',
    type: PaginatedUserResponseDto
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: '未授权访问'
  })
  async findUsers(
    @Query() query: UserQueryDto
  ): Promise<PaginatedUserResponseDto> {
    const { users, total } = await this.userService.findUsers(query);
    const totalPages = Math.ceil(total / query.limit!);
    
    return {
      users,
      total,
      page: query.page!,
      limit: query.limit!,
      totalPages
    };
  }

  @Get(':id')
  @ApiOperation({ 
    summary: '获取用户详情',
    description: '根据用户ID获取用户详细信息' 
  })
  @ApiParam({
    name: 'id',
    description: '用户ID',
    example: 'uuid-string'
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: '获取成功',
    type: UserResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '用户不存在'
  })
  async findUserById(
    @Param('id') id: string
  ): Promise<UserResponseDto> {
    return this.userService.findUserById(id);
  }

  @Post()
  @ApiOperation({ 
    summary: '创建用户',
    description: '创建新用户账户' 
  })
  @ApiBody({
    description: '用户创建数据',
    type: CreateUserDto
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: '创建成功',
    type: UserResponseDto
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: '请求参数错误'
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: '邮箱已存在'
  })
  async createUser(
    @Body() createUserDto: CreateUserDto
  ): Promise<UserResponseDto> {
    return this.userService.createUser(createUserDto);
  }

  @Put(':id')
  @ApiOperation({ 
    summary: '更新用户',
    description: '更新用户信息' 
  })
  @ApiParam({
    name: 'id',
    description: '用户ID',
    example: 'uuid-string'
  })
  @ApiBody({
    description: '用户更新数据',
    type: UpdateUserDto
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: '更新成功',
    type: UserResponseDto
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '用户不存在'
  })
  async updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto
  ): Promise<UserResponseDto> {
    return this.userService.updateUser(id, updateUserDto);
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: '删除用户',
    description: '删除指定用户' 
  })
  @ApiParam({
    name: 'id',
    description: '用户ID',
    example: 'uuid-string'
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: '删除成功'
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: '用户不存在'
  })
  async deleteUser(@Param('id') id: string): Promise<void> {
    await this.userService.deleteUser(id);
  }
}
```

## 中间件类型设计

### 自定义中间件类型

```typescript
import { Request, Response, NextFunction } from 'express';
import { Injectable, NestMiddleware } from '@nestjs/common';

// 扩展Request类型
interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'admin' | 'user';
  };
}

interface RequestWithTiming extends Request {
  startTime?: number;
}

interface RequestWithId extends Request {
  requestId?: string;
}

// 组合类型
type EnhancedRequest = AuthenticatedRequest & RequestWithTiming & RequestWithId;

// 中间件类型定义
type MiddlewareFunction = (
  req: EnhancedRequest,
  res: Response,
  next: NextFunction
) => void | Promise<void>;

// 请求ID中间件
@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: RequestWithId, res: Response, next: NextFunction): void {
    req.requestId = this.generateRequestId();
    res.setHeader('X-Request-ID', req.requestId);
    next();
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

// 请求计时中间件
@Injectable()
export class TimingMiddleware implements NestMiddleware {
  use(req: RequestWithTiming, res: Response, next: NextFunction): void {
    req.startTime = Date.now();
    
    // 响应结束时计算耗时
    res.on('finish', () => {
      const duration = Date.now() - req.startTime!;
      res.setHeader('X-Response-Time', `${duration}ms`);
      console.log(`${req.method} ${req.originalUrl} - ${duration}ms`);
    });
    
    next();
  }
}

// 请求日志中间件
@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: EnhancedRequest, res: Response, next: NextFunction): void {
    const { method, originalUrl, ip, headers } = req;
    const userAgent = headers['user-agent'] || '';
    const requestId = req.requestId || 'unknown';
    
    console.log(`[${requestId}] ${method} ${originalUrl} - ${ip} - ${userAgent}`);
    
    // 记录请求体（仅在开发环境）
    if (process.env.NODE_ENV === 'development' && req.body) {
      console.log(`[${requestId}] Request Body:`, JSON.stringify(req.body, null, 2));
    }
    
    next();
  }
}

// 速率限制中间件
interface RateLimitOptions {
  windowMs: number; // 时间窗口（毫秒）
  maxRequests: number; // 最大请求数
  keyGenerator?: (req: Request) => string; // 键生成器
  skipSuccessfulRequests?: boolean; // 跳过成功请求
  skipFailedRequests?: boolean; // 跳过失败请求
}

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  private requests = new Map<string, { count: number; resetTime: number }>();
  
  constructor(private readonly options: RateLimitOptions) {}
  
  use(req: Request, res: Response, next: NextFunction): void {
    const key = this.options.keyGenerator ? 
      this.options.keyGenerator(req) : 
      req.ip;
    
    const now = Date.now();
    const windowStart = now - this.options.windowMs;
    
    // 清理过期记录
    this.cleanupExpiredRecords(windowStart);
    
    const record = this.requests.get(key);
    
    if (!record || record.resetTime <= now) {
      // 创建新记录或重置计数
      this.requests.set(key, {
        count: 1,
        resetTime: now + this.options.windowMs
      });
      next();
    } else if (record.count < this.options.maxRequests) {
      // 增加计数
      record.count++;
      next();
    } else {
      // 超出限制
      res.status(429).json({
        error: 'Too Many Requests',
        message: `Rate limit exceeded. Try again in ${Math.ceil((record.resetTime - now) / 1000)} seconds.`,
        retryAfter: Math.ceil((record.resetTime - now) / 1000)
      });
    }
  }
  
  private cleanupExpiredRecords(windowStart: number): void {
    for (const [key, record] of this.requests.entries()) {
      if (record.resetTime <= windowStart) {
        this.requests.delete(key);
      }
    }
  }
}

// CORS中间件
interface CorsOptions {
  origin?: string | string[] | ((origin: string) => boolean);
  methods?: string[];
  allowedHeaders?: string[];
  credentials?: boolean;
  maxAge?: number;
}

@Injectable()
export class CorsMiddleware implements NestMiddleware {
  constructor(private readonly options: CorsOptions = {}) {}
  
  use(req: Request, res: Response, next: NextFunction): void {
    const origin = req.headers.origin;
    
    // 处理Origin
    if (this.isOriginAllowed(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin || '*');
    }
    
    // 设置其他CORS头
    res.setHeader(
      'Access-Control-Allow-Methods',
      this.options.methods?.join(', ') || 'GET,HEAD,PUT,PATCH,POST,DELETE'
    );
    
    res.setHeader(
      'Access-Control-Allow-Headers',
      this.options.allowedHeaders?.join(', ') || 'Content-Type, Authorization'
    );
    
    if (this.options.credentials) {
      res.setHeader('Access-Control-Allow-Credentials', 'true');
    }
    
    if (this.options.maxAge) {
      res.setHeader('Access-Control-Max-Age', this.options.maxAge.toString());
    }
    
    // 处理预检请求
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    
    next();
  }
  
  private isOriginAllowed(origin?: string): boolean {
    if (!this.options.origin) return true;
    if (!origin) return false;
    
    if (typeof this.options.origin === 'string') {
      return this.options.origin === origin;
    }
    
    if (Array.isArray(this.options.origin)) {
      return this.options.origin.includes(origin);
    }
    
    if (typeof this.options.origin === 'function') {
      return this.options.origin(origin);
    }
    
    return false;
  }
}

// 中间件配置
import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';

@Module({
  // ... 其他配置
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // 全局中间件
    consumer
      .apply(
        RequestIdMiddleware,
        TimingMiddleware,
        LoggingMiddleware,
        new CorsMiddleware({
          origin: ['http://localhost:3000', 'https://example.com'],
          credentials: true
        }).use.bind(new CorsMiddleware())
      )
      .forRoutes('*');
    
    // API路由限流
    consumer
      .apply(
        new RateLimitMiddleware({
          windowMs: 15 * 60 * 1000, // 15分钟
          maxRequests: 100, // 最多100个请求
          keyGenerator: (req) => `${req.ip}:${req.path}`
        }).use.bind(new RateLimitMiddleware({
          windowMs: 15 * 60 * 1000,
          maxRequests: 100
        }))
      )
      .forRoutes({ path: 'api/*', method: RequestMethod.ALL });
  }
}
```

## 经典面试题解析

### 面试题1：实现类型安全的API客户端

**题目**：设计一个类型安全的HTTP客户端，支持不同的请求方法和响应类型推断。

```typescript
// API响应类型定义
interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// HTTP方法类型
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// 请求配置类型
interface RequestConfig {
  headers?: Record<string, string>;
  timeout?: number;
  retries?: number;
}

// API端点定义
interface ApiEndpoints {
  // 用户相关
  'GET /users': {
    query?: {
      page?: number;
      limit?: number;
      search?: string;
      role?: 'admin' | 'user';
    };
    response: PaginatedResponse<UserResponseDto>;
  };
  'GET /users/:id': {
    params: { id: string };
    response: ApiResponse<UserResponseDto>;
  };
  'POST /users': {
    body: CreateUserDto;
    response: ApiResponse<UserResponseDto>;
  };
  'PUT /users/:id': {
    params: { id: string };
    body: UpdateUserDto;
    response: ApiResponse<UserResponseDto>;
  };
  'DELETE /users/:id': {
    params: { id: string };
    response: ApiResponse<null>;
  };
  
  // 文章相关
  'GET /posts': {
    query?: {
      page?: number;
      limit?: number;
      authorId?: string;
      status?: 'draft' | 'published' | 'archived';
      tags?: string[];
    };
    response: PaginatedResponse<PostResponseDto>;
  };
  'POST /posts': {
    body: CreatePostDto;
    response: ApiResponse<PostResponseDto>;
  };
}

// 提取路径参数类型
type ExtractParams<T extends string> = 
  T extends `${infer _Start}:${infer Param}/${infer Rest}`
    ? { [K in Param]: string } & ExtractParams<`/${Rest}`>
    : T extends `${infer _Start}:${infer Param}`
    ? { [K in Param]: string }
    : {};

// 构建完整的端点类型
type BuildEndpoint<
  Method extends HttpMethod,
  Path extends string
> = `${Method} ${Path}`;

// API客户端类
class TypeSafeApiClient {
  private baseURL: string;
  private defaultConfig: RequestConfig;

  constructor(baseURL: string, config: RequestConfig = {}) {
    this.baseURL = baseURL.replace(/\/$/, '');
    this.defaultConfig = {
      timeout: 10000,
      retries: 3,
      ...config
    };
  }

  // 通用请求方法
  async request<
    K extends keyof ApiEndpoints,
    T extends ApiEndpoints[K]
  >(
    endpoint: K,
    options: (
      'params' extends keyof T ? { params: T['params'] } : {}
    ) & (
      'query' extends keyof T ? { query?: T['query'] } : {}
    ) & (
      'body' extends keyof T ? { body: T['body'] } : {}
    ) & {
      config?: RequestConfig;
    } = {} as any
  ): Promise<T['response']> {
    const [method, path] = (endpoint as string).split(' ', 2);
    const { params, query, body, config } = options as any;
    
    // 构建URL
    let url = this.buildUrl(path, params);
    if (query) {
      url += '?' + this.buildQueryString(query);
    }
    
    // 合并配置
    const finalConfig = { ...this.defaultConfig, ...config };
    
    // 构建请求选项
    const requestOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...finalConfig.headers
      },
      signal: AbortSignal.timeout(finalConfig.timeout!)
    };
    
    if (body) {
      requestOptions.body = JSON.stringify(body);
    }
    
    // 执行请求（带重试）
    return this.executeWithRetry(url, requestOptions, finalConfig.retries!);
  }
  
  // 便捷方法
  async get<K extends keyof ApiEndpoints>(
    endpoint: K,
    options?: Omit<Parameters<typeof this.request>[1], 'body'>
  ) {
    return this.request(endpoint, options);
  }
  
  async post<K extends keyof ApiEndpoints>(
    endpoint: K,
    options: Parameters<typeof this.request>[1]
  ) {
    return this.request(endpoint, options);
  }
  
  async put<K extends keyof ApiEndpoints>(
    endpoint: K,
    options: Parameters<typeof this.request>[1]
  ) {
    return this.request(endpoint, options);
  }
  
  async delete<K extends keyof ApiEndpoints>(
    endpoint: K,
    options?: Omit<Parameters<typeof this.request>[1], 'body'>
  ) {
    return this.request(endpoint, options);
  }
  
  // 辅助方法
  private buildUrl(path: string, params?: Record<string, string>): string {
    let url = this.baseURL + path;
    
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        url = url.replace(`:${key}`, encodeURIComponent(value));
      }
    }
    
    return url;
  }
  
  private buildQueryString(query: Record<string, any>): string {
    const params = new URLSearchParams();
    
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, String(v)));
        } else {
          params.append(key, String(value));
        }
      }
    }
    
    return params.toString();
  }
  
  private async executeWithRetry(
    url: string,
    options: RequestInit,
    retries: number
  ): Promise<any> {
    for (let i = 0; i <= retries; i++) {
      try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
      } catch (error) {
        if (i === retries) {
          throw error;
        }
        
        // 指数退避
        await new Promise(resolve => 
          setTimeout(resolve, Math.pow(2, i) * 1000)
        );
      }
    }
  }
}

// 使用示例
const apiClient = new TypeSafeApiClient('https://api.example.com');

// 类型安全的API调用
async function example() {
  // 获取用户列表 - 自动推断响应类型
  const usersResponse = await apiClient.get('GET /users', {
    query: {
      page: 1,
      limit: 10,
      role: 'admin' // 类型检查：只能是 'admin' | 'user'
    }
  });
  
  // TypeScript 知道 usersResponse 的类型
  console.log(usersResponse.data); // UserResponseDto[]
  console.log(usersResponse.pagination.total); // number
  
  // 获取单个用户
  const userResponse = await apiClient.get('GET /users/:id', {
    params: { id: 'user-123' } // 必须提供 params
  });
  
  // 创建用户
  const newUserResponse = await apiClient.post('POST /users', {
    body: {
      email: 'test@example.com',
      name: 'Test User',
      password: 'password123'
      // role 是可选的
    }
  });
  
  // 更新用户
  const updatedUserResponse = await apiClient.put('PUT /users/:id', {
    params: { id: 'user-123' },
    body: {
      name: 'Updated Name'
      // 所有字段都是可选的
    }
  });
}
```

### 面试题2：实现类型安全的事件系统

**题目**：设计一个类型安全的事件发射器，支持强类型的事件监听和发射。

```typescript
// 事件类型定义
interface EventMap {
  // 用户事件
  'user:created': {
    user: UserResponseDto;
    timestamp: Date;
  };
  'user:updated': {
    user: UserResponseDto;
    changes: Partial<UserResponseDto>;
    timestamp: Date;
  };
  'user:deleted': {
    userId: string;
    timestamp: Date;
  };
  
  // 文章事件
  'post:created': {
    post: PostResponseDto;
    author: UserResponseDto;
    timestamp: Date;
  };
  'post:published': {
    post: PostResponseDto;
    timestamp: Date;
  };
  'post:viewed': {
    postId: string;
    userId?: string;
    ip: string;
    timestamp: Date;
  };
  
  // 系统事件
  'system:error': {
    error: Error;
    context: Record<string, any>;
    timestamp: Date;
  };
  'system:maintenance': {
    message: string;
    startTime: Date;
    endTime: Date;
  };
}

// 事件监听器类型
type EventListener<T> = (data: T) => void | Promise<void>;

// 事件发射器类
class TypeSafeEventEmitter {
  private listeners = new Map<keyof EventMap, Set<EventListener<any>>>();
  private onceListeners = new Map<keyof EventMap, Set<EventListener<any>>>();
  private maxListeners = 10;
  
  // 添加事件监听器
  on<K extends keyof EventMap>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    this.addListener(event, listener, false);
    return this;
  }
  
  // 添加一次性事件监听器
  once<K extends keyof EventMap>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    this.addListener(event, listener, true);
    return this;
  }
  
  // 移除事件监听器
  off<K extends keyof EventMap>(
    event: K,
    listener: EventListener<EventMap[K]>
  ): this {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.delete(listener);
    }
    
    const onceListeners = this.onceListeners.get(event);
    if (onceListeners) {
      onceListeners.delete(listener);
    }
    
    return this;
  }
  
  // 移除所有监听器
  removeAllListeners<K extends keyof EventMap>(event?: K): this {
    if (event) {
      this.listeners.delete(event);
      this.onceListeners.delete(event);
    } else {
      this.listeners.clear();
      this.onceListeners.clear();
    }
    return this;
  }
  
  // 发射事件
  async emit<K extends keyof EventMap>(
    event: K,
    data: EventMap[K]
  ): Promise<boolean> {
    const listeners = this.listeners.get(event) || new Set();
    const onceListeners = this.onceListeners.get(event) || new Set();
    
    const allListeners = [...listeners, ...onceListeners];
    
    if (allListeners.length === 0) {
      return false;
    }
    
    // 清除一次性监听器
    this.onceListeners.delete(event);
    
    // 并行执行所有监听器
    const promises = allListeners.map(async (listener) => {
      try {
        await listener(data);
      } catch (error) {
        console.error(`Error in event listener for ${String(event)}:`, error);
        // 发射错误事件
        if (event !== 'system:error') {
          this.emit('system:error', {
            error: error as Error,
            context: { event, data },
            timestamp: new Date()
          });
        }
      }
    });
    
    await Promise.all(promises);
    return true;
  }
  
  // 同步发射事件
  emitSync<K extends keyof EventMap>(
    event: K,
    data: EventMap[K]
  ): boolean {
    const listeners = this.listeners.get(event) || new Set();
    const onceListeners = this.onceListeners.get(event) || new Set();
    
    const allListeners = [...listeners, ...onceListeners];
    
    if (allListeners.length === 0) {
      return false;
    }
    
    // 清除一次性监听器
    this.onceListeners.delete(event);
    
    // 同步执行所有监听器
    allListeners.forEach((listener) => {
      try {
        const result = listener(data);
        // 如果返回Promise，警告用户应该使用emit而不是emitSync
        if (result instanceof Promise) {
          console.warn(`Async listener detected for ${String(event)}. Consider using emit() instead of emitSync().`);
        }
      } catch (error) {
        console.error(`Error in event listener for ${String(event)}:`, error);
      }
    });
    
    return true;
  }
  
  // 获取监听器数量
  listenerCount<K extends keyof EventMap>(event: K): number {
    const listeners = this.listeners.get(event)?.size || 0;
    const onceListeners = this.onceListeners.get(event)?.size || 0;
    return listeners + onceListeners;
  }
  
  // 获取所有事件名
  eventNames(): (keyof EventMap)[] {
    const events = new Set<keyof EventMap>();
    
    for (const event of this.listeners.keys()) {
      events.add(event);
    }
    
    for (const event of this.onceListeners.keys()) {
      events.add(event);
    }
    
    return Array.from(events);
  }
  
  // 设置最大监听器数量
  setMaxListeners(n: number): this {
    this.maxListeners = n;
    return this;
  }
  
  // 私有方法：添加监听器
  private addListener<K extends keyof EventMap>(
    event: K,
    listener: EventListener<EventMap[K]>,
    once: boolean
  ): void {
    const map = once ? this.onceListeners : this.listeners;
    
    if (!map.has(event)) {
      map.set(event, new Set());
    }
    
    const listeners = map.get(event)!;
    
    // 检查最大监听器数量
    if (listeners.size >= this.maxListeners) {
      console.warn(
        `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. ` +
        `${listeners.size + 1} ${String(event)} listeners added. ` +
        `Use emitter.setMaxListeners() to increase limit`
      );
    }
    
    listeners.add(listener);
  }
}

// 全局事件发射器实例
export const eventEmitter = new TypeSafeEventEmitter();

// 使用示例
class UserService {
  async createUser(userData: CreateUserDto): Promise<UserResponseDto> {
    // 创建用户逻辑...
    const user = await this.userRepository.create(userData);
    
    // 发射用户创建事件
    await eventEmitter.emit('user:created', {
      user,
      timestamp: new Date()
    });
    
    return user;
  }
  
  async updateUser(id: string, updateData: UpdateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findById(id);
    const updatedUser = await this.userRepository.update(id, updateData);
    
    // 发射用户更新事件
    await eventEmitter.emit('user:updated', {
      user: updatedUser,
      changes: updateData,
      timestamp: new Date()
    });
    
    return updatedUser;
  }
}

// 事件监听器
class NotificationService {
  constructor() {
    this.setupEventListeners();
  }
  
  private setupEventListeners(): void {
    // 监听用户创建事件
    eventEmitter.on('user:created', async (data) => {
      await this.sendWelcomeEmail(data.user);
      console.log(`Welcome email sent to ${data.user.email}`);
    });
    
    // 监听用户更新事件
    eventEmitter.on('user:updated', async (data) => {
      if (data.changes.email) {
        await this.sendEmailChangeNotification(data.user);
      }
    });
    
    // 监听文章发布事件
    eventEmitter.on('post:published', async (data) => {
      await this.notifySubscribers(data.post);
    });
    
    // 监听系统错误事件
    eventEmitter.on('system:error', async (data) => {
      await this.logError(data.error, data.context);
      await this.notifyAdmins(data.error);
    });
  }
  
  private async sendWelcomeEmail(user: UserResponseDto): Promise<void> {
    // 发送欢迎邮件逻辑
  }
  
  private async sendEmailChangeNotification(user: UserResponseDto): Promise<void> {
    // 发送邮箱变更通知逻辑
  }
  
  private async notifySubscribers(post: PostResponseDto): Promise<void> {
    // 通知订阅者逻辑
  }
  
  private async logError(error: Error, context: Record<string, any>): Promise<void> {
    // 错误日志记录逻辑
  }
  
  private async notifyAdmins(error: Error): Promise<void> {
    // 通知管理员逻辑
  }
}
```

### 面试题3：实现类型安全的配置管理系统

**题目**：设计一个类型安全的配置管理系统，支持环境变量验证和类型转换。

```typescript
// 配置模式定义
interface ConfigSchema {
  // 服务器配置
  server: {
    port: number;
    host: string;
    cors: {
      origin: string[];
      credentials: boolean;
    };
  };
  
  // 数据库配置
  database: {
    url: string;
    ssl: boolean;
    pool: {
      min: number;
      max: number;
    };
  };
  
  // Redis配置
  redis: {
    url: string;
    ttl: number;
  };
  
  // JWT配置
  jwt: {
    secret: string;
    expiresIn: string;
    refreshExpiresIn: string;
  };
  
  // 邮件配置
  email: {
    smtp: {
      host: string;
      port: number;
      secure: boolean;
      auth: {
        user: string;
        pass: string;
      };
    };
    from: string;
  };
  
  // 日志配置
  logging: {
    level: 'error' | 'warn' | 'info' | 'debug';
    format: 'json' | 'simple';
    file?: string;
  };
  
  // 功能开关
  features: {
    registration: boolean;
    emailVerification: boolean;
    rateLimiting: boolean;
  };
}

// 环境变量映射
interface EnvMapping {
  // 服务器
  PORT: 'server.port';
  HOST: 'server.host';
  CORS_ORIGIN: 'server.cors.origin';
  CORS_CREDENTIALS: 'server.cors.credentials';
  
  // 数据库
  DATABASE_URL: 'database.url';
  DATABASE_SSL: 'database.ssl';
  DATABASE_POOL_MIN: 'database.pool.min';
  DATABASE_POOL_MAX: 'database.pool.max';
  
  // Redis
  REDIS_URL: 'redis.url';
  REDIS_TTL: 'redis.ttl';
  
  // JWT
  JWT_SECRET: 'jwt.secret';
  JWT_EXPIRES_IN: 'jwt.expiresIn';
  JWT_REFRESH_EXPIRES_IN: 'jwt.refreshExpiresIn';
  
  // 邮件
  SMTP_HOST: 'email.smtp.host';
  SMTP_PORT: 'email.smtp.port';
  SMTP_SECURE: 'email.smtp.secure';
  SMTP_USER: 'email.smtp.auth.user';
  SMTP_PASS: 'email.smtp.auth.pass';
  EMAIL_FROM: 'email.from';
  
  // 日志
  LOG_LEVEL: 'logging.level';
  LOG_FORMAT: 'logging.format';
  LOG_FILE: 'logging.file';
  
  // 功能开关
  FEATURE_REGISTRATION: 'features.registration';
  FEATURE_EMAIL_VERIFICATION: 'features.emailVerification';
  FEATURE_RATE_LIMITING: 'features.rateLimiting';
}

// 类型转换器
type TypeConverter<T> = (value: string) => T;

const typeConverters = {
  string: (value: string) => value,
  number: (value: string) => {
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error(`Invalid number: ${value}`);
    }
    return num;
  },
  boolean: (value: string) => {
    const lower = value.toLowerCase();
    if (lower === 'true' || lower === '1') return true;
    if (lower === 'false' || lower === '0') return false;
    throw new Error(`Invalid boolean: ${value}`);
  },
  array: (value: string) => {
    try {
      return JSON.parse(value);
    } catch {
      return value.split(',').map(s => s.trim());
    }
  }
} as const;

// 配置验证规则
interface ValidationRule<T> {
  required?: boolean;
  default?: T;
  validator?: (value: T) => boolean | string;
  converter?: TypeConverter<T>;
}

// 配置验证模式
type ConfigValidationSchema = {
  [K in keyof ConfigSchema]: {
    [P in keyof ConfigSchema[K]]: ConfigSchema[K][P] extends object
      ? {
          [Q in keyof ConfigSchema[K][P]]: ValidationRule<ConfigSchema[K][P][Q]>
        }
      : ValidationRule<ConfigSchema[K][P]>
  }
};

// 配置管理器
class ConfigManager {
  private config: ConfigSchema;
  private validationSchema: ConfigValidationSchema;
  
  constructor() {
    this.validationSchema = this.createValidationSchema();
    this.config = this.loadAndValidateConfig();
  }
  
  // 获取配置值
  get<K extends keyof ConfigSchema>(key: K): ConfigSchema[K];
  get<K extends keyof ConfigSchema, P extends keyof ConfigSchema[K]>(
    key: K,
    subKey: P
  ): ConfigSchema[K][P];
  get<
    K extends keyof ConfigSchema,
    P extends keyof ConfigSchema[K],
    Q extends keyof ConfigSchema[K][P]
  >(
    key: K,
    subKey: P,
    subSubKey: Q
  ): ConfigSchema[K][P] extends object ? ConfigSchema[K][P][Q] : never;
  get(key: string, subKey?: string, subSubKey?: string): any {
    let value = this.config[key as keyof ConfigSchema];
    
    if (subKey && typeof value === 'object' && value !== null) {
      value = (value as any)[subKey];
    }
    
    if (subSubKey && typeof value === 'object' && value !== null) {
      value = (value as any)[subSubKey];
    }
    
    return value;
  }
  
  // 获取完整配置
  getAll(): Readonly<ConfigSchema> {
    return Object.freeze({ ...this.config });
  }
  
  // 验证配置
  validate(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    try {
      this.validateConfigRecursive(this.config, this.validationSchema, '', errors);
    } catch (error) {
      errors.push(`Validation error: ${error}`);
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
  
  // 创建验证模式
  private createValidationSchema(): ConfigValidationSchema {
    return {
      server: {
        port: {
          required: true,
          default: 3000,
          converter: typeConverters.number,
          validator: (port) => port > 0 && port < 65536 || 'Port must be between 1 and 65535'
        },
        host: {
          required: true,
          default: '0.0.0.0',
          converter: typeConverters.string
        },
        cors: {
          origin: {
            required: true,
            default: ['http://localhost:3000'],
            converter: typeConverters.array
          },
          credentials: {
            required: true,
            default: true,
            converter: typeConverters.boolean
          }
        }
      },
      database: {
        url: {
          required: true,
          converter: typeConverters.string,
          validator: (url) => url.startsWith('postgresql://') || url.startsWith('postgres://') || 'Invalid PostgreSQL URL'
        },
        ssl: {
          required: false,
          default: false,
          converter: typeConverters.boolean
        },
        pool: {
          min: {
            required: false,
            default: 2,
            converter: typeConverters.number,
            validator: (min) => min >= 0 || 'Pool min must be >= 0'
          },
          max: {
            required: false,
            default: 10,
            converter: typeConverters.number,
            validator: (max) => max > 0 || 'Pool max must be > 0'
          }
        }
      },
      redis: {
        url: {
          required: true,
          converter: typeConverters.string,
          validator: (url) => url.startsWith('redis://') || 'Invalid Redis URL'
        },
        ttl: {
          required: false,
          default: 3600,
          converter: typeConverters.number,
          validator: (ttl) => ttl > 0 || 'TTL must be > 0'
        }
      },
      jwt: {
        secret: {
          required: true,
          converter: typeConverters.string,
          validator: (secret) => secret.length >= 32 || 'JWT secret must be at least 32 characters'
        },
        expiresIn: {
          required: false,
          default: '1h',
          converter: typeConverters.string
        },
        refreshExpiresIn: {
          required: false,
          default: '7d',
          converter: typeConverters.string
        }
      },
      email: {
        smtp: {
          host: {
            required: true,
            converter: typeConverters.string
          },
          port: {
            required: true,
            default: 587,
            converter: typeConverters.number,
            validator: (port) => port > 0 && port < 65536 || 'Invalid SMTP port'
          },
          secure: {
            required: false,
            default: false,
            converter: typeConverters.boolean
          },
          auth: {
            user: {
              required: true,
              converter: typeConverters.string
            },
            pass: {
              required: true,
              converter: typeConverters.string
            }
          }
        },
        from: {
          required: true,
          converter: typeConverters.string,
          validator: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || 'Invalid email format'
        }
      },
      logging: {
        level: {
          required: false,
          default: 'info' as const,
          converter: typeConverters.string,
          validator: (level) => ['error', 'warn', 'info', 'debug'].includes(level) || 'Invalid log level'
        },
        format: {
          required: false,
          default: 'json' as const,
          converter: typeConverters.string,
          validator: (format) => ['json', 'simple'].includes(format) || 'Invalid log format'
        },
        file: {
          required: false,
          converter: typeConverters.string
        }
      },
      features: {
        registration: {
          required: false,
          default: true,
          converter: typeConverters.boolean
        },
        emailVerification: {
          required: false,
          default: false,
          converter: typeConverters.boolean
        },
        rateLimiting: {
          required: false,
          default: true,
          converter: typeConverters.boolean
        }
      }
    };
  }
  
  // 加载和验证配置
  private loadAndValidateConfig(): ConfigSchema {
    const envMapping: EnvMapping = {
      PORT: 'server.port',
      HOST: 'server.host',
      CORS_ORIGIN: 'server.cors.origin',
      CORS_CREDENTIALS: 'server.cors.credentials',
      DATABASE_URL: 'database.url',
      DATABASE_SSL: 'database.ssl',
      DATABASE_POOL_MIN: 'database.pool.min',
      DATABASE_POOL_MAX: 'database.pool.max',
      REDIS_URL: 'redis.url',
      REDIS_TTL: 'redis.ttl',
      JWT_SECRET: 'jwt.secret',
      JWT_EXPIRES_IN: 'jwt.expiresIn',
      JWT_REFRESH_EXPIRES_IN: 'jwt.refreshExpiresIn',
      SMTP_HOST: 'email.smtp.host',
      SMTP_PORT: 'email.smtp.port',
      SMTP_SECURE: 'email.smtp.secure',
      SMTP_USER: 'email.smtp.auth.user',
      SMTP_PASS: 'email.smtp.auth.pass',
      EMAIL_FROM: 'email.from',
      LOG_LEVEL: 'logging.level',
      LOG_FORMAT: 'logging.format',
      LOG_FILE: 'logging.file',
      FEATURE_REGISTRATION: 'features.registration',
      FEATURE_EMAIL_VERIFICATION: 'features.emailVerification',
      FEATURE_RATE_LIMITING: 'features.rateLimiting'
    };
    
    // 创建配置对象
    const config = this.createDefaultConfig();
    
    // 从环境变量加载配置
    for (const [envKey, configPath] of Object.entries(envMapping)) {
      const envValue = process.env[envKey];
      if (envValue !== undefined) {
        this.setConfigValue(config, configPath, envValue);
      }
    }
    
    // 验证配置
    const validation = this.validateConfigRecursive(
      config,
      this.validationSchema,
      '',
      []
    );
    
    if (validation.length > 0) {
      throw new Error(`Configuration validation failed:\n${validation.join('\n')}`);
    }
    
    return config;
  }
  
  // 创建默认配置
  private createDefaultConfig(): ConfigSchema {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        cors: {
          origin: ['http://localhost:3000'],
          credentials: true
        }
      },
      database: {
        url: '',
        ssl: false,
        pool: {
          min: 2,
          max: 10
        }
      },
      redis: {
        url: '',
        ttl: 3600
      },
      jwt: {
        secret: '',
        expiresIn: '1h',
        refreshExpiresIn: '7d'
      },
      email: {
        smtp: {
          host: '',
          port: 587,
          secure: false,
          auth: {
            user: '',
            pass: ''
          }
        },
        from: ''
      },
      logging: {
        level: 'info',
        format: 'json'
      },
      features: {
        registration: true,
        emailVerification: false,
        rateLimiting: true
      }
    };
  }
  
  // 设置配置值
  private setConfigValue(config: any, path: string, value: string): void {
    const keys = path.split('.');
    let current = config;
    
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!(key in current)) {
        current[key] = {};
      }
      current = current[key];
    }
    
    const finalKey = keys[keys.length - 1];
    
    // 获取验证规则
    const rule = this.getValidationRule(path);
    if (rule?.converter) {
      current[finalKey] = rule.converter(value);
    } else {
      current[finalKey] = value;
    }
  }
  
  // 获取验证规则
  private getValidationRule(path: string): ValidationRule<any> | undefined {
    const keys = path.split('.');
    let current: any = this.validationSchema;
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return undefined;
      }
    }
    
    return current;
  }
  
  // 递归验证配置
  private validateConfigRecursive(
    config: any,
    schema: any,
    path: string,
    errors: string[]
  ): string[] {
    for (const [key, rule] of Object.entries(schema)) {
      const currentPath = path ? `${path}.${key}` : key;
      const value = config[key];
      
      if (typeof rule === 'object' && 'required' in rule) {
        // 这是一个验证规则
        const validationRule = rule as ValidationRule<any>;
        
        if (validationRule.required && (value === undefined || value === null)) {
          errors.push(`Missing required configuration: ${currentPath}`);
        } else if (value !== undefined && validationRule.validator) {
          const result = validationRule.validator(value);
          if (typeof result === 'string') {
            errors.push(`${currentPath}: ${result}`);
          } else if (!result) {
            errors.push(`Invalid value for ${currentPath}: ${value}`);
          }
        }
      } else if (typeof rule === 'object') {
        // 这是一个嵌套对象
        if (value && typeof value === 'object') {
          this.validateConfigRecursive(value, rule, currentPath, errors);
        }
      }
    }
    
    return errors;
  }
}

// 全局配置实例
export const config = new ConfigManager();

// 使用示例
console.log('Server port:', config.get('server', 'port'));
console.log('Database URL:', config.get('database', 'url'));
console.log('CORS origins:', config.get('server', 'cors', 'origin'));

// 验证配置
const validation = config.validate();
if (!validation.valid) {
  console.error('Configuration errors:', validation.errors);
  process.exit(1);
}
```

## 面试技巧

### 回答策略

1. **理论结合实践**
   - 先解释TypeScript在Node.js中的核心价值
   - 然后给出具体的代码示例
   - 最后分享实际项目经验

2. **框架对比分析**
   - 比较Express、Koa、NestJS的类型支持
   - 分析各自的优缺点和适用场景
   - 展示对不同技术栈的理解

3. **性能和最佳实践**
   - 讨论TypeScript编译对性能的影响
   - 分享类型定义的最佳实践
   - 展示对生产环境的考虑

### 常见陷阱

1. **过度类型化**
   ```typescript
   // ❌ 过度复杂的类型定义
   type OverComplexType<T> = T extends {
     [K in keyof T]: T[K] extends infer U
       ? U extends string
         ? `prefix_${U}`
         : U extends number
         ? U
         : never
       : never
   } ? T : never;
   
   // ✅ 简洁实用的类型定义
   interface UserCreateRequest {
     email: string;
     name: string;
     password: string;
   }
   ```

2. **忽略运行时验证**
   ```typescript
   // ❌ 只有编译时类型检查
   function createUser(data: UserCreateRequest) {
     // 直接使用data，没有运行时验证
     return userRepository.create(data);
   }
   
   // ✅ 结合运行时验证
   function createUser(data: UserCreateRequest) {
     // 使用class-validator进行运行时验证
     const errors = validate(data);
     if (errors.length > 0) {
       throw new ValidationError(errors);
     }
     return userRepository.create(data);
   }
   ```

3. **类型断言滥用**
   ```typescript
   // ❌ 滥用类型断言
   const user = req.body as User;
   
   // ✅ 使用类型守卫
   function isUser(obj: any): obj is User {
     return obj && typeof obj.email === 'string' && typeof obj.name === 'string';
   }
   
   if (isUser(req.body)) {
     const user = req.body; // 类型安全
   }
   ```

### 加分回答

1. **展示深度理解**
   - 解释TypeScript的类型擦除机制
   - 讨论装饰器的实现原理
   - 分析依赖注入的类型推断

2. **实际项目经验**
   - 分享大型项目的类型组织经验
   - 讨论团队协作中的类型规范
   - 展示性能优化的实际案例

3. **前沿技术了解**
   - 了解最新的TypeScript特性
   - 关注Node.js生态的发展
   - 掌握现代开发工具链

## 练习题

### 基础练习

1. **Express中间件类型定义**
   - 创建一个类型安全的日志中间件
   - 实现请求参数验证中间件
   - 设计错误处理中间件

2. **数据库模型类型**
   - 定义用户、文章、评论的实体类型
   - 实现Repository模式的类型定义
   - 创建查询构建器的类型

3. **API响应类型**
   - 设计统一的API响应格式
   - 实现分页响应类型
   - 创建错误响应类型

### 进阶练习

1. **微服务通信类型**
   - 设计服务间通信的类型定义
   - 实现事件驱动架构的类型
   - 创建分布式事务的类型

2. **插件系统设计**
   - 实现可扩展的插件架构
   - 设计插件生命周期的类型
   - 创建插件配置的类型系统

3. **性能监控类型**
   - 设计性能指标的类型定义
   - 实现监控数据收集的类型
   - 创建告警系统的类型

## 扩展阅读

- [NestJS官方文档](https://docs.nestjs.com/)
- [TypeORM文档](https://typeorm.io/)
- [Prisma文档](https://www.prisma.io/docs/)
- [Express TypeScript指南](https://expressjs.com/en/guide/typescript.html)
- [Node.js最佳实践](https://github.com/goldbergyoni/nodebestpractices)

## 学习检查清单

- [ ] 掌握Express/Koa/NestJS的TypeScript集成
- [ ] 理解ORM框架的类型定义
- [ ] 能够设计类型安全的API
- [ ] 掌握中间件的类型设计
- [ ] 了解配置管理的类型化
- [ ] 能够实现事件系统的类型安全
- [ ] 掌握错误处理的类型定义
- [ ] 理解依赖注入的类型推断
- [ ] 能够优化TypeScript编译性能
- [ ] 掌握生产环境的最佳实践


**导航链接**
- [上一章：Vue3与TypeScript集成](./02-Vue3与TypeScript集成.md)
- [下一章：常用工具库类型应用](./04-常用工具库类型应用.md)
- [返回目录](./README.md)

```typescript
// 用户服务
@Injectable()
class UserService {
  constructor(
    @InjectModel('User') private userModel: Model<User>,
    private jwtService: JwtService
  ) {}

  async findAll(query: UserQueryDto): Promise<PaginatedResponse<User[]>> {
    const { page, limit, search, role } = query;
    const skip = (page - 1) * limit;
    
    // 构建查询条件
    const filter: any = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) {
      filter.role = role;
    }
    
    const [users, total] = await Promise.all([
      this.userModel
        .find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .select('-password')
        .exec(),
      this.userModel.countDocuments(filter)
    ]);
    
    return {
      success: true,
      message: 'Users retrieved successfully',
      data: users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async findById(id: string): Promise<User> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID');
    }
    
    const user = await this.userModel
      .findById(id)
      .select('-password')
      .exec();
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    return user;
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    // 检查邮箱是否已存在
    const existingUser = await this.userModel.findOne({ 
      email: createUserDto.email 
    });
    
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }
    
    // 加密密码
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    
    // 创建用户
    const user = new this.userModel({
      ...createUserDto,
      password: hashedPassword
    });
    
    const savedUser = await user.save();
    
    // 移除密码字段
    const { password, ...userWithoutPassword } = savedUser.toObject();
    return userWithoutPassword as User;
  }

  async update(id: string, updateUserDto: UpdateUserDto, currentUser: any): Promise<User> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID');
    }
    
    // 权限检查：只能更新自己的信息或管理员可以更新任何人
    if (currentUser.role !== 'admin' && currentUser.id !== id) {
      throw new ForbiddenException('Permission denied');
    }
    
    // 如果更新邮箱，检查是否已存在
    if (updateUserDto.email) {
      const existingUser = await this.userModel.findOne({
        email: updateUserDto.email,
        _id: { $ne: id }
      });
      
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }
    }
    
    const user = await this.userModel
      .findByIdAndUpdate(
        id,
        { $set: { ...updateUserDto, updatedAt: new Date() } },
        { new: true, runValidators: true }
      )
      .select('-password')
      .exec();
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
    
    return user;
  }

  async delete(id: string): Promise<void> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID');
    }
    
    const user = await this.userModel.findByIdAndDelete(id);
    
    if (!user) {
      throw new NotFoundException('User not found');
    }
  }

  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const user = await this.userModel.findOne({ email });
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    const payload = {
      userId: user._id,
      email: user.email,
      role: user.role
    };
    
    const token = await this.jwtService.signAsync(payload);
    
    const { password: _, ...userWithoutPassword } = user.toObject();
    
    return {
      token,
      user: userWithoutPassword as User
    };
  }
}

// 用户控制器
@ApiTags('用户管理')
@Controller('users')
@UseInterceptors(ResponseInterceptor, ErrorInterceptor)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: '获取用户列表' })
  @ApiResponse({ status: 200, description: '成功获取用户列表', type: PaginatedResponse })
  @ApiQuery({ name: 'page', required: false, description: '页码' })
  @ApiQuery({ name: 'limit', required: false, description: '每页数量' })
  @ApiQuery({ name: 'search', required: false, description: '搜索关键词' })
  @ApiQuery({ name: 'role', required: false, enum: ['admin', 'user'], description: '用户角色' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async findAll(@Query() query: UserQueryDto): Promise<PaginatedResponse<User[]>> {
    return this.userService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取用户详情' })
  @ApiParam({ name: 'id', description: '用户ID' })
  @ApiResponse({ status: 200, description: '成功获取用户详情', type: User })
  @ApiResponse({ status: 404, description: '用户不存在' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async findOne(@Param('id') id: string): Promise<User> {
    return this.userService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: '创建用户' })
  @ApiResponse({ status: 201, description: '用户创建成功', type: User })
  @ApiResponse({ status: 409, description: '邮箱已存在' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  async create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.userService.create(createUserDto);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新用户信息' })
  @ApiParam({ name: 'id', description: '用户ID' })
  @ApiResponse({ status: 200, description: '用户更新成功', type: User })
  @ApiResponse({ status: 404, description: '用户不存在' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Request() req: any
  ): Promise<User> {
    return this.userService.update(id, updateUserDto, req.user);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除用户' })
  @ApiParam({ name: 'id', description: '用户ID' })
  @ApiResponse({ status: 204, description: '用户删除成功' })
  @ApiResponse({ status: 404, description: '用户不存在' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  async remove(@Param('id') id: string): Promise<void> {
    return this.userService.delete(id);
  }
}
```

## 数据库ORM类型集成

### TypeORM集成

```typescript
import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Repository,
  EntityRepository,
  getRepository
} from 'typeorm';

// 用户实体
@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ length: 100 })
  name: string;

  @Column({ select: false })
  password: string;

  @Column({ 
    type: 'enum', 
    enum: ['admin', 'user'], 
    default: 'user' 
  })
  role: 'admin' | 'user';

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // 关联关系
  @OneToMany(() => PostEntity, post => post.author)
  posts: PostEntity[];

  @OneToMany(() => CommentEntity, comment => comment.author)
  comments: CommentEntity[];
}

// 文章实体
@Entity('posts')
export class PostEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column('text')
  content: string;

  @Column({ length: 500, nullable: true })
  summary?: string;

  @Column({ 
    type: 'enum', 
    enum: ['draft', 'published', 'archived'], 
    default: 'draft' 
  })
  status: 'draft' | 'published' | 'archived';

  @Column('simple-array', { nullable: true })
  tags?: string[];

  @Column({ default: 0 })
  viewCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // 关联关系
  @ManyToOne(() => UserEntity, user => user.posts, { 
    onDelete: 'CASCADE' 
  })
  @JoinColumn({ name: 'authorId' })
  author: UserEntity;

  @Column('uuid')
  authorId: string;

  @OneToMany(() => CommentEntity, comment => comment.post)
  comments: CommentEntity[];
}

// 评论实体
@Entity('comments')
export class CommentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  content: string;

  @Column({ default: true })
  isApproved: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // 关联关系
  @ManyToOne(() => UserEntity, user => user.comments, { 
    onDelete: 'CASCADE' 
  })
  @JoinColumn({ name: 'authorId' })
  author: UserEntity;

  @Column('uuid')
  authorId: string;

  @ManyToOne(() => PostEntity, post => post.comments, { 
    onDelete: 'CASCADE' 
  })
  @JoinColumn({ name: 'postId' })
  post: PostEntity;

  @Column('uuid')
  postId: string;
}

// 自定义Repository
@EntityRepository(UserEntity)
export class UserRepository extends Repository<UserEntity> {
  // 根据邮箱查找用户（包含密码）
  async findByEmailWithPassword(email: string): Promise<UserEntity | undefined> {
    return this.createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();
  }

  // 查找活跃用户
  async findActiveUsers(options: {
    page: number;
    limit: number;
    search?: string;
    role?: 'admin' | 'user';
  }): Promise<[UserEntity[], number]> {
    const { page, limit, search, role } = options;
    const queryBuilder = this.createQueryBuilder('user')
      .where('user.isActive = :isActive', { isActive: true });

    if (search) {
      queryBuilder.andWhere(
        '(user.name ILIKE :search OR user.email ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    if (role) {
      queryBuilder.andWhere('user.role = :role', { role });
    }

    return queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();
  }

  // 获取用户统计信息
  async getUserStats(userId: string): Promise<{
    postsCount: number;
    commentsCount: number;
    totalViews: number;
  }> {
    const result = await this.createQueryBuilder('user')
      .leftJoin('user.posts', 'post')
      .leftJoin('user.comments', 'comment')
      .select([
        'COUNT(DISTINCT post.id) as postsCount',
        'COUNT(DISTINCT comment.id) as commentsCount',
        'COALESCE(SUM(post.viewCount), 0) as totalViews'
      ])
      .where('user.id = :userId', { userId })
      .getRawOne();

    return {
      postsCount: parseInt(result.postsCount) || 0,
      commentsCount: parseInt(result.commentsCount) || 0,
      totalViews: parseInt(result.totalViews) || 0
    };
  }
}

// 文章Repository
@EntityRepository(PostEntity)
export class PostRepository extends Repository<PostEntity> {
  // 获取已发布的文章
  async findPublishedPosts(options: {
    page: number;
    limit: number;
    authorId?: string;
    tags?: string[];
    search?: string;
  }): Promise<[PostEntity[], number]> {
    const { page, limit, authorId, tags, search } = options;
    const queryBuilder = this.createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .where('post.status = :status', { status: 'published' });

    if (authorId) {
      queryBuilder.andWhere('post.authorId = :authorId', { authorId });
    }

    if (tags && tags.length > 0) {
      queryBuilder.andWhere('post.tags && :tags', { tags });
    }

    if (search) {
      queryBuilder.andWhere(
        '(post.title ILIKE :search OR post.content ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    return queryBuilder
      .orderBy('post.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();
  }

  // 增加文章浏览量
  async incrementViewCount(postId: string): Promise<void> {
    await this.createQueryBuilder()
      .update(PostEntity)
      .set({ viewCount: () => 'viewCount + 1' })
      .where('id = :postId', { postId })
      .execute();
  }

  // 获取热门文章
  async getPopularPosts(limit: number = 10): Promise<PostEntity[]> {
    return this.createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .where('post.status = :status', { status: 'published' })
      .orderBy('post.viewCount', 'DESC')
      .addOrderBy('post.createdAt', 'DESC')
      .take(limit)
      .getMany();
  }
}
```

### Prisma集成

```typescript
// schema.prisma
/*
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  posts    Post[]
  comments Comment[]

  @@map("users")
}

model Post {
  id        String      @id @default(cuid())
  title     String
  content   String
  summary   String?
  status    PostStatus  @default(DRAFT)
  tags      String[]
  viewCount Int         @default(0)
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt

  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId String

  comments Comment[]

  @@map("posts")
}

model Comment {
  id         String   @id @default(cuid())
  content    String
  isApproved Boolean  @default(true)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  author   User   @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId String

  post   Post   @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId String

  @@map("comments")
}

enum Role {
  ADMIN
  USER
}

enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}
*/

// Prisma类型定义
import { PrismaClient, User, Post, Comment, Role, PostStatus } from '@prisma/client';

// 扩展Prisma类型
type UserWithPosts = User & {
  posts: Post[];
};

type PostWithAuthor = Post & {
  author: User;
};

type PostWithAuthorAndComments = Post & {
  author: User;
  comments: (Comment & { author: User })[];
};

// 查询选项类型
interface FindUsersOptions {
  page: number;
  limit: number;
  search?: string;
  role?: Role;
  isActive?: boolean;
}

interface FindPostsOptions {
  page: number;
  limit: number;
  authorId?: string;
  status?: PostStatus;
  tags?: string[];
  search?: string;
}

// Prisma服务类
@Injectable()
export class PrismaService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  async onModuleInit() {
    await this.prisma.$connect();
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }

  // 用户相关操作
  async findUsers(options: FindUsersOptions): Promise<{
    users: User[];
    total: number;
  }> {
    const { page, limit, search, role, isActive } = options;
    const skip = (page - 1) * limit;

    const where: any = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    if (role) {
      where.role = role;
    }
    
    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true
        }
      }),
      this.prisma.user.count({ where })
    ]);

    return { users, total };
  }

  async findUserById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }

  async findUserByEmail(email: string, includePassword = false): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        password: includePassword,
        createdAt: true,
        updatedAt: true
      }
    });
  }

  async createUser(data: {
    email: string;
    name: string;
    password: string;
    role?: Role;
  }): Promise<User> {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }

  async updateUser(id: string, data: {
    email?: string;
    name?: string;
    role?: Role;
    isActive?: boolean;
  }): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }

  async deleteUser(id: string): Promise<User> {
    return this.prisma.user.delete({
      where: { id }
    });
  }

  // 文章相关操作
  async findPosts(options: FindPostsOptions): Promise<{
    posts: PostWithAuthor[];
    total: number;
  }> {
    const { page, limit, authorId, status, tags, search } = options;
    const skip = (page - 1) * limit;

    const where: any = {};
    
    if (authorId) {
      where.authorId = authorId;
    }
    
    if (status) {
      where.status = status;
    }
    
    if (tags && tags.length > 0) {
      where.tags = {
        hasSome: tags
      };
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ];
    }

    const [posts, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true
            }
          }
        }
      }),
      this.prisma.post.count({ where })
    ]);

    return { posts, total };
  }

  async findPostById(id: string): Promise<PostWithAuthorAndComments | null> {
    return this.prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        comments: {
          where: { isApproved: true },
          include: {
            author: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    });
  }

  async createPost(data: {
    title: string;
    content: string;
    summary?: string;
    status?: PostStatus;
    tags?: string[];
    authorId: string;
  }): Promise<Post> {
    return this.prisma.post.create({
      data
    });
  }

  async updatePost(id: string, data: {
    title?: string;
    content?: string;
    summary?: string;
    status?: PostStatus;
    tags?: string[];
  }): Promise<Post> {
    return this.prisma.post.update({
      where: { id },
      data
    });
  }

  async deletePost(id: string): Promise<Post> {
    return this.prisma.post.delete({
      where: { id }
    });
  }

  async incrementPostViewCount(id: string): Promise<void> {
    await this.prisma.post.update({
      where: { id },
      data: {
        viewCount: {
          increment: 1
        }
      }
    });
  }

  // 统计相关操作
  async getUserStats(userId: string): Promise<{
    postsCount: number;
    commentsCount: number;
    totalViews: number;
  }> {
    const [postsCount, commentsCount, totalViews] = await Promise.all([
      this.prisma.post.count({
        where: { authorId: userId }
      }),
      this.prisma.comment.count({
        where: { authorId: userId }
      }),
      this.prisma.post.aggregate({
        where: { authorId: userId },
        _sum: {
          viewCount: true
        }
      })
    ]);

    return {
      postsCount,
      commentsCount,
      totalViews: totalViews._sum.viewCount || 0
    };
  }

  // 事务操作示例
  async createPostWithComment(postData: {
    title: string;
    content: string;
    authorId: string;
  }, commentData: {
    content: string;
    authorId: string;
  }): Promise<{ post: Post; comment: Comment }> {
    return this.prisma.$transaction(async (prisma) => {
      const post = await prisma.post.create({
        data: postData
      });

      const comment = await prisma.comment.create({
        data: {
          ...commentData,
          postId: post.id
        }
      });

      return { post, comment };
    });
  }
}
```