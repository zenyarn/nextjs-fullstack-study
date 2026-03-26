# Vue高级集成

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 掌握Vue 3与TypeScript的深度集成
- 学会Composition API的TypeScript最佳实践
- 理解Vue组件的高级类型定义
- 掌握Pinia状态管理的类型安全
- 学会Vue Router的TypeScript配置
- 理解Vue生态系统的TypeScript集成
- 掌握Vue组件库的类型安全开发
- 学会Vue应用的性能优化技巧

## 🔧 Vue 3 + TypeScript基础配置

### 项目配置

```typescript
// vite.config.ts - Vite配置
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@views': resolve(__dirname, 'src/views'),
      '@stores': resolve(__dirname, 'src/stores'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@types': resolve(__dirname, 'src/types')
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    target: 'es2015',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]'
      }
    }
  }
});
```

```json
// tsconfig.json - TypeScript配置
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@views/*": ["src/views/*"],
      "@stores/*": ["src/stores/*"],
      "@utils/*": ["src/utils/*"],
      "@types/*": ["src/types/*"]
    },
    "types": ["vite/client"]
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

```typescript
// src/types/global.d.ts - 全局类型定义
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 扩展Vue实例类型
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $api: typeof import('@/api').default;
    $utils: typeof import('@/utils').default;
  }
}

// 环境变量类型
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_API_BASE_URL: string;
  readonly VITE_APP_ENV: 'development' | 'production' | 'test';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// 通用API响应类型
interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  success: boolean;
}

// 分页数据类型
interface PaginationData<T = any> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 用户相关类型
interface User {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
  updatedAt: string;
}

// 导出全局类型
export {
  ApiResponse,
  PaginationData,
  User
};
```

## 🎨 Composition API高级应用

### 类型安全的Composables

```typescript
// composables/useApi.ts - API请求Composable
import { ref, computed, type Ref } from 'vue';
import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios';

/**
 * 通用API请求状态
 */
interface UseApiState<T> {
  data: Ref<T | null>;
  loading: Ref<boolean>;
  error: Ref<Error | null>;
  isSuccess: Ref<boolean>;
  isError: Ref<boolean>;
}

/**
 * API请求选项
 */
interface UseApiOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  transform?: (data: any) => any;
}

/**
 * 通用API请求Hook
 */
function useApi<T = any>(
  url: string | (() => string),
  config?: AxiosRequestConfig | (() => AxiosRequestConfig),
  options: UseApiOptions = {}
): UseApiState<T> & {
  execute: () => Promise<void>;
  refresh: () => Promise<void>;
  reset: () => void;
} {
  const { immediate = false, onSuccess, onError, transform } = options;
  
  const data = ref<T | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);
  
  const isSuccess = computed(() => !loading.value && !error.value && data.value !== null);
  const isError = computed(() => !loading.value && error.value !== null);
  
  const execute = async () => {
    try {
      loading.value = true;
      error.value = null;
      
      const requestUrl = typeof url === 'function' ? url() : url;
      const requestConfig = typeof config === 'function' ? config() : config;
      
      const response: AxiosResponse<T> = await axios(requestUrl, requestConfig);
      
      let result = response.data;
      if (transform) {
        result = transform(result);
      }
      
      data.value = result;
      onSuccess?.(result);
    } catch (err) {
      const apiError = err instanceof Error ? err : new Error(String(err));
      error.value = apiError;
      onError?.(apiError);
    } finally {
      loading.value = false;
    }
  };
  
  const refresh = execute;
  
  const reset = () => {
    data.value = null;
    loading.value = false;
    error.value = null;
  };
  
  if (immediate) {
    execute();
  }
  
  return {
    data,
    loading,
    error,
    isSuccess,
    isError,
    execute,
    refresh,
    reset
  };
}

/**
 * 分页API请求Hook
 */
interface UsePaginationOptions<T> extends UseApiOptions {
  defaultPageSize?: number;
  transform?: (response: any) => PaginationData<T>;
}

