# Serverless + TypeScript 实践指南

## 概述

Serverless（无服务器）架构是一种云计算执行模型，开发者无需管理服务器基础设施，只需专注于业务逻辑的实现。结合 TypeScript 的类型安全特性，可以构建高质量、可维护的 Serverless 应用。

### 核心优势

- **自动扩缩容**：根据请求量自动调整资源
- **按需付费**：只为实际使用的计算时间付费
- **零运维**：无需管理服务器和基础设施
- **快速部署**：从开发到生产的快速迭代
- **类型安全**：TypeScript 提供编译时类型检查

## 环境配置

### 项目初始化

```json
// package.json
{
  "name": "serverless-typescript-app",
  "version": "1.0.0",
  "description": "Serverless TypeScript application",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "dev": "serverless offline",
    "deploy": "serverless deploy",
    "test": "jest",
    "lint": "eslint src/**/*.ts",
    "format": "prettier --write src/**/*.ts"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "^3.450.0",
    "@aws-sdk/client-s3": "^3.450.0",
    "@aws-sdk/client-ses": "^3.450.0",
    "@aws-sdk/lib-dynamodb": "^3.450.0",
    "aws-lambda": "^1.0.7",
    "joi": "^17.11.0",
    "jsonwebtoken": "^9.0.2",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/aws-lambda": "^8.10.126",
    "@types/jest": "^29.5.8",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/node": "^20.9.0",
    "@types/uuid": "^9.0.7",
    "@typescript-eslint/eslint-plugin": "^6.12.0",
    "@typescript-eslint/parser": "^6.12.0",
    "eslint": "^8.54.0",
    "jest": "^29.7.0",
    "prettier": "^3.1.0",
    "serverless": "^3.38.0",
    "serverless-offline": "^13.3.0",
    "serverless-plugin-typescript": "^2.1.5",
    "ts-jest": "^29.1.1",
    "typescript": "^5.2.2"
  }
}
```

### TypeScript 配置

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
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
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "exactOptionalPropertyTypes": true
  },
  "include": [
    "src/**/*"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "**/*.test.ts"
  ]
}
```

### Serverless 配置

```yaml
# serverless.yml
service: serverless-typescript-app

frameworkVersion: '3'

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  stage: ${opt:stage, 'dev'}
  memorySize: 256
  timeout: 30
  environment:
    STAGE: ${self:provider.stage}
    REGION: ${self:provider.region}
    DYNAMODB_TABLE: ${self:service}-${self:provider.stage}-table
    JWT_SECRET: ${env:JWT_SECRET}
  iam:
    role:
      statements:
        - Effect: Allow
          Action:
            - dynamodb:Query
            - dynamodb:Scan
            - dynamodb:GetItem
            - dynamodb:PutItem
            - dynamodb:UpdateItem
            - dynamodb:DeleteItem
          Resource:
            - "arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.DYNAMODB_TABLE}"
            - "arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.DYNAMODB_TABLE}/index/*"
        - Effect: Allow
          Action:
            - s3:GetObject
            - s3:PutObject
            - s3:DeleteObject
          Resource:
            - "arn:aws:s3:::${self:service}-${self:provider.stage}-bucket/*"
        - Effect: Allow
          Action:
            - ses:SendEmail
            - ses:SendRawEmail
          Resource: "*"

plugins:
  - serverless-plugin-typescript
  - serverless-offline

functions:
  # 用户管理
  createUser:
    handler: src/handlers/users.create
    events:
      - http:
          path: /users
          method: post
          cors: true
  
  getUser:
    handler: src/handlers/users.get
    events:
      - http:
          path: /users/{id}
          method: get
          cors: true
  
  updateUser:
    handler: src/handlers/users.update
    events:
      - http:
          path: /users/{id}
          method: put
          cors: true
          authorizer:
            name: authorizerFunc
            resultTtlInSeconds: 0
  
  deleteUser:
    handler: src/handlers/users.remove
    events:
      - http:
          path: /users/{id}
          method: delete
          cors: true
          authorizer:
            name: authorizerFunc
            resultTtlInSeconds: 0
  
  listUsers:
    handler: src/handlers/users.list
    events:
      - http:
          path: /users
          method: get
          cors: true
  
  # 认证
  login:
    handler: src/handlers/auth.login
    events:
      - http:
          path: /auth/login
          method: post
          cors: true
  
  register:
    handler: src/handlers/auth.register
    events:
      - http:
          path: /auth/register
          method: post
          cors: true
  
  authorizerFunc:
    handler: src/handlers/auth.authorize
  
  # 文件上传
  uploadFile:
    handler: src/handlers/files.upload
    events:
      - http:
          path: /files/upload
          method: post
          cors: true
          authorizer:
            name: authorizerFunc
            resultTtlInSeconds: 0
  
  # 邮件发送
  sendEmail:
    handler: src/handlers/emails.send
    events:
      - http:
          path: /emails/send
          method: post
          cors: true
          authorizer:
            name: authorizerFunc
            resultTtlInSeconds: 0
  
  # 定时任务
  cleanupTask:
    handler: src/handlers/tasks.cleanup
    events:
      - schedule: rate(1 day)
  
  # 事件处理
  processEvent:
    handler: src/handlers/events.process
    events:
      - sqs:
          arn:
            Fn::GetAtt:
              - EventQueue
              - Arn
          batchSize: 10

resources:
  Resources:
    # DynamoDB 表
    UsersTable:
      Type: AWS::DynamoDB::Table
      Properties:
        TableName: ${self:provider.environment.DYNAMODB_TABLE}
        AttributeDefinitions:
          - AttributeName: id
            AttributeType: S
          - AttributeName: email
            AttributeType: S
          - AttributeName: createdAt
            AttributeType: S
        KeySchema:
          - AttributeName: id
            KeyType: HASH
        GlobalSecondaryIndexes:
          - IndexName: EmailIndex
            KeySchema:
              - AttributeName: email
                KeyType: HASH
            Projection:
              ProjectionType: ALL
            BillingMode: PAY_PER_REQUEST
          - IndexName: CreatedAtIndex
            KeySchema:
              - AttributeName: createdAt
                KeyType: HASH
            Projection:
              ProjectionType: ALL
            BillingMode: PAY_PER_REQUEST
        BillingMode: PAY_PER_REQUEST
    
    # S3 存储桶
    FilesBucket:
      Type: AWS::S3::Bucket
      Properties:
        BucketName: ${self:service}-${self:provider.stage}-bucket
        CorsConfiguration:
          CorsRules:
            - AllowedHeaders:
                - "*"
              AllowedMethods:
                - GET
                - PUT
                - POST
                - DELETE
              AllowedOrigins:
                - "*"
              MaxAge: 3000
    
    # SQS 队列
    EventQueue:
      Type: AWS::SQS::Queue
      Properties:
        QueueName: ${self:service}-${self:provider.stage}-events
        VisibilityTimeoutSeconds: 300
        MessageRetentionPeriod: 1209600
