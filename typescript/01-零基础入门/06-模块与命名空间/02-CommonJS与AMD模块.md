# CommonJS与AMD模块

**重要等级：⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 理解CommonJS模块系统的工作原理
- 掌握require和module.exports的使用
- 学会AMD模块系统的基本概念
- 理解不同模块系统的适用场景
- 掌握模块系统之间的互操作性
- 学会在TypeScript中配置不同的模块系统
- 理解模块加载的同步与异步机制
- 掌握模块系统的最佳实践

## 📦 CommonJS模块系统

### CommonJS基础概念

CommonJS是Node.js采用的模块系统，特点：
- 同步加载模块
- 运行时加载
- 值的拷贝
- 单例模式
- 支持循环依赖

### CommonJS导出

```typescript
// utils/database.ts - 数据库工具模块（CommonJS风格）

/**
 * 数据库连接配置接口
 */
interface DatabaseConfig {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
    ssl?: boolean;
    timeout?: number;
    maxConnections?: number;
}

/**
 * 查询结果接口
 */
interface QueryResult<T = any> {
    rows: T[];
    rowCount: number;
    fields: string[];
    executionTime: number;
}

/**
 * 数据库连接类
 */
class DatabaseConnection {
    private config: DatabaseConfig;
    private isConnected: boolean = false;
    private connectionId: string;
    private queryCount: number = 0;
    
    constructor(config: DatabaseConfig) {
        this.config = { ...config };
        this.connectionId = this.generateConnectionId();
        console.log(`🔌 数据库连接创建: ${this.connectionId}`);
    }
    
    /**
     * 连接数据库
     */
    async connect(): Promise<void> {
        if (this.isConnected) {
            console.log('⚠️ 数据库已连接');
            return;
        }
        
        console.log(`🔗 正在连接数据库: ${this.config.host}:${this.config.port}`);
        
        // 模拟连接过程
        await this.delay(1000);
        
        this.isConnected = true;
        console.log(`✅ 数据库连接成功: ${this.connectionId}`);
    }
    
    /**
     * 断开数据库连接
     */
    async disconnect(): Promise<void> {
        if (!this.isConnected) {
            console.log('⚠️ 数据库未连接');
            return;
        }
        
        console.log(`🔌 正在断开数据库连接: ${this.connectionId}`);
        
        // 模拟断开过程
        await this.delay(500);
        
        this.isConnected = false;
        console.log(`✅ 数据库连接已断开: ${this.connectionId}`);
    }
    
    /**
     * 执行查询
     */
    async query<T = any>(sql: string, params: any[] = []): Promise<QueryResult<T>> {
        if (!this.isConnected) {
            throw new Error('数据库未连接');
        }
        
        const startTime = Date.now();
        this.queryCount++;
        
        console.log(`📊 执行查询 #${this.queryCount}: ${sql}`);
        if (params.length > 0) {
            console.log(`📋 查询参数:`, params);
        }
        
        // 模拟查询执行
        await this.delay(Math.random() * 500 + 100);
        
        const executionTime = Date.now() - startTime;
        
        // 模拟查询结果
        const mockResult: QueryResult<T> = {
            rows: this.generateMockData<T>(sql),
            rowCount: Math.floor(Math.random() * 10) + 1,
            fields: ['id', 'name', 'email', 'created_at'],
            executionTime
        };
        
        console.log(`✅ 查询完成，耗时: ${executionTime}ms，返回 ${mockResult.rowCount} 行`);
        
        return mockResult;
    }
    
    /**
     * 执行事务
     */
    async transaction<T>(callback: (conn: DatabaseConnection) => Promise<T>): Promise<T> {
        if (!this.isConnected) {
            throw new Error('数据库未连接');
        }
        
        console.log('🔄 开始事务');
        
        try {
            // 模拟开始事务
            await this.delay(100);
            
            const result = await callback(this);
            
            // 模拟提交事务
            await this.delay(100);
            console.log('✅ 事务提交成功');
            
            return result;
        } catch (error) {
            // 模拟回滚事务
            await this.delay(100);
            console.log('❌ 事务回滚');
            throw error;
        }
    }
    
    /**
     * 获取连接信息
     */
    getConnectionInfo(): object {
        return {
            connectionId: this.connectionId,
            isConnected: this.isConnected,
            queryCount: this.queryCount,
            config: {
                host: this.config.host,
                port: this.config.port,
                database: this.config.database,
                username: this.config.username
                // 不返回密码
            }
        };
    }
    
    /**
     * 生成连接ID
     */
    private generateConnectionId(): string {
        return `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    
    /**
     * 延迟函数
     */
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    /**
     * 生成模拟数据
     */
    private generateMockData<T>(sql: string): T[] {
        const mockData = [];
        const rowCount = Math.floor(Math.random() * 5) + 1;
        
        for (let i = 0; i < rowCount; i++) {
            mockData.push({
                id: i + 1,
                name: `用户${i + 1}`,
                email: `user${i + 1}@example.com`,
                created_at: new Date().toISOString()
            } as T);
        }
        
        return mockData;
    }
}

/**
 * 数据库连接池类
 */
class ConnectionPool {
    private connections: DatabaseConnection[] = [];
    private config: DatabaseConfig;
    private maxConnections: number;
    private activeConnections: number = 0;
    
    constructor(config: DatabaseConfig, maxConnections: number = 10) {
        this.config = config;
        this.maxConnections = maxConnections;
        console.log(`🏊 连接池创建，最大连接数: ${maxConnections}`);
    }
    
    /**
     * 获取连接
     */
    async getConnection(): Promise<DatabaseConnection> {
        if (this.activeConnections >= this.maxConnections) {
            throw new Error('连接池已满');
        }
        
        let connection = this.connections.pop();
        
        if (!connection) {
            connection = new DatabaseConnection(this.config);
            await connection.connect();
        }
        
        this.activeConnections++;
        console.log(`📤 获取连接，当前活跃连接数: ${this.activeConnections}`);
        
        return connection;
    }
    
    /**
     * 释放连接
     */
    async releaseConnection(connection: DatabaseConnection): Promise<void> {
        this.connections.push(connection);
        this.activeConnections--;
        console.log(`📥 释放连接，当前活跃连接数: ${this.activeConnections}`);
    }
    
    /**
     * 关闭连接池
     */
    async close(): Promise<void> {
        console.log('🔒 正在关闭连接池...');
        
        const closePromises = this.connections.map(conn => conn.disconnect());
        await Promise.all(closePromises);
        
        this.connections = [];
        this.activeConnections = 0;
        
        console.log('✅ 连接池已关闭');
    }
    
    /**
     * 获取连接池状态
     */
    getStatus(): object {
        return {
            maxConnections: this.maxConnections,
            activeConnections: this.activeConnections,
            availableConnections: this.connections.length,
            totalConnections: this.activeConnections + this.connections.length
        };
    }
}

/**
 * 数据库工具函数
 */

// 创建数据库连接
function createConnection(config: DatabaseConfig): DatabaseConnection {
    return new DatabaseConnection(config);
}

// 创建连接池
function createConnectionPool(config: DatabaseConfig, maxConnections?: number): ConnectionPool {
    return new ConnectionPool(config, maxConnections);
}

// 验证数据库配置
function validateConfig(config: DatabaseConfig): boolean {
    const required = ['host', 'port', 'database', 'username', 'password'];
    
    for (const field of required) {
        if (!config[field as keyof DatabaseConfig]) {
            console.error(`❌ 缺少必需的配置字段: ${field}`);
            return false;
        }
    }
    
    if (config.port < 1 || config.port > 65535) {
        console.error('❌ 端口号必须在 1-65535 之间');
        return false;
    }
    
    return true;
}

// 创建默认配置
function createDefaultConfig(): DatabaseConfig {
    return {
        host: 'localhost',
        port: 5432,
        database: 'myapp',
        username: 'user',
        password: 'password',
        ssl: false,
        timeout: 30000,
        maxConnections: 10
    };
}

/**
 * 数据库查询构建器
 */
class QueryBuilder {
    private selectFields: string[] = [];
    private fromTable: string = '';
    private whereConditions: string[] = [];
    private orderByFields: string[] = [];
    private limitValue: number | null = null;
    private offsetValue: number | null = null;
    
    /**
     * 选择字段
     */
    select(fields: string | string[]): QueryBuilder {
        if (typeof fields === 'string') {
            this.selectFields.push(fields);
        } else {
            this.selectFields.push(...fields);
        }
        return this;
    }
    
    /**
     * 指定表名
     */
    from(table: string): QueryBuilder {
        this.fromTable = table;
        return this;
    }
    
    /**
     * 添加WHERE条件
     */
    where(condition: string): QueryBuilder {
        this.whereConditions.push(condition);
        return this;
    }
    
    /**
     * 添加ORDER BY
     */
    orderBy(field: string, direction: 'ASC' | 'DESC' = 'ASC'): QueryBuilder {
        this.orderByFields.push(`${field} ${direction}`);
        return this;
    }
    
    /**
     * 设置LIMIT
     */
    limit(count: number): QueryBuilder {
        this.limitValue = count;
        return this;
    }
    
    /**
     * 设置OFFSET
     */
    offset(count: number): QueryBuilder {
        this.offsetValue = count;
        return this;
    }
    
    /**
     * 构建SQL查询
     */
    build(): string {
        let sql = 'SELECT ';
        
        // SELECT字段
        if (this.selectFields.length > 0) {
            sql += this.selectFields.join(', ');
        } else {
            sql += '*';
        }
        
        // FROM表名
        if (!this.fromTable) {
            throw new Error('必须指定表名');
        }
        sql += ` FROM ${this.fromTable}`;
        
        // WHERE条件
        if (this.whereConditions.length > 0) {
            sql += ` WHERE ${this.whereConditions.join(' AND ')}`;
        }
        
        // ORDER BY
        if (this.orderByFields.length > 0) {
            sql += ` ORDER BY ${this.orderByFields.join(', ')}`;
        }
        
        // LIMIT
        if (this.limitValue !== null) {
            sql += ` LIMIT ${this.limitValue}`;
        }
        
        // OFFSET
        if (this.offsetValue !== null) {
            sql += ` OFFSET ${this.offsetValue}`;
        }
        
        return sql;
    }
    
    /**
     * 重置构建器
     */
    reset(): QueryBuilder {
        this.selectFields = [];
        this.fromTable = '';
        this.whereConditions = [];
        this.orderByFields = [];
        this.limitValue = null;
        this.offsetValue = null;
        return this;
    }
}

// 创建查询构建器
function createQueryBuilder(): QueryBuilder {
    return new QueryBuilder();
}

/**
 * 模块常量
 */
const DATABASE_TYPES = {
    POSTGRESQL: 'postgresql',
    MYSQL: 'mysql',
    SQLITE: 'sqlite',
    MONGODB: 'mongodb'
} as const;

const DEFAULT_PORTS = {
    [DATABASE_TYPES.POSTGRESQL]: 5432,
    [DATABASE_TYPES.MYSQL]: 3306,
    [DATABASE_TYPES.SQLITE]: 0,
    [DATABASE_TYPES.MONGODB]: 27017
} as const;

// CommonJS导出方式
module.exports = {
    // 类导出
    DatabaseConnection,
    ConnectionPool,
    QueryBuilder,
    
    // 函数导出
    createConnection,
    createConnectionPool,
    validateConfig,
    createDefaultConfig,
    createQueryBuilder,
    
    // 常量导出
    DATABASE_TYPES,
    DEFAULT_PORTS
};

// 也可以单独导出
module.exports.DatabaseConnection = DatabaseConnection;
module.exports.createConnection = createConnection;

// 导出类型（TypeScript特有）
export type { DatabaseConfig, QueryResult };

console.log('📦 Database 模块已加载 (CommonJS)');
```

### CommonJS导入

```typescript
// app/database-service.ts - 数据库服务（CommonJS导入）

// CommonJS导入方式
const {
    DatabaseConnection,
    ConnectionPool,
    QueryBuilder,
    createConnection,
    createConnectionPool,
    validateConfig,
    createDefaultConfig,
    createQueryBuilder,
    DATABASE_TYPES,
    DEFAULT_PORTS
} = require('../utils/database');

// 也可以导入整个模块
const DatabaseModule = require('../utils/database');

// TypeScript类型导入
import type { DatabaseConfig, QueryResult } from '../utils/database';

/**
 * 用户数据接口
 */
interface User {
    id: number;
    name: string;
    email: string;
    created_at: string;
}

/**
 * 数据库服务类
 */
class DatabaseService {
    private connectionPool: typeof ConnectionPool;
    private config: DatabaseConfig;
    
    constructor(config?: Partial<DatabaseConfig>) {
        // 创建默认配置
        const defaultConfig = createDefaultConfig();
        this.config = { ...defaultConfig, ...config };
        
        // 验证配置
        if (!validateConfig(this.config)) {
            throw new Error('数据库配置无效');
        }
        
        // 创建连接池
        this.connectionPool = createConnectionPool(this.config, 5);
        
        console.log('🏗️ 数据库服务初始化完成');
        console.log('配置:', {
            host: this.config.host,
            port: this.config.port,
            database: this.config.database
        });
    }
    
    /**
     * 获取所有用户
     */
    async getAllUsers(): Promise<User[]> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            const query = createQueryBuilder()
                .select(['id', 'name', 'email', 'created_at'])
                .from('users')
                .orderBy('created_at', 'DESC')
                .build();
            
            const result = await connection.query<User>(query);
            return result.rows;
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 根据ID获取用户
     */
    async getUserById(id: number): Promise<User | null> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            const query = createQueryBuilder()
                .select('*')
                .from('users')
                .where(`id = ${id}`)
                .limit(1)
                .build();
            
            const result = await connection.query<User>(query);
            return result.rows.length > 0 ? result.rows[0] : null;
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 创建用户
     */
    async createUser(userData: Omit<User, 'id' | 'created_at'>): Promise<User> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            return await connection.transaction(async (conn) => {
                const insertQuery = `
                    INSERT INTO users (name, email, created_at) 
                    VALUES ('${userData.name}', '${userData.email}', NOW()) 
                    RETURNING *
                `;
                
                const result = await conn.query<User>(insertQuery);
                
                if (result.rows.length === 0) {
                    throw new Error('用户创建失败');
                }
                
                console.log(`✅ 用户创建成功: ${result.rows[0].name}`);
                return result.rows[0];
            });
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 更新用户
     */
    async updateUser(id: number, userData: Partial<Omit<User, 'id' | 'created_at'>>): Promise<User | null> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            return await connection.transaction(async (conn) => {
                // 构建更新字段
                const updateFields = [];
                if (userData.name) updateFields.push(`name = '${userData.name}'`);
                if (userData.email) updateFields.push(`email = '${userData.email}'`);
                
                if (updateFields.length === 0) {
                    throw new Error('没有要更新的字段');
                }
                
                const updateQuery = `
                    UPDATE users 
                    SET ${updateFields.join(', ')} 
                    WHERE id = ${id} 
                    RETURNING *
                `;
                
                const result = await conn.query<User>(updateQuery);
                
                if (result.rows.length === 0) {
                    return null;
                }
                
                console.log(`✅ 用户更新成功: ${result.rows[0].name}`);
                return result.rows[0];
            });
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 删除用户
     */
    async deleteUser(id: number): Promise<boolean> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            return await connection.transaction(async (conn) => {
                const deleteQuery = `DELETE FROM users WHERE id = ${id}`;
                const result = await conn.query(deleteQuery);
                
                const deleted = result.rowCount > 0;
                if (deleted) {
                    console.log(`✅ 用户删除成功: ID ${id}`);
                } else {
                    console.log(`⚠️ 未找到要删除的用户: ID ${id}`);
                }
                
                return deleted;
            });
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 搜索用户
     */
    async searchUsers(keyword: string, limit: number = 10): Promise<User[]> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            const query = createQueryBuilder()
                .select('*')
                .from('users')
                .where(`name ILIKE '%${keyword}%' OR email ILIKE '%${keyword}%'`)
                .orderBy('name', 'ASC')
                .limit(limit)
                .build();
            
            const result = await connection.query<User>(query);
            console.log(`🔍 搜索 "${keyword}" 找到 ${result.rows.length} 个用户`);
            
            return result.rows;
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 获取用户统计
     */
    async getUserStatistics(): Promise<object> {
        const connection = await this.connectionPool.getConnection();
        
        try {
            const queries = {
                totalUsers: 'SELECT COUNT(*) as count FROM users',
                recentUsers: 'SELECT COUNT(*) as count FROM users WHERE created_at > NOW() - INTERVAL \'7 days\'',
                topDomains: 'SELECT SUBSTRING(email FROM \'@(.*)\') as domain, COUNT(*) as count FROM users GROUP BY domain ORDER BY count DESC LIMIT 5'
            };
            
            const results = await Promise.all([
                connection.query(queries.totalUsers),
                connection.query(queries.recentUsers),
                connection.query(queries.topDomains)
            ]);
            
            const statistics = {
                totalUsers: results[0].rows[0]?.count || 0,
                recentUsers: results[1].rows[0]?.count || 0,
                topDomains: results[2].rows || [],
                connectionPoolStatus: this.connectionPool.getStatus()
            };
            
            console.log('📊 用户统计:', statistics);
            return statistics;
        } finally {
            await this.connectionPool.releaseConnection(connection);
        }
    }
    
    /**
     * 关闭数据库服务
     */
    async close(): Promise<void> {
        console.log('🔒 正在关闭数据库服务...');
        await this.connectionPool.close();
        console.log('✅ 数据库服务已关闭');
    }
    
    /**
     * 获取服务状态
     */
    getStatus(): object {
        return {
            config: {
                host: this.config.host,
                port: this.config.port,
                database: this.config.database
            },
            connectionPool: this.connectionPool.getStatus()
        };
    }
}

/**
 * 数据库工厂函数
 */
function createDatabaseService(type: keyof typeof DATABASE_TYPES, config?: Partial<DatabaseConfig>): DatabaseService {
    const defaultPort = DEFAULT_PORTS[DATABASE_TYPES[type]];
    
    const serviceConfig: Partial<DatabaseConfig> = {
        port: defaultPort,
        ...config
    };
    
    console.log(`🏭 创建 ${type} 数据库服务`);
    return new DatabaseService(serviceConfig);
}

/**
 * 演示函数
 */
async function demonstrateDatabaseService(): Promise<void> {
    console.log('\n🎯 数据库服务演示');
    console.log('='.repeat(40));
    
    // 创建数据库服务
    const dbService = createDatabaseService('POSTGRESQL', {
        host: 'localhost',
        database: 'testdb',
        username: 'testuser',
        password: 'testpass'
    });
    
    try {
        // 获取所有用户
        console.log('\n1. 获取所有用户:');
        const allUsers = await dbService.getAllUsers();
        console.log(`找到 ${allUsers.length} 个用户`);
        
        // 创建新用户
        console.log('\n2. 创建新用户:');
        const newUser = await dbService.createUser({
            name: '张三',
            email: 'zhangsan@example.com'
        });
        console.log('新用户:', newUser);
        
        // 根据ID获取用户
        console.log('\n3. 根据ID获取用户:');
        const user = await dbService.getUserById(1);
        console.log('用户详情:', user);
        
        // 更新用户
        console.log('\n4. 更新用户:');
        const updatedUser = await dbService.updateUser(1, {
            name: '张三丰'
        });
        console.log('更新后的用户:', updatedUser);
        
        // 搜索用户
        console.log('\n5. 搜索用户:');
        const searchResults = await dbService.searchUsers('张');
        console.log('搜索结果:', searchResults);
        
        // 获取统计信息
        console.log('\n6. 获取统计信息:');
        const statistics = await dbService.getUserStatistics();
        console.log('统计信息:', statistics);
        
        // 获取服务状态
        console.log('\n7. 服务状态:');
        console.log(dbService.getStatus());
        
    } catch (error) {
        console.error('❌ 演示过程中发生错误:', error.message);
    } finally {
        // 关闭服务
        await dbService.close();
    }
}

// CommonJS导出
module.exports = {
    DatabaseService,
    createDatabaseService,
    demonstrateDatabaseService
};

// 如果直接运行此文件，执行演示
if (require.main === module) {
    demonstrateDatabaseService().catch(console.error);
}

console.log('📦 DatabaseService 模块已加载 (CommonJS)');
```

## 🔄 AMD模块系统

### AMD基础概念

AMD (Asynchronous Module Definition) 是为浏览器环境设计的模块系统：
- 异步加载模块
- 依赖前置
- 适合浏览器环境
- 支持动态加载

### AMD模块定义

```typescript
// utils/http-client.ts - HTTP客户端模块（AMD风格）

// AMD模块定义
define(['require', 'exports'], function(require, exports) {
    
    /**
     * HTTP请求方法枚举
     */
    enum HttpMethod {
        GET = 'GET',
        POST = 'POST',
        PUT = 'PUT',
        DELETE = 'DELETE',
        PATCH = 'PATCH',
        HEAD = 'HEAD',
        OPTIONS = 'OPTIONS'
    }
    
    /**
     * HTTP请求配置接口
     */
    interface RequestConfig {
        url: string;
        method?: HttpMethod;
        headers?: Record<string, string>;
        params?: Record<string, any>;
        data?: any;
        timeout?: number;
        retries?: number;
        validateStatus?: (status: number) => boolean;
    }
    
    /**
     * HTTP响应接口
     */
    interface HttpResponse<T = any> {
        data: T;
        status: number;
        statusText: string;
        headers: Record<string, string>;
        config: RequestConfig;
        duration: number;
    }
    
    /**
     * HTTP错误类
     */
    class HttpError extends Error {
        public status: number;
        public response?: HttpResponse;
        
        constructor(message: string, status: number, response?: HttpResponse) {
            super(message);
            this.name = 'HttpError';
            this.status = status;
            this.response = response;
        }
    }
    
    /**
     * HTTP客户端类
     */
    class HttpClient {
        private baseURL: string;
        private defaultHeaders: Record<string, string>;
        private defaultTimeout: number;
        private requestCount: number = 0;
        
        constructor(baseURL: string = '', defaultHeaders: Record<string, string> = {}) {
            this.baseURL = baseURL;
            this.defaultHeaders = {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...defaultHeaders
            };
            this.defaultTimeout = 10000; // 10秒
            
            console.log('🌐 HTTP客户端初始化完成');
            console.log('基础URL:', this.baseURL);
            console.log('默认头部:', this.defaultHeaders);
        }
        
        /**
         * 发送HTTP请求
         */
        async request<T = any>(config: RequestConfig): Promise<HttpResponse<T>> {
            const startTime = Date.now();
            this.requestCount++;
            
            // 合并配置
            const finalConfig: RequestConfig = {
                method: HttpMethod.GET,
                headers: { ...this.defaultHeaders },
                timeout: this.defaultTimeout,
                retries: 0,
                validateStatus: (status) => status >= 200 && status < 300,
                ...config
            };
            
            // 构建完整URL
            const fullURL = this.buildURL(finalConfig.url, finalConfig.params);
            
            console.log(`🚀 发送请求 #${this.requestCount}: ${finalConfig.method} ${fullURL}`);
            
            try {
                const response = await this.executeRequest<T>(finalConfig, fullURL);
                const duration = Date.now() - startTime;
                
                console.log(`✅ 请求完成: ${response.status} ${response.statusText} (${duration}ms)`);
                
                return {
                    ...response,
                    duration
                };
            } catch (error) {
                const duration = Date.now() - startTime;
                console.error(`❌ 请求失败: ${error.message} (${duration}ms)`);
                
                // 重试逻辑
                if (finalConfig.retries && finalConfig.retries > 0) {
                    console.log(`🔄 重试请求，剩余重试次数: ${finalConfig.retries}`);
                    return this.request<T>({
                        ...finalConfig,
                        retries: finalConfig.retries - 1
                    });
                }
                
                throw error;
            }
        }
        
        /**
         * GET请求
         */
        async get<T = any>(url: string, config?: Partial<RequestConfig>): Promise<HttpResponse<T>> {
            return this.request<T>({
                ...config,
                url,
                method: HttpMethod.GET
            });
        }
        
        /**
         * POST请求
         */
        async post<T = any>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<HttpResponse<T>> {
            return this.request<T>({
                ...config,
                url,
                method: HttpMethod.POST,
                data
            });
        }
        
        /**
         * PUT请求
         */
        async put<T = any>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<HttpResponse<T>> {
            return this.request<T>({
                ...config,
                url,
                method: HttpMethod.PUT,
                data
            });
        }
        
        /**
         * DELETE请求
         */
        async delete<T = any>(url: string, config?: Partial<RequestConfig>): Promise<HttpResponse<T>> {
            return this.request<T>({
                ...config,
                url,
                method: HttpMethod.DELETE
            });
        }
        
        /**
         * PATCH请求
         */
        async patch<T = any>(url: string, data?: any, config?: Partial<RequestConfig>): Promise<HttpResponse<T>> {
            return this.request<T>({
                ...config,
                url,
                method: HttpMethod.PATCH,
                data
            });
        }
        
        /**
         * 执行实际的HTTP请求
         */
        private async executeRequest<T>(config: RequestConfig, url: string): Promise<HttpResponse<T>> {
            // 模拟HTTP请求
            await this.delay(Math.random() * 1000 + 200);
            
            // 模拟不同的响应状态
            const shouldFail = Math.random() < 0.1; // 10%的失败率
            
            if (shouldFail) {
                const status = Math.random() < 0.5 ? 404 : 500;
                const statusText = status === 404 ? 'Not Found' : 'Internal Server Error';
                
                const errorResponse: HttpResponse<any> = {
                    data: { error: statusText },
                    status,
                    statusText,
                    headers: { 'content-type': 'application/json' },
                    config,
                    duration: 0
                };
                
                throw new HttpError(`HTTP ${status}: ${statusText}`, status, errorResponse);
            }
            
            // 生成模拟响应数据
            const mockData = this.generateMockResponse<T>(config);
            
            const response: HttpResponse<T> = {
                data: mockData,
                status: 200,
                statusText: 'OK',
                headers: {
                    'content-type': 'application/json',
                    'x-request-id': `req_${this.requestCount}`,
                    'x-response-time': `${Math.random() * 100 + 50}ms`
                },
                config,
                duration: 0 // 将在外层设置
            };
            
            // 验证状态码
            if (config.validateStatus && !config.validateStatus(response.status)) {
                throw new HttpError(
                    `Request failed with status ${response.status}`,
                    response.status,
                    response
                );
            }
            
            return response;
        }
        
        /**
         * 构建URL
         */
        private buildURL(url: string, params?: Record<string, any>): string {
            let fullURL = this.baseURL ? `${this.baseURL}${url}` : url;
            
            if (params && Object.keys(params).length > 0) {
                const searchParams = new URLSearchParams();
                Object.entries(params).forEach(([key, value]) => {
                    if (value !== undefined && value !== null) {
                        searchParams.append(key, String(value));
                    }
                });
                
                const queryString = searchParams.toString();
                if (queryString) {
                    fullURL += (fullURL.includes('?') ? '&' : '?') + queryString;
                }
            }
            
            return fullURL;
        }
        
        /**
         * 生成模拟响应数据
         */
        private generateMockResponse<T>(config: RequestConfig): T {
            const { method, url } = config;
            
            // 根据URL和方法生成不同的模拟数据
            if (url.includes('/users')) {
                if (method === HttpMethod.GET) {
                    return {
                        users: [
                            { id: 1, name: '张三', email: 'zhangsan@example.com' },
                            { id: 2, name: '李四', email: 'lisi@example.com' },
                            { id: 3, name: '王五', email: 'wangwu@example.com' }
                        ],
                        total: 3,
                        page: 1,
                        pageSize: 10
                    } as T;
                } else if (method === HttpMethod.POST) {
                    return {
                        id: Math.floor(Math.random() * 1000) + 1,
                        ...config.data,
                        created_at: new Date().toISOString()
                    } as T;
                }
            }
            
            if (url.includes('/posts')) {
                return {
                    posts: [
                        { id: 1, title: '文章标题1', content: '文章内容1' },
                        { id: 2, title: '文章标题2', content: '文章内容2' }
                    ],
                    total: 2
                } as T;
            }
            
            // 默认响应
            return {
                message: 'Success',
                timestamp: new Date().toISOString(),
                method,
                url
            } as T;
        }
        
        /**
         * 延迟函数
         */
        private delay(ms: number): Promise<void> {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        
        /**
         * 获取客户端统计信息
         */
        getStats(): object {
            return {
                requestCount: this.requestCount,
                baseURL: this.baseURL,
                defaultHeaders: this.defaultHeaders,
                defaultTimeout: this.defaultTimeout
            };
        }
        
        /**
         * 设置默认头部
         */
        setDefaultHeader(key: string, value: string): void {
            this.defaultHeaders[key] = value;
            console.log(`🔧 设置默认头部: ${key} = ${value}`);
        }
        
        /**
         * 移除默认头部
         */
        removeDefaultHeader(key: string): void {
            delete this.defaultHeaders[key];
            console.log(`🗑️ 移除默认头部: ${key}`);
        }
        
        /**
         * 设置基础URL
         */
        setBaseURL(baseURL: string): void {
            this.baseURL = baseURL;
            console.log(`🔧 设置基础URL: ${baseURL}`);
        }
    }
    
    /**
     * 创建HTTP客户端实例
     */
    function createHttpClient(baseURL?: string, defaultHeaders?: Record<string, string>): HttpClient {
        return new HttpClient(baseURL, defaultHeaders);
    }
    
    /**
     * 创建API客户端
     */
    function createApiClient(apiBaseURL: string, apiKey?: string): HttpClient {
        const headers: Record<string, string> = {};
        
        if (apiKey) {
            headers['Authorization'] = `Bearer ${apiKey}`;
        }
        
        return new HttpClient(apiBaseURL, headers);
    }
    
    // AMD导出
    exports.HttpMethod = HttpMethod;
    exports.HttpError = HttpError;
    exports.HttpClient = HttpClient;
    exports.createHttpClient = createHttpClient;
    exports.createApiClient = createApiClient;
    
    console.log('📦 HttpClient 模块已加载 (AMD)');
    
    return exports;
});
```

### AMD模块使用

```typescript
// app/api-service.ts - API服务（AMD导入）