function usePagination<T = any>(
  url: string | ((page: number, pageSize: number) => string),
  options: UsePaginationOptions<T> = {}
) {
  const { defaultPageSize = 10, transform, ...apiOptions } = options;
  
  const page = ref(1);
  const pageSize = ref(defaultPageSize);
  
  const { data, loading, error, isSuccess, isError, execute, reset } = useApi<PaginationData<T>>(
    () => {
      const requestUrl = typeof url === 'function' ? url(page.value, pageSize.value) : url;
      return requestUrl;
    },
    () => ({
      params: {
        page: page.value,
        pageSize: pageSize.value
      }
    }),
    {
      ...apiOptions,
      transform
    }
  );
  
  const list = computed(() => data.value?.list || []);
  const total = computed(() => data.value?.total || 0);
  const totalPages = computed(() => data.value?.totalPages || 0);
  const hasNextPage = computed(() => page.value < totalPages.value);
  const hasPrevPage = computed(() => page.value > 1);
  
  const goToPage = async (targetPage: number) => {
    if (targetPage >= 1 && targetPage <= totalPages.value) {
      page.value = targetPage;
      await execute();
    }
  };
  
  const nextPage = () => goToPage(page.value + 1);
  const prevPage = () => goToPage(page.value - 1);
  const firstPage = () => goToPage(1);
  const lastPage = () => goToPage(totalPages.value);
  
  const changePageSize = async (newPageSize: number) => {
    pageSize.value = newPageSize;
    page.value = 1;
    await execute();
  };
  
  return {
    // 数据
    data,
    list,
    loading,
    error,
    isSuccess,
    isError,
    
    // 分页信息
    page,
    pageSize,
    total,
    totalPages,
    hasNextPage,
    hasPrevPage,
    
    // 操作方法
    execute,
    reset,
    goToPage,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    changePageSize
  };
}

export { useApi, usePagination };
```

```typescript
// composables/useForm.ts - 表单处理Composable
import { ref, reactive, computed, watch, type Ref } from 'vue';

/**
 * 表单验证规则
 */
type ValidationRule<T = any> = {
  required?: boolean;
  message?: string;
  validator?: (value: T) => boolean | string | Promise<boolean | string>;
  trigger?: 'blur' | 'change' | 'submit';
};

type FormRules<T> = {
  [K in keyof T]?: ValidationRule<T[K]>[];
};

/**
 * 表单字段状态
 */
interface FieldState {
  value: any;
  error: string;
  touched: boolean;
  validating: boolean;
}

/**
 * 表单状态
 */
interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  validating: Partial<Record<keyof T, boolean>>;
}

/**
 * 表单Hook选项
 */
interface UseFormOptions<T> {
  initialValues: T;
  rules?: FormRules<T>;
  onSubmit?: (values: T) => void | Promise<void>;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

/**
 * 表单Hook返回值
 */
interface UseFormReturn<T> {
  // 状态
  values: Ref<T>;
  errors: Ref<Partial<Record<keyof T, string>>>;
  touched: Ref<Partial<Record<keyof T, boolean>>>;
  validating: Ref<Partial<Record<keyof T, boolean>>>;
  
  // 计算属性
  isValid: Ref<boolean>;
  isSubmitting: Ref<boolean>;
  isDirty: Ref<boolean>;
  
  // 方法
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldError: <K extends keyof T>(field: K, error: string) => void;
  setFieldTouched: <K extends keyof T>(field: K, touched: boolean) => void;
  validateField: <K extends keyof T>(field: K) => Promise<boolean>;
  validateForm: () => Promise<boolean>;
  resetForm: () => void;
  resetField: <K extends keyof T>(field: K) => void;
  handleSubmit: (e?: Event) => Promise<void>;
  