```

## API Gateway集成

### API Gateway类型定义

```typescript
// src/types/api-gateway.ts
import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

/**
 * API Gateway请求处理器类型
 */
export type APIGatewayHandler = (
  event: APIGatewayProxyEvent,
  context: Context
) => Promise<APIGatewayProxyResult>;

/**
 * API响应构建器
 */
export interface APIResponse {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
  isBase64Encoded?: boolean;
}

/**
 * CORS配置
 */
export interface CORSConfig {
  origin: string | string[];
  methods: string[];
  headers: string[];
  credentials?: boolean;
}

/**
 * API路由配置
 */
export interface RouteConfig {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  handler: APIGatewayHandler;
  middleware?: Middleware[];
  auth?: boolean;
}
```

### API响应工具类

```typescript
// src/utils/api-response.ts
import { APIGatewayProxyResult } from 'aws-lambda';
import { APIResponse, CORSConfig } from '../types/api-gateway';

/**
 * API响应构建工具类
 */
export class APIResponseBuilder {
  private static defaultCORS: CORSConfig = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    headers: ['Content-Type', 'Authorization']
  };

  /**
   * 构建成功响应
   */
  static success<T>(data: T, statusCode: number = 200): APIGatewayProxyResult {
    return this.buildResponse({
      statusCode,
      body: JSON.stringify({
        success: true,
        data,
        timestamp: new Date().toISOString()
      })
    });
  }

  /**
   * 构建错误响应
   */
  static error(
    message: string,
    statusCode: number = 500,
    code?: string
  ): APIGatewayProxyResult {
    return this.buildResponse({
      statusCode,
      body: JSON.stringify({
        success: false,
        error: {
          message,
          code: code || 'INTERNAL_ERROR',
          timestamp: new Date().toISOString()
        }
      })
    });
  }

  /**
   * 构建验证错误响应
   */
  static validationError(errors: ValidationError[]): APIGatewayProxyResult {
    return this.buildResponse({
      statusCode: 400,
      body: JSON.stringify({
        success: false,
        error: {
          message: 'Validation failed',
          code: 'VALIDATION_ERROR',
          details: errors,
          timestamp: new Date().toISOString()
        }
      })
    });
  }

  /**
   * 构建未授权响应
   */
  static unauthorized(message: string = 'Unauthorized'): APIGatewayProxyResult {
    return this.buildResponse({
      statusCode: 401,
      body: JSON.stringify({
        success: false,
        error: {
          message,
          code: 'UNAUTHORIZED',
          timestamp: new Date().toISOString()
        }
      })
    });
  }

  /**
   * 构建响应
   */
  private static buildResponse(response: APIResponse): APIGatewayProxyResult {
    const corsHeaders = this.buildCORSHeaders(this.defaultCORS);
    
    return {
      statusCode: response.statusCode,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
        ...response.headers
      },
      body: response.body,
      isBase64Encoded: response.isBase64Encoded || false
    };
  }

  /**
   * 构建CORS头部
   */
  private static buildCORSHeaders(config: CORSConfig): Record<string, string> {
    const origin = Array.isArray(config.origin) 
      ? config.origin.join(', ') 
      : config.origin;

    return {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': config.methods.join(', '),
      'Access-Control-Allow-Headers': config.headers.join(', '),
      'Access-Control-Allow-Credentials': config.credentials ? 'true' : 'false'
    };
  }
}
```

## 数据库集成

### DynamoDB集成

```typescript
// src/services/dynamodb.service.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand,
  QueryCommand,
  ScanCommand
} from '@aws-sdk/lib-dynamodb';
import { BaseEntity, QueryOptions, UpdateOptions } from '../types/database';

/**
 * DynamoDB服务类
 */
export class DynamoDBService<T extends BaseEntity> {
  private client: DynamoDBDocumentClient;
  private tableName: string;