// AMD模块导入
define(['../utils/http-client'], function(HttpModule) {
    
    const { HttpClient, HttpError, createApiClient } = HttpModule;
    
    /**
     * API响应接口
     */
    interface ApiResponse<T = any> {
        success: boolean;
        data: T;
        message: string;
        code: number;
    }
    
    /**
     * 用户API接口
     */
    interface UserApi {
        id: number;
        name: string;
        email: string;
        avatar?: string;
        created_at: string;
        updated_at: string;
    }
    
    /**
     * API服务类
     */
    class ApiService {
        private httpClient: typeof HttpClient;
        private apiKey: string;
        
        constructor(baseURL: string, apiKey: string) {
            this.apiKey = apiKey;
            this.httpClient = createApiClient(baseURL, apiKey);
            
            console.log('🔌 API服务初始化完成');
            console.log('API基础URL:', baseURL);
        }
        
        /**
         * 获取用户列表
         */
        async getUsers(page: number = 1, pageSize: number = 10): Promise<ApiResponse<UserApi[]>> {
            try {
                const response = await this.httpClient.get('/api/users', {
                    params: { page, pageSize }
                });
                
                return this.formatApiResponse(response.data);
            } catch (error) {
                return this.handleApiError(error);
            }
        }
        
        /**
         * 获取用户详情
         */
        async getUserById(id: number): Promise<ApiResponse<UserApi>> {
            try {
                const response = await this.httpClient.get(`/api/users/${id}`);
                return this.formatApiResponse(response.data);
            } catch (error) {
                return this.handleApiError(error);
            }
        }
        
        /**
         * 创建用户
         */
        async createUser(userData: Omit<UserApi, 'id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<UserApi>> {
            try {
                const response = await this.httpClient.post('/api/users', userData);
                return this.formatApiResponse(response.data);
            } catch (error) {
                return this.handleApiError(error);
            }
        }
        
        /**
         * 更新用户
         */
        async updateUser(id: number, userData: Partial<Omit<UserApi, 'id' | 'created_at' | 'updated_at'>>): Promise<ApiResponse<UserApi>> {
            try {
                const response = await this.httpClient.put(`/api/users/${id}`, userData);
                return this.formatApiResponse(response.data);
            } catch (error) {
                return this.handleApiError(error);
            }
        }
        
        /**
         * 删除用户
         */
        async deleteUser(id: number): Promise<ApiResponse<boolean>> {
            try {
                const response = await this.httpClient.delete(`/api/users/${id}`);
                return this.formatApiResponse(true);
            } catch (error) {
                return this.handleApiError(error);
            }
        }
        
        /**
         * 格式化API响应
         */
        private formatApiResponse<T>(data: T): ApiResponse<T> {
            return {
                success: true,
                data,
                message: 'Success',
                code: 200
            };
        }
        
        /**
         * 处理API错误
         */
        private handleApiError(error: any): ApiResponse<any> {
            console.error('API错误:', error);
            
            if (error instanceof HttpError) {
                return {
                    success: false,
                    data: null,
                    message: error.message,
                    code: error.status
                };
            }
            
            return {
                success: false,
                data: null,
                message: '未知错误',
                code: 500
            };
        }
        
        /**
         * 获取API统计信息
         */
        getStats(): object {
            return {
                ...this.httpClient.getStats(),
                apiKey: this.apiKey ? '***' : null
            };
        }
    }
    
    /**
     * 演示API服务
     */
    async function demonstrateApiService(): Promise<void> {
        console.log('\n🎯 API服务演示');
        console.log('='.repeat(40));
        
        const apiService = new ApiService('https://api.example.com', 'your-api-key');
        
        try {
            // 获取用户列表
            console.log('\n1. 获取用户列表:');
            const usersResponse = await apiService.getUsers(1, 5);
            console.log('用户列表响应:', usersResponse);
            
            // 获取用户详情
            console.log('\n2. 获取用户详情:');
            const userResponse = await apiService.getUserById(1);
            console.log('用户详情响应:', userResponse);
            
            // 创建新用户
            console.log('\n3. 创建新用户:');
            const newUserResponse = await apiService.createUser({
                name: '新用户',
                email: 'newuser@example.com'
            });
            console.log('创建用户响应:', newUserResponse);
            
            // 更新用户
            console.log('\n4. 更新用户:');
            const updateResponse = await apiService.updateUser(1, {
                name: '更新的用户名'
            });
            console.log('更新用户响应:', updateResponse);
            
            // 删除用户
            console.log('\n5. 删除用户:');
            const deleteResponse = await apiService.deleteUser(999);
            console.log('删除用户响应:', deleteResponse);
            
            // 获取统计信息
            console.log('\n6. API统计信息:');
            console.log(apiService.getStats());
            
        } catch (error) {
            console.error('❌ 演示过程中发生错误:', error);
        }
    }
    
    // AMD导出
    return {
        ApiService,
        demonstrateApiService
    };
});
```

## ⚙️ TypeScript模块配置

### tsconfig.json配置

```json
{
  "compilerOptions": {
    // 模块系统配置
    "module": "commonjs",          // 输出模块格式: commonjs, amd, es6, es2015, es2020, esnext
    "target": "es2018",            // 编译目标
    "moduleResolution": "node",    // 模块解析策略: node, classic
    
    // 模块相关选项
    "esModuleInterop": true,       // 启用ES模块互操作性
    "allowSyntheticDefaultImports": true, // 允许合成默认导入
    "resolveJsonModule": true,     // 允许导入JSON模块
    
    // 路径映射
    "baseUrl": "./",               // 基础路径
    "paths": {                     // 路径映射
      "@/*": ["src/*"],
      "@utils/*": ["src/utils/*"],
      "@components/*": ["src/components/*"]
    },
    
    // 其他选项
    "strict": true,
    "declaration": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  
  "include": [
    "src/**/*"
  ],
  
  "exclude": [
    "node_modules",
    "dist"
  ]
}
```

### 不同模块系统的编译输出

```typescript
// 源代码
export const message = 'Hello World';
export default function greet(name: string) {
    return `Hello, ${name}!`;
}

// CommonJS输出
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.message = void 0;
exports.message = 'Hello World';
function greet(name) {
    return `Hello, ${name}!`;
}
exports.default = greet;

// AMD输出
define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.message = void 0;
    exports.message = 'Hello World';
    function greet(name) {
        return `Hello, ${name}!`;
    }
    exports.default = greet;
});

// ES6输出
export const message = 'Hello World';
export default function greet(name) {
    return `Hello, ${name}!`;
}
```

## 🔗 相关资源

- [CommonJS规范](http://www.commonjs.org/)
- [AMD规范](https://github.com/amdjs/amdjs-api/wiki/AMD)
- [TypeScript模块解析](https://www.typescriptlang.org/docs/handbook/module-resolution.html)
- [Node.js模块系统](https://nodejs.org/api/modules.html)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 理解CommonJS模块系统的工作原理
- [ ] 掌握require和module.exports的使用
- [ ] 理解AMD模块系统的基本概念
- [ ] 掌握define函数的使用方法
- [ ] 理解不同模块系统的适用场景
- [ ] 学会配置TypeScript的模块系统
- [ ] 理解模块加载的同步与异步机制
- [ ] 掌握模块系统之间的互操作性
- [ ] 学会选择合适的模块系统
- [ ] 理解模块系统的最佳实践


**下一步**：学习 [命名空间与模块](./03-命名空间与模块.md) 🚀