  // 字段绑定
  getFieldProps: <K extends keyof T>(field: K) => {
    value: T[K];
    error: string;
    touched: boolean;
    validating: boolean;
    onChange: (value: T[K]) => void;
    onBlur: () => void;
  };
}

/**
 * 表单处理Hook
 */
function useForm<T extends Record<string, any>>(
  options: UseFormOptions<T>
): UseFormReturn<T> {
  const {
    initialValues,
    rules = {},
    onSubmit,
    validateOnChange = true,
    validateOnBlur = true
  } = options;
  
  // 状态
  const values = ref<T>({ ...initialValues }) as Ref<T>;
  const errors = ref<Partial<Record<keyof T, string>>>({});
  const touched = ref<Partial<Record<keyof T, boolean>>>({});
  const validating = ref<Partial<Record<keyof T, boolean>>>({});
  const isSubmitting = ref(false);
  
  // 计算属性
  const isValid = computed(() => {
    return Object.keys(errors.value).length === 0;
  });
  
  const isDirty = computed(() => {
    return JSON.stringify(values.value) !== JSON.stringify(initialValues);
  });
  
  // 验证单个字段
  const validateField = async <K extends keyof T>(field: K): Promise<boolean> => {
    const fieldRules = rules[field];
    if (!fieldRules || fieldRules.length === 0) {
      return true;
    }
    
    validating.value[field] = true;
    const value = values.value[field];
    
    try {
      for (const rule of fieldRules) {
        // 必填验证
        if (rule.required && (value === undefined || value === null || value === '')) {
          errors.value[field] = rule.message || `${String(field)} is required`;
          return false;
        }
        
        // 自定义验证
        if (rule.validator && value !== undefined && value !== null && value !== '') {
          const result = await rule.validator(value);
          if (result !== true) {
            errors.value[field] = typeof result === 'string' ? result : (rule.message || 'Validation failed');
            return false;
          }
        }
      }
      
      // 验证通过，清除错误
      delete errors.value[field];
      return true;
    } catch (error) {
      errors.value[field] = error instanceof Error ? error.message : 'Validation error';
      return false;
    } finally {
      validating.value[field] = false;
    }
  };
  
  // 验证整个表单
  const validateForm = async (): Promise<boolean> => {
    const fieldKeys = Object.keys(values.value) as (keyof T)[];
    const validationResults = await Promise.all(
      fieldKeys.map(field => validateField(field))
    );
    
    return validationResults.every(result => result);
  };
  
  // 设置字段值
  const setFieldValue = <K extends keyof T>(field: K, value: T[K]) => {
    values.value[field] = value;
    
    if (validateOnChange) {
      validateField(field);
    }
  };
  
  // 设置字段错误
  const setFieldError = <K extends keyof T>(field: K, error: string) => {
    errors.value[field] = error;
  };
  
  // 设置字段触摸状态
  const setFieldTouched = <K extends keyof T>(field: K, isTouched: boolean) => {
    touched.value[field] = isTouched;
    
    if (isTouched && validateOnBlur) {
      validateField(field);
    }
  };
  
  // 重置表单
  const resetForm = () => {
    values.value = { ...initialValues };
    errors.value = {};
    touched.value = {};
    validating.value = {};
    isSubmitting.value = false;
  };
  
  // 重置字段
  const resetField = <K extends keyof T>(field: K) => {
    values.value[field] = initialValues[field];
    delete errors.value[field];
    delete touched.value[field];
    delete validating.value[field];
  };
  
  // 处理提交
  const handleSubmit = async (e?: Event) => {
    e?.preventDefault();
    
    isSubmitting.value = true;
    
    try {
      // 标记所有字段为已触摸
      const fieldKeys = Object.keys(values.value) as (keyof T)[];
      fieldKeys.forEach(field => {
        touched.value[field] = true;
      });
      
      // 验证表单
      const isFormValid = await validateForm();
      
      if (isFormValid && onSubmit) {
        await onSubmit(values.value);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      isSubmitting.value = false;
    }
  };
  
  // 获取字段属性
  const getFieldProps = <K extends keyof T>(field: K) => {
    return {
      value: values.value[field],
      error: errors.value[field] || '',
      touched: touched.value[field] || false,
      validating: validating.value[field] || false,
      onChange: (value: T[K]) => setFieldValue(field, value),
      onBlur: () => setFieldTouched(field, true)
    };
  };
  
  return {
    // 状态
    values,
    errors,
    touched,
    validating,
    
    // 计算属性
    isValid,
    isSubmitting,
    isDirty,
    
    // 方法
    setFieldValue,
    setFieldError,
    setFieldTouched,
    validateField,
    validateForm,
    resetForm,
    resetField,
    handleSubmit,
    getFieldProps
  };
}

export { useForm, type FormRules, type ValidationRule };
```

```typescript
// composables/useStorage.ts - 存储Composable
import { ref, watch, type Ref } from 'vue';

/**
 * 存储类型
 */
type StorageType = 'localStorage' | 'sessionStorage';

/**
 * 存储选项
 */
interface UseStorageOptions<T> {
  defaultValue?: T;
  serializer?: {
    read: (value: string) => T;
    write: (value: T) => string;
  };
  onError?: (error: Error) => void;
}

/**
 * 存储Hook
 */
function useStorage<T>(
  key: string,
  type: StorageType = 'localStorage',
  options: UseStorageOptions<T> = {}
): [Ref<T | undefined>, (value: T | undefined) => void, () => void] {
  const {
    defaultValue,
    serializer = {
      read: JSON.parse,
      write: JSON.stringify
    },
    onError
  } = options;
  
  const storage = type === 'localStorage' ? localStorage : sessionStorage;
  
  // 读取初始值
  const read = (): T | undefined => {
    try {
      const item = storage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return serializer.read(item);
    } catch (error) {
      onError?.(error instanceof Error ? error : new Error(String(error)));
      return defaultValue;
    }
  };
  
  // 写入值
  const write = (value: T | undefined) => {
    try {
      if (value === undefined) {
        storage.removeItem(key);
      } else {
        storage.setItem(key, serializer.write(value));
      }
    } catch (error) {
      onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  };
  
  // 删除值
  const remove = () => {
    try {
      storage.removeItem(key);
      storedValue.value = defaultValue;
    } catch (error) {
      onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  };
  
  const storedValue = ref<T | undefined>(read());
  
  // 监听值变化并同步到存储
  watch(
    storedValue,
    (newValue) => {
      write(newValue);
    },
    { deep: true }
  );
  
  // 监听存储变化（跨标签页同步）
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === key && e.storageArea === storage) {
        storedValue.value = read();
      }
    });
  }
  