  constructor(tableName: string) {
    const dynamoClient = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1'
    });
    
    this.client = DynamoDBDocumentClient.from(dynamoClient);
    this.tableName = tableName;
  }

  /**
   * 根据ID获取项目
   */
  async getById(id: string): Promise<T | null> {
    try {
      const command = new GetCommand({
        TableName: this.tableName,
        Key: { id }
      });

      const result = await this.client.send(command);
      return result.Item as T || null;
    } catch (error) {
      console.error('DynamoDB getById error:', error);
      throw new Error(`Failed to get item: ${error.message}`);
    }
  }

  /**
   * 创建项目
   */
  async create(item: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Promise<T> {
    try {
      const now = new Date().toISOString();
      const newItem: T = {
        ...item,
        id: this.generateId(),
        createdAt: now,
        updatedAt: now
      } as T;

      const command = new PutCommand({
        TableName: this.tableName,
        Item: newItem,
        ConditionExpression: 'attribute_not_exists(id)'
      });

      await this.client.send(command);
      return newItem;
    } catch (error) {
      console.error('DynamoDB create error:', error);
      throw new Error(`Failed to create item: ${error.message}`);
    }
  }

  /**
   * 更新项目
   */
  async update(id: string, updates: UpdateOptions<T>): Promise<T> {
    try {
      const updateExpression = this.buildUpdateExpression(updates);
      const expressionAttributeNames = this.buildExpressionAttributeNames(updates);
      const expressionAttributeValues = this.buildExpressionAttributeValues(updates);

      const command = new UpdateCommand({
        TableName: this.tableName,
        Key: { id },
        UpdateExpression: updateExpression,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: {
          ...expressionAttributeValues,
          ':updatedAt': new Date().toISOString()
        },
        ReturnValues: 'ALL_NEW',
        ConditionExpression: 'attribute_exists(id)'
      });

      const result = await this.client.send(command);
      return result.Attributes as T;
    } catch (error) {
      console.error('DynamoDB update error:', error);
      throw new Error(`Failed to update item: ${error.message}`);
    }
  }

  /**
   * 删除项目
   */
  async delete(id: string): Promise<void> {
    try {
      const command = new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
        ConditionExpression: 'attribute_exists(id)'
      });

      await this.client.send(command);
    } catch (error) {
      console.error('DynamoDB delete error:', error);
      throw new Error(`Failed to delete item: ${error.message}`);
    }
  }

  /**
   * 查询项目
   */
  async query(options: QueryOptions): Promise<{ items: T[]; lastKey?: string }> {
    try {
      const command = new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: options.keyCondition,
        ExpressionAttributeNames: options.attributeNames,
        ExpressionAttributeValues: options.attributeValues,
        FilterExpression: options.filterExpression,
        Limit: options.limit,
        ExclusiveStartKey: options.startKey ? { id: options.startKey } : undefined,
        ScanIndexForward: options.sortAscending !== false
      });

      const result = await this.client.send(command);
      
      return {
        items: result.Items as T[],
        lastKey: result.LastEvaluatedKey?.id
      };
    } catch (error) {
      console.error('DynamoDB query error:', error);
      throw new Error(`Failed to query items: ${error.message}`);
    }
  }

  /**
   * 生成唯一ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 构建更新表达式
   */
  private buildUpdateExpression(updates: UpdateOptions<T>): string {
    const setExpressions: string[] = [];
    
    Object.keys(updates).forEach(key => {
      setExpressions.push(`#${key} = :${key}`);
    });
    
    setExpressions.push('#updatedAt = :updatedAt');
    
    return `SET ${setExpressions.join(', ')}`;
  }

  /**
   * 构建表达式属性名称
   */
  private buildExpressionAttributeNames(updates: UpdateOptions<T>): Record<string, string> {
    const attributeNames: Record<string, string> = { '#updatedAt': 'updatedAt' };
    
    Object.keys(updates).forEach(key => {
      attributeNames[`#${key}`] = key;
    });
    
    return attributeNames;
  }

  /**
   * 构建表达式属性值
   */
  private buildExpressionAttributeValues(updates: UpdateOptions<T>): Record<string, any> {
    const attributeValues: Record<string, any> = {};
    
    Object.entries(updates).forEach(([key, value]) => {
      attributeValues[`:${key}`] = value;
    });
    
    return attributeValues;
  }
}
```

### 数据库类型定义

```typescript
// src/types/database.ts

/**
 * 基础实体接口
 */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 查询选项
 */
export interface QueryOptions {
  keyCondition: string;
  attributeNames?: Record<string, string>;
  attributeValues?: Record<string, any>;
  filterExpression?: string;
  limit?: number;
  startKey?: string;
  sortAscending?: boolean;
}

/**
 * 更新选项
 */
export type UpdateOptions<T> = Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>;

/**
 * 分页结果
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}
```

## 中间件实现

### 认证中间件

```typescript
// src/middleware/auth.middleware.ts
import { APIGatewayProxyEvent } from 'aws-lambda';
import { verify } from 'jsonwebtoken';
import { APIResponseBuilder } from '../utils/api-response';
import { User } from '../types/user';

/**
 * JWT载荷接口
 */
interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

/**
 * 认证中间件
 */
export class AuthMiddleware {
  private static jwtSecret = process.env.JWT_SECRET!;

  /**
   * 验证JWT令牌
   */
  static async authenticate(event: APIGatewayProxyEvent): Promise<User | null> {
    try {
      const authHeader = event.headers.Authorization || event.headers.authorization;
      
      if (!authHeader) {
        return null;
      }

      const token = authHeader.replace('Bearer ', '');
      
      if (!token) {
        return null;
      }

      const payload = verify(token, this.jwtSecret) as JWTPayload;
      
      // 这里可以从数据库获取完整的用户信息
      const user: User = {
        id: payload.userId,
        email: payload.email,
        role: payload.role as any,
        createdAt: '',
        updatedAt: ''
      };

      return user;
    } catch (error) {
      console.error('Authentication error:', error);
      return null;
    }
  }

  /**
   * 要求认证的中间件装饰器
   */
  static requireAuth() {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;

      descriptor.value = async function (event: APIGatewayProxyEvent, context: any) {
        const user = await AuthMiddleware.authenticate(event);
        
        if (!user) {
          return APIResponseBuilder.unauthorized();
        }

        // 将用户信息添加到事件对象中
        (event as any).user = user;
        
        return method.call(this, event, context);
      };
    };
  }

  /**
   * 角色权限检查
   */
  static requireRole(requiredRole: string) {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;

      descriptor.value = async function (event: APIGatewayProxyEvent, context: any) {
        const user = await AuthMiddleware.authenticate(event);
        
        if (!user) {
          return APIResponseBuilder.unauthorized();
        }

        if (user.role !== requiredRole) {
          return APIResponseBuilder.error('Insufficient permissions', 403, 'FORBIDDEN');
        }

        (event as any).user = user;
        
        return method.call(this, event, context);
      };
    };
  }
}
```

### 验证中间件

```typescript
// src/middleware/validation.middleware.ts
import { APIGatewayProxyEvent } from 'aws-lambda';
import Joi from 'joi';
import { APIResponseBuilder } from '../utils/api-response';
import { ValidationError } from '../types/common';

/**
 * 验证中间件
 */
export class ValidationMiddleware {
  /**
   * 验证请求体
   */
  static validateBody(schema: Joi.ObjectSchema) {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;

      descriptor.value = async function (event: APIGatewayProxyEvent, context: any) {
        try {
          if (!event.body) {
            return APIResponseBuilder.validationError([
              { field: 'body', message: 'Request body is required' }
            ]);
          }

          const body = JSON.parse(event.body);
          const { error, value } = schema.validate(body, { abortEarly: false });

          if (error) {
            const validationErrors: ValidationError[] = error.details.map(detail => ({
              field: detail.path.join('.'),
              message: detail.message
            }));

            return APIResponseBuilder.validationError(validationErrors);
          }

          // 将验证后的数据添加到事件对象中
          (event as any).validatedBody = value;
          
          return method.call(this, event, context);
        } catch (parseError) {
          return APIResponseBuilder.validationError([
            { field: 'body', message: 'Invalid JSON format' }
          ]);
        }
      };
    };
  }

  /**
   * 验证查询参数
   */
  static validateQuery(schema: Joi.ObjectSchema) {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;

      descriptor.value = async function (event: APIGatewayProxyEvent, context: any) {
        const queryParams = event.queryStringParameters || {};
        const { error, value } = schema.validate(queryParams, { abortEarly: false });

        if (error) {
          const validationErrors: ValidationError[] = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message
          }));

          return APIResponseBuilder.validationError(validationErrors);
        }

        (event as any).validatedQuery = value;
        
        return method.call(this, event, context);
      };
    };
  }

  /**
   * 验证路径参数
   */
  static validateParams(schema: Joi.ObjectSchema) {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;

      descriptor.value = async function (event: APIGatewayProxyEvent, context: any) {
        const pathParams = event.pathParameters || {};
        const { error, value } = schema.validate(pathParams, { abortEarly: false });

        if (error) {
          const validationErrors: ValidationError[] = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message
          }));

          return APIResponseBuilder.validationError(validationErrors);
        }

        (event as any).validatedParams = value;
        
        return method.call(this, event, context);
      };
    };
  }
}

