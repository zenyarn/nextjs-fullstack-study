/**
 * 项目实践 阶段题库数据
 * 为了解决 file:// 协议下的 CORS 问题，将 JSON 数据直接嵌入为 JavaScript 对象
 * 这样可以在任何环境下直接加载，无需 fetch 请求
 * 
 * 自动生成时间: 2025/8/19 11:57:07
 * 题目数量: 50
 */

window.PRACTICAL_QUESTIONS_DATA = {
  "stage": "practical",
  "title": "实战应用",
  "description": "TypeScript 实际项目应用与最佳实践",
  "totalQuestions": 50,
  "questions": [
    {
      "id": 1,
      "title": "如何在 React 项目中正确使用 TypeScript？",
      "description": "请选择在 React 中使用 TypeScript 的最佳实践。",
      "code": "interface Props {\n  name: string;\n  age?: number;\n}\n\nconst User: React.FC<Props> = ({ name, age }) => {\n  return <div>{name} - {age}</div>;\n};",
      "options": [
        {
          "id": "A",
          "text": "总是使用 React.FC 类型"
        },
        {
          "id": "B",
          "text": "为所有 props 定义接口，使用可选属性处理非必需参数"
        },
        {
          "id": "C",
          "text": "避免使用 TypeScript 的类型检查"
        },
        {
          "id": "D",
          "text": "只在复杂组件中使用 TypeScript"
        }
      ],
      "correctAnswer": "B",
      "explanation": "在 React 中使用 TypeScript 的最佳实践包括：为所有 props 定义清晰的接口，使用可选属性（?）处理非必需参数，利用 TypeScript 的类型检查来提高代码质量和开发体验。",
      "category": "React集成",
      "difficulty": "medium",
      "tags": [
        "React",
        "实战应用"
      ]
    },
    {
      "id": 2,
      "title": "如何处理 API 响应的类型定义？",
      "description": "请选择处理 API 响应类型的最佳方式。",
      "code": "interface ApiResponse<T> {\n  data: T;\n  status: number;\n  message: string;\n}\n\ninterface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\nconst fetchUser = async (id: number): Promise<ApiResponse<User>> => {\n  // API 调用逻辑\n};",
      "options": [
        {
          "id": "A",
          "text": "使用 any 类型避免类型检查"
        },
        {
          "id": "B",
          "text": "定义泛型接口来处理不同类型的 API 响应"
        },
        {
          "id": "C",
          "text": "为每个 API 单独定义响应类型"
        },
        {
          "id": "D",
          "text": "不需要为 API 响应定义类型"
        }
      ],
      "correctAnswer": "B",
      "explanation": "使用泛型接口来处理 API 响应是最佳实践，这样可以保持代码的一致性和可重用性，同时确保类型安全。泛型允许我们创建灵活的类型定义，适用于不同的数据结构。",
      "category": "API集成",
      "difficulty": "medium",
      "tags": [
        "API",
        "泛型",
        "实战"
      ]
    },
    {
      "id": 3,
      "title": "如何在 Node.js 项目中配置 TypeScript？",
      "description": "请选择 Node.js 项目中 TypeScript 配置的关键要点。",
      "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2020\",\n    \"module\": \"commonjs\",\n    \"outDir\": \"./dist\",\n    \"rootDir\": \"./src\",\n    \"strict\": true,\n    \"esModuleInterop\": true\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "设置 target 为 ES5 以确保兼容性"
        },
        {
          "id": "B",
          "text": "配置合适的 target、module、outDir 和启用 strict 模式"
        },
        {
          "id": "C",
          "text": "禁用 strict 模式以避免类型错误"
        },
        {
          "id": "D",
          "text": "不需要特殊配置，使用默认设置即可"
        }
      ],
      "correctAnswer": "B",
      "explanation": "在 Node.js 项目中配置 TypeScript 需要考虑：设置合适的编译目标（target），选择正确的模块系统（module），配置输出目录（outDir），启用严格模式（strict）以获得更好的类型检查，以及启用 esModuleInterop 以更好地处理模块导入。",
      "category": "Node.js集成",
      "difficulty": "medium",
      "tags": [
        "Node.js",
        "配置",
        "实战"
      ]
    },
    {
      "id": 4,
      "title": "如何处理第三方库的类型定义？",
      "description": "请选择处理第三方库类型定义的最佳方式。",
      "code": "// 安装类型定义\nnpm install @types/lodash\n\n// 或者自定义类型声明\ndeclare module 'my-library' {\n  export function myFunction(param: string): number;\n}",
      "options": [
        {
          "id": "A",
          "text": "忽略第三方库的类型，使用 any"
        },
        {
          "id": "B",
          "text": "优先使用 @types 包，必要时创建自定义类型声明"
        },
        {
          "id": "C",
          "text": "重写第三方库以支持 TypeScript"
        },
        {
          "id": "D",
          "text": "避免使用没有类型定义的第三方库"
        }
      ],
      "correctAnswer": "B",
      "explanation": "处理第三方库类型定义的最佳实践是：首先查找并安装官方或社区维护的 @types 包，如果不存在，则创建自定义的类型声明文件（.d.ts），这样既能保持类型安全，又能充分利用第三方库的功能。",
      "category": "类型声明",
      "difficulty": "medium",
      "tags": [
        "第三方库",
        "类型声明",
        "实战"
      ]
    },
    {
      "id": 5,
      "title": "如何优化 TypeScript 项目的编译性能？",
      "description": "请选择优化 TypeScript 编译性能的有效方法。",
      "code": "{\n  \"compilerOptions\": {\n    \"incremental\": true,\n    \"tsBuildInfoFile\": \".tsbuildinfo\",\n    \"skipLibCheck\": true\n  },\n  \"exclude\": [\"node_modules\", \"dist\"]\n}",
      "options": [
        {
          "id": "A",
          "text": "禁用所有类型检查以提高速度"
        },
        {
          "id": "B",
          "text": "启用增量编译、跳过库检查、合理配置 include/exclude"
        },
        {
          "id": "C",
          "text": "使用最新的 TypeScript 版本就足够了"
        },
        {
          "id": "D",
          "text": "将所有代码放在一个文件中"
        }
      ],
      "correctAnswer": "B",
      "explanation": "优化 TypeScript 编译性能的方法包括：启用增量编译（incremental），跳过库文件的类型检查（skipLibCheck），合理配置 include 和 exclude 来减少需要编译的文件，使用项目引用（project references）来组织大型项目等。",
      "category": "性能优化",
      "difficulty": "hard",
      "tags": [
        "性能优化",
        "编译",
        "实战"
      ]
    },
    {
      "id": 6,
      "title": "如何在 Express.js 中使用 TypeScript？",
      "description": "请选择在 Express.js 项目中集成 TypeScript 的最佳实践。",
      "code": "import express, { Request, Response, NextFunction } from 'express';\n\ninterface CustomRequest extends Request {\n  user?: { id: number; name: string };\n}\n\nconst app = express();\n\napp.get('/users/:id', (req: CustomRequest, res: Response) => {\n  const userId = parseInt(req.params.id);\n  // 处理逻辑\n});",
      "options": [
        {
          "id": "A",
          "text": "使用 any 类型避免复杂的类型定义"
        },
        {
          "id": "B",
          "text": "扩展 Request 接口，为路由处理器定义准确的类型"
        },
        {
          "id": "C",
          "text": "不需要为 Express 应用定义类型"
        },
        {
          "id": "D",
          "text": "只在中间件中使用 TypeScript"
        }
      ],
      "correctAnswer": "B",
      "explanation": "在 Express.js 中使用 TypeScript 的最佳实践包括：安装 @types/express，扩展 Request 和 Response 接口以添加自定义属性，为路由处理器和中间件定义准确的类型，这样可以获得更好的类型安全和开发体验。",
      "category": "Express集成",
      "difficulty": "medium",
      "tags": [
        "Express",
        "Node.js",
        "实战"
      ]
    },
    {
      "id": 7,
      "title": "如何处理 TypeScript 中的环境变量？",
      "description": "请选择处理环境变量类型安全的最佳方式。",
      "code": "// env.d.ts\ndeclare namespace NodeJS {\n  interface ProcessEnv {\n    NODE_ENV: 'development' | 'production' | 'test';\n    DATABASE_URL: string;\n    JWT_SECRET: string;\n    PORT?: string;\n  }\n}\n\n// 使用\nconst dbUrl = process.env.DATABASE_URL;",
      "options": [
        {
          "id": "A",
          "text": "直接使用 process.env，不需要类型定义"
        },
        {
          "id": "B",
          "text": "扩展 ProcessEnv 接口，定义所有环境变量的类型"
        },
        {
          "id": "C",
          "text": "使用 any 类型处理所有环境变量"
        },
        {
          "id": "D",
          "text": "避免在 TypeScript 中使用环境变量"
        }
      ],
      "correctAnswer": "B",
      "explanation": "处理环境变量的最佳实践是扩展 NodeJS.ProcessEnv 接口，为所有使用的环境变量定义准确的类型，包括必需和可选的变量，这样可以在编译时捕获环境变量相关的错误，提高应用的可靠性。",
      "category": "环境配置",
      "difficulty": "medium",
      "tags": [
        "环境变量",
        "配置",
        "实战"
      ]
    },
    {
      "id": 8,
      "title": "如何在 TypeScript 中进行单元测试？",
      "description": "请选择 TypeScript 单元测试的最佳实践。",
      "code": "// math.ts\nexport function add(a: number, b: number): number {\n  return a + b;\n}\n\n// math.test.ts\nimport { add } from './math';\n\ndescribe('Math functions', () => {\n  test('should add two numbers', () => {\n    expect(add(2, 3)).toBe(5);\n  });\n});",
      "options": [
        {
          "id": "A",
          "text": "禁用 TypeScript 编译器进行测试"
        },
        {
          "id": "B",
          "text": "配置 Jest 支持 TypeScript，使用类型安全的测试"
        },
        {
          "id": "C",
          "text": "将测试文件转换为 JavaScript"
        },
        {
          "id": "D",
          "text": "不需要为 TypeScript 项目编写测试"
        }
      ],
      "correctAnswer": "B",
      "explanation": "TypeScript 单元测试的最佳实践包括：配置测试框架（如 Jest）支持 TypeScript，安装相应的类型定义（@types/jest），保持测试代码的类型安全，使用 ts-jest 或类似工具来处理 TypeScript 编译。",
      "category": "测试",
      "difficulty": "medium",
      "tags": [
        "测试",
        "Jest",
        "实战"
      ]
    },
    {
      "id": 9,
      "title": "如何处理 TypeScript 项目的错误边界？",
      "description": "请选择处理错误和异常的最佳方式。",
      "code": "class ApiError extends Error {\n  constructor(\n    message: string,\n    public statusCode: number,\n    public code?: string\n  ) {\n    super(message);\n    this.name = 'ApiError';\n  }\n}\n\ntype Result<T, E = Error> = {\n  success: true;\n  data: T;\n} | {\n  success: false;\n  error: E;\n};",
      "options": [
        {
          "id": "A",
          "text": "使用 any 类型处理所有错误"
        },
        {
          "id": "B",
          "text": "定义自定义错误类和 Result 类型来处理错误"
        },
        {
          "id": "C",
          "text": "忽略错误处理，让应用崩溃"
        },
        {
          "id": "D",
          "text": "只使用 try-catch，不定义错误类型"
        }
      ],
      "correctAnswer": "B",
      "explanation": "处理错误的最佳实践包括：定义自定义错误类来表示不同类型的错误，使用 Result 类型或类似的模式来明确表示操作可能失败，利用 TypeScript 的类型系统来确保错误被正确处理。",
      "category": "错误处理",
      "difficulty": "medium",
      "tags": [
        "错误处理",
        "异常",
        "实战"
      ]
    },
    {
      "id": 10,
      "title": "如何在 TypeScript 中实现依赖注入？",
      "description": "请选择实现依赖注入的最佳方式。",
      "code": "interface IUserService {\n  getUser(id: number): Promise<User>;\n}\n\nclass UserService implements IUserService {\n  constructor(private db: IDatabase) {}\n  \n  async getUser(id: number): Promise<User> {\n    return this.db.findUser(id);\n  }\n}\n\n// 使用装饰器或容器\n@injectable()\nclass UserController {\n  constructor(@inject('UserService') private userService: IUserService) {}\n}",
      "options": [
        {
          "id": "A",
          "text": "直接在类中创建依赖实例"
        },
        {
          "id": "B",
          "text": "使用接口定义依赖，通过构造函数注入或 DI 容器"
        },
        {
          "id": "C",
          "text": "使用全局变量共享依赖"
        },
        {
          "id": "D",
          "text": "避免使用依赖注入"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现依赖注入的最佳实践包括：定义接口来抽象依赖，通过构造函数注入依赖，使用 DI 容器（如 inversify）来管理依赖关系，利用装饰器来简化注入过程，这样可以提高代码的可测试性和可维护性。",
      "category": "架构设计",
      "difficulty": "hard",
      "tags": [
        "依赖注入",
        "架构",
        "实战"
      ]
    },
    {
      "id": 11,
      "title": "如何在 TypeScript 中处理数据库操作？",
      "description": "请选择数据库操作的类型安全实现方式。",
      "code": "// 使用 Prisma\ninterface User {\n  id: number;\n  email: string;\n  name: string;\n  createdAt: Date;\n}\n\nclass UserRepository {\n  async findById(id: number): Promise<User | null> {\n    return prisma.user.findUnique({ where: { id } });\n  }\n  \n  async create(data: Omit<User, 'id' | 'createdAt'>): Promise<User> {\n    return prisma.user.create({ data });\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用原生 SQL 查询，不定义类型"
        },
        {
          "id": "B",
          "text": "使用 ORM/查询构建器，定义实体类型和仓储模式"
        },
        {
          "id": "C",
          "text": "直接在控制器中编写数据库逻辑"
        },
        {
          "id": "D",
          "text": "使用 any 类型处理数据库返回值"
        }
      ],
      "correctAnswer": "B",
      "explanation": "数据库操作的最佳实践包括：使用类型安全的 ORM（如 Prisma、TypeORM），定义清晰的实体接口，实现仓储模式来封装数据访问逻辑，使用工具类型（如 Omit、Pick）来处理不同场景下的数据结构。",
      "category": "数据库",
      "difficulty": "medium",
      "tags": [
        "数据库",
        "ORM",
        "实战"
      ]
    },
    {
      "id": 12,
      "title": "如何实现 TypeScript 项目的 CI/CD？",
      "description": "请选择 TypeScript 项目持续集成的最佳实践。",
      "code": "# GitHub Actions\nname: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v2\n      - uses: actions/setup-node@v2\n        with:\n          node-version: '16'\n      - run: npm ci\n      - run: npm run type-check\n      - run: npm run test\n      - run: npm run build",
      "options": [
        {
          "id": "A",
          "text": "只运行测试，跳过类型检查"
        },
        {
          "id": "B",
          "text": "包含类型检查、测试、构建和代码质量检查"
        },
        {
          "id": "C",
          "text": "手动部署，不使用自动化"
        },
        {
          "id": "D",
          "text": "只在生产环境进行类型检查"
        }
      ],
      "correctAnswer": "B",
      "explanation": "TypeScript 项目的 CI/CD 最佳实践包括：运行类型检查（tsc --noEmit），执行单元测试和集成测试，进行代码质量检查（ESLint、Prettier），构建生产版本，自动化部署流程，确保每次提交都通过完整的验证流程。",
      "category": "CI/CD",
      "difficulty": "medium",
      "tags": [
        "CI/CD",
        "自动化",
        "实战"
      ]
    },
    {
      "id": 13,
      "title": "如何处理 TypeScript 中的国际化（i18n）？",
      "description": "请选择实现国际化的类型安全方式。",
      "code": "// 类型安全的国际化\ntype TranslationKeys = {\n  'common.save': string;\n  'common.cancel': string;\n  'user.profile.title': string;\n  'error.validation.required': string;\n};\n\ntype Language = 'en' | 'zh' | 'ja';\n\ninterface I18nService {\n  t<K extends keyof TranslationKeys>(key: K, params?: Record<string, string>): string;\n  setLanguage(lang: Language): void;\n}",
      "options": [
        {
          "id": "A",
          "text": "使用字符串常量，不进行类型检查"
        },
        {
          "id": "B",
          "text": "定义翻译键的类型，实现类型安全的 i18n 服务"
        },
        {
          "id": "C",
          "text": "硬编码所有文本，不使用国际化"
        },
        {
          "id": "D",
          "text": "只在运行时检查翻译键是否存在"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现类型安全国际化的最佳实践包括：定义翻译键的类型映射，创建类型安全的翻译函数，支持参数插值，在编译时检查翻译键的有效性，使用工具自动生成类型定义。",
      "category": "国际化",
      "difficulty": "medium",
      "tags": [
        "i18n",
        "国际化",
        "实战"
      ]
    },
    {
      "id": 14,
      "title": "如何在 TypeScript 中实现缓存策略？",
      "description": "请选择实现缓存的类型安全方式。",
      "code": "interface CacheOptions {\n  ttl?: number; // 生存时间（秒）\n  maxSize?: number; // 最大缓存项数\n}\n\nclass Cache<K, V> {\n  private store = new Map<K, { value: V; expires: number }>();\n  \n  set(key: K, value: V, ttl?: number): void {\n    const expires = Date.now() + (ttl || this.defaultTTL) * 1000;\n    this.store.set(key, { value, expires });\n  }\n  \n  get(key: K): V | undefined {\n    const item = this.store.get(key);\n    if (!item || Date.now() > item.expires) {\n      this.store.delete(key);\n      return undefined;\n    }\n    return item.value;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 any 类型实现简单的缓存"
        },
        {
          "id": "B",
          "text": "实现泛型缓存类，支持 TTL 和容量限制"
        },
        {
          "id": "C",
          "text": "不使用缓存，每次都重新计算"
        },
        {
          "id": "D",
          "text": "只缓存字符串类型的数据"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现缓存的最佳实践包括：使用泛型来支持不同类型的键值对，实现 TTL（生存时间）机制，支持容量限制和 LRU 策略，提供类型安全的 API，考虑内存管理和性能优化。",
      "category": "缓存",
      "difficulty": "hard",
      "tags": [
        "缓存",
        "性能优化",
        "实战"
      ]
    },
    {
      "id": 15,
      "title": "如何在 TypeScript 中处理文件上传？",
      "description": "请选择处理文件上传的类型安全实现。",
      "code": "interface UploadOptions {\n  maxSize: number;\n  allowedTypes: string[];\n  destination: string;\n}\n\ninterface UploadResult {\n  success: boolean;\n  filename?: string;\n  url?: string;\n  error?: string;\n}\n\nclass FileUploadService {\n  async upload(file: Express.Multer.File, options: UploadOptions): Promise<UploadResult> {\n    // 验证文件类型和大小\n    if (!this.validateFile(file, options)) {\n      return { success: false, error: 'Invalid file' };\n    }\n    // 上传逻辑\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接处理文件，不进行类型检查"
        },
        {
          "id": "B",
          "text": "定义上传选项和结果类型，实现文件验证"
        },
        {
          "id": "C",
          "text": "使用 any 类型处理所有文件操作"
        },
        {
          "id": "D",
          "text": "不对上传的文件进行任何验证"
        }
      ],
      "correctAnswer": "B",
      "explanation": "处理文件上传的最佳实践包括：定义上传选项和结果的类型接口，实现文件类型和大小验证，处理上传错误和成功状态，使用适当的中间件（如 multer）并为其提供类型定义。",
      "category": "文件处理",
      "difficulty": "medium",
      "tags": [
        "文件上传",
        "验证",
        "实战"
      ]
    },
    {
      "id": 16,
      "title": "如何在 TypeScript 中实现 WebSocket 通信？",
      "description": "请选择实现 WebSocket 的类型安全方式。",
      "code": "interface WebSocketMessage<T = any> {\n  type: string;\n  payload: T;\n  timestamp: number;\n}\n\nclass TypedWebSocket<TMessage extends WebSocketMessage> {\n  private ws: WebSocket;\n  \n  constructor(url: string) {\n    this.ws = new WebSocket(url);\n    this.setupEventHandlers();\n  }\n  \n  send<T extends TMessage>(message: T): void {\n    this.ws.send(JSON.stringify(message));\n  }\n  \n  onMessage<T extends TMessage>(handler: (message: T) => void): void {\n    // 处理消息\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接使用原生 WebSocket，不定义消息类型"
        },
        {
          "id": "B",
          "text": "创建泛型 WebSocket 包装器，定义消息接口"
        },
        {
          "id": "C",
          "text": "使用 any 类型处理所有 WebSocket 消息"
        },
        {
          "id": "D",
          "text": "避免在 TypeScript 中使用 WebSocket"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现 WebSocket 的最佳实践包括：定义消息接口来描述不同类型的消息，创建泛型 WebSocket 包装器来提供类型安全的 API，处理连接状态和错误，实现消息队列和重连机制。",
      "category": "WebSocket",
      "difficulty": "medium",
      "tags": [
        "WebSocket",
        "实时通信",
        "实战"
      ]
    },
    {
      "id": 17,
      "title": "如何在 TypeScript 中实现状态管理？",
      "description": "请选择实现状态管理的最佳方式。",
      "code": "interface AppState {\n  user: User | null;\n  loading: boolean;\n  error: string | null;\n}\n\ntype Action = \n  | { type: 'SET_USER'; payload: User }\n  | { type: 'SET_LOADING'; payload: boolean }\n  | { type: 'SET_ERROR'; payload: string };\n\nclass StateManager<T> {\n  private state: T;\n  private listeners: Array<(state: T) => void> = [];\n  \n  constructor(initialState: T) {\n    this.state = initialState;\n  }\n  \n  dispatch(action: Action): void {\n    this.state = this.reducer(this.state, action);\n    this.notifyListeners();\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用全局变量管理状态"
        },
        {
          "id": "B",
          "text": "实现类型安全的状态管理器，定义 Action 和 State 类型"
        },
        {
          "id": "C",
          "text": "直接修改对象属性，不使用状态管理"
        },
        {
          "id": "D",
          "text": "使用 any 类型处理所有状态"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现状态管理的最佳实践包括：定义清晰的 State 和 Action 类型，实现不可变更新，使用 reducer 模式处理状态变更，提供类型安全的订阅机制，考虑使用成熟的状态管理库如 Redux 或 Zustand。",
      "category": "状态管理",
      "difficulty": "hard",
      "tags": [
        "状态管理",
        "Redux",
        "实战"
      ]
    },
    {
      "id": 18,
      "title": "如何在 TypeScript 中处理表单验证？",
      "description": "请选择实现表单验证的类型安全方式。",
      "code": "interface ValidationRule<T> {\n  validate: (value: T) => boolean;\n  message: string;\n}\n\ninterface FormField<T> {\n  value: T;\n  rules: ValidationRule<T>[];\n  error?: string;\n}\n\nclass FormValidator<T extends Record<string, any>> {\n  validate(form: { [K in keyof T]: FormField<T[K]> }): boolean {\n    let isValid = true;\n    \n    for (const key in form) {\n      const field = form[key];\n      field.error = undefined;\n      \n      for (const rule of field.rules) {\n        if (!rule.validate(field.value)) {\n          field.error = rule.message;\n          isValid = false;\n          break;\n        }\n      }\n    }\n    \n    return isValid;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "不进行表单验证，直接提交数据"
        },
        {
          "id": "B",
          "text": "实现泛型表单验证器，定义验证规则接口"
        },
        {
          "id": "C",
          "text": "使用字符串比较进行简单验证"
        },
        {
          "id": "D",
          "text": "只在服务端进行验证"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现表单验证的最佳实践包括：定义验证规则接口，创建泛型表单验证器，支持自定义验证逻辑，提供清晰的错误消息，结合前端和后端验证确保数据完整性。",
      "category": "表单验证",
      "difficulty": "medium",
      "tags": [
        "表单",
        "验证",
        "实战"
      ]
    },
    {
      "id": 19,
      "title": "如何在 TypeScript 中实现路由系统？",
      "description": "请选择实现路由的类型安全方式。",
      "code": "interface Route<T = {}> {\n  path: string;\n  component: React.ComponentType<T>;\n  exact?: boolean;\n  params?: T;\n}\n\ntype AppRoutes = {\n  '/': {};\n  '/users/:id': { id: string };\n  '/products/:category/:id': { category: string; id: string };\n};\n\nclass TypedRouter<TRoutes extends Record<string, any>> {\n  navigate<K extends keyof TRoutes>(\n    path: K,\n    params: TRoutes[K] extends {} ? TRoutes[K] : never\n  ): void {\n    // 导航逻辑\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用字符串路径，不定义路由类型"
        },
        {
          "id": "B",
          "text": "定义路由接口和参数类型，实现类型安全的导航"
        },
        {
          "id": "C",
          "text": "硬编码所有路由路径"
        },
        {
          "id": "D",
          "text": "不使用路由系统"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现路由系统的最佳实践包括：定义路由接口和参数类型，创建类型安全的导航函数，支持路由守卫和懒加载，提供清晰的路由配置，确保路径和参数的类型安全。",
      "category": "路由",
      "difficulty": "hard",
      "tags": [
        "路由",
        "导航",
        "实战"
      ]
    },
    {
      "id": 20,
      "title": "如何在 TypeScript 中处理权限控制？",
      "description": "请选择实现权限控制的最佳方式。",
      "code": "enum Permission {\n  READ_USER = 'read:user',\n  WRITE_USER = 'write:user',\n  DELETE_USER = 'delete:user',\n  ADMIN = 'admin'\n}\n\ninterface User {\n  id: number;\n  name: string;\n  permissions: Permission[];\n}\n\nclass PermissionService {\n  hasPermission(user: User, permission: Permission): boolean {\n    return user.permissions.includes(permission) || user.permissions.includes(Permission.ADMIN);\n  }\n  \n  requirePermission(permission: Permission) {\n    return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {\n      // 装饰器逻辑\n    };\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "不实现权限控制，所有用户都有相同权限"
        },
        {
          "id": "B",
          "text": "使用枚举定义权限，实现权限检查和装饰器"
        },
        {
          "id": "C",
          "text": "使用字符串比较进行权限检查"
        },
        {
          "id": "D",
          "text": "只在前端进行权限控制"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现权限控制的最佳实践包括：使用枚举定义权限常量，实现权限检查服务，使用装饰器简化权限验证，结合前端和后端权限控制，支持角色继承和权限组合。",
      "category": "权限控制",
      "difficulty": "hard",
      "tags": [
        "权限",
        "安全",
        "实战"
      ]
    },
    {
      "id": 21,
      "title": "如何在 TypeScript 中实现数据分页？",
      "description": "请选择实现数据分页的类型安全方式。",
      "code": "interface PaginationParams {\n  page: number;\n  limit: number;\n  sortBy?: string;\n  sortOrder?: 'asc' | 'desc';\n}\n\ninterface PaginatedResponse<T> {\n  data: T[];\n  pagination: {\n    currentPage: number;\n    totalPages: number;\n    totalItems: number;\n    hasNext: boolean;\n    hasPrev: boolean;\n  };\n}\n\nclass PaginationService<T> {\n  paginate(items: T[], params: PaginationParams): PaginatedResponse<T> {\n    const { page, limit } = params;\n    const startIndex = (page - 1) * limit;\n    const endIndex = startIndex + limit;\n    \n    return {\n      data: items.slice(startIndex, endIndex),\n      pagination: {\n        currentPage: page,\n        totalPages: Math.ceil(items.length / limit),\n        totalItems: items.length,\n        hasNext: endIndex < items.length,\n        hasPrev: page > 1\n      }\n    };\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "返回所有数据，不实现分页"
        },
        {
          "id": "B",
          "text": "定义分页参数和响应接口，实现泛型分页服务"
        },
        {
          "id": "C",
          "text": "使用固定的页面大小，不支持自定义"
        },
        {
          "id": "D",
          "text": "只在前端实现分页逻辑"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现数据分页的最佳实践包括：定义分页参数和响应接口，创建泛型分页服务，支持排序和过滤，提供完整的分页信息，考虑性能优化和缓存策略。",
      "category": "数据分页",
      "difficulty": "medium",
      "tags": [
        "分页",
        "数据处理",
        "实战"
      ]
    },
    {
      "id": 22,
      "title": "如何在 TypeScript 中实现搜索功能？",
      "description": "请选择实现搜索功能的最佳方式。",
      "code": "interface SearchOptions<T> {\n  fields: (keyof T)[];\n  caseSensitive?: boolean;\n  exactMatch?: boolean;\n}\n\nclass SearchService<T extends Record<string, any>> {\n  search(items: T[], query: string, options: SearchOptions<T>): T[] {\n    if (!query.trim()) return items;\n    \n    const searchQuery = options.caseSensitive ? query : query.toLowerCase();\n    \n    return items.filter(item => {\n      return options.fields.some(field => {\n        const fieldValue = String(item[field]);\n        const searchValue = options.caseSensitive ? fieldValue : fieldValue.toLowerCase();\n        \n        return options.exactMatch \n          ? searchValue === searchQuery\n          : searchValue.includes(searchQuery);\n      });\n    });\n  }\n  \n  highlight(text: string, query: string): string {\n    // 高亮搜索结果\n    return text.replace(new RegExp(query, 'gi'), `<mark>$&</mark>`);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用简单的字符串包含检查"
        },
        {
          "id": "B",
          "text": "实现泛型搜索服务，支持多字段和搜索选项"
        },
        {
          "id": "C",
          "text": "只搜索单个字段"
        },
        {
          "id": "D",
          "text": "不实现搜索功能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现搜索功能的最佳实践包括：创建泛型搜索服务，支持多字段搜索，提供搜索选项（大小写敏感、精确匹配等），实现搜索结果高亮，考虑性能优化和防抖处理。",
      "category": "搜索功能",
      "difficulty": "medium",
      "tags": [
        "搜索",
        "过滤",
        "实战"
      ]
    },
    {
      "id": 23,
      "title": "如何在 TypeScript 中处理图片处理？",
      "description": "请选择处理图片的类型安全方式。",
      "code": "interface ImageProcessOptions {\n  width?: number;\n  height?: number;\n  quality?: number;\n  format?: 'jpeg' | 'png' | 'webp';\n}\n\ninterface ProcessedImage {\n  data: Buffer;\n  width: number;\n  height: number;\n  format: string;\n  size: number;\n}\n\nclass ImageProcessor {\n  async resize(input: Buffer, options: ImageProcessOptions): Promise<ProcessedImage> {\n    // 使用 sharp 或类似库\n    const processed = await sharp(input)\n      .resize(options.width, options.height)\n      .jpeg({ quality: options.quality || 80 })\n      .toBuffer({ resolveWithObject: true });\n    \n    return {\n      data: processed.data,\n      width: processed.info.width,\n      height: processed.info.height,\n      format: processed.info.format,\n      size: processed.info.size\n    };\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接处理图片文件，不定义类型"
        },
        {
          "id": "B",
          "text": "定义图片处理选项和结果接口，使用类型安全的处理方法"
        },
        {
          "id": "C",
          "text": "使用 any 类型处理所有图片操作"
        },
        {
          "id": "D",
          "text": "不对图片进行任何处理"
        }
      ],
      "correctAnswer": "B",
      "explanation": "处理图片的最佳实践包括：定义图片处理选项和结果接口，使用类型安全的图片处理库，支持多种格式和处理选项，处理错误和异常情况，考虑性能和内存使用。",
      "category": "图片处理",
      "difficulty": "medium",
      "tags": [
        "图片",
        "处理",
        "实战"
      ]
    },
    {
      "id": 24,
      "title": "如何在 TypeScript 中实现日志系统？",
      "description": "请选择实现日志系统的最佳方式。",
      "code": "enum LogLevel {\n  DEBUG = 0,\n  INFO = 1,\n  WARN = 2,\n  ERROR = 3\n}\n\ninterface LogEntry {\n  timestamp: Date;\n  level: LogLevel;\n  message: string;\n  context?: Record<string, any>;\n  error?: Error;\n}\n\nclass Logger {\n  private minLevel: LogLevel = LogLevel.INFO;\n  \n  setLevel(level: LogLevel): void {\n    this.minLevel = level;\n  }\n  \n  private log(level: LogLevel, message: string, context?: Record<string, any>, error?: Error): void {\n    if (level < this.minLevel) return;\n    \n    const entry: LogEntry = {\n      timestamp: new Date(),\n      level,\n      message,\n      context,\n      error\n    };\n    \n    this.writeLog(entry);\n  }\n  \n  info(message: string, context?: Record<string, any>): void {\n    this.log(LogLevel.INFO, message, context);\n  }\n  \n  error(message: string, error?: Error, context?: Record<string, any>): void {\n    this.log(LogLevel.ERROR, message, context, error);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 console.log 进行简单日志记录"
        },
        {
          "id": "B",
          "text": "实现结构化日志系统，定义日志级别和条目接口"
        },
        {
          "id": "C",
          "text": "不记录任何日志"
        },
        {
          "id": "D",
          "text": "只在开发环境记录日志"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现日志系统的最佳实践包括：定义日志级别枚举，创建结构化的日志条目接口，支持上下文信息和错误对象，实现日志级别过滤，考虑日志输出和存储策略。",
      "category": "日志系统",
      "difficulty": "medium",
      "tags": [
        "日志",
        "监控",
        "实战"
      ]
    },
    {
      "id": 25,
      "title": "如何在 TypeScript 中实现配置管理？",
      "description": "请选择实现配置管理的最佳方式。",
      "code": "interface DatabaseConfig {\n  host: string;\n  port: number;\n  username: string;\n  password: string;\n  database: string;\n}\n\ninterface AppConfig {\n  port: number;\n  environment: 'development' | 'production' | 'test';\n  database: DatabaseConfig;\n  jwt: {\n    secret: string;\n    expiresIn: string;\n  };\n  features: {\n    enableLogging: boolean;\n    enableCache: boolean;\n  };\n}\n\nclass ConfigManager {\n  private config: AppConfig;\n  \n  constructor() {\n    this.config = this.loadConfig();\n    this.validateConfig();\n  }\n  \n  get<K extends keyof AppConfig>(key: K): AppConfig[K] {\n    return this.config[key];\n  }\n  \n  private validateConfig(): void {\n    // 验证配置的完整性和有效性\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用全局变量存储配置"
        },
        {
          "id": "B",
          "text": "定义配置接口，实现类型安全的配置管理器"
        },
        {
          "id": "C",
          "text": "硬编码所有配置值"
        },
        {
          "id": "D",
          "text": "不进行配置管理"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现配置管理的最佳实践包括：定义完整的配置接口，创建类型安全的配置管理器，支持环境变量和配置文件，实现配置验证和默认值，提供配置热重载功能。",
      "category": "配置管理",
      "difficulty": "medium",
      "tags": [
        "配置",
        "管理",
        "实战"
      ]
    },
    {
      "id": 26,
      "title": "如何在 TypeScript 中实现事件系统？",
      "description": "请选择实现事件系统的最佳方式。",
      "code": "interface EventMap {\n  'user:login': { userId: number; timestamp: Date };\n  'user:logout': { userId: number };\n  'data:update': { id: string; data: any };\n}\n\nclass EventEmitter<T extends Record<string, any>> {\n  private listeners: {\n    [K in keyof T]?: Array<(event: T[K]) => void>;\n  } = {};\n  \n  on<K extends keyof T>(event: K, listener: (data: T[K]) => void): void {\n    if (!this.listeners[event]) {\n      this.listeners[event] = [];\n    }\n    this.listeners[event]!.push(listener);\n  }\n  \n  emit<K extends keyof T>(event: K, data: T[K]): void {\n    const eventListeners = this.listeners[event];\n    if (eventListeners) {\n      eventListeners.forEach(listener => listener(data));\n    }\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用字符串事件名，不定义事件类型"
        },
        {
          "id": "B",
          "text": "定义事件映射接口，实现类型安全的事件系统"
        },
        {
          "id": "C",
          "text": "使用 any 类型处理所有事件"
        },
        {
          "id": "D",
          "text": "不实现事件系统"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现事件系统的最佳实践包括：定义事件映射接口来描述事件名和数据类型，创建类型安全的事件发射器，支持事件监听和取消监听，提供错误处理和异步事件支持。",
      "category": "事件系统",
      "difficulty": "hard",
      "tags": [
        "事件",
        "观察者模式",
        "实战"
      ]
    },
    {
      "id": 27,
      "title": "如何在 TypeScript 中实现数据验证？",
      "description": "请选择实现数据验证的类型安全方式。",
      "code": "interface ValidationSchema<T> {\n  [K in keyof T]: {\n    required?: boolean;\n    type?: 'string' | 'number' | 'boolean' | 'array' | 'object';\n    min?: number;\n    max?: number;\n    pattern?: RegExp;\n    custom?: (value: T[K]) => boolean;\n  };\n}\n\nclass DataValidator<T extends Record<string, any>> {\n  constructor(private schema: ValidationSchema<T>) {}\n  \n  validate(data: Partial<T>): { valid: boolean; errors: string[] } {\n    const errors: string[] = [];\n    \n    for (const key in this.schema) {\n      const rule = this.schema[key];\n      const value = data[key];\n      \n      if (rule.required && (value === undefined || value === null)) {\n        errors.push(`${key} is required`);\n        continue;\n      }\n      \n      if (value !== undefined && rule.type && typeof value !== rule.type) {\n        errors.push(`${key} must be of type ${rule.type}`);\n      }\n    }\n    \n    return { valid: errors.length === 0, errors };\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "不进行数据验证，直接使用数据"
        },
        {
          "id": "B",
          "text": "定义验证模式接口，实现泛型数据验证器"
        },
        {
          "id": "C",
          "text": "使用简单的类型检查"
        },
        {
          "id": "D",
          "text": "只在运行时进行验证"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现数据验证的最佳实践包括：定义验证模式接口，创建泛型数据验证器，支持多种验证规则，提供清晰的错误信息，结合编译时类型检查和运行时验证。",
      "category": "数据验证",
      "difficulty": "medium",
      "tags": [
        "验证",
        "数据处理",
        "实战"
      ]
    },
    {
      "id": 28,
      "title": "如何在 TypeScript 中实现任务队列？",
      "description": "请选择实现任务队列的最佳方式。",
      "code": "interface Task<T = any> {\n  id: string;\n  execute: () => Promise<T>;\n  priority?: number;\n  retries?: number;\n  timeout?: number;\n}\n\nclass TaskQueue<T = any> {\n  private queue: Task<T>[] = [];\n  private running = false;\n  private concurrency = 1;\n  \n  constructor(concurrency = 1) {\n    this.concurrency = concurrency;\n  }\n  \n  add(task: Task<T>): Promise<T> {\n    return new Promise((resolve, reject) => {\n      const wrappedTask = {\n        ...task,\n        resolve,\n        reject\n      };\n      \n      this.queue.push(wrappedTask);\n      this.queue.sort((a, b) => (b.priority || 0) - (a.priority || 0));\n      \n      if (!this.running) {\n        this.process();\n      }\n    });\n  }\n  \n  private async process(): Promise<void> {\n    this.running = true;\n    \n    while (this.queue.length > 0) {\n      const task = this.queue.shift()!;\n      try {\n        const result = await task.execute();\n        task.resolve(result);\n      } catch (error) {\n        task.reject(error);\n      }\n    }\n    \n    this.running = false;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接执行所有任务，不使用队列"
        },
        {
          "id": "B",
          "text": "实现带优先级和并发控制的任务队列"
        },
        {
          "id": "C",
          "text": "使用简单的数组存储任务"
        },
        {
          "id": "D",
          "text": "不处理异步任务"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现任务队列的最佳实践包括：定义任务接口，支持优先级排序，实现并发控制，提供重试机制，处理超时和错误，支持任务状态监控。",
      "category": "任务队列",
      "difficulty": "hard",
      "tags": [
        "队列",
        "异步",
        "实战"
      ]
    },
    {
      "id": 29,
      "title": "如何在 TypeScript 中实现数据持久化？",
      "description": "请选择实现数据持久化的最佳方式。",
      "code": "interface StorageAdapter<T> {\n  get(key: string): Promise<T | null>;\n  set(key: string, value: T): Promise<void>;\n  delete(key: string): Promise<void>;\n  clear(): Promise<void>;\n}\n\nclass LocalStorageAdapter<T> implements StorageAdapter<T> {\n  async get(key: string): Promise<T | null> {\n    const item = localStorage.getItem(key);\n    return item ? JSON.parse(item) : null;\n  }\n  \n  async set(key: string, value: T): Promise<void> {\n    localStorage.setItem(key, JSON.stringify(value));\n  }\n  \n  async delete(key: string): Promise<void> {\n    localStorage.removeItem(key);\n  }\n  \n  async clear(): Promise<void> {\n    localStorage.clear();\n  }\n}\n\nclass DataStore<T> {\n  constructor(private adapter: StorageAdapter<T>) {}\n  \n  async save(key: string, data: T): Promise<void> {\n    await this.adapter.set(key, data);\n  }\n  \n  async load(key: string): Promise<T | null> {\n    return await this.adapter.get(key);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接使用 localStorage，不进行抽象"
        },
        {
          "id": "B",
          "text": "定义存储适配器接口，实现可插拔的数据持久化"
        },
        {
          "id": "C",
          "text": "使用全局变量存储数据"
        },
        {
          "id": "D",
          "text": "不进行数据持久化"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现数据持久化的最佳实践包括：定义存储适配器接口，支持多种存储后端，实现数据序列化和反序列化，提供错误处理和数据验证，支持数据迁移和版本控制。",
      "category": "数据持久化",
      "difficulty": "medium",
      "tags": [
        "存储",
        "持久化",
        "实战"
      ]
    },
    {
      "id": 30,
      "title": "如何在 TypeScript 中实现响应式编程？",
      "description": "请选择实现响应式编程的最佳方式。",
      "code": "class Observable<T> {\n  private observers: Array<(value: T) => void> = [];\n  \n  subscribe(observer: (value: T) => void): () => void {\n    this.observers.push(observer);\n    \n    // 返回取消订阅函数\n    return () => {\n      const index = this.observers.indexOf(observer);\n      if (index > -1) {\n        this.observers.splice(index, 1);\n      }\n    };\n  }\n  \n  next(value: T): void {\n    this.observers.forEach(observer => observer(value));\n  }\n  \n  map<U>(fn: (value: T) => U): Observable<U> {\n    const mapped = new Observable<U>();\n    \n    this.subscribe(value => {\n      mapped.next(fn(value));\n    });\n    \n    return mapped;\n  }\n  \n  filter(predicate: (value: T) => boolean): Observable<T> {\n    const filtered = new Observable<T>();\n    \n    this.subscribe(value => {\n      if (predicate(value)) {\n        filtered.next(value);\n      }\n    });\n    \n    return filtered;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用回调函数处理异步数据"
        },
        {
          "id": "B",
          "text": "实现 Observable 模式，支持链式操作和数据流转换"
        },
        {
          "id": "C",
          "text": "使用 Promise 处理所有异步操作"
        },
        {
          "id": "D",
          "text": "不使用响应式编程"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现响应式编程的最佳实践包括：实现 Observable 模式，支持订阅和取消订阅，提供数据流转换操作（map、filter、reduce等），处理错误和完成状态，支持背压和资源管理。",
      "category": "响应式编程",
      "difficulty": "hard",
      "tags": [
        "响应式",
        "Observable",
        "实战"
      ]
    },
    {
      "id": 31,
      "title": "如何在 TypeScript 中实现状态机？",
      "description": "请选择实现状态机的最佳方式。",
      "code": "type State = 'idle' | 'loading' | 'success' | 'error';\ntype Event = 'FETCH' | 'SUCCESS' | 'ERROR' | 'RESET';\n\ninterface StateTransition<S, E> {\n  from: S;\n  event: E;\n  to: S;\n  guard?: () => boolean;\n  action?: () => void;\n}\n\nclass StateMachine<S extends string, E extends string> {\n  private currentState: S;\n  private transitions: StateTransition<S, E>[] = [];\n  \n  constructor(initialState: S) {\n    this.currentState = initialState;\n  }\n  \n  addTransition(transition: StateTransition<S, E>): void {\n    this.transitions.push(transition);\n  }\n  \n  send(event: E): boolean {\n    const transition = this.transitions.find(t => \n      t.from === this.currentState && \n      t.event === event &&\n      (!t.guard || t.guard())\n    );\n    \n    if (transition) {\n      this.currentState = transition.to;\n      if (transition.action) {\n        transition.action();\n      }\n      return true;\n    }\n    \n    return false;\n  }\n  \n  getState(): S {\n    return this.currentState;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用简单的 if-else 语句处理状态"
        },
        {
          "id": "B",
          "text": "实现类型安全的状态机，支持状态转换和守卫条件"
        },
        {
          "id": "C",
          "text": "使用字符串变量存储状态"
        },
        {
          "id": "D",
          "text": "不使用状态管理"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现状态机的最佳实践包括：定义状态和事件类型，创建状态转换表，支持守卫条件和动作执行，提供状态查询和历史记录，确保状态转换的类型安全。",
      "category": "状态机",
      "difficulty": "hard",
      "tags": [
        "状态机",
        "状态管理",
        "实战"
      ]
    },
    {
      "id": 32,
      "title": "如何在 TypeScript 中实现插件系统？",
      "description": "请选择实现插件系统的最佳方式。",
      "code": "interface Plugin<T = any> {\n  name: string;\n  version: string;\n  install(app: T): void;\n  uninstall?(app: T): void;\n  dependencies?: string[];\n}\n\nclass PluginManager<T> {\n  private plugins = new Map<string, Plugin<T>>();\n  private installedPlugins = new Set<string>();\n  \n  register(plugin: Plugin<T>): void {\n    if (this.plugins.has(plugin.name)) {\n      throw new Error(`Plugin ${plugin.name} is already registered`);\n    }\n    \n    this.plugins.set(plugin.name, plugin);\n  }\n  \n  install(pluginName: string, app: T): void {\n    const plugin = this.plugins.get(pluginName);\n    if (!plugin) {\n      throw new Error(`Plugin ${pluginName} not found`);\n    }\n    \n    if (this.installedPlugins.has(pluginName)) {\n      return; // Already installed\n    }\n    \n    // Install dependencies first\n    if (plugin.dependencies) {\n      for (const dep of plugin.dependencies) {\n        this.install(dep, app);\n      }\n    }\n    \n    plugin.install(app);\n    this.installedPlugins.add(pluginName);\n  }\n  \n  uninstall(pluginName: string, app: T): void {\n    const plugin = this.plugins.get(pluginName);\n    if (plugin && plugin.uninstall) {\n      plugin.uninstall(app);\n    }\n    this.installedPlugins.delete(pluginName);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接修改核心代码添加功能"
        },
        {
          "id": "B",
          "text": "实现插件接口，支持动态加载和依赖管理"
        },
        {
          "id": "C",
          "text": "使用全局函数扩展功能"
        },
        {
          "id": "D",
          "text": "不支持插件扩展"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现插件系统的最佳实践包括：定义插件接口，支持插件注册和卸载，实现依赖管理，提供生命周期钩子，支持插件配置和版本管理，确保插件间的隔离性。",
      "category": "插件系统",
      "difficulty": "hard",
      "tags": [
        "插件",
        "架构",
        "实战"
      ]
    },
    {
      "id": 33,
      "title": "如何在 TypeScript 中实现命令模式？",
      "description": "请选择实现命令模式的最佳方式。",
      "code": "interface Command {\n  execute(): void;\n  undo(): void;\n  canUndo(): boolean;\n}\n\nclass TextEditor {\n  private content = '';\n  \n  insertText(text: string, position: number): void {\n    this.content = this.content.slice(0, position) + text + this.content.slice(position);\n  }\n  \n  deleteText(start: number, length: number): string {\n    const deleted = this.content.slice(start, start + length);\n    this.content = this.content.slice(0, start) + this.content.slice(start + length);\n    return deleted;\n  }\n  \n  getContent(): string {\n    return this.content;\n  }\n}\n\nclass InsertTextCommand implements Command {\n  private deletedText = '';\n  \n  constructor(\n    private editor: TextEditor,\n    private text: string,\n    private position: number\n  ) {}\n  \n  execute(): void {\n    this.editor.insertText(this.text, this.position);\n  }\n  \n  undo(): void {\n    this.editor.deleteText(this.position, this.text.length);\n  }\n  \n  canUndo(): boolean {\n    return true;\n  }\n}\n\nclass CommandManager {\n  private history: Command[] = [];\n  private currentIndex = -1;\n  \n  execute(command: Command): void {\n    command.execute();\n    this.history = this.history.slice(0, this.currentIndex + 1);\n    this.history.push(command);\n    this.currentIndex++;\n  }\n  \n  undo(): boolean {\n    if (this.currentIndex >= 0) {\n      const command = this.history[this.currentIndex];\n      if (command.canUndo()) {\n        command.undo();\n        this.currentIndex--;\n        return true;\n      }\n    }\n    return false;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "直接调用方法执行操作"
        },
        {
          "id": "B",
          "text": "实现命令接口，支持执行、撤销和重做操作"
        },
        {
          "id": "C",
          "text": "使用回调函数处理操作"
        },
        {
          "id": "D",
          "text": "不支持操作历史"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现命令模式的最佳实践包括：定义命令接口，封装操作为命令对象，支持撤销和重做功能，实现命令历史管理，支持宏命令和命令队列，提供命令的序列化和持久化。",
      "category": "命令模式",
      "difficulty": "medium",
      "tags": [
        "命令模式",
        "设计模式",
        "实战"
      ]
    },
    {
      "id": 34,
      "title": "如何在 TypeScript 中实现依赖注入？",
      "description": "请选择实现依赖注入的最佳方式。",
      "code": "interface ServiceConstructor<T = any> {\n  new (...args: any[]): T;\n}\n\nclass DIContainer {\n  private services = new Map<string | ServiceConstructor, any>();\n  private singletons = new Map<string | ServiceConstructor, any>();\n  \n  register<T>(token: string | ServiceConstructor<T>, implementation: ServiceConstructor<T>, singleton = false): void {\n    this.services.set(token, { implementation, singleton });\n  }\n  \n  resolve<T>(token: string | ServiceConstructor<T>): T {\n    const service = this.services.get(token);\n    \n    if (!service) {\n      if (typeof token === 'function') {\n        return new token();\n      }\n      throw new Error(`Service ${String(token)} not found`);\n    }\n    \n    if (service.singleton) {\n      if (!this.singletons.has(token)) {\n        this.singletons.set(token, new service.implementation());\n      }\n      return this.singletons.get(token);\n    }\n    \n    return new service.implementation();\n  }\n}\n\n// 装饰器支持\nfunction Injectable<T extends ServiceConstructor>(constructor: T): T {\n  return constructor;\n}\n\nfunction Inject(token: string) {\n  return function (target: any, propertyKey: string | symbol | undefined, parameterIndex: number) {\n    // 存储注入元数据\n  };\n}",
      "options": [
        {
          "id": "A",
          "text": "手动创建所有依赖对象"
        },
        {
          "id": "B",
          "text": "实现 DI 容器，支持服务注册、解析和生命周期管理"
        },
        {
          "id": "C",
          "text": "使用全局变量共享依赖"
        },
        {
          "id": "D",
          "text": "不使用依赖注入"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现依赖注入的最佳实践包括：创建 DI 容器，支持服务注册和解析，实现单例和瞬态生命周期，提供装饰器支持，支持循环依赖检测，实现作用域管理。",
      "category": "依赖注入",
      "difficulty": "hard",
      "tags": [
        "依赖注入",
        "IoC",
        "实战"
      ]
    },
    {
      "id": 35,
      "title": "如何在 TypeScript 中实现微前端架构？",
      "description": "请选择实现微前端架构的最佳方式。",
      "code": "interface MicroApp {\n  name: string;\n  entry: string;\n  container: string;\n  activeRule: string | ((location: Location) => boolean);\n  props?: Record<string, any>;\n}\n\nclass MicroFrontendManager {\n  private apps: MicroApp[] = [];\n  private loadedApps = new Map<string, any>();\n  \n  registerApp(app: MicroApp): void {\n    this.apps.push(app);\n  }\n  \n  async loadApp(appName: string): Promise<void> {\n    const app = this.apps.find(a => a.name === appName);\n    if (!app) {\n      throw new Error(`App ${appName} not found`);\n    }\n    \n    if (this.loadedApps.has(appName)) {\n      return;\n    }\n    \n    // 动态加载应用\n    const appModule = await this.importApp(app.entry);\n    \n    // 沙箱隔离\n    const sandbox = this.createSandbox(app);\n    \n    // 生命周期管理\n    const lifecycle = {\n      mount: () => appModule.mount(app.container, app.props),\n      unmount: () => appModule.unmount(),\n      update: (props: any) => appModule.update(props)\n    };\n    \n    this.loadedApps.set(appName, { ...lifecycle, sandbox });\n  }\n  \n  private async importApp(entry: string): Promise<any> {\n    // 动态导入应用模块\n    return import(entry);\n  }\n  \n  private createSandbox(app: MicroApp): any {\n    // 创建 JavaScript 沙箱环境\n    return {\n      window: new Proxy(window, {\n        get: (target, prop) => {\n          // 沙箱逻辑\n          return target[prop as keyof Window];\n        }\n      })\n    };\n  }\n  \n  async mountApp(appName: string): Promise<void> {\n    const app = this.loadedApps.get(appName);\n    if (app) {\n      await app.mount();\n    }\n  }\n  \n  async unmountApp(appName: string): Promise<void> {\n    const app = this.loadedApps.get(appName);\n    if (app) {\n      await app.unmount();\n    }\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "将所有功能放在单一应用中"
        },
        {
          "id": "B",
          "text": "实现微前端管理器，支持应用注册、动态加载和沙箱隔离"
        },
        {
          "id": "C",
          "text": "使用 iframe 嵌入不同应用"
        },
        {
          "id": "D",
          "text": "不使用微前端架构"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现微前端架构的最佳实践包括：应用注册和发现机制，动态加载和卸载，JavaScript 沙箱隔离，样式隔离，应用间通信，路由管理，生命周期管理，资源共享和优化。",
      "category": "微前端",
      "difficulty": "hard",
      "tags": [
        "微前端",
        "架构",
        "实战"
      ]
    },
    {
      "id": 36,
      "title": "如何在 TypeScript 中实现代码分割和懒加载？",
      "description": "请选择实现代码分割和懒加载的最佳方式。",
      "code": "// 动态导入和懒加载\nclass LazyLoader {\n  private cache = new Map<string, Promise<any>>();\n  \n  async loadModule<T = any>(modulePath: string): Promise<T> {\n    if (this.cache.has(modulePath)) {\n      return this.cache.get(modulePath)!;\n    }\n    \n    const modulePromise = import(modulePath);\n    this.cache.set(modulePath, modulePromise);\n    \n    try {\n      const module = await modulePromise;\n      return module.default || module;\n    } catch (error) {\n      this.cache.delete(modulePath);\n      throw error;\n    }\n  }\n  \n  preload(modulePaths: string[]): void {\n    modulePaths.forEach(path => {\n      if (!this.cache.has(path)) {\n        this.loadModule(path);\n      }\n    });\n  }\n}\n\n// React 组件懒加载示例\ninterface LazyComponentProps {\n  fallback?: React.ComponentType;\n  loader: () => Promise<{ default: React.ComponentType<any> }>;\n}\n\nfunction createLazyComponent({ loader, fallback: Fallback }: LazyComponentProps) {\n  return React.lazy(loader);\n}\n\n// 路由懒加载\ninterface RouteConfig {\n  path: string;\n  component: () => Promise<{ default: React.ComponentType<any> }>;\n  preload?: boolean;\n}\n\nclass RouteManager {\n  private routes: RouteConfig[] = [];\n  private loader = new LazyLoader();\n  \n  addRoute(route: RouteConfig): void {\n    this.routes.push(route);\n    \n    if (route.preload) {\n      // 预加载关键路由\n      route.component();\n    }\n  }\n  \n  async loadRoute(path: string): Promise<React.ComponentType<any> | null> {\n    const route = this.routes.find(r => r.path === path);\n    if (!route) return null;\n    \n    const module = await route.component();\n    return module.default;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "将所有代码打包到一个文件中"
        },
        {
          "id": "B",
          "text": "实现懒加载器，支持动态导入、缓存和预加载"
        },
        {
          "id": "C",
          "text": "使用同步导入加载所有模块"
        },
        {
          "id": "D",
          "text": "不进行代码分割"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现代码分割和懒加载的最佳实践包括：使用动态导入，实现模块缓存，支持预加载策略，处理加载错误，提供加载状态反馈，优化打包配置。",
      "category": "代码分割",
      "difficulty": "medium",
      "tags": [
        "懒加载",
        "性能优化",
        "实战"
      ]
    },
    {
      "id": 37,
      "title": "如何在 TypeScript 中实现国际化（i18n）？",
      "description": "请选择实现国际化的最佳方式。",
      "code": "interface TranslationResource {\n  [key: string]: string | TranslationResource;\n}\n\ninterface I18nConfig {\n  defaultLocale: string;\n  fallbackLocale: string;\n  resources: Record<string, TranslationResource>;\n}\n\nclass I18n {\n  private currentLocale: string;\n  private config: I18nConfig;\n  private interpolationRegex = /{{(.*?)}}/g;\n  \n  constructor(config: I18nConfig) {\n    this.config = config;\n    this.currentLocale = config.defaultLocale;\n  }\n  \n  setLocale(locale: string): void {\n    if (this.config.resources[locale]) {\n      this.currentLocale = locale;\n    }\n  }\n  \n  t(key: string, params?: Record<string, any>): string {\n    const translation = this.getTranslation(key, this.currentLocale) ||\n                       this.getTranslation(key, this.config.fallbackLocale) ||\n                       key;\n    \n    if (params) {\n      return this.interpolate(translation, params);\n    }\n    \n    return translation;\n  }\n  \n  private getTranslation(key: string, locale: string): string | null {\n    const resource = this.config.resources[locale];\n    if (!resource) return null;\n    \n    const keys = key.split('.');\n    let current: any = resource;\n    \n    for (const k of keys) {\n      if (current && typeof current === 'object' && k in current) {\n        current = current[k];\n      } else {\n        return null;\n      }\n    }\n    \n    return typeof current === 'string' ? current : null;\n  }\n  \n  private interpolate(template: string, params: Record<string, any>): string {\n    return template.replace(this.interpolationRegex, (match, key) => {\n      const trimmedKey = key.trim();\n      return params[trimmedKey]?.toString() || match;\n    });\n  }\n  \n  async loadLocale(locale: string, resource: TranslationResource): Promise<void> {\n    this.config.resources[locale] = resource;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "硬编码所有语言文本"
        },
        {
          "id": "B",
          "text": "实现 i18n 系统，支持多语言资源管理和参数插值"
        },
        {
          "id": "C",
          "text": "使用简单的字符串替换"
        },
        {
          "id": "D",
          "text": "不支持多语言"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现国际化的最佳实践包括：定义翻译资源结构，支持嵌套键值，实现参数插值，提供回退机制，支持动态语言切换，实现复数形式处理，支持日期和数字格式化。",
      "category": "国际化",
      "difficulty": "medium",
      "tags": [
        "i18n",
        "多语言",
        "实战"
      ]
    },
    {
      "id": 38,
      "title": "如何在 TypeScript 中实现虚拟滚动？",
      "description": "请选择实现虚拟滚动的最佳方式。",
      "code": "interface VirtualScrollItem {\n  id: string | number;\n  height?: number;\n  data: any;\n}\n\ninterface VirtualScrollConfig {\n  itemHeight: number;\n  containerHeight: number;\n  overscan?: number;\n  estimatedItemHeight?: number;\n}\n\nclass VirtualScroller<T extends VirtualScrollItem> {\n  private items: T[] = [];\n  private config: VirtualScrollConfig;\n  private scrollTop = 0;\n  private itemHeights = new Map<string | number, number>();\n  \n  constructor(config: VirtualScrollConfig) {\n    this.config = config;\n  }\n  \n  setItems(items: T[]): void {\n    this.items = items;\n  }\n  \n  setScrollTop(scrollTop: number): void {\n    this.scrollTop = scrollTop;\n  }\n  \n  getVisibleRange(): { start: number; end: number; offsetY: number } {\n    const { itemHeight, containerHeight, overscan = 5 } = this.config;\n    \n    const start = Math.max(0, Math.floor(this.scrollTop / itemHeight) - overscan);\n    const visibleCount = Math.ceil(containerHeight / itemHeight);\n    const end = Math.min(this.items.length - 1, start + visibleCount + overscan * 2);\n    \n    const offsetY = start * itemHeight;\n    \n    return { start, end, offsetY };\n  }\n  \n  getVisibleItems(): { items: T[]; offsetY: number; totalHeight: number } {\n    const { start, end, offsetY } = this.getVisibleRange();\n    const items = this.items.slice(start, end + 1);\n    const totalHeight = this.getTotalHeight();\n    \n    return { items, offsetY, totalHeight };\n  }\n  \n  private getTotalHeight(): number {\n    if (this.itemHeights.size === this.items.length) {\n      // 所有项目高度已知\n      return Array.from(this.itemHeights.values()).reduce((sum, height) => sum + height, 0);\n    }\n    \n    // 使用估算高度\n    return this.items.length * this.config.itemHeight;\n  }\n  \n  updateItemHeight(id: string | number, height: number): void {\n    this.itemHeights.set(id, height);\n  }\n  \n  scrollToIndex(index: number): number {\n    const targetScrollTop = index * this.config.itemHeight;\n    return Math.max(0, Math.min(targetScrollTop, this.getTotalHeight() - this.config.containerHeight));\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "渲染所有列表项，不进行优化"
        },
        {
          "id": "B",
          "text": "实现虚拟滚动，只渲染可见区域的项目"
        },
        {
          "id": "C",
          "text": "使用分页显示大量数据"
        },
        {
          "id": "D",
          "text": "限制列表项数量"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现虚拟滚动的最佳实践包括：计算可见区域范围，只渲染可见项目，支持动态高度，实现缓冲区，提供滚动到指定位置功能，优化滚动性能。",
      "category": "虚拟滚动",
      "difficulty": "hard",
      "tags": [
        "虚拟滚动",
        "性能优化",
        "实战"
      ]
    },
    {
      "id": 39,
      "title": "如何在 TypeScript 中实现拖拽功能？",
      "description": "请选择实现拖拽功能的最佳方式。",
      "code": "interface DragItem {\n  id: string;\n  type: string;\n  data: any;\n}\n\ninterface DropZone {\n  id: string;\n  accepts: string[];\n  onDrop: (item: DragItem, position: { x: number; y: number }) => void;\n}\n\ninterface DragState {\n  isDragging: boolean;\n  dragItem: DragItem | null;\n  dragOffset: { x: number; y: number };\n  dropZones: DropZone[];\n}\n\nclass DragDropManager {\n  private state: DragState = {\n    isDragging: false,\n    dragItem: null,\n    dragOffset: { x: 0, y: 0 },\n    dropZones: []\n  };\n  \n  private listeners = new Set<(state: DragState) => void>();\n  \n  registerDropZone(dropZone: DropZone): () => void {\n    this.state.dropZones.push(dropZone);\n    \n    return () => {\n      const index = this.state.dropZones.findIndex(dz => dz.id === dropZone.id);\n      if (index > -1) {\n        this.state.dropZones.splice(index, 1);\n      }\n    };\n  }\n  \n  startDrag(item: DragItem, offset: { x: number; y: number }): void {\n    this.state = {\n      ...this.state,\n      isDragging: true,\n      dragItem: item,\n      dragOffset: offset\n    };\n    \n    this.notifyListeners();\n  }\n  \n  updateDrag(position: { x: number; y: number }): void {\n    if (!this.state.isDragging) return;\n    \n    // 更新拖拽位置逻辑\n    this.notifyListeners();\n  }\n  \n  endDrag(position: { x: number; y: number }): void {\n    if (!this.state.isDragging || !this.state.dragItem) return;\n    \n    // 查找有效的放置区域\n    const validDropZone = this.findValidDropZone(position, this.state.dragItem);\n    \n    if (validDropZone) {\n      validDropZone.onDrop(this.state.dragItem, position);\n    }\n    \n    this.state = {\n      ...this.state,\n      isDragging: false,\n      dragItem: null,\n      dragOffset: { x: 0, y: 0 }\n    };\n    \n    this.notifyListeners();\n  }\n  \n  private findValidDropZone(position: { x: number; y: number }, item: DragItem): DropZone | null {\n    return this.state.dropZones.find(zone => \n      zone.accepts.includes(item.type) &&\n      this.isPositionInZone(position, zone)\n    ) || null;\n  }\n  \n  private isPositionInZone(position: { x: number; y: number }, zone: DropZone): boolean {\n    // 实现位置检测逻辑\n    return true;\n  }\n  \n  subscribe(listener: (state: DragState) => void): () => void {\n    this.listeners.add(listener);\n    \n    return () => {\n      this.listeners.delete(listener);\n    };\n  }\n  \n  private notifyListeners(): void {\n    this.listeners.forEach(listener => listener(this.state));\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用原生 HTML5 拖拽 API"
        },
        {
          "id": "B",
          "text": "实现拖拽管理器，支持自定义拖拽逻辑和放置区域"
        },
        {
          "id": "C",
          "text": "使用第三方拖拽库"
        },
        {
          "id": "D",
          "text": "不实现拖拽功能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现拖拽功能的最佳实践包括：定义拖拽项和放置区域接口，实现拖拽状态管理，支持拖拽预览，处理拖拽事件，实现碰撞检测，提供拖拽约束和吸附功能。",
      "category": "拖拽功能",
      "difficulty": "medium",
      "tags": [
        "拖拽",
        "交互",
        "实战"
      ]
    },
    {
      "id": 40,
      "title": "如何在 TypeScript 中实现表单验证？",
      "description": "请选择实现表单验证的最佳方式。",
      "code": "interface ValidationRule<T = any> {\n  validate: (value: T) => boolean | Promise<boolean>;\n  message: string;\n  trigger?: 'change' | 'blur' | 'submit';\n}\n\ninterface FieldConfig<T = any> {\n  name: string;\n  rules: ValidationRule<T>[];\n  defaultValue?: T;\n}\n\ninterface ValidationResult {\n  valid: boolean;\n  errors: Record<string, string[]>;\n}\n\nclass FormValidator<T extends Record<string, any>> {\n  private fields: Map<keyof T, FieldConfig> = new Map();\n  private values: Partial<T> = {};\n  private errors: Record<string, string[]> = {};\n  \n  addField<K extends keyof T>(field: FieldConfig<T[K]>): void {\n    this.fields.set(field.name as K, field);\n    if (field.defaultValue !== undefined) {\n      this.values[field.name as K] = field.defaultValue;\n    }\n  }\n  \n  setValue<K extends keyof T>(name: K, value: T[K]): void {\n    this.values[name] = value;\n  }\n  \n  getValue<K extends keyof T>(name: K): T[K] | undefined {\n    return this.values[name];\n  }\n  \n  async validateField<K extends keyof T>(name: K, trigger: 'change' | 'blur' | 'submit' = 'change'): Promise<string[]> {\n    const field = this.fields.get(name);\n    if (!field) return [];\n    \n    const value = this.values[name];\n    const fieldErrors: string[] = [];\n    \n    for (const rule of field.rules) {\n      if (rule.trigger && rule.trigger !== trigger) continue;\n      \n      try {\n        const isValid = await rule.validate(value);\n        if (!isValid) {\n          fieldErrors.push(rule.message);\n        }\n      } catch (error) {\n        fieldErrors.push(rule.message);\n      }\n    }\n    \n    this.errors[name as string] = fieldErrors;\n    return fieldErrors;\n  }\n  \n  async validateAll(): Promise<ValidationResult> {\n    const validationPromises = Array.from(this.fields.keys()).map(name => \n      this.validateField(name, 'submit')\n    );\n    \n    await Promise.all(validationPromises);\n    \n    const hasErrors = Object.values(this.errors).some(errors => errors.length > 0);\n    \n    return {\n      valid: !hasErrors,\n      errors: { ...this.errors }\n    };\n  }\n  \n  getErrors(): Record<string, string[]> {\n    return { ...this.errors };\n  }\n  \n  clearErrors(fieldName?: keyof T): void {\n    if (fieldName) {\n      delete this.errors[fieldName as string];\n    } else {\n      this.errors = {};\n    }\n  }\n  \n  reset(): void {\n    this.values = {};\n    this.errors = {};\n    \n    // 恢复默认值\n    this.fields.forEach(field => {\n      if (field.defaultValue !== undefined) {\n        this.values[field.name as keyof T] = field.defaultValue;\n      }\n    });\n  }\n}\n\n// 常用验证规则\nexport const ValidationRules = {\n  required: (message = '此字段为必填项'): ValidationRule => ({\n    validate: (value) => value != null && value !== '',\n    message\n  }),\n  \n  minLength: (min: number, message?: string): ValidationRule<string> => ({\n    validate: (value) => !value || value.length >= min,\n    message: message || `最少需要 ${min} 个字符`\n  }),\n  \n  email: (message = '请输入有效的邮箱地址'): ValidationRule<string> => ({\n    validate: (value) => !value || /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value),\n    message\n  })\n};",
      "options": [
        {
          "id": "A",
          "text": "不进行表单验证"
        },
        {
          "id": "B",
          "text": "实现表单验证器，支持多种验证规则和触发时机"
        },
        {
          "id": "C",
          "text": "只在提交时进行简单检查"
        },
        {
          "id": "D",
          "text": "使用浏览器原生验证"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现表单验证的最佳实践包括：定义验证规则接口，支持同步和异步验证，实现字段级和表单级验证，提供多种触发时机，支持自定义错误消息，实现验证结果管理。",
      "category": "表单验证",
      "difficulty": "medium",
      "tags": [
        "表单",
        "验证",
        "实战"
      ]
    },
    {
      "id": 41,
      "title": "如何在 TypeScript 中实现图片懒加载？",
      "description": "请选择实现图片懒加载的最佳方式。",
      "code": "interface LazyImageOptions {\n  root?: Element | null;\n  rootMargin?: string;\n  threshold?: number;\n  placeholder?: string;\n  errorImage?: string;\n}\n\nclass LazyImageLoader {\n  private observer: IntersectionObserver;\n  private options: LazyImageOptions;\n  private loadedImages = new Set<HTMLImageElement>();\n  \n  constructor(options: LazyImageOptions = {}) {\n    this.options = {\n      root: null,\n      rootMargin: '50px',\n      threshold: 0.1,\n      ...options\n    };\n    \n    this.observer = new IntersectionObserver(\n      this.handleIntersection.bind(this),\n      {\n        root: this.options.root,\n        rootMargin: this.options.rootMargin,\n        threshold: this.options.threshold\n      }\n    );\n  }\n  \n  observe(img: HTMLImageElement): void {\n    if (this.loadedImages.has(img)) return;\n    \n    // 设置占位符\n    if (this.options.placeholder && !img.src) {\n      img.src = this.options.placeholder;\n    }\n    \n    // 存储原始图片地址\n    const dataSrc = img.dataset.src;\n    if (!dataSrc) return;\n    \n    this.observer.observe(img);\n  }\n  \n  private handleIntersection(entries: IntersectionObserverEntry[]): void {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        const img = entry.target as HTMLImageElement;\n        this.loadImage(img);\n        this.observer.unobserve(img);\n      }\n    });\n  }\n  \n  private async loadImage(img: HTMLImageElement): Promise<void> {\n    const dataSrc = img.dataset.src;\n    if (!dataSrc || this.loadedImages.has(img)) return;\n    \n    try {\n      // 预加载图片\n      await this.preloadImage(dataSrc);\n      \n      // 设置图片源\n      img.src = dataSrc;\n      img.classList.add('loaded');\n      \n      this.loadedImages.add(img);\n    } catch (error) {\n      // 加载失败，使用错误图片\n      if (this.options.errorImage) {\n        img.src = this.options.errorImage;\n      }\n      img.classList.add('error');\n    }\n  }\n  \n  private preloadImage(src: string): Promise<void> {\n    return new Promise((resolve, reject) => {\n      const img = new Image();\n      img.onload = () => resolve();\n      img.onerror = reject;\n      img.src = src;\n    });\n  }\n  \n  disconnect(): void {\n    this.observer.disconnect();\n    this.loadedImages.clear();\n  }\n  \n  // 批量处理页面中的懒加载图片\n  static initializePage(selector = 'img[data-src]', options?: LazyImageOptions): LazyImageLoader {\n    const loader = new LazyImageLoader(options);\n    const images = document.querySelectorAll<HTMLImageElement>(selector);\n    \n    images.forEach(img => loader.observe(img));\n    \n    return loader;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "一次性加载所有图片"
        },
        {
          "id": "B",
          "text": "使用 Intersection Observer 实现图片懒加载"
        },
        {
          "id": "C",
          "text": "监听滚动事件判断图片位置"
        },
        {
          "id": "D",
          "text": "不进行图片优化"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现图片懒加载的最佳实践包括：使用 Intersection Observer API，设置合适的阈值和边距，提供占位符和错误图片，实现图片预加载，支持批量初始化，优化滚动性能。",
      "category": "图片懒加载",
      "difficulty": "medium",
      "tags": [
        "懒加载",
        "性能优化",
        "实战"
      ]
    },
    {
      "id": 42,
      "title": "如何在 TypeScript 中实现音频播放器？",
      "description": "请选择实现音频播放器的最佳方式。",
      "code": "interface AudioTrack {\n  id: string;\n  title: string;\n  artist: string;\n  src: string;\n  duration?: number;\n  cover?: string;\n}\n\ninterface AudioPlayerState {\n  currentTrack: AudioTrack | null;\n  isPlaying: boolean;\n  currentTime: number;\n  duration: number;\n  volume: number;\n  isMuted: boolean;\n  playlist: AudioTrack[];\n  currentIndex: number;\n}\n\nclass AudioPlayer {\n  private audio: HTMLAudioElement;\n  private state: AudioPlayerState;\n  private listeners = new Set<(state: AudioPlayerState) => void>();\n  \n  constructor() {\n    this.audio = new Audio();\n    this.state = {\n      currentTrack: null,\n      isPlaying: false,\n      currentTime: 0,\n      duration: 0,\n      volume: 1,\n      isMuted: false,\n      playlist: [],\n      currentIndex: -1\n    };\n    \n    this.setupEventListeners();\n  }\n  \n  private setupEventListeners(): void {\n    this.audio.addEventListener('loadedmetadata', () => {\n      this.updateState({ duration: this.audio.duration });\n    });\n    \n    this.audio.addEventListener('timeupdate', () => {\n      this.updateState({ currentTime: this.audio.currentTime });\n    });\n    \n    this.audio.addEventListener('ended', () => {\n      this.next();\n    });\n    \n    this.audio.addEventListener('play', () => {\n      this.updateState({ isPlaying: true });\n    });\n    \n    this.audio.addEventListener('pause', () => {\n      this.updateState({ isPlaying: false });\n    });\n  }\n  \n  loadPlaylist(tracks: AudioTrack[]): void {\n    this.updateState({ playlist: tracks });\n  }\n  \n  play(trackIndex?: number): void {\n    if (trackIndex !== undefined) {\n      this.loadTrack(trackIndex);\n    }\n    \n    this.audio.play().catch(error => {\n      console.error('播放失败:', error);\n    });\n  }\n  \n  pause(): void {\n    this.audio.pause();\n  }\n  \n  stop(): void {\n    this.audio.pause();\n    this.audio.currentTime = 0;\n  }\n  \n  next(): void {\n    const nextIndex = (this.state.currentIndex + 1) % this.state.playlist.length;\n    this.play(nextIndex);\n  }\n  \n  previous(): void {\n    const prevIndex = this.state.currentIndex === 0 \n      ? this.state.playlist.length - 1 \n      : this.state.currentIndex - 1;\n    this.play(prevIndex);\n  }\n  \n  seek(time: number): void {\n    this.audio.currentTime = Math.max(0, Math.min(time, this.state.duration));\n  }\n  \n  setVolume(volume: number): void {\n    const clampedVolume = Math.max(0, Math.min(1, volume));\n    this.audio.volume = clampedVolume;\n    this.updateState({ volume: clampedVolume });\n  }\n  \n  toggleMute(): void {\n    const isMuted = !this.state.isMuted;\n    this.audio.muted = isMuted;\n    this.updateState({ isMuted });\n  }\n  \n  private loadTrack(index: number): void {\n    if (index < 0 || index >= this.state.playlist.length) return;\n    \n    const track = this.state.playlist[index];\n    this.audio.src = track.src;\n    \n    this.updateState({\n      currentTrack: track,\n      currentIndex: index,\n      currentTime: 0\n    });\n  }\n  \n  private updateState(updates: Partial<AudioPlayerState>): void {\n    this.state = { ...this.state, ...updates };\n    this.notifyListeners();\n  }\n  \n  subscribe(listener: (state: AudioPlayerState) => void): () => void {\n    this.listeners.add(listener);\n    \n    return () => {\n      this.listeners.delete(listener);\n    };\n  }\n  \n  private notifyListeners(): void {\n    this.listeners.forEach(listener => listener(this.state));\n  }\n  \n  getState(): AudioPlayerState {\n    return { ...this.state };\n  }\n  \n  destroy(): void {\n    this.audio.pause();\n    this.audio.src = '';\n    this.listeners.clear();\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用简单的 HTML audio 标签"
        },
        {
          "id": "B",
          "text": "实现完整的音频播放器，支持播放列表和状态管理"
        },
        {
          "id": "C",
          "text": "使用第三方音频库"
        },
        {
          "id": "D",
          "text": "不实现音频功能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现音频播放器的最佳实践包括：封装 HTMLAudioElement，实现播放状态管理，支持播放列表操作，提供音量和进度控制，处理音频事件，实现订阅模式通知状态变化。",
      "category": "音频播放器",
      "difficulty": "medium",
      "tags": [
        "音频",
        "媒体",
        "实战"
      ]
    },
    {
      "id": 43,
      "title": "如何在 TypeScript 中实现文件上传？",
      "description": "请选择实现文件上传的最佳方式。",
      "code": "interface UploadFile {\n  id: string;\n  file: File;\n  progress: number;\n  status: 'pending' | 'uploading' | 'success' | 'error';\n  error?: string;\n  url?: string;\n}\n\ninterface UploadOptions {\n  url: string;\n  method?: 'POST' | 'PUT';\n  headers?: Record<string, string>;\n  maxSize?: number;\n  allowedTypes?: string[];\n  chunkSize?: number;\n  concurrent?: number;\n}\n\nclass FileUploader {\n  private options: UploadOptions;\n  private files = new Map<string, UploadFile>();\n  private uploadQueue: string[] = [];\n  private activeUploads = new Set<string>();\n  private listeners = new Set<(files: UploadFile[]) => void>();\n  \n  constructor(options: UploadOptions) {\n    this.options = {\n      method: 'POST',\n      maxSize: 10 * 1024 * 1024, // 10MB\n      concurrent: 3,\n      ...options\n    };\n  }\n  \n  addFiles(fileList: FileList | File[]): UploadFile[] {\n    const files = Array.from(fileList);\n    const uploadFiles: UploadFile[] = [];\n    \n    files.forEach(file => {\n      const validation = this.validateFile(file);\n      if (!validation.valid) {\n        console.warn(`文件 ${file.name} 验证失败: ${validation.error}`);\n        return;\n      }\n      \n      const uploadFile: UploadFile = {\n        id: this.generateId(),\n        file,\n        progress: 0,\n        status: 'pending'\n      };\n      \n      this.files.set(uploadFile.id, uploadFile);\n      this.uploadQueue.push(uploadFile.id);\n      uploadFiles.push(uploadFile);\n    });\n    \n    this.notifyListeners();\n    this.processQueue();\n    \n    return uploadFiles;\n  }\n  \n  private validateFile(file: File): { valid: boolean; error?: string } {\n    if (this.options.maxSize && file.size > this.options.maxSize) {\n      return { valid: false, error: '文件大小超出限制' };\n    }\n    \n    if (this.options.allowedTypes && !this.options.allowedTypes.includes(file.type)) {\n      return { valid: false, error: '文件类型不支持' };\n    }\n    \n    return { valid: true };\n  }\n  \n  private async processQueue(): Promise<void> {\n    while (this.uploadQueue.length > 0 && this.activeUploads.size < this.options.concurrent!) {\n      const fileId = this.uploadQueue.shift()!;\n      this.activeUploads.add(fileId);\n      \n      try {\n        await this.uploadFile(fileId);\n      } catch (error) {\n        console.error(`上传文件 ${fileId} 失败:`, error);\n      } finally {\n        this.activeUploads.delete(fileId);\n        this.processQueue(); // 继续处理队列\n      }\n    }\n  }\n  \n  private async uploadFile(fileId: string): Promise<void> {\n    const uploadFile = this.files.get(fileId);\n    if (!uploadFile) return;\n    \n    this.updateFileStatus(fileId, { status: 'uploading' });\n    \n    try {\n      const formData = new FormData();\n      formData.append('file', uploadFile.file);\n      \n      const response = await fetch(this.options.url, {\n        method: this.options.method,\n        headers: this.options.headers,\n        body: formData\n      });\n      \n      if (!response.ok) {\n        throw new Error(`上传失败: ${response.statusText}`);\n      }\n      \n      const result = await response.json();\n      \n      this.updateFileStatus(fileId, {\n        status: 'success',\n        progress: 100,\n        url: result.url\n      });\n    } catch (error) {\n      this.updateFileStatus(fileId, {\n        status: 'error',\n        error: error instanceof Error ? error.message : '上传失败'\n      });\n    }\n  }\n  \n  private updateFileStatus(fileId: string, updates: Partial<UploadFile>): void {\n    const file = this.files.get(fileId);\n    if (file) {\n      Object.assign(file, updates);\n      this.notifyListeners();\n    }\n  }\n  \n  removeFile(fileId: string): void {\n    this.files.delete(fileId);\n    const queueIndex = this.uploadQueue.indexOf(fileId);\n    if (queueIndex > -1) {\n      this.uploadQueue.splice(queueIndex, 1);\n    }\n    this.notifyListeners();\n  }\n  \n  retryFile(fileId: string): void {\n    const file = this.files.get(fileId);\n    if (file && file.status === 'error') {\n      file.status = 'pending';\n      file.progress = 0;\n      file.error = undefined;\n      this.uploadQueue.push(fileId);\n      this.processQueue();\n    }\n  }\n  \n  private generateId(): string {\n    return Math.random().toString(36).substr(2, 9);\n  }\n  \n  subscribe(listener: (files: UploadFile[]) => void): () => void {\n    this.listeners.add(listener);\n    \n    return () => {\n      this.listeners.delete(listener);\n    };\n  }\n  \n  private notifyListeners(): void {\n    const files = Array.from(this.files.values());\n    this.listeners.forEach(listener => listener(files));\n  }\n  \n  getFiles(): UploadFile[] {\n    return Array.from(this.files.values());\n  }\n  \n  clear(): void {\n    this.files.clear();\n    this.uploadQueue.length = 0;\n    this.activeUploads.clear();\n    this.notifyListeners();\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用简单的表单提交上传文件"
        },
        {
          "id": "B",
          "text": "实现文件上传器，支持多文件、进度跟踪和并发控制"
        },
        {
          "id": "C",
          "text": "使用第三方上传服务"
        },
        {
          "id": "D",
          "text": "不支持文件上传"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现文件上传的最佳实践包括：文件验证（大小、类型），支持多文件上传，实现上传进度跟踪，提供并发控制，支持重试机制，实现上传队列管理，提供状态通知。",
      "category": "文件上传",
      "difficulty": "medium",
      "tags": [
        "文件上传",
        "网络",
        "实战"
      ]
    },
    {
      "id": 44,
      "title": "如何在 TypeScript 中实现图表组件？",
      "description": "请选择实现图表组件的最佳方式。",
      "code": "interface ChartDataPoint {\n  x: number | string | Date;\n  y: number;\n  label?: string;\n}\n\ninterface ChartSeries {\n  name: string;\n  data: ChartDataPoint[];\n  color?: string;\n  type?: 'line' | 'bar' | 'area';\n}\n\ninterface ChartOptions {\n  width: number;\n  height: number;\n  margin: { top: number; right: number; bottom: number; left: number };\n  xAxis: {\n    show: boolean;\n    label?: string;\n    type: 'category' | 'linear' | 'time';\n  };\n  yAxis: {\n    show: boolean;\n    label?: string;\n    min?: number;\n    max?: number;\n  };\n  legend: {\n    show: boolean;\n    position: 'top' | 'bottom' | 'left' | 'right';\n  };\n  tooltip: {\n    show: boolean;\n    formatter?: (point: ChartDataPoint, series: ChartSeries) => string;\n  };\n}\n\nclass Chart {\n  private container: HTMLElement;\n  private svg: SVGElement;\n  private options: ChartOptions;\n  private series: ChartSeries[] = [];\n  private scales: { x: any; y: any } = { x: null, y: null };\n  \n  constructor(container: HTMLElement, options: Partial<ChartOptions> = {}) {\n    this.container = container;\n    this.options = this.mergeOptions(options);\n    this.initializeSVG();\n  }\n  \n  private mergeOptions(options: Partial<ChartOptions>): ChartOptions {\n    return {\n      width: 800,\n      height: 400,\n      margin: { top: 20, right: 20, bottom: 40, left: 40 },\n      xAxis: { show: true, type: 'category' },\n      yAxis: { show: true },\n      legend: { show: true, position: 'top' },\n      tooltip: { show: true },\n      ...options\n    };\n  }\n  \n  private initializeSVG(): void {\n    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');\n    this.svg.setAttribute('width', this.options.width.toString());\n    this.svg.setAttribute('height', this.options.height.toString());\n    this.container.appendChild(this.svg);\n  }\n  \n  addSeries(series: ChartSeries): void {\n    this.series.push(series);\n    this.updateChart();\n  }\n  \n  setSeries(series: ChartSeries[]): void {\n    this.series = series;\n    this.updateChart();\n  }\n  \n  private updateChart(): void {\n    this.clearSVG();\n    this.calculateScales();\n    this.drawAxes();\n    this.drawSeries();\n    \n    if (this.options.legend.show) {\n      this.drawLegend();\n    }\n  }\n  \n  private clearSVG(): void {\n    while (this.svg.firstChild) {\n      this.svg.removeChild(this.svg.firstChild);\n    }\n  }\n  \n  private calculateScales(): void {\n    const { width, height, margin } = this.options;\n    const chartWidth = width - margin.left - margin.right;\n    const chartHeight = height - margin.top - margin.bottom;\n    \n    // 计算 X 轴比例\n    const allXValues = this.series.flatMap(s => s.data.map(d => d.x));\n    const xExtent = this.getExtent(allXValues);\n    \n    // 计算 Y 轴比例\n    const allYValues = this.series.flatMap(s => s.data.map(d => d.y));\n    const yExtent = [\n      this.options.yAxis.min ?? Math.min(...allYValues),\n      this.options.yAxis.max ?? Math.max(...allYValues)\n    ];\n    \n    this.scales.x = this.createScale(xExtent, [0, chartWidth], this.options.xAxis.type);\n    this.scales.y = this.createScale(yExtent, [chartHeight, 0], 'linear');\n  }\n  \n  private getExtent(values: (number | string | Date)[]): [any, any] {\n    if (values.length === 0) return [0, 1];\n    \n    if (typeof values[0] === 'number') {\n      const nums = values as number[];\n      return [Math.min(...nums), Math.max(...nums)];\n    }\n    \n    return [values[0], values[values.length - 1]];\n  }\n  \n  private createScale(domain: [any, any], range: [number, number], type: string): (value: any) => number {\n    if (type === 'linear') {\n      const [domainMin, domainMax] = domain;\n      const [rangeMin, rangeMax] = range;\n      const scale = (rangeMax - rangeMin) / (domainMax - domainMin);\n      \n      return (value: number) => rangeMin + (value - domainMin) * scale;\n    }\n    \n    // 简化的分类比例\n    return (value: any) => {\n      const index = domain.indexOf(value);\n      return range[0] + (index / (domain.length - 1)) * (range[1] - range[0]);\n    };\n  }\n  \n  private drawAxes(): void {\n    const { margin } = this.options;\n    \n    if (this.options.xAxis.show) {\n      this.drawXAxis();\n    }\n    \n    if (this.options.yAxis.show) {\n      this.drawYAxis();\n    }\n  }\n  \n  private drawXAxis(): void {\n    // 简化的 X 轴绘制\n    const { width, height, margin } = this.options;\n    const y = height - margin.bottom;\n    \n    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');\n    line.setAttribute('x1', margin.left.toString());\n    line.setAttribute('y1', y.toString());\n    line.setAttribute('x2', (width - margin.right).toString());\n    line.setAttribute('y2', y.toString());\n    line.setAttribute('stroke', '#000');\n    \n    this.svg.appendChild(line);\n  }\n  \n  private drawYAxis(): void {\n    // 简化的 Y 轴绘制\n    const { height, margin } = this.options;\n    const x = margin.left;\n    \n    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');\n    line.setAttribute('x1', x.toString());\n    line.setAttribute('y1', margin.top.toString());\n    line.setAttribute('x2', x.toString());\n    line.setAttribute('y2', (height - margin.bottom).toString());\n    line.setAttribute('stroke', '#000');\n    \n    this.svg.appendChild(line);\n  }\n  \n  private drawSeries(): void {\n    this.series.forEach((series, index) => {\n      const color = series.color || this.getDefaultColor(index);\n      \n      if (series.type === 'bar') {\n        this.drawBarSeries(series, color);\n      } else {\n        this.drawLineSeries(series, color);\n      }\n    });\n  }\n  \n  private drawLineSeries(series: ChartSeries, color: string): void {\n    const { margin } = this.options;\n    const points = series.data.map(d => ({\n      x: this.scales.x(d.x) + margin.left,\n      y: this.scales.y(d.y) + margin.top\n    }));\n    \n    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');\n    const pathData = points.reduce((acc, point, index) => {\n      const command = index === 0 ? 'M' : 'L';\n      return `${acc} ${command} ${point.x} ${point.y}`;\n    }, '');\n    \n    path.setAttribute('d', pathData);\n    path.setAttribute('stroke', color);\n    path.setAttribute('fill', 'none');\n    path.setAttribute('stroke-width', '2');\n    \n    this.svg.appendChild(path);\n  }\n  \n  private drawBarSeries(series: ChartSeries, color: string): void {\n    // 简化的柱状图绘制\n    const { margin, width } = this.options;\n    const barWidth = (width - margin.left - margin.right) / series.data.length * 0.8;\n    \n    series.data.forEach((d, index) => {\n      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');\n      const x = this.scales.x(d.x) + margin.left - barWidth / 2;\n      const y = this.scales.y(d.y) + margin.top;\n      const height = this.scales.y(0) - this.scales.y(d.y);\n      \n      rect.setAttribute('x', x.toString());\n      rect.setAttribute('y', y.toString());\n      rect.setAttribute('width', barWidth.toString());\n      rect.setAttribute('height', height.toString());\n      rect.setAttribute('fill', color);\n      \n      this.svg.appendChild(rect);\n    });\n  }\n  \n  private drawLegend(): void {\n    // 简化的图例绘制\n    const legendGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');\n    \n    this.series.forEach((series, index) => {\n      const color = series.color || this.getDefaultColor(index);\n      const x = 20 + index * 100;\n      const y = 15;\n      \n      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');\n      rect.setAttribute('x', x.toString());\n      rect.setAttribute('y', (y - 5).toString());\n      rect.setAttribute('width', '10');\n      rect.setAttribute('height', '10');\n      rect.setAttribute('fill', color);\n      \n      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');\n      text.setAttribute('x', (x + 15).toString());\n      text.setAttribute('y', (y + 3).toString());\n      text.setAttribute('font-size', '12');\n      text.textContent = series.name;\n      \n      legendGroup.appendChild(rect);\n      legendGroup.appendChild(text);\n    });\n    \n    this.svg.appendChild(legendGroup);\n  }\n  \n  private getDefaultColor(index: number): string {\n    const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];\n    return colors[index % colors.length];\n  }\n  \n  resize(width: number, height: number): void {\n    this.options.width = width;\n    this.options.height = height;\n    this.svg.setAttribute('width', width.toString());\n    this.svg.setAttribute('height', height.toString());\n    this.updateChart();\n  }\n  \n  destroy(): void {\n    if (this.svg && this.svg.parentNode) {\n      this.svg.parentNode.removeChild(this.svg);\n    }\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用第三方图表库"
        },
        {
          "id": "B",
          "text": "实现自定义图表组件，支持多种图表类型和配置"
        },
        {
          "id": "C",
          "text": "使用 Canvas 绘制简单图形"
        },
        {
          "id": "D",
          "text": "不实现图表功能"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现图表组件的最佳实践包括：定义数据和配置接口，使用 SVG 进行矢量绘制，实现多种图表类型，支持坐标轴和图例，提供响应式设计，实现交互功能如工具提示。",
      "category": "图表组件",
      "difficulty": "hard",
      "tags": [
        "图表",
        "可视化",
        "实战"
      ]
    },
    {
      "id": 45,
      "title": "如何在 TypeScript 中实现主题切换？",
      "description": "请选择实现主题切换的最佳方式。",
      "code": "interface ThemeColors {\n  primary: string;\n  secondary: string;\n  background: string;\n  surface: string;\n  text: string;\n  textSecondary: string;\n  border: string;\n  shadow: string;\n}\n\ninterface Theme {\n  name: string;\n  colors: ThemeColors;\n  typography: {\n    fontFamily: string;\n    fontSize: {\n      small: string;\n      medium: string;\n      large: string;\n    };\n  };\n  spacing: {\n    xs: string;\n    sm: string;\n    md: string;\n    lg: string;\n    xl: string;\n  };\n}\n\nclass ThemeManager {\n  private themes = new Map<string, Theme>();\n  private currentTheme: Theme | null = null;\n  private listeners = new Set<(theme: Theme) => void>();\n  private storageKey = 'app-theme';\n  \n  constructor() {\n    this.initializeDefaultThemes();\n    this.loadSavedTheme();\n  }\n  \n  private initializeDefaultThemes(): void {\n    const lightTheme: Theme = {\n      name: 'light',\n      colors: {\n        primary: '#007bff',\n        secondary: '#6c757d',\n        background: '#ffffff',\n        surface: '#f8f9fa',\n        text: '#212529',\n        textSecondary: '#6c757d',\n        border: '#dee2e6',\n        shadow: 'rgba(0, 0, 0, 0.1)'\n      },\n      typography: {\n        fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',\n        fontSize: {\n          small: '0.875rem',\n          medium: '1rem',\n          large: '1.25rem'\n        }\n      },\n      spacing: {\n        xs: '0.25rem',\n        sm: '0.5rem',\n        md: '1rem',\n        lg: '1.5rem',\n        xl: '2rem'\n      }\n    };\n    \n    const darkTheme: Theme = {\n      ...lightTheme,\n      name: 'dark',\n      colors: {\n        primary: '#0d6efd',\n        secondary: '#6c757d',\n        background: '#121212',\n        surface: '#1e1e1e',\n        text: '#ffffff',\n        textSecondary: '#adb5bd',\n        border: '#495057',\n        shadow: 'rgba(0, 0, 0, 0.3)'\n      }\n    };\n    \n    this.registerTheme(lightTheme);\n    this.registerTheme(darkTheme);\n  }\n  \n  registerTheme(theme: Theme): void {\n    this.themes.set(theme.name, theme);\n  }\n  \n  setTheme(themeName: string): boolean {\n    const theme = this.themes.get(themeName);\n    if (!theme) {\n      console.warn(`主题 '${themeName}' 不存在`);\n      return false;\n    }\n    \n    this.currentTheme = theme;\n    this.applyTheme(theme);\n    this.saveTheme(themeName);\n    this.notifyListeners(theme);\n    \n    return true;\n  }\n  \n  private applyTheme(theme: Theme): void {\n    const root = document.documentElement;\n    \n    // 应用颜色变量\n    Object.entries(theme.colors).forEach(([key, value]) => {\n      root.style.setProperty(`--color-${this.kebabCase(key)}`, value);\n    });\n    \n    // 应用字体变量\n    root.style.setProperty('--font-family', theme.typography.fontFamily);\n    Object.entries(theme.typography.fontSize).forEach(([key, value]) => {\n      root.style.setProperty(`--font-size-${key}`, value);\n    });\n    \n    // 应用间距变量\n    Object.entries(theme.spacing).forEach(([key, value]) => {\n      root.style.setProperty(`--spacing-${key}`, value);\n    });\n    \n    // 设置主题类名\n    document.body.className = document.body.className.replace(/theme-\\w+/g, '');\n    document.body.classList.add(`theme-${theme.name}`);\n  }\n  \n  private kebabCase(str: string): string {\n    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();\n  }\n  \n  getCurrentTheme(): Theme | null {\n    return this.currentTheme;\n  }\n  \n  getAvailableThemes(): string[] {\n    return Array.from(this.themes.keys());\n  }\n  \n  toggleTheme(): void {\n    const themes = this.getAvailableThemes();\n    if (themes.length < 2) return;\n    \n    const currentIndex = this.currentTheme \n      ? themes.indexOf(this.currentTheme.name) \n      : -1;\n    \n    const nextIndex = (currentIndex + 1) % themes.length;\n    this.setTheme(themes[nextIndex]);\n  }\n  \n  private saveTheme(themeName: string): void {\n    try {\n      localStorage.setItem(this.storageKey, themeName);\n    } catch (error) {\n      console.warn('无法保存主题设置:', error);\n    }\n  }\n  \n  private loadSavedTheme(): void {\n    try {\n      const savedTheme = localStorage.getItem(this.storageKey);\n      if (savedTheme && this.themes.has(savedTheme)) {\n        this.setTheme(savedTheme);\n        return;\n      }\n    } catch (error) {\n      console.warn('无法加载保存的主题:', error);\n    }\n    \n    // 检测系统主题偏好\n    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;\n    this.setTheme(prefersDark ? 'dark' : 'light');\n  }\n  \n  subscribe(listener: (theme: Theme) => void): () => void {\n    this.listeners.add(listener);\n    \n    // 立即调用一次\n    if (this.currentTheme) {\n      listener(this.currentTheme);\n    }\n    \n    return () => {\n      this.listeners.delete(listener);\n    };\n  }\n  \n  private notifyListeners(theme: Theme): void {\n    this.listeners.forEach(listener => listener(theme));\n  }\n  \n  // 创建主题相关的 CSS 工具函数\n  createThemeStyles(): string {\n    return `\n      :root {\n        /* 颜色变量将通过 JavaScript 动态设置 */\n      }\n      \n      .theme-light {\n        color-scheme: light;\n      }\n      \n      .theme-dark {\n        color-scheme: dark;\n      }\n      \n      /* 使用主题变量的示例样式 */\n      body {\n        background-color: var(--color-background);\n        color: var(--color-text);\n        font-family: var(--font-family);\n        font-size: var(--font-size-medium);\n        transition: background-color 0.3s ease, color 0.3s ease;\n      }\n      \n      .card {\n        background-color: var(--color-surface);\n        border: 1px solid var(--color-border);\n        box-shadow: 0 2px 4px var(--color-shadow);\n        padding: var(--spacing-md);\n        border-radius: 8px;\n      }\n      \n      .btn-primary {\n        background-color: var(--color-primary);\n        color: white;\n        border: none;\n        padding: var(--spacing-sm) var(--spacing-md);\n        border-radius: 4px;\n        cursor: pointer;\n        transition: opacity 0.2s ease;\n      }\n      \n      .btn-primary:hover {\n        opacity: 0.9;\n      }\n    `;\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "硬编码不同的 CSS 文件"
        },
        {
          "id": "B",
          "text": "实现主题管理器，支持动态主题切换和持久化"
        },
        {
          "id": "C",
          "text": "使用简单的类名切换"
        },
        {
          "id": "D",
          "text": "不支持主题切换"
        }
      ],
      "correctAnswer": "B",
      "explanation": "实现主题切换的最佳实践包括：定义主题接口和配色方案，使用 CSS 自定义属性，实现主题注册和切换，支持主题持久化，检测系统主题偏好，提供主题变化通知。",
      "category": "主题切换",
      "difficulty": "medium",
      "tags": [
        "主题",
        "UI",
        "实战"
      ]
    },
    {
      "id": 46,
      "title": "如何在 TypeScript 中实现国际化？",
      "description": "请选择实现国际化的最佳方式。",
      "code": "interface TranslationKey {\n  [key: string]: string | TranslationKey;\n}\n\ninterface Locale {\n  code: string;\n  name: string;\n  translations: TranslationKey;\n}\n\nclass I18n {\n  private locales = new Map<string, Locale>();\n  private currentLocale: string = 'en';\n  private fallbackLocale: string = 'en';\n  private listeners = new Set<(locale: string) => void>();\n  \n  constructor(defaultLocale: string = 'en') {\n    this.currentLocale = defaultLocale;\n    this.fallbackLocale = defaultLocale;\n  }\n  \n  addLocale(locale: Locale): void {\n    this.locales.set(locale.code, locale);\n  }\n  \n  setLocale(localeCode: string): boolean {\n    if (!this.locales.has(localeCode)) {\n      console.warn(`Locale '${localeCode}' not found`);\n      return false;\n    }\n    \n    this.currentLocale = localeCode;\n    this.notifyListeners();\n    return true;\n  }\n  \n  t(key: string, params?: Record<string, any>): string {\n    const translation = this.getTranslation(key, this.currentLocale) ||\n                       this.getTranslation(key, this.fallbackLocale) ||\n                       key;\n    \n    return this.interpolate(translation, params);\n  }\n  \n  private getTranslation(key: string, localeCode: string): string | null {\n    const locale = this.locales.get(localeCode);\n    if (!locale) return null;\n    \n    const keys = key.split('.');\n    let current: any = locale.translations;\n    \n    for (const k of keys) {\n      if (current && typeof current === 'object' && k in current) {\n        current = current[k];\n      } else {\n        return null;\n      }\n    }\n    \n    return typeof current === 'string' ? current : null;\n  }\n  \n  private interpolate(template: string, params?: Record<string, any>): string {\n    if (!params) return template;\n    \n    return template.replace(/\\{\\{(\\w+)\\}\\}/g, (match, key) => {\n      return params[key]?.toString() || match;\n    });\n  }\n  \n  subscribe(listener: (locale: string) => void): () => void {\n    this.listeners.add(listener);\n    return () => this.listeners.delete(listener);\n  }\n  \n  private notifyListeners(): void {\n    this.listeners.forEach(listener => listener(this.currentLocale));\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 i18next 库"
        },
        {
          "id": "B",
          "text": "实现自定义国际化系统"
        },
        {
          "id": "C",
          "text": "使用 react-intl 库"
        },
        {
          "id": "D",
          "text": "以上都可以"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 中实现国际化可以使用多种方案：i18next 提供完整的国际化解决方案，react-intl 专门为 React 应用设计，也可以根据需求自定义国际化系统。选择合适的方案需要考虑项目规模和需求。",
      "category": "国际化",
      "difficulty": "medium",
      "tags": [
        "国际化",
        "本地化",
        "实战"
      ]
    },
    {
      "id": 47,
      "title": "如何在 TypeScript 中实现数据持久化？",
      "description": "请选择实现数据持久化的最佳方式。",
      "code": "interface StorageAdapter {\n  get<T>(key: string): Promise<T | null>;\n  set<T>(key: string, value: T): Promise<void>;\n  remove(key: string): Promise<void>;\n  clear(): Promise<void>;\n}\n\nclass LocalStorageAdapter implements StorageAdapter {\n  async get<T>(key: string): Promise<T | null> {\n    try {\n      const item = localStorage.getItem(key);\n      return item ? JSON.parse(item) : null;\n    } catch {\n      return null;\n    }\n  }\n  \n  async set<T>(key: string, value: T): Promise<void> {\n    localStorage.setItem(key, JSON.stringify(value));\n  }\n  \n  async remove(key: string): Promise<void> {\n    localStorage.removeItem(key);\n  }\n  \n  async clear(): Promise<void> {\n    localStorage.clear();\n  }\n}\n\nclass IndexedDBAdapter implements StorageAdapter {\n  private dbName: string;\n  private storeName: string;\n  \n  constructor(dbName: string = 'AppDB', storeName: string = 'data') {\n    this.dbName = dbName;\n    this.storeName = storeName;\n  }\n  \n  private async openDB(): Promise<IDBDatabase> {\n    return new Promise((resolve, reject) => {\n      const request = indexedDB.open(this.dbName, 1);\n      \n      request.onerror = () => reject(request.error);\n      request.onsuccess = () => resolve(request.result);\n      \n      request.onupgradeneeded = () => {\n        const db = request.result;\n        if (!db.objectStoreNames.contains(this.storeName)) {\n          db.createObjectStore(this.storeName);\n        }\n      };\n    });\n  }\n  \n  async get<T>(key: string): Promise<T | null> {\n    const db = await this.openDB();\n    const transaction = db.transaction([this.storeName], 'readonly');\n    const store = transaction.objectStore(this.storeName);\n    \n    return new Promise((resolve, reject) => {\n      const request = store.get(key);\n      request.onerror = () => reject(request.error);\n      request.onsuccess = () => resolve(request.result || null);\n    });\n  }\n  \n  async set<T>(key: string, value: T): Promise<void> {\n    const db = await this.openDB();\n    const transaction = db.transaction([this.storeName], 'readwrite');\n    const store = transaction.objectStore(this.storeName);\n    \n    return new Promise((resolve, reject) => {\n      const request = store.put(value, key);\n      request.onerror = () => reject(request.error);\n      request.onsuccess = () => resolve();\n    });\n  }\n  \n  async remove(key: string): Promise<void> {\n    const db = await this.openDB();\n    const transaction = db.transaction([this.storeName], 'readwrite');\n    const store = transaction.objectStore(this.storeName);\n    \n    return new Promise((resolve, reject) => {\n      const request = store.delete(key);\n      request.onerror = () => reject(request.error);\n      request.onsuccess = () => resolve();\n    });\n  }\n  \n  async clear(): Promise<void> {\n    const db = await this.openDB();\n    const transaction = db.transaction([this.storeName], 'readwrite');\n    const store = transaction.objectStore(this.storeName);\n    \n    return new Promise((resolve, reject) => {\n      const request = store.clear();\n      request.onerror = () => reject(request.error);\n      request.onsuccess = () => resolve();\n    });\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 localStorage"
        },
        {
          "id": "B",
          "text": "使用 IndexedDB"
        },
        {
          "id": "C",
          "text": "使用 Web SQL"
        },
        {
          "id": "D",
          "text": "A 和 B"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 中实现数据持久化主要使用 localStorage 和 IndexedDB。localStorage 适合存储简单数据，IndexedDB 适合存储复杂数据和大量数据。Web SQL 已被废弃，不建议使用。",
      "category": "数据持久化",
      "difficulty": "medium",
      "tags": [
        "存储",
        "持久化",
        "实战"
      ]
    },
    {
      "id": 48,
      "title": "如何在 TypeScript 中实现文件下载？",
      "description": "请选择实现文件下载的最佳方式。",
      "code": "interface DownloadOptions {\n  filename?: string;\n  mimeType?: string;\n}\n\nclass FileDownloader {\n  static downloadBlob(blob: Blob, options: DownloadOptions = {}): void {\n    const url = URL.createObjectURL(blob);\n    this.downloadFromUrl(url, options);\n    \n    // 清理 URL 对象\n    setTimeout(() => URL.revokeObjectURL(url), 100);\n  }\n  \n  static downloadFromUrl(url: string, options: DownloadOptions = {}): void {\n    const link = document.createElement('a');\n    link.href = url;\n    \n    if (options.filename) {\n      link.download = options.filename;\n    }\n    \n    // 触发下载\n    document.body.appendChild(link);\n    link.click();\n    document.body.removeChild(link);\n  }\n  \n  static downloadText(text: string, filename: string, mimeType: string = 'text/plain'): void {\n    const blob = new Blob([text], { type: mimeType });\n    this.downloadBlob(blob, { filename });\n  }\n  \n  static downloadJSON(data: any, filename: string): void {\n    const json = JSON.stringify(data, null, 2);\n    this.downloadText(json, filename, 'application/json');\n  }\n  \n  static async downloadFromAPI(url: string, options: DownloadOptions & { headers?: Record<string, string> } = {}): Promise<void> {\n    try {\n      const response = await fetch(url, {\n        headers: options.headers\n      });\n      \n      if (!response.ok) {\n        throw new Error(`下载失败: ${response.statusText}`);\n      }\n      \n      const blob = await response.blob();\n      \n      // 尝试从响应头获取文件名\n      const contentDisposition = response.headers.get('Content-Disposition');\n      let filename = options.filename;\n      \n      if (!filename && contentDisposition) {\n        const match = contentDisposition.match(/filename=\\\"?([^\\\"]+)\\\"?/);\n        if (match) {\n          filename = match[1];\n        }\n      }\n      \n      this.downloadBlob(blob, { filename });\n    } catch (error) {\n      console.error('下载文件失败:', error);\n      throw error;\n    }\n  }\n  \n  static downloadCanvas(canvas: HTMLCanvasElement, filename: string, format: 'png' | 'jpeg' = 'png', quality?: number): void {\n    canvas.toBlob((blob) => {\n      if (blob) {\n        this.downloadBlob(blob, { filename });\n      }\n    }, `image/${format}`, quality);\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 Blob 和 URL.createObjectURL"
        },
        {
          "id": "B",
          "text": "使用 FileSaver.js 库"
        },
        {
          "id": "C",
          "text": "使用 a 标签的 download 属性"
        },
        {
          "id": "D",
          "text": "以上都可以"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 中实现文件下载有多种方式：使用 Blob 和 URL.createObjectURL 创建下载链接，使用 FileSaver.js 库简化操作，或直接使用 a 标签的 download 属性。选择合适的方式取决于具体需求和浏览器兼容性。",
      "category": "文件下载",
      "difficulty": "medium",
      "tags": [
        "文件",
        "下载",
        "实战"
      ]
    },
    {
      "id": 49,
      "title": "如何在 TypeScript 中实现代码分析和静态检查？",
      "description": "请选择实现代码分析的最佳方式。",
      "code": "// ESLint 配置示例\n{\n  \"parser\": \"@typescript-eslint/parser\",\n  \"plugins\": [\"@typescript-eslint\"],\n  \"extends\": [\n    \"eslint:recommended\",\n    \"@typescript-eslint/recommended\"\n  ],\n  \"rules\": {\n    \"@typescript-eslint/no-unused-vars\": \"error\",\n    \"@typescript-eslint/explicit-function-return-type\": \"warn\",\n    \"@typescript-eslint/no-explicit-any\": \"warn\"\n  }\n}\n\n// TypeScript 编译器配置\n{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"noUnusedLocals\": true,\n    \"noUnusedParameters\": true,\n    \"noImplicitReturns\": true,\n    \"noFallthroughCasesInSwitch\": true\n  }\n}",
      "options": [
        {
          "id": "A",
          "text": "使用 ESLint"
        },
        {
          "id": "B",
          "text": "使用 TSLint"
        },
        {
          "id": "C",
          "text": "使用 SonarQube"
        },
        {
          "id": "D",
          "text": "A 和 C"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 中实现代码分析和静态检查主要使用 ESLint（推荐）和 SonarQube。TSLint 已被废弃，官方推荐使用 ESLint。SonarQube 提供更全面的代码质量分析功能。",
      "category": "代码质量",
      "difficulty": "medium",
      "tags": [
        "ESLint",
        "静态检查",
        "实战"
      ]
    },
    {
      "id": 50,
      "title": "如何在 TypeScript 中实现命令行工具？",
      "description": "请选择实现命令行工具的最佳方式。",
      "code": "#!/usr/bin/env node\n\nimport { Command } from 'commander';\nimport inquirer from 'inquirer';\nimport chalk from 'chalk';\nimport fs from 'fs/promises';\nimport path from 'path';\n\ninterface ProjectConfig {\n  name: string;\n  version: string;\n  description: string;\n  template: 'react' | 'vue' | 'node';\n}\n\nclass CLITool {\n  private program: Command;\n  \n  constructor() {\n    this.program = new Command();\n    this.setupCommands();\n  }\n  \n  private setupCommands(): void {\n    this.program\n      .name('my-cli')\n      .description('A TypeScript CLI tool')\n      .version('1.0.0');\n    \n    this.program\n      .command('create <project-name>')\n      .description('Create a new project')\n      .option('-t, --template <template>', 'Project template', 'react')\n      .action(this.createProject.bind(this));\n    \n    this.program\n      .command('init')\n      .description('Initialize project in current directory')\n      .action(this.initProject.bind(this));\n  }\n  \n  private async createProject(projectName: string, options: { template?: string }): Promise<void> {\n    try {\n      console.log(chalk.blue(`Creating project: ${projectName}`));\n      \n      const config = await this.promptForConfig(projectName, options.template);\n      await this.generateProject(config);\n      \n      console.log(chalk.green('✅ Project created successfully!'));\n    } catch (error) {\n      console.error(chalk.red('❌ Error creating project:'), error);\n      process.exit(1);\n    }\n  }\n  \n  private async initProject(): Promise<void> {\n    try {\n      const currentDir = process.cwd();\n      const projectName = path.basename(currentDir);\n      \n      console.log(chalk.blue(`Initializing project in: ${currentDir}`));\n      \n      const config = await this.promptForConfig(projectName);\n      await this.generateProjectFiles(config, currentDir);\n      \n      console.log(chalk.green('✅ Project initialized successfully!'));\n    } catch (error) {\n      console.error(chalk.red('❌ Error initializing project:'), error);\n      process.exit(1);\n    }\n  }\n  \n  private async promptForConfig(defaultName: string, defaultTemplate?: string): Promise<ProjectConfig> {\n    const answers = await inquirer.prompt([\n      {\n        type: 'input',\n        name: 'name',\n        message: 'Project name:',\n        default: defaultName,\n        validate: (input: string) => input.length > 0 || 'Project name is required'\n      },\n      {\n        type: 'input',\n        name: 'version',\n        message: 'Version:',\n        default: '1.0.0'\n      },\n      {\n        type: 'input',\n        name: 'description',\n        message: 'Description:',\n        default: ''\n      },\n      {\n        type: 'list',\n        name: 'template',\n        message: 'Choose a template:',\n        choices: ['react', 'vue', 'node'],\n        default: defaultTemplate || 'react'\n      }\n    ]);\n    \n    return answers as ProjectConfig;\n  }\n  \n  private async generateProject(config: ProjectConfig): Promise<void> {\n    const projectPath = path.join(process.cwd(), config.name);\n    \n    // 创建项目目录\n    await fs.mkdir(projectPath, { recursive: true });\n    \n    // 生成项目文件\n    await this.generateProjectFiles(config, projectPath);\n  }\n  \n  private async generateProjectFiles(config: ProjectConfig, projectPath: string): Promise<void> {\n    // 生成 package.json\n    const packageJson = {\n      name: config.name,\n      version: config.version,\n      description: config.description,\n      main: 'index.js',\n      scripts: {\n        start: 'node index.js',\n        build: 'tsc',\n        dev: 'ts-node src/index.ts'\n      },\n      devDependencies: {\n        typescript: '^5.0.0',\n        '@types/node': '^20.0.0',\n        'ts-node': '^10.0.0'\n      }\n    };\n    \n    await fs.writeFile(\n      path.join(projectPath, 'package.json'),\n      JSON.stringify(packageJson, null, 2)\n    );\n    \n    // 生成 tsconfig.json\n    const tsConfig = {\n      compilerOptions: {\n        target: 'ES2020',\n        module: 'commonjs',\n        outDir: './dist',\n        rootDir: './src',\n        strict: true,\n        esModuleInterop: true,\n        skipLibCheck: true,\n        forceConsistentCasingInFileNames: true\n      },\n      include: ['src/**/*'],\n      exclude: ['node_modules', 'dist']\n    };\n    \n    await fs.writeFile(\n      path.join(projectPath, 'tsconfig.json'),\n      JSON.stringify(tsConfig, null, 2)\n    );\n    \n    // 创建 src 目录和入口文件\n    const srcPath = path.join(projectPath, 'src');\n    await fs.mkdir(srcPath, { recursive: true });\n    \n    const indexContent = this.getTemplateContent(config.template);\n    await fs.writeFile(path.join(srcPath, 'index.ts'), indexContent);\n    \n    // 生成 README.md\n    const readmeContent = `# ${config.name}\\n\\n${config.description}\\n\\n## Installation\\n\\n\\`\\`\\`bash\\nnpm install\\n\\`\\`\\`\\n\\n## Usage\\n\\n\\`\\`\\`bash\\nnpm run dev\\n\\`\\`\\`\\n`;\n    \n    await fs.writeFile(path.join(projectPath, 'README.md'), readmeContent);\n  }\n  \n  private getTemplateContent(template: string): string {\n    switch (template) {\n      case 'react':\n        return `import React from 'react';\\nimport ReactDOM from 'react-dom/client';\\n\\nfunction App() {\\n  return <h1>Hello, React with TypeScript!</h1>;\\n}\\n\\nconst root = ReactDOM.createRoot(document.getElementById('root')!);\\nroot.render(<App />);`;\n      \n      case 'vue':\n        return `import { createApp } from 'vue';\\n\\nconst app = createApp({\\n  template: '<h1>Hello, Vue with TypeScript!</h1>'\\n});\\n\\napp.mount('#app');`;\n      \n      case 'node':\n      default:\n        return `console.log('Hello, Node.js with TypeScript!');\\n\\nexport {};`;\n    }\n  }\n  \n  run(): void {\n    this.program.parse();\n  }\n}\n\n// 运行 CLI\nconst cli = new CLITool();\ncli.run();",
      "options": [
        {
          "id": "A",
          "text": "使用 commander.js"
        },
        {
          "id": "B",
          "text": "使用 yargs"
        },
        {
          "id": "C",
          "text": "使用 inquirer.js"
        },
        {
          "id": "D",
          "text": "以上都可以"
        }
      ],
      "correctAnswer": "D",
      "explanation": "TypeScript 中实现命令行工具可以使用多个库：commander.js 提供命令行参数解析，yargs 提供更灵活的参数处理，inquirer.js 提供交互式命令行界面。根据需求选择合适的库或组合使用。",
      "category": "命令行工具",
      "difficulty": "hard",
      "tags": [
        "CLI",
        "命令行",
        "实战"
      ]
    }
  ]
};

// 提供一个全局访问函数
window.getPracticalQuestionsData = function() {
  return window.PRACTICAL_QUESTIONS_DATA;
};

console.log('项目实践 questions data loaded:', window.PRACTICAL_QUESTIONS_DATA.questions.length, 'questions');