  return [storedValue, (value: T | undefined) => { storedValue.value = value; }, remove];
}

/**
 * 本地存储Hook
 */
function useLocalStorage<T>(
  key: string,
  options?: UseStorageOptions<T>
) {
  return useStorage<T>(key, 'localStorage', options);
}

/**
 * 会话存储Hook
 */
function useSessionStorage<T>(
  key: string,
  options?: UseStorageOptions<T>
) {
  return useStorage<T>(key, 'sessionStorage', options);
}

export { useStorage, useLocalStorage, useSessionStorage };
```

## 🏪 Pinia状态管理

### 类型安全的Store定义

```typescript
// stores/user.ts - 用户状态管理
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, ApiResponse } from '@/types/global';
import { userApi } from '@/api/user';

/**
 * 用户状态接口
 */
interface UserState {
  currentUser: User | null;
  token: string | null;
  permissions: string[];
  preferences: UserPreferences;
}

interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'zh-CN' | 'en-US';
  timezone: string;
}

/**
 * 登录表单
 */
interface LoginForm {
  username: string;
  password: string;
  remember?: boolean;
}

/**
 * 用户Store（Composition API风格）
 */
export const useUserStore = defineStore('user', () => {
  // 状态
  const currentUser = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const permissions = ref<string[]>([]);
  const preferences = ref<UserPreferences>({
    theme: 'light',
    language: 'zh-CN',
    timezone: 'Asia/Shanghai'
  });
  
  // 计算属性
  const isLoggedIn = computed(() => !!currentUser.value && !!token.value);
  const isAdmin = computed(() => permissions.value.includes('admin'));
  const userRole = computed(() => currentUser.value?.role || 'guest');
  const displayName = computed(() => {
    if (!currentUser.value) return 'Guest';
    return currentUser.value.username || currentUser.value.email;
  });
  
  // 操作
  const login = async (form: LoginForm): Promise<void> => {
    try {
      const response = await userApi.login(form);
      
      if (response.success) {
        token.value = response.data.token;
        currentUser.value = response.data.user;
        permissions.value = response.data.permissions || [];
        
        // 保存token到localStorage
        if (form.remember) {
          localStorage.setItem('token', response.data.token);
        } else {
          sessionStorage.setItem('token', response.data.token);
        }
        
        // 获取用户偏好设置
        await fetchUserPreferences();
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };
  
  const logout = async (): Promise<void> => {
    try {
      if (token.value) {
        await userApi.logout();
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // 清除状态
      currentUser.value = null;
      token.value = null;
      permissions.value = [];
      
      // 清除存储
      localStorage.removeItem('token');
      sessionStorage.removeItem('token');
    }
  };
  
  const fetchUserInfo = async (): Promise<void> => {
    if (!token.value) return;
    
    try {
      const response = await userApi.getUserInfo();
      
      if (response.success) {
        currentUser.value = response.data.user;
        permissions.value = response.data.permissions || [];
      }
    } catch (error) {
      console.error('Fetch user info error:', error);
      // 如果获取用户信息失败，可能token已过期
      await logout();
    }
  };
  
  const updateProfile = async (profile: Partial<User>): Promise<void> => {
    if (!currentUser.value) return;
    
    try {
      const response = await userApi.updateProfile(profile);
      
      if (response.success) {
        currentUser.value = { ...currentUser.value, ...response.data };
      } else {
        throw new Error(response.message || 'Update profile failed');
      }
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  };
  
  const fetchUserPreferences = async (): Promise<void> => {
    if (!currentUser.value) return;
    
    try {
      const response = await userApi.getUserPreferences();
      
      if (response.success) {
        preferences.value = { ...preferences.value, ...response.data };
      }
    } catch (error) {
      console.error('Fetch user preferences error:', error);
    }
  };
  
  const updatePreferences = async (newPreferences: Partial<UserPreferences>): Promise<void> => {
    try {
      const updatedPreferences = { ...preferences.value, ...newPreferences };
      const response = await userApi.updateUserPreferences(updatedPreferences);
      
      if (response.success) {
        preferences.value = updatedPreferences;
      } else {
        throw new Error(response.message || 'Update preferences failed');
      }
    } catch (error) {
      console.error('Update preferences error:', error);
      throw error;
    }
  };
  
  const hasPermission = (permission: string): boolean => {
    return permissions.value.includes(permission) || permissions.value.includes('admin');
  };
  
  const hasAnyPermission = (permissionList: string[]): boolean => {
    return permissionList.some(permission => hasPermission(permission));
  };
  
  const hasAllPermissions = (permissionList: string[]): boolean => {
    return permissionList.every(permission => hasPermission(permission));
  };
  
  // 初始化
  const initialize = async (): Promise<void> => {
    if (token.value) {
      await fetchUserInfo();
    }
  };
  
  return {
    // 状态
    currentUser,
    token,
    permissions,
    preferences,
    
    // 计算属性
    isLoggedIn,
    isAdmin,
    userRole,
    displayName,
    
    // 操作
    login,
    logout,
    fetchUserInfo,
    updateProfile,
    fetchUserPreferences,
    updatePreferences,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    initialize
  };
});

/**
 * 应用Store（Options API风格）
 */
interface AppState {
  title: string;
  version: string;
  loading: boolean;
  sidebar: {
    collapsed: boolean;
    width: number;
  };
  breadcrumbs: BreadcrumbItem[];
  notifications: Notification[];
}

interface BreadcrumbItem {
  title: string;
  path?: string;
  disabled?: boolean;
}

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message?: string;
  duration?: number;
  timestamp: number;
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    title: 'Vue TypeScript App',
    version: '1.0.0',
    loading: false,
    sidebar: {
      collapsed: false,
      width: 240
    },
    breadcrumbs: [],
    notifications: []
  }),
  
  getters: {
    sidebarWidth: (state): number => {
      return state.sidebar.collapsed ? 64 : state.sidebar.width;
    },
    
    unreadNotifications: (state): Notification[] => {
      return state.notifications.filter(n => !n.timestamp);
    },
    
    unreadCount: (state): number => {
      return state.notifications.filter(n => !n.timestamp).length;
    }
  },
  
  actions: {
    setLoading(loading: boolean) {
      this.loading = loading;
    },
    
    toggleSidebar() {
      this.sidebar.collapsed = !this.sidebar.collapsed;
    },
    
    setSidebarCollapsed(collapsed: boolean) {
      this.sidebar.collapsed = collapsed;
    },
    
    setBreadcrumbs(breadcrumbs: BreadcrumbItem[]) {
      this.breadcrumbs = breadcrumbs;
    },
    
    addNotification(notification: Omit<Notification, 'id' | 'timestamp'>) {
      const newNotification: Notification = {
        ...notification,
        id: Date.now().toString(),
        timestamp: Date.now()
      };
      
      this.notifications.unshift(newNotification);
      
      // 自动移除通知
      if (notification.duration !== 0) {
        const duration = notification.duration || 5000;
        setTimeout(() => {
          this.removeNotification(newNotification.id);
        }, duration);
      }
    },
    
    removeNotification(id: string) {
      const index = this.notifications.findIndex(n => n.id === id);
      if (index > -1) {
        this.notifications.splice(index, 1);
      }
    },
    
    clearNotifications() {
      this.notifications = [];
    }
  }
});
```

## 🛣️ Vue Router类型安全

### 路由配置

```typescript
// router/types.ts - 路由类型定义
import type { RouteRecordRaw, RouteLocationNormalized } from 'vue-router';