/**
 * 常用验证模式
 */
export const ValidationSchemas = {
  // 用户创建验证
  createUser: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
    role: Joi.string().valid('user', 'admin').default('user')
  }),

  // 用户更新验证
  updateUser: Joi.object({
    firstName: Joi.string().min(2).max(50),
    lastName: Joi.string().min(2).max(50),
    role: Joi.string().valid('user', 'admin')
  }),

  // 登录验证
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  // ID参数验证
  idParam: Joi.object({
    id: Joi.string().required()
  }),

  // 分页查询验证
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    pageSize: Joi.number().integer().min(1).max(100).default(10),
    sortBy: Joi.string(),
    sortOrder: Joi.string().valid('asc', 'desc').default('desc')
  })
};
```

## 核心类型定义

### 基础类型

```typescript
// src/types/common.ts

/**
 * API 响应基础接口
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    timestamp: string;
    requestId: string;
    version: string;
  };
}

/**
 * 分页参数
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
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
 * 错误类型
 */
export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INVALID_TOKEN = 'INVALID_TOKEN',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
}

/**
 * 自定义错误类
 */
export class AppError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public statusCode: number = 500,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * 环境变量类型
 */
export interface Environment {
  STAGE: string;
  REGION: string;
  DYNAMODB_TABLE: string;
  JWT_SECRET: string;
  S3_BUCKET?: string;
  SES_FROM_EMAIL?: string;
}

/**
 * Lambda 上下文扩展
 */
export interface LambdaContext {
  requestId: string;
  userId?: string;
  userRole?: string;
  startTime: number;
}
```

### 用户相关类型

```typescript
// src/types/user.ts

/**
 * 用户角色枚举
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
}

/**
 * 用户状态枚举
 */
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
}

/**
 * 用户接口
 */
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  bio?: string;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

/**
 * 用户偏好设置
 */
export interface UserPreferences {
  theme: 'light' | 'dark';
  language: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

/**
 * 创建用户请求
 */
export interface CreateUserRequest {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

/**
 * 更新用户请求
 */
export interface UpdateUserRequest {
  username?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  preferences?: Partial<UserPreferences>;
}

/**
 * 用户查询参数
 */
export interface UserQueryParams extends PaginationParams {
  role?: UserRole;
  status?: UserStatus;
  search?: string;
}

/**
 * 登录请求
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * 注册请求
 */
export interface RegisterRequest extends CreateUserRequest {}

/**
 * 认证响应
 */
export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * JWT 载荷
 */
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}
```

## Lambda 函数实现

### 用户管理函数

```typescript
// src/handlers/users.ts

import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
} from 'aws-lambda';
import { UserService } from '../services/user.service';
import { ResponseHelper } from '../utils/response.helper';
import { ValidationHelper } from '../utils/validation.helper';
import { ErrorHandler } from '../utils/error.handler';
import {
  CreateUserRequest,
  UpdateUserRequest,
  UserQueryParams,
} from '../types/user';
import { PaginationParams } from '../types/common';

const userService = new UserService();

/**
 * 创建用户
 */
export const create = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    // 验证请求体
    const body = ValidationHelper.parseBody<CreateUserRequest>(event.body);
    ValidationHelper.validateCreateUser(body);
    
    // 创建用户
    const user = await userService.createUser(body);
    
    return ResponseHelper.success(user, 201);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * 获取用户
 */
export const get = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const userId = event.pathParameters?.id;
    if (!userId) {
      throw new AppError(ErrorCode.VALIDATION_ERROR, 'User ID is required', 400);
    }
    
    const user = await userService.getUserById(userId);
    
    return ResponseHelper.success(user);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * 更新用户
 */
export const update = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const userId = event.pathParameters?.id;
    if (!userId) {
      throw new AppError(ErrorCode.VALIDATION_ERROR, 'User ID is required', 400);
    }
    
    const body = ValidationHelper.parseBody<UpdateUserRequest>(event.body);
    ValidationHelper.validateUpdateUser(body);
    
    // 检查权限（只能更新自己的信息或管理员权限）
    const currentUserId = event.requestContext.authorizer?.userId;
    const currentUserRole = event.requestContext.authorizer?.userRole;
    
    if (currentUserId !== userId && currentUserRole !== 'admin') {
      throw new AppError(ErrorCode.FORBIDDEN, 'Access denied', 403);
    }
    
    const user = await userService.updateUser(userId, body);
    
    return ResponseHelper.success(user);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * 删除用户
 */
export const remove = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const userId = event.pathParameters?.id;
    if (!userId) {
      throw new AppError(ErrorCode.VALIDATION_ERROR, 'User ID is required', 400);
    }
    
    // 检查管理员权限
    const currentUserRole = event.requestContext.authorizer?.userRole;
    if (currentUserRole !== 'admin') {
      throw new AppError(ErrorCode.FORBIDDEN, 'Admin access required', 403);
    }
    
    await userService.deleteUser(userId);
    
    return ResponseHelper.success({ message: 'User deleted successfully' });
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * 获取用户列表
 */
export const list = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const queryParams = ValidationHelper.parseQueryParams<UserQueryParams>(
      event.queryStringParameters
    );
    
    const result = await userService.listUsers(queryParams);
    
    return ResponseHelper.success(result);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};
```

### 认证函数

```typescript
// src/handlers/auth.ts

import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  APIGatewayAuthorizerResult,
  APIGatewayTokenAuthorizerEvent,
  Context,
} from 'aws-lambda';
import { AuthService } from '../services/auth.service';
import { ResponseHelper } from '../utils/response.helper';
import { ValidationHelper } from '../utils/validation.helper';
import { ErrorHandler } from '../utils/error.handler';
import { LoginRequest, RegisterRequest } from '../types/user';
import { AppError, ErrorCode } from '../types/common';