/**
 * 路由元信息
 */
interface RouteMeta {
  title?: string;
  icon?: string;
  requiresAuth?: boolean;
  permissions?: string[];
  roles?: string[];
  hidden?: boolean;
  keepAlive?: boolean;
  breadcrumb?: boolean;
  affix?: boolean;
}

/**
 * 扩展路由记录
 */
interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children'> {
  meta?: RouteMeta;
  children?: AppRouteRecordRaw[];
}

/**
 * 路由名称类型
 */
type RouteNames = 
  | 'Home'
  | 'Login'
  | 'Dashboard'
  | 'UserList'
  | 'UserDetail'
  | 'Profile'
  | 'Settings'
  | 'NotFound';

/**
 * 路由参数类型映射
 */
interface RouteParamsMap {
  Home: {};
  Login: {};
  Dashboard: {};
  UserList: {
    page?: string;
    pageSize?: string;
  };
  UserDetail: {
    id: string;
  };
  Profile: {};
  Settings: {};
  NotFound: {};
}

/**
 * 路由查询参数类型映射
 */
interface RouteQueryMap {
  Home: {};
  Login: {
    redirect?: string;
  };
  Dashboard: {};
  UserList: {
    search?: string;
    status?: string;
  };
  UserDetail: {};
  Profile: {};
  Settings: {
    tab?: string;
  };
  NotFound: {};
}