const authService = new AuthService();

/**
 * 用户登录
 */
export const login = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const body = ValidationHelper.parseBody<LoginRequest>(event.body);
    ValidationHelper.validateLogin(body);
    
    const authResponse = await authService.login(body.email, body.password);
    
    return ResponseHelper.success(authResponse);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * 用户注册
 */
export const register = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const body = ValidationHelper.parseBody<RegisterRequest>(event.body);
    ValidationHelper.validateRegister(body);
    
    const authResponse = await authService.register(body);
    
    return ResponseHelper.success(authResponse, 201);
  } catch (error) {
    return ErrorHandler.handle(error, context);
  }
};

/**
 * JWT 授权器
 */
export const authorize = async (
  event: APIGatewayTokenAuthorizerEvent,
  context: Context
): Promise<APIGatewayAuthorizerResult> => {
  try {
    const token = event.authorizationToken?.replace('Bearer ', '');
    
    if (!token) {
      throw new AppError(ErrorCode.UNAUTHORIZED, 'No token provided', 401);
    }
    
    const payload = await authService.verifyToken(token);
    
    // 生成策略
    const policy: APIGatewayAuthorizerResult = {
      principalId: payload.userId,
      policyDocument: {
        Version: '2012-10-17',
        Statement: [
          {
            Action: 'execute-api:Invoke',
            Effect: 'Allow',
            Resource: event.methodArn,
          },
        ],
      },
      context: {
        userId: payload.userId,
        userEmail: payload.email,
        userRole: payload.role,
      },
    };
    
    return policy;
  } catch (error) {
    console.error('Authorization failed:', error);
    
    // 返回拒绝策略
    return {
      principalId: 'unauthorized',
      policyDocument: {
        Version: '2012-10-17',
        Statement: [
          {
            Action: 'execute-api:Invoke',
            Effect: 'Deny',
            Resource: event.methodArn,
          },
        ],
      },
    };
  }
};
```

## 服务层实现

### 用户服务

```typescript
// src/services/user.service.ts

import { DynamoDBService } from './dynamodb.service';
import { PasswordHelper } from '../utils/password.helper';
import { AppError, ErrorCode } from '../types/common';
import {
  User,
  CreateUserRequest,
  UpdateUserRequest,
  UserQueryParams,
  UserRole,
  UserStatus,
} from '../types/user';
import { PaginatedResponse } from '../types/common';
import { v4 as uuidv4 } from 'uuid';

/**
 * 用户服务类
 */
export class UserService {
  private dynamoService: DynamoDBService;
  private tableName: string;
  
  constructor() {
    this.dynamoService = new DynamoDBService();
    this.tableName = process.env.DYNAMODB_TABLE!;
  }
  
  /**
   * 创建用户
   */
  async createUser(userData: CreateUserRequest): Promise<Omit<User, 'password'>> {
    // 检查邮箱是否已存在
    const existingUser = await this.getUserByEmail(userData.email);
    if (existingUser) {
      throw new AppError(
        ErrorCode.VALIDATION_ERROR,
        'Email already exists',
        400
      );
    }
    
    // 检查用户名是否已存在
    const existingUsername = await this.getUserByUsername(userData.username);
    if (existingUsername) {
      throw new AppError(
        ErrorCode.VALIDATION_ERROR,
        'Username already exists',
        400
      );
    }
    
    // 加密密码
    const hashedPassword = await PasswordHelper.hash(userData.password);
    
    // 创建用户对象
    const user: User = {
      id: uuidv4(),
      email: userData.email,
      username: userData.username,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: userData.role || UserRole.USER,
      status: UserStatus.ACTIVE,
      preferences: {
        theme: 'light',
        language: 'en',
        timezone: 'UTC',
        notifications: {
          email: true,
          push: true,
          sms: false,
        },
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    // 保存到数据库（包含密码）
    await this.dynamoService.put(this.tableName, {
      ...user,
      password: hashedPassword,
    });
    
    // 返回用户信息（不包含密码）
    const { password, ...userWithoutPassword } = { ...user, password: hashedPassword };
    return userWithoutPassword;
  }
  
  /**
   * 根据 ID 获取用户
   */
  async getUserById(userId: string): Promise<Omit<User, 'password'>> {
    const user = await this.dynamoService.get(this.tableName, { id: userId });
    
    if (!user) {
      throw new AppError(ErrorCode.NOT_FOUND, 'User not found', 404);
    }
    
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as Omit<User, 'password'>;
  }
  
  /**
   * 根据邮箱获取用户（包含密码，用于认证）
   */
  async getUserByEmail(email: string): Promise<User | null> {
    const result = await this.dynamoService.query(
      this.tableName,
      'EmailIndex',
      { email }
    );
    
    return result.length > 0 ? (result[0] as User) : null;
  }
  
  /**
   * 根据用户名获取用户
   */
  async getUserByUsername(username: string): Promise<Omit<User, 'password'> | null> {
    // 这里简化处理，实际应用中可能需要专门的索引
    const result = await this.dynamoService.scan(this.tableName, {
      FilterExpression: 'username = :username',
      ExpressionAttributeValues: {
        ':username': username,
      },
    });
    
    if (result.length === 0) {
      return null;
    }
    
    const { password, ...userWithoutPassword } = result[0];
    return userWithoutPassword as Omit<User, 'password'>;
  }
  
  /**
   * 更新用户
   */
  async updateUser(
    userId: string,
    updateData: UpdateUserRequest
  ): Promise<Omit<User, 'password'>> {
    // 检查用户是否存在
    const existingUser = await this.getUserById(userId);
    
    // 如果更新用户名，检查是否已存在
    if (updateData.username && updateData.username !== existingUser.username) {
      const existingUsername = await this.getUserByUsername(updateData.username);
      if (existingUsername) {
        throw new AppError(
          ErrorCode.VALIDATION_ERROR,
          'Username already exists',
          400
        );
      }
    }
    
    // 构建更新表达式
    const updateExpression: string[] = [];
    const expressionAttributeNames: Record<string, string> = {};
    const expressionAttributeValues: Record<string, any> = {};
    
    Object.entries(updateData).forEach(([key, value]) => {
      if (value !== undefined) {
        updateExpression.push(`#${key} = :${key}`);
        expressionAttributeNames[`#${key}`] = key;
        expressionAttributeValues[`:${key}`] = value;
      }
    });
    
    // 添加更新时间
    updateExpression.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();
    
    // 执行更新
    const updatedUser = await this.dynamoService.update(
      this.tableName,
      { id: userId },
      {
        UpdateExpression: `SET ${updateExpression.join(', ')}`,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: 'ALL_NEW',
      }
    );
    
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword as Omit<User, 'password'>;
  }
  
  /**
   * 删除用户
   */
  async deleteUser(userId: string): Promise<void> {
    // 检查用户是否存在
    await this.getUserById(userId);
    
    // 删除用户
    await this.dynamoService.delete(this.tableName, { id: userId });
  }
  
  /**
   * 获取用户列表
   */
  async listUsers(
    queryParams: UserQueryParams = {}
  ): Promise<PaginatedResponse<Omit<User, 'password'>>> {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      role,
      status,
      search,
    } = queryParams;
    
    // 构建查询参数
    const scanParams: any = {
      Limit: limit,
    };
    
    // 构建过滤条件
    const filterExpressions: string[] = [];
    const expressionAttributeNames: Record<string, string> = {};
    const expressionAttributeValues: Record<string, any> = {};
    
    if (role) {
      filterExpressions.push('#role = :role');
      expressionAttributeNames['#role'] = 'role';
      expressionAttributeValues[':role'] = role;
    }
    
    if (status) {
      filterExpressions.push('#status = :status');
      expressionAttributeNames['#status'] = 'status';
      expressionAttributeValues[':status'] = status;
    }
    
    if (search) {
      filterExpressions.push(
        '(contains(#firstName, :search) OR contains(#lastName, :search) OR contains(#username, :search))'
      );
      expressionAttributeNames['#firstName'] = 'firstName';
      expressionAttributeNames['#lastName'] = 'lastName';
      expressionAttributeNames['#username'] = 'username';
      expressionAttributeValues[':search'] = search;
    }
    
    if (filterExpressions.length > 0) {
      scanParams.FilterExpression = filterExpressions.join(' AND ');
      scanParams.ExpressionAttributeNames = expressionAttributeNames;
      scanParams.ExpressionAttributeValues = expressionAttributeValues;
    }
    
    // 执行查询
    const result = await this.dynamoService.scan(this.tableName, scanParams);
    
    // 移除密码字段
    const users = result.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword as Omit<User, 'password'>;
    });
    