export {
  type RouteMeta,
  type AppRouteRecordRaw,
  type RouteNames,
  type RouteParamsMap,
  type RouteQueryMap
};
```

```typescript
// router/index.ts - 路由配置
import { createRouter, createWebHistory, type Router } from 'vue-router';
import type { App } from 'vue';
import { useUserStore } from '@/stores/user';
import { useAppStore } from '@/stores/app';
import type { AppRouteRecordRaw } from './types';

// 导入页面组件
const Home = () => import('@/views/Home.vue');
const Login = () => import('@/views/Login.vue');
const Dashboard = () => import('@/views/Dashboard.vue');
const UserList = () => import('@/views/user/UserList.vue');
const UserDetail = () => import('@/views/user/UserDetail.vue');
const Profile = () => import('@/views/Profile.vue');
const Settings = () => import('@/views/Settings.vue');
const NotFound = () => import('@/views/NotFound.vue');

/**
 * 路由配置
 */
const routes: AppRouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '首页',
      icon: 'home'
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '登录',
      hidden: true
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: '仪表板',
      icon: 'dashboard',
      requiresAuth: true
    }
  },
  {
    path: '/users',
    name: 'UserList',
    component: UserList,
    meta: {
      title: '用户管理',
      icon: 'users',
      requiresAuth: true,
      permissions: ['user:read']
    }
  },
  {
    path: '/users/:id',
    name: 'UserDetail',
    component: UserDetail,
    meta: {
      title: '用户详情',
      requiresAuth: true,
      permissions: ['user:read'],
      hidden: true
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: '个人资料',
      requiresAuth: true
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: {
      title: '设置',
      requiresAuth: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: '页面未找到',
      hidden: true
    }
  }
];