    // 排序
    users.sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a] as string;
      const bValue = b[sortBy as keyof typeof b] as string;
      
      if (sortOrder === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
    
    // 分页
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = users.slice(startIndex, endIndex);
    
    return {
      items: paginatedUsers,
      pagination: {
        page,
        limit,
        total: users.length,
        totalPages: Math.ceil(users.length / limit),
        hasNext: endIndex < users.length,
        hasPrev: page > 1,
      },
    };
  }
  
  /**
   * 更新最后登录时间
   */
  async updateLastLoginAt(userId: string): Promise<void> {
    await this.dynamoService.update(
      this.tableName,
      { id: userId },
      {
        UpdateExpression: 'SET #lastLoginAt = :lastLoginAt',
        ExpressionAttributeNames: {
          '#lastLoginAt': 'lastLoginAt',
        },
        ExpressionAttributeValues: {
          ':lastLoginAt': new Date().toISOString(),
        },
      }
    );
  }
}
```

## 错误处理和日志

### 全局错误处理

```typescript
// src/utils/error-handler.ts
import { APIGatewayProxyResult } from 'aws-lambda';
import { APIResponseBuilder } from './api-response';

/**
 * 自定义错误类
 */
export class AppError extends Error {
  public statusCode: number;
  public code: string;
  public isOperational: boolean;

  constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 业务错误类
 */
export class BusinessError extends AppError {
  constructor(message: string, code: string = 'BUSINESS_ERROR') {
    super(message, 400, code);
  }
}

/**
 * 验证错误类
 */
export class ValidationError extends AppError {
  public details: any[];

  constructor(message: string, details: any[] = []) {
    super(message, 400, 'VALIDATION_ERROR');
    this.details = details;
  }
}

/**
 * 未找到错误类
 */
export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

/**
 * 未授权错误类
 */
export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

/**
 * 全局错误处理器
 */
export class ErrorHandler {
  /**
   * 处理Lambda函数错误
   */
  static handleError(error: Error): APIGatewayProxyResult {
    console.error('Lambda Error:', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    });

    // 如果是已知的应用错误
    if (error instanceof AppError) {
      if (error instanceof ValidationError) {
        return APIResponseBuilder.validationError(error.details);
      }
      
      return APIResponseBuilder.error(error.message, error.statusCode, error.code);
    }

    // 未知错误，返回通用错误信息
    return APIResponseBuilder.error(
      'Internal server error',
      500,
      'INTERNAL_ERROR'
    );
  }

  /**
   * 异步错误处理装饰器
   */
  static catchAsync(fn: Function) {
    return async (...args: any[]) => {
      try {
        return await fn(...args);
      } catch (error) {
        return ErrorHandler.handleError(error);
      }
    };
  }
}
```

### 结构化日志

```typescript
// src/utils/logger.ts

/**
 * 日志级别枚举
 */
export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug'
}

/**
 * 日志上下文接口
 */
export interface LogContext {
  requestId?: string;
  userId?: string;
  functionName?: string;
  [key: string]: any;
}

/**
 * 结构化日志器
 */
export class Logger {
  private context: LogContext;
  private logLevel: LogLevel;

  constructor(context: LogContext = {}) {
    this.context = context;
    this.logLevel = (process.env.LOG_LEVEL as LogLevel) || LogLevel.INFO;
  }

  /**
   * 记录错误日志
   */
  error(message: string, error?: Error, meta?: any): void {
    this.log(LogLevel.ERROR, message, { error: error?.stack, ...meta });
  }

  /**
   * 记录警告日志
   */
  warn(message: string, meta?: any): void {
    this.log(LogLevel.WARN, message, meta);
  }

  /**
   * 记录信息日志
   */
  info(message: string, meta?: any): void {
    this.log(LogLevel.INFO, message, meta);
  }

  /**
   * 记录调试日志
   */
  debug(message: string, meta?: any): void {
    this.log(LogLevel.DEBUG, message, meta);
  }

  /**
   * 记录日志
   */
  private log(level: LogLevel, message: string, meta?: any): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      context: this.context,
      meta
    };

    console.log(JSON.stringify(logEntry));
  }

  /**
   * 判断是否应该记录日志
   */
  private shouldLog(level: LogLevel): boolean {
    const levels = [LogLevel.ERROR, LogLevel.WARN, LogLevel.INFO, LogLevel.DEBUG];
    const currentLevelIndex = levels.indexOf(this.logLevel);
    const targetLevelIndex = levels.indexOf(level);
    
    return targetLevelIndex <= currentLevelIndex;
  }

  /**
   * 创建子日志器
   */
  child(additionalContext: LogContext): Logger {
    return new Logger({ ...this.context, ...additionalContext });
  }
}

/**
 * 创建默认日志器
 */
export const createLogger = (context: LogContext = {}): Logger => {
  return new Logger(context);
};
```

## 部署配置

### Serverless Framework配置

```yaml
# serverless.yml
service: typescript-serverless-api

frameworkVersion: '3'

provider:
  name: aws
  runtime: nodejs18.x
  region: ${opt:region, 'us-east-1'}
  stage: ${opt:stage, 'dev'}
  memorySize: 256
  timeout: 30
  
  # 环境变量
  environment:
    NODE_ENV: ${self:provider.stage}
    JWT_SECRET: ${env:JWT_SECRET}
    DYNAMODB_TABLE: ${self:service}-${self:provider.stage}-users
    LOG_LEVEL: ${env:LOG_LEVEL, 'info'}
  
  # IAM权限
  iam:
    role:
      statements:
        - Effect: Allow
          Action:
            - dynamodb:Query
            - dynamodb:Scan
            - dynamodb:GetItem
            - dynamodb:PutItem
            - dynamodb:UpdateItem
            - dynamodb:DeleteItem
          Resource:
            - "arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.DYNAMODB_TABLE}"
            - "arn:aws:dynamodb:${self:provider.region}:*:table/${self:provider.environment.DYNAMODB_TABLE}/index/*"

# 插件
plugins:
  - serverless-typescript
  - serverless-offline
  - serverless-dotenv-plugin
  - serverless-prune-plugin

# 自定义配置
custom:
  # TypeScript配置
  serverless-typescript:
    tsConfigFileLocation: './tsconfig.json'
  
  # 离线开发配置
  serverless-offline:
    httpPort: 3000
    host: localhost
  
  # 版本清理配置
  prune:
    automatic: true
    number: 3

# Lambda函数
functions:
  # 用户管理
  createUser:
    handler: src/handlers/user.create
    events:
      - http:
          path: /users
          method: post
          cors: true
  
  getUser:
    handler: src/handlers/user.getById
    events:
      - http:
          path: /users/{id}
          method: get
          cors: true
  
  updateUser:
    handler: src/handlers/user.update
    events:
      - http:
          path: /users/{id}
          method: put
          cors: true
  
  deleteUser:
    handler: src/handlers/user.delete
    events:
      - http:
          path: /users/{id}
          method: delete
          cors: true
  
  listUsers:
    handler: src/handlers/user.list
    events:
      - http:
          path: /users
          method: get
          cors: true
  
  # 认证
  login:
    handler: src/handlers/auth.login
    events:
      - http:
          path: /auth/login
          method: post
          cors: true
  
  register:
    handler: src/handlers/auth.register
    events:
      - http:
          path: /auth/register
          method: post
          cors: true

# 资源
resources:
  Resources:
    # DynamoDB表
    UsersTable:
      Type: AWS::DynamoDB::Table
      Properties:
        TableName: ${self:provider.environment.DYNAMODB_TABLE}
        AttributeDefinitions:
          - AttributeName: id
            AttributeType: S
          - AttributeName: email
            AttributeType: S
        KeySchema:
          - AttributeName: id
            KeyType: HASH
        GlobalSecondaryIndexes:
          - IndexName: EmailIndex
            KeySchema:
              - AttributeName: email
                KeyType: HASH
            Projection:
              ProjectionType: ALL
            BillingMode: PAY_PER_REQUEST
        BillingMode: PAY_PER_REQUEST
        PointInTimeRecoverySpecification:
          PointInTimeRecoveryEnabled: true
        SSESpecification:
          SSEEnabled: true
```

### 构建脚本

```json
{
  "scripts": {
    "build": "tsc",
    "dev": "serverless offline",
    "deploy:dev": "serverless deploy --stage dev",
    "deploy:prod": "serverless deploy --stage prod",
    "remove:dev": "serverless remove --stage dev",
    "remove:prod": "serverless remove --stage prod",
    "logs": "serverless logs -f",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix"
  }
}
```

## 监控和可观测性

### CloudWatch集成

```typescript
// src/utils/metrics.ts
import { CloudWatchClient, PutMetricDataCommand } from '@aws-sdk/client-cloudwatch';

/**
 * 指标类型枚举
 */
export enum MetricType {
  COUNT = 'Count',
  DURATION = 'Milliseconds',
  BYTES = 'Bytes',
  PERCENT = 'Percent'
}

/**
 * 指标数据接口
 */
export interface MetricData {
  name: string;
  value: number;
  unit: MetricType;
  dimensions?: Record<string, string>;
  timestamp?: Date;
}

/**
 * CloudWatch指标服务
 */
export class MetricsService {
  private client: CloudWatchClient;
  private namespace: string;

  constructor(namespace: string = 'ServerlessApp') {
    this.client = new CloudWatchClient({
      region: process.env.AWS_REGION || 'us-east-1'
    });
    this.namespace = namespace;
  }

  /**
   * 发送单个指标
   */
  async putMetric(metric: MetricData): Promise<void> {
    try {
      const dimensions = Object.entries(metric.dimensions || {}).map(([name, value]) => ({
        Name: name,
        Value: value
      }));

      const command = new PutMetricDataCommand({
        Namespace: this.namespace,
        MetricData: [
          {
            MetricName: metric.name,
            Value: metric.value,
            Unit: metric.unit,
            Dimensions: dimensions,
            Timestamp: metric.timestamp || new Date()
          }
        ]
      });

      await this.client.send(command);
    } catch (error) {
      console.error('Failed to put metric:', error);
    }
  }