/**
 * 创建路由实例
 */
const router: Router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

/**
 * 路由守卫
 */
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const appStore = useAppStore();
  
  // 设置页面标题
  if (to.meta?.title) {
    document.title = `${to.meta.title} - ${appStore.title}`;
  }
  
  // 设置面包屑
  const breadcrumbs = generateBreadcrumbs(to);
  appStore.setBreadcrumbs(breadcrumbs);
  
  // 检查认证
  if (to.meta?.requiresAuth && !userStore.isLoggedIn) {
    next({
      name: 'Login',
      query: { redirect: to.fullPath }
    });
    return;
  }
  
  // 检查权限
  if (to.meta?.permissions && to.meta.permissions.length > 0) {
    const hasPermission = userStore.hasAnyPermission(to.meta.permissions);
    if (!hasPermission) {
      appStore.addNotification({
        type: 'error',
        title: '访问被拒绝',
        message: '您没有访问此页面的权限'
      });
      next({ name: 'Dashboard' });
      return;
    }
  }
  
  // 检查角色
  if (to.meta?.roles && to.meta.roles.length > 0) {
    const hasRole = to.meta.roles.includes(userStore.userRole);
    if (!hasRole) {
      appStore.addNotification({
        type: 'error',
        title: '访问被拒绝',
        message: '您的角色无法访问此页面'
      });
      next({ name: 'Dashboard' });
      return;
    }
  }
  
  next();
});

/**
 * 生成面包屑
 */
function generateBreadcrumbs(route: any) {
  const breadcrumbs = [];
  const matched = route.matched;
  
  for (const match of matched) {
    if (match.meta?.title && match.meta?.breadcrumb !== false) {
      breadcrumbs.push({
        title: match.meta.title,
        path: match.path
      });
    }
  }
  
  return breadcrumbs;
}

/**
 * 安装路由
 */
export function setupRouter(app: App<Element>) {
  app.use(router);
}

export default router;
```

## 🔗 相关资源

- [Vue 3 TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Pinia TypeScript](https://pinia.vuejs.org/cookbook/typescript.html)
- [Vue Router TypeScript](https://router.vuejs.org/guide/advanced/typescript.html)
- [Vite TypeScript](https://vitejs.dev/guide/features.html#typescript)
- [Vue Use](https://vueuse.org/)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 配置Vue 3 + TypeScript开发环境
- [ ] 编写类型安全的Vue组件
- [ ] 使用Composition API创建可复用的逻辑
- [ ] 实现类型安全的状态管理
- [ ] 配置类型安全的路由系统
- [ ] 处理表单验证和数据绑定
- [ ] 集成第三方库和插件
- [ ] 优化应用性能和构建配置
- [ ] 实现响应式设计和主题切换
- [ ] 构建可维护的大型Vue应用


**下一节：** [03-Node.js后端集成.md](./03-Node.js后端集成.md)