  /**
   * 发送多个指标
   */
  async putMetrics(metrics: MetricData[]): Promise<void> {
    try {
      const metricData = metrics.map(metric => {
        const dimensions = Object.entries(metric.dimensions || {}).map(([name, value]) => ({
          Name: name,
          Value: value
        }));

        return {
          MetricName: metric.name,
          Value: metric.value,
          Unit: metric.unit,
          Dimensions: dimensions,
          Timestamp: metric.timestamp || new Date()
        };
      });

      const command = new PutMetricDataCommand({
        Namespace: this.namespace,
        MetricData: metricData
      });

      await this.client.send(command);
    } catch (error) {
      console.error('Failed to put metrics:', error);
    }
  }

  /**
   * 记录API调用指标
   */
  async recordAPICall(endpoint: string, method: string, statusCode: number, duration: number): Promise<void> {
    const metrics: MetricData[] = [
      {
        name: 'APICall',
        value: 1,
        unit: MetricType.COUNT,
        dimensions: {
          Endpoint: endpoint,
          Method: method,
          StatusCode: statusCode.toString()
        }
      },
      {
        name: 'APILatency',
        value: duration,
        unit: MetricType.DURATION,
        dimensions: {
          Endpoint: endpoint,
          Method: method
        }
      }
    ];

    await this.putMetrics(metrics);
  }

  /**
   * 记录错误指标
   */
  async recordError(errorType: string, functionName: string): Promise<void> {
    await this.putMetric({
      name: 'Error',
      value: 1,
      unit: MetricType.COUNT,
      dimensions: {
        ErrorType: errorType,
        FunctionName: functionName
      }
    });
  }
}

/**
 * 性能监控装饰器
 */
export function monitor(metricName: string) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value;
    const metricsService = new MetricsService();

    descriptor.value = async function (...args: any[]) {
      const startTime = Date.now();
      
      try {
        const result = await method.apply(this, args);
        const duration = Date.now() - startTime;
        
        await metricsService.putMetric({
          name: metricName,
          value: duration,
          unit: MetricType.DURATION,
          dimensions: {
            Status: 'Success',
            Function: propertyName
          }
        });
        
        return result;
      } catch (error) {
        const duration = Date.now() - startTime;
        
        await metricsService.putMetrics([
          {
            name: metricName,
            value: duration,
            unit: MetricType.DURATION,
            dimensions: {
              Status: 'Error',
              Function: propertyName
            }
          },
          {
            name: 'FunctionError',
            value: 1,
            unit: MetricType.COUNT,
            dimensions: {
              Function: propertyName,
              ErrorType: error.constructor.name
            }
          }
        ]);
        
        throw error;
      }
    };
  };
}
```

## 最佳实践

### 1. 冷启动优化

```typescript
// src/utils/warm-up.ts

/**
 * Lambda预热工具
 */
export class WarmUpService {
  private static isWarmedUp = false;
  private static warmUpData: any = {};

  /**
   * 预热Lambda函数
   */
  static async warmUp(): Promise<void> {
    if (this.isWarmedUp) {
      return;
    }

    // 预初始化数据库连接
    // 预加载配置
    // 预热其他服务
    
    this.isWarmedUp = true;
  }

  /**
   * 检查是否为预热请求
   */
  static isWarmUpRequest(event: any): boolean {
    return event.source === 'serverless-plugin-warmup';
  }

  /**
   * 处理预热请求
   */
  static handleWarmUp(): any {
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Lambda warmed up' })
    };
  }
}

// 使用示例
export const handler = async (event: any, context: any) => {
  // 检查预热请求
  if (WarmUpService.isWarmUpRequest(event)) {
    return WarmUpService.handleWarmUp();
  }

  // 预热Lambda
  await WarmUpService.warmUp();

  // 处理实际请求
  // ...
};
```

### 2. 连接池管理

```typescript
// src/utils/connection-pool.ts

/**
 * 连接池管理器
 */
export class ConnectionPool {
  private static instances: Map<string, any> = new Map();

  /**
   * 获取或创建连接实例
   */
  static getInstance<T>(key: string, factory: () => T): T {
    if (!this.instances.has(key)) {
      this.instances.set(key, factory());
    }
    return this.instances.get(key);
  }

  /**
   * 清理连接池
   */
  static cleanup(): void {
    this.instances.clear();
  }
}

// 使用示例
const getDynamoDBClient = () => {
  return ConnectionPool.getInstance('dynamodb', () => {
    return new DynamoDBClient({
      region: process.env.AWS_REGION
    });
  });
};
```

### 3. 环境配置管理

```typescript
// src/config/environment.ts

/**
 * 环境配置接口
 */
export interface EnvironmentConfig {
  nodeEnv: string;
  awsRegion: string;
  jwtSecret: string;
  dynamodbTable: string;
  logLevel: string;
  corsOrigin: string;
}

/**
 * 配置验证
 */
class ConfigValidator {
  static validate(config: Partial<EnvironmentConfig>): EnvironmentConfig {
    const requiredFields: (keyof EnvironmentConfig)[] = [
      'nodeEnv',
      'awsRegion',
      'jwtSecret',
      'dynamodbTable'
    ];

    for (const field of requiredFields) {
      if (!config[field]) {
        throw new Error(`Missing required environment variable: ${field}`);
      }
    }

    return config as EnvironmentConfig;
  }
}

/**
 * 环境配置
 */
export const config: EnvironmentConfig = ConfigValidator.validate({
  nodeEnv: process.env.NODE_ENV || 'development',
  awsRegion: process.env.AWS_REGION || 'us-east-1',
  jwtSecret: process.env.JWT_SECRET!,
  dynamodbTable: process.env.DYNAMODB_TABLE!,
  logLevel: process.env.LOG_LEVEL || 'info',
  corsOrigin: process.env.CORS_ORIGIN || '*'
});
```

## 总结

通过本文档的学习，你将掌握：

1. **Serverless架构设计**：理解无服务器架构的核心概念和优势
2. **TypeScript集成**：在Serverless环境中使用TypeScript的最佳实践
3. **Lambda函数开发**：编写高效、类型安全的Lambda函数
4. **API Gateway集成**：构建RESTful API和处理HTTP请求
5. **数据库集成**：使用DynamoDB进行数据持久化
6. **中间件系统**：实现认证、验证等通用功能
7. **错误处理**：构建健壮的错误处理机制
8. **监控和日志**：实现全面的可观测性
9. **部署和运维**：掌握Serverless应用的部署和运维
10. **性能优化**：冷启动优化、连接池管理等最佳实践

Serverless + TypeScript的组合为现代应用开发提供了强大的工具，能够显著提升开发效率和应用性能，同时降低运维成本。通过遵循本文档中的最佳实践，你可以构建出高质量、可扩展的Serverless应用。
```