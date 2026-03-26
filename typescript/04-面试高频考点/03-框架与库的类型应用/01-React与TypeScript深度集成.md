# React与TypeScript深度集成

> 掌握React与TypeScript的深度集成，实现类型安全的React应用开发

## 🎯 学习目标

- 掌握React组件的各种类型定义方式
- 理解Props和State的类型安全处理
- 熟练使用Hooks的TypeScript应用
- 掌握高阶组件和渲染属性的类型定义
- 理解Context API的类型应用
- 掌握状态管理库的类型集成
- 能够处理复杂的React类型场景

## 📖 React组件类型定义

### 函数组件类型定义

```typescript
import React from 'react';

// 基础函数组件
interface ButtonProps {
  children: React.ReactNode;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

// 方式1: 使用React.FC
const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary',
  size = 'medium'
}) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`btn btn-${variant} btn-${size}`}
    >
      {children}
    </button>
  );
};

// 方式2: 直接函数声明（推荐）
function ButtonDirect(props: ButtonProps): JSX.Element {
  const { children, onClick, disabled = false, variant = 'primary', size = 'medium' } = props;
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`btn btn-${variant} btn-${size}`}
    >
      {children}
    </button>
  );
}

// 方式3: 箭头函数（推荐）
const ButtonArrow = (props: ButtonProps): JSX.Element => {
  const { children, onClick, disabled = false, variant = 'primary', size = 'medium' } = props;
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`btn btn-${variant} btn-${size}`}
    >
      {children}
    </button>
  );
};

// 泛型组件
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
}

function List<T>(props: ListProps<T>): JSX.Element {
  const { items, renderItem, keyExtractor, emptyMessage = 'No items found' } = props;
  
  if (items.length === 0) {
    return <div className="empty-state">{emptyMessage}</div>;
  }
  
  return (
    <ul className="list">
      {items.map((item, index) => (
        <li key={keyExtractor(item)}>
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  );
}

// 使用泛型组件
interface User {
  id: number;
  name: string;
  email: string;
}

const UserList: React.FC<{ users: User[] }> = ({ users }) => {
  return (
    <List<User>
      items={users}
      keyExtractor={(user) => user.id}
      renderItem={(user) => (
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      )}
      emptyMessage="No users found"
    />
  );
};
```

### 类组件类型定义

```typescript
import React, { Component } from 'react';

// Props接口
interface CounterProps {
  initialValue?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  min?: number;
}

// State接口
interface CounterState {
  count: number;
  isIncrementing: boolean;
  error: string | null;
}

// 类组件定义
class Counter extends Component<CounterProps, CounterState> {
  // 默认props
  static defaultProps: Partial<CounterProps> = {
    initialValue: 0,
    step: 1,
    min: Number.MIN_SAFE_INTEGER,
    max: Number.MAX_SAFE_INTEGER
  };

  constructor(props: CounterProps) {
    super(props);
    
    this.state = {
      count: props.initialValue || 0,
      isIncrementing: false,
      error: null
    };
  }

  // 类型安全的事件处理
  private handleIncrement = (): void => {
    const { step = 1, max = Number.MAX_SAFE_INTEGER, onValueChange } = this.props;
    const newValue = this.state.count + step;
    
    if (newValue > max) {
      this.setState({ error: `Value cannot exceed ${max}` });
      return;
    }
    
    this.setState({ 
      count: newValue, 
      error: null,
      isIncrementing: true 
    }, () => {
      onValueChange?.(newValue);
      setTimeout(() => {
        this.setState({ isIncrementing: false });
      }, 200);
    });
  };

  private handleDecrement = (): void => {
    const { step = 1, min = Number.MIN_SAFE_INTEGER, onValueChange } = this.props;
    const newValue = this.state.count - step;
    
    if (newValue < min) {
      this.setState({ error: `Value cannot be less than ${min}` });
      return;
    }
    
    this.setState({ 
      count: newValue, 
      error: null 
    }, () => {
      onValueChange?.(newValue);
    });
  };

  private handleReset = (): void => {
    const { initialValue = 0, onValueChange } = this.props;
    this.setState({ 
      count: initialValue, 
      error: null,
      isIncrementing: false 
    }, () => {
      onValueChange?.(initialValue);
    });
  };

  render(): JSX.Element {
    const { count, isIncrementing, error } = this.state;
    const { min = Number.MIN_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER } = this.props;
    
    return (
      <div className="counter">
        <div className={`count ${isIncrementing ? 'incrementing' : ''}`}>
          {count}
        </div>
        
        {error && (
          <div className="error">{error}</div>
        )}
        
        <div className="controls">
          <button 
            onClick={this.handleDecrement}
            disabled={count <= min}
          >
            -
          </button>
          
          <button onClick={this.handleReset}>
            Reset
          </button>
          
          <button 
            onClick={this.handleIncrement}
            disabled={count >= max}
          >
            +
          </button>
        </div>
      </div>
    );
  }
}
```

## 🎣 Hooks的TypeScript应用

### useState Hook

```typescript
import React, { useState } from 'react';

// 基础useState使用
function BasicState(): JSX.Element {
  // TypeScript可以自动推断类型
  const [count, setCount] = useState(0); // number
  const [name, setName] = useState(''); // string
  const [isVisible, setIsVisible] = useState(false); // boolean
  
  // 显式指定类型
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<string[]>([]);
  
  return (
    <div>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <p>Visible: {isVisible ? 'Yes' : 'No'}</p>
      <p>User: {user?.name || 'Not logged in'}</p>
      <p>Items: {items.join(', ')}</p>
    </div>
  );
}

// 复杂状态管理
interface FormState {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  errors: Record<string, string>;
  isSubmitting: boolean;
}

const initialFormState: FormState = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  errors: {},
  isSubmitting: false
};

function RegistrationForm(): JSX.Element {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  
  // 类型安全的状态更新
  const updateField = (field: keyof Omit<FormState, 'errors' | 'isSubmitting'>) => 
    (value: string) => {
      setFormState(prev => ({
        ...prev,
        [field]: value,
        errors: {
          ...prev.errors,
          [field]: '' // 清除该字段的错误
        }
      }));
    };
  
  const setError = (field: string, message: string) => {
    setFormState(prev => ({
      ...prev,
      errors: {
        ...prev.errors,
        [field]: message
      }
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, isSubmitting: true }));
    
    try {
      // 表单验证和提交逻辑
      await submitForm(formState);
    } catch (error) {
      console.error('Form submission failed:', error);
    } finally {
      setFormState(prev => ({ ...prev, isSubmitting: false }));
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* 表单字段 */}
    </form>
  );
}

// 状态更新函数类型
type SetState<T> = React.Dispatch<React.SetStateAction<T>>;

// 自定义Hook示例
function useToggle(initialValue: boolean = false): [boolean, () => void, SetState<boolean>] {
  const [value, setValue] = useState(initialValue);
  
  const toggle = () => setValue(prev => !prev);
  
  return [value, toggle, setValue];
}
```

### useEffect Hook

```typescript
import React, { useState, useEffect, useRef } from 'react';

// 基础useEffect使用
function DataFetcher(): JSX.Element {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    let isCancelled = false;
    
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/users');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users: User[] = await response.json();
        
        if (!isCancelled) {
          setData(users);
          setError(null);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : 'An error occurred');
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };
    
    fetchData();
    
    // 清理函数
    return () => {
      isCancelled = true;
    };
  }, []); // 空依赖数组
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      {data.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

// 带依赖的useEffect
interface SearchProps {
  query: string;
  filters: Record<string, any>;
}

function SearchResults({ query, filters }: SearchProps): JSX.Element {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  
  useEffect(() => {
    // 取消之前的请求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // 创建新的AbortController
    abortControllerRef.current = new AbortController();
    
    const searchData = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      
      try {
        setLoading(true);
        
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ query, filters }),
          signal: abortControllerRef.current?.signal
        });
        
        if (!response.ok) {
          throw new Error('Search failed');
        }
        
        const data: SearchResult[] = await response.json();
        setResults(data);
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Search error:', error);
        }
      } finally {
        setLoading(false);
      }
    };
    
    // 防抖处理
    const timeoutId = setTimeout(searchData, 300);
    
    return () => {
      clearTimeout(timeoutId);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [query, filters]); // 依赖数组
  
  return (
    <div>
      {loading && <div>Searching...</div>}
      {results.map(result => (
        <div key={result.id}>{result.title}</div>
      ))}
    </div>
  );
}
```

### 自定义Hooks

```typescript
import { useState, useEffect, useCallback, useRef } from 'react';

// 数据获取Hook
interface UseApiOptions<T> {
  initialData?: T;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
  dependencies?: any[];
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

function useApi<T>(
  url: string, 
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  const { initialData = null, onSuccess, onError, dependencies = [] } = options;
  
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  
  const fetchData = useCallback(async () => {
    // 取消之前的请求
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    abortControllerRef.current = new AbortController();
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(url, {
        signal: abortControllerRef.current.signal
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result: T = await response.json();
      setData(result);
      onSuccess?.(result);
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        const error = err instanceof Error ? err : new Error('Unknown error');
        setError(error);
        onError?.(error);
      }
    } finally {
      setLoading(false);
    }
  }, [url, onSuccess, onError]);
  
  useEffect(() => {
    fetchData();
    
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData, ...dependencies]);
  
  return { data, loading, error, refetch: fetchData };
}

// 本地存储Hook
function useLocalStorage<T>(
  key: string, 
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // 获取初始值
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });
  
  // 设置值的函数
  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      // 允许函数式更新
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };
  
  return [storedValue, setValue];
}

// 防抖Hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

// 窗口尺寸Hook
interface WindowSize {
  width: number;
  height: number;
}

function useWindowSize(): WindowSize {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: window.innerWidth,
    height: window.innerHeight
  });
  
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return windowSize;
}

// 使用自定义Hooks
function UserProfile({ userId }: { userId: string }): JSX.Element {
  const { data: user, loading, error } = useApi<User>(`/api/users/${userId}`);
  const [preferences, setPreferences] = useLocalStorage('userPreferences', {
    theme: 'light',
    language: 'en'
  });
  const windowSize = useWindowSize();
  
  if (loading) return <div>Loading user...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return <div>User not found</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Window size: {windowSize.width} x {windowSize.height}</p>
      <p>Theme: {preferences.theme}</p>
    </div>
  );
}
```

## 🔄 高阶组件（HOC）类型定义

```typescript
import React, { ComponentType } from 'react';

// 基础HOC类型定义
type WithLoadingProps = {
  loading?: boolean;
};

// HOC实现
function withLoading<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P & WithLoadingProps> {
  const WithLoadingComponent = (props: P & WithLoadingProps) => {
    const { loading, ...restProps } = props;
    
    if (loading) {
      return (
        <div className="loading-spinner">
          <div>Loading...</div>
        </div>
      );
    }
    
    return <WrappedComponent {...(restProps as P)} />;
  };
  
  WithLoadingComponent.displayName = `withLoading(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithLoadingComponent;
}

// 认证HOC
interface WithAuthProps {
  user?: User | null;
  onUnauthorized?: () => void;
}

function withAuth<P extends object>(
  WrappedComponent: ComponentType<P>,
  options: { redirectTo?: string; requireRoles?: string[] } = {}
): ComponentType<P & WithAuthProps> {
  const WithAuthComponent = (props: P & WithAuthProps) => {
    const { user, onUnauthorized, ...restProps } = props;
    const { redirectTo = '/login', requireRoles = [] } = options;
    
    // 检查用户是否已登录
    if (!user) {
      onUnauthorized?.();
      return (
        <div className="unauthorized">
          <p>Please log in to access this content.</p>
          <a href={redirectTo}>Go to Login</a>
        </div>
      );
    }
    
    // 检查用户角色
    if (requireRoles.length > 0 && !requireRoles.some(role => user.roles?.includes(role))) {
      return (
        <div className="forbidden">
          <p>You don't have permission to access this content.</p>
        </div>
      );
    }
    
    return <WrappedComponent {...(restProps as P)} />;
  };
  
  WithAuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithAuthComponent;
}

// 错误边界HOC
interface WithErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface WithErrorBoundaryProps {
  fallback?: ComponentType<{ error?: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

function withErrorBoundary<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P & WithErrorBoundaryProps> {
  class WithErrorBoundaryComponent extends React.Component<
    P & WithErrorBoundaryProps,
    WithErrorBoundaryState
  > {
    constructor(props: P & WithErrorBoundaryProps) {
      super(props);
      this.state = { hasError: false };
    }
    
    static getDerivedStateFromError(error: Error): WithErrorBoundaryState {
      return { hasError: true, error };
    }
    
    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
      this.props.onError?.(error, errorInfo);
    }
    
    resetError = () => {
      this.setState({ hasError: false, error: undefined });
    };
    
    render() {
      if (this.state.hasError) {
        const { fallback: Fallback } = this.props;
        
        if (Fallback) {
          return <Fallback error={this.state.error} resetError={this.resetError} />;
        }
        
        return (
          <div className="error-boundary">
            <h2>Something went wrong.</h2>
            <details style={{ whiteSpace: 'pre-wrap' }}>
              {this.state.error?.toString()}
            </details>
            <button onClick={this.resetError}>Try again</button>
          </div>
        );
      }
      
      const { fallback, onError, ...restProps } = this.props;
      return <WrappedComponent {...(restProps as P)} />;
    }
  }
  
  WithErrorBoundaryComponent.displayName = `withErrorBoundary(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return WithErrorBoundaryComponent;
}

// 组合多个HOC
function compose<T>(...fns: Array<(arg: T) => T>) {
  return (arg: T) => fns.reduceRight((acc, fn) => fn(acc), arg);
}

// 使用HOC
interface UserListProps {
  users: User[];
  onUserClick: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ users, onUserClick }) => {
  return (
    <div className="user-list">
      {users.map(user => (
        <div key={user.id} onClick={() => onUserClick(user)}>
          {user.name}
        </div>
      ))}
    </div>
  );
};

// 应用多个HOC
const EnhancedUserList = compose(
  withErrorBoundary,
  withAuth,
  withLoading
)(UserList);

// 使用增强后的组件
function App(): JSX.Element {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  
  return (
    <EnhancedUserList
      users={users}
      loading={loading}
      user={user}
      onUserClick={(user) => console.log('User clicked:', user)}
      onUnauthorized={() => console.log('User not authorized')}
      onError={(error) => console.error('Component error:', error)}
    />
  );
}
```

## 🎯 Context API类型应用

```typescript
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// 主题Context
interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  fonts: {
    body: string;
    heading: string;
  };
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
}

const lightTheme: Theme = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    background: '#ffffff',
    text: '#333333'
  },
  fonts: {
    body: 'Arial, sans-serif',
    heading: 'Georgia, serif'
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px'
  }
};

const darkTheme: Theme = {
  colors: {
    primary: '#0d6efd',
    secondary: '#6c757d',
    background: '#121212',
    text: '#ffffff'
  },
  fonts: {
    body: 'Arial, sans-serif',
    heading: 'Georgia, serif'
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px'
  }
};

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 自定义Hook用于使用主题
function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// 主题Provider
interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: 'light' | 'dark';
}

function ThemeProvider({ children, initialTheme = 'light' }: ThemeProviderProps): JSX.Element {
  const [isDark, setIsDark] = React.useState(initialTheme === 'dark');
  
  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };
  
  const theme = isDark ? darkTheme : lightTheme;
  
  const value: ThemeContextType = {
    theme,
    isDark,
    toggleTheme
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// 用户Context（使用useReducer）
interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

type UserAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: Partial<User> };

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null
      };
    
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        loading: false,
        error: action.payload
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        loading: false,
        error: null
      };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null
      };
    
    default:
      return state;
  }
}

interface UserContextType {
  state: UserState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// 自定义Hook
function useUser(): UserContextType {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

// 用户Provider
interface UserProviderProps {
  children: ReactNode;
}

function UserProvider({ children }: UserProviderProps): JSX.Element {
  const [state, dispatch] = useReducer(userReducer, {
    user: null,
    loading: false,
    error: null
  });
  
  const login = async (email: string, password: string) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      if (!response.ok) {
        throw new Error('Login failed');
      }
      
      const user: User = await response.json();
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ 
        type: 'LOGIN_FAILURE', 
        payload: error instanceof Error ? error.message : 'Login failed' 
      });
    }
  };
  
  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };
  
  const updateUser = (updates: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: updates });
  };
  
  const value: UserContextType = {
    state,
    login,
    logout,
    updateUser
  };
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

// 组合多个Provider
interface AppProvidersProps {
  children: ReactNode;
}

function AppProviders({ children }: AppProvidersProps): JSX.Element {
  return (
    <ThemeProvider>
      <UserProvider>
        {children}
      </UserProvider>
    </ThemeProvider>
  );
}

// 使用Context的组件
function Header(): JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { state: userState, logout } = useUser();
  
  return (
    <header style={{ backgroundColor: theme.colors.background, color: theme.colors.text }}>
      <h1>My App</h1>
      
      <div>
        <button onClick={toggleTheme}>
          Switch to {theme === lightTheme ? 'Dark' : 'Light'} Theme
        </button>
        
        {userState.user ? (
          <div>
            <span>Welcome, {userState.user.name}!</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div>Please log in</div>
        )}
      </div>
    </header>
  );
}
```

## 🏪 状态管理库集成

### Redux Toolkit集成

```typescript
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// 用户状态
interface User {
  id: string;
  name: string;
  email: string;
}

interface UserState {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

const initialUserState: UserState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null
};

const userSlice = createSlice({
  name: 'user',
  initialState: initialUserState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<{ id: string; updates: Partial<User> }>) => {
      const { id, updates } = action.payload;
      const userIndex = state.users.findIndex(user => user.id === id);
      if (userIndex !== -1) {
        state.users[userIndex] = { ...state.users[userIndex], ...updates };
      }
      if (state.currentUser?.id === id) {
        state.currentUser = { ...state.currentUser, ...updates };
      }
    },
    removeUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter(user => user.id !== action.payload);
      if (state.currentUser?.id === action.payload) {
        state.currentUser = null;
      }
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
    }
  }
});

// 异步操作
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk(
  'user/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const users: User[] = await response.json();
      return users;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

export const createUser = createAsyncThunk(
  'user/createUser',
  async (userData: Omit<User, 'id'>, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      
      const user: User = await response.json();
      return user;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

// 处理异步操作
const userSliceWithAsync = createSlice({
  name: 'user',
  initialState: initialUserState,
  reducers: userSlice.reducers,
  extraReducers: (builder) => {
    builder
      // fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // createUser
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

// Store配置
export const store = configureStore({
  reducer: {
    user: userSliceWithAsync.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 类型化的hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// 导出actions
export const {
  setLoading,
  setError,
  setUsers,
  addUser,
  updateUser,
  removeUser,
  setCurrentUser
} = userSliceWithAsync.actions;

// 选择器
export const selectUsers = (state: RootState) => state.user.users;
export const selectCurrentUser = (state: RootState) => state.user.currentUser;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectUserError = (state: RootState) => state.user.error;
export const selectUserById = (id: string) => (state: RootState) => 
  state.user.users.find(user => user.id === id);

// 使用Redux的组件
function UserManagement(): JSX.Element {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const loading = useAppSelector(selectUserLoading);
  const error = useAppSelector(selectUserError);
  
  React.useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  
  const handleCreateUser = async (userData: Omit<User, 'id'>) => {
    await dispatch(createUser(userData));
  };
  
  const handleUpdateUser = (id: string, updates: Partial<User>) => {
    dispatch(updateUser({ id, updates }));
  };
  
  const handleRemoveUser = (id: string) => {
    dispatch(removeUser(id));
  };
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h2>User Management</h2>
      {users.map(user => (
        <div key={user.id}>
          <span>{user.name} ({user.email})</span>
          <button onClick={() => handleUpdateUser(user.id, { name: user.name + ' (Updated)' })}>
            Update
          </button>
          <button onClick={() => handleRemoveUser(user.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
```

### Zustand集成

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// 用户Store
interface UserStore {
  // 状态
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  
  // 操作
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  removeUser: (id: string) => void;
  setCurrentUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // 异步操作
  fetchUsers: () => Promise<void>;
  createUser: (userData: Omit<User, 'id'>) => Promise<void>;
}

export const useUserStore = create<UserStore>()()
  devtools(
    persist(
      immer((set, get) => ({
        // 初始状态
        users: [],
        currentUser: null,
        loading: false,
        error: null,
        
        // 同步操作
        setUsers: (users) => set((state) => {
          state.users = users;
        }),
        
        addUser: (user) => set((state) => {
          state.users.push(user);
        }),
        
        updateUser: (id, updates) => set((state) => {
          const userIndex = state.users.findIndex(user => user.id === id);
          if (userIndex !== -1) {
            Object.assign(state.users[userIndex], updates);
          }
          if (state.currentUser?.id === id) {
            Object.assign(state.currentUser, updates);
          }
        }),
        
        removeUser: (id) => set((state) => {
          state.users = state.users.filter(user => user.id !== id);
          if (state.currentUser?.id === id) {
            state.currentUser = null;
          }
        }),
        
        setCurrentUser: (user) => set((state) => {
          state.currentUser = user;
        }),
        
        setLoading: (loading) => set((state) => {
          state.loading = loading;
        }),
        
        setError: (error) => set((state) => {
          state.error = error;
        }),
        
        // 异步操作
        fetchUsers: async () => {
          const { setLoading, setError, setUsers } = get();
          
          try {
            setLoading(true);
            setError(null);
            
            const response = await fetch('/api/users');
            if (!response.ok) {
              throw new Error('Failed to fetch users');
            }
            
            const users: User[] = await response.json();
            setUsers(users);
          } catch (error) {
            setError(error instanceof Error ? error.message : 'Unknown error');
          } finally {
            setLoading(false);
          }
        },
        
        createUser: async (userData) => {
          const { setLoading, setError, addUser } = get();
          
          try {
            setLoading(true);
            setError(null);
            
            const response = await fetch('/api/users', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(userData)
            });
            
            if (!response.ok) {
              throw new Error('Failed to create user');
            }
            
            const user: User = await response.json();
            addUser(user);
          } catch (error) {
            setError(error instanceof Error ? error.message : 'Unknown error');
          } finally {
            setLoading(false);
          }
        }
      })),
      {
        name: 'user-store',
        partialize: (state) => ({ 
          currentUser: state.currentUser 
        })
      }
    ),
    {
      name: 'user-store'
    }
  );

// 选择器
export const useUsers = () => useUserStore(state => state.users);
export const useCurrentUser = () => useUserStore(state => state.currentUser);
export const useUserLoading = () => useUserStore(state => state.loading);
export const useUserError = () => useUserStore(state => state.error);
export const useUserActions = () => useUserStore(state => ({
  setUsers: state.setUsers,
  addUser: state.addUser,
  updateUser: state.updateUser,
  removeUser: state.removeUser,
  setCurrentUser: state.setCurrentUser,
  fetchUsers: state.fetchUsers,
  createUser: state.createUser
}));

// 使用Zustand的组件
function UserList(): JSX.Element {
  const users = useUsers();
  const loading = useUserLoading();
  const error = useUserError();
  const { fetchUsers, updateUser, removeUser } = useUserActions();
  
  React.useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h2>Users</h2>
      {users.map(user => (
        <div key={user.id}>
          <span>{user.name} ({user.email})</span>
          <button onClick={() => updateUser(user.id, { name: user.name + ' (Updated)' })}>
            Update
          </button>
          <button onClick={() => removeUser(user.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
```

## 🎯 经典面试题解析

### 面试题1：实现类型安全的表单Hook

```typescript
// 题目：实现一个类型安全的表单管理Hook

type FormErrors<T> = {
  [K in keyof T]?: string;
};

type FormTouched<T> = {
  [K in keyof T]?: boolean;
};

interface UseFormOptions<T> {
  initialValues: T;
  validate?: (values: T) => FormErrors<T>;
  onSubmit: (values: T) => void | Promise<void>;
}

interface UseFormReturn<T> {
  values: T;
  errors: FormErrors<T>;
  touched: FormTouched<T>;
  isSubmitting: boolean;
  isValid: boolean;
  handleChange: <K extends keyof T>(field: K) => (value: T[K]) => void;
  handleBlur: <K extends keyof T>(field: K) => () => void;
  handleSubmit: (e: React.FormEvent) => void;
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldError: <K extends keyof T>(field: K, error: string) => void;
  resetForm: () => void;
}

function useForm<T extends Record<string, any>>(options: UseFormOptions<T>): UseFormReturn<T> {
  const { initialValues, validate, onSubmit } = options;
  
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [touched, setTouched] = useState<FormTouched<T>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 验证表单
  const validateForm = useCallback((formValues: T): FormErrors<T> => {
    if (validate) {
      return validate(formValues);
    }
    return {};
  }, [validate]);
  
  // 检查表单是否有效
  const isValid = useMemo(() => {
    const formErrors = validateForm(values);
    return Object.keys(formErrors).length === 0;
  }, [values, validateForm]);
  
  // 处理字段变化
  const handleChange = useCallback(<K extends keyof T>(field: K) => (value: T[K]) => {
    setValues(prev => ({ ...prev, [field]: value }));
    
    // 如果字段已经被触摸过，立即验证
    if (touched[field]) {
      const newValues = { ...values, [field]: value };
      const formErrors = validateForm(newValues);
      setErrors(prev => ({ ...prev, [field]: formErrors[field] }));
    }
  }, [values, touched, validateForm]);
  
  // 处理字段失焦
  const handleBlur = useCallback(<K extends keyof T>(field: K) => () => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // 验证当前字段
    const formErrors = validateForm(values);
    setErrors(prev => ({ ...prev, [field]: formErrors[field] }));
  }, [values, validateForm]);
  
  // 处理表单提交
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 标记所有字段为已触摸
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key as keyof T] = true;
      return acc;
    }, {} as FormTouched<T>);
    setTouched(allTouched);
    
    // 验证表单
    const formErrors = validateForm(values);
    setErrors(formErrors);
    
    // 如果有错误，不提交
    if (Object.keys(formErrors).length > 0) {
      return;
    }
    
    try {
      setIsSubmitting(true);
      await onSubmit(values);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [values, validateForm, onSubmit]);
  
  // 设置字段值
  const setFieldValue = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setValues(prev => ({ ...prev, [field]: value }));
  }, []);
  
  // 设置字段错误
  const setFieldError = useCallback(<K extends keyof T>(field: K, error: string) => {
    setErrors(prev => ({ ...prev, [field]: error }));
  }, []);
  
  // 重置表单
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);
  
  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldError,
    resetForm
  };
}

// 使用示例
interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

function LoginComponent(): JSX.Element {
  const form = useForm<LoginForm>({
    initialValues: {
      email: '',
      password: '',
      rememberMe: false
    },
    validate: (values) => {
      const errors: FormErrors<LoginForm> = {};
      
      if (!values.email) {
        errors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = 'Invalid email format';
      }
      
      if (!values.password) {
        errors.password = 'Password is required';
      } else if (values.password.length < 6) {
        errors.password = 'Password must be at least 6 characters';
      }
      
      return errors;
    },
    onSubmit: async (values) => {
      console.log('Submitting:', values);
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  });
  
  return (
    <form onSubmit={form.handleSubmit}>
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={form.values.email}
          onChange={(e) => form.handleChange('email')(e.target.value)}
          onBlur={form.handleBlur('email')}
        />
        {form.touched.email && form.errors.email && (
          <div className="error">{form.errors.email}</div>
        )}
      </div>
      
      <div>
        <label>Password:</label>
        <input
          type="password"
          value={form.values.password}
          onChange={(e) => form.handleChange('password')(e.target.value)}
          onBlur={form.handleBlur('password')}
        />
        {form.touched.password && form.errors.password && (
          <div className="error">{form.errors.password}</div>
        )}
      </div>
      
      <div>
        <label>
          <input
            type="checkbox"
            checked={form.values.rememberMe}
            onChange={(e) => form.handleChange('rememberMe')(e.target.checked)}
          />
          Remember me
        </label>
      </div>
      
      <button type="submit" disabled={!form.isValid || form.isSubmitting}>
        {form.isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}

// 解析：
// 1. 使用泛型确保类型安全
// 2. 提供完整的表单状态管理
// 3. 支持字段级验证和表单级验证
// 4. 处理异步提交和错误状态
// 5. 提供灵活的API用于各种表单场景
```

### 面试题2：实现类型安全的事件系统

```typescript
// 题目：实现一个类型安全的事件发射器

type EventMap = Record<string, any[]>;

class TypedEventEmitter<T extends EventMap> {
  private listeners: {
    [K in keyof T]?: Array<(...args: T[K]) => void>;
  } = {};

  // 添加事件监听器
  on<K extends keyof T>(event: K, listener: (...args: T[K]) => void): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]!.push(listener);
    
    // 返回取消监听的函数
    return () => this.off(event, listener);
  }

  // 移除事件监听器
  off<K extends keyof T>(event: K, listener: (...args: T[K]) => void): void {
    const eventListeners = this.listeners[event];
    if (eventListeners) {
      const index = eventListeners.indexOf(listener);
      if (index > -1) {
        eventListeners.splice(index, 1);
      }
    }
  }

  // 触发事件
  emit<K extends keyof T>(event: K, ...args: T[K]): void {
    const eventListeners = this.listeners[event];
    if (eventListeners) {
      eventListeners.forEach(listener => {
        try {
          listener(...args);
        } catch (error) {
          console.error(`Error in event listener for ${String(event)}:`, error);
        }
      });
    }
  }

  // 只监听一次
  once<K extends keyof T>(event: K, listener: (...args: T[K]) => void): () => void {
    const onceListener = (...args: T[K]) => {
      this.off(event, onceListener);
      listener(...args);
    };
    
    return this.on(event, onceListener);
  }

  // 移除所有监听器
  removeAllListeners<K extends keyof T>(event?: K): void {
    if (event) {
      delete this.listeners[event];
    } else {
      this.listeners = {};
    }
  }

  // 获取监听器数量
  listenerCount<K extends keyof T>(event: K): number {
    return this.listeners[event]?.length || 0;
  }
}

// 定义应用事件类型
interface AppEvents {
  'user:login': [user: User];
  'user:logout': [];
  'user:update': [user: User, changes: Partial<User>];
  'notification:show': [message: string, type: 'info' | 'success' | 'warning' | 'error'];
  'route:change': [from: string, to: string];
}

// 创建类型安全的事件发射器
const appEvents = new TypedEventEmitter<AppEvents>();

// React Hook封装
function useEventListener<K extends keyof AppEvents>(
  event: K,
  listener: (...args: AppEvents[K]) => void,
  deps: React.DependencyList = []
): void {
  const listenerRef = useRef(listener);
  listenerRef.current = listener;
  
  useEffect(() => {
    const stableListener = (...args: AppEvents[K]) => {
      listenerRef.current(...args);
    };
    
    const unsubscribe = appEvents.on(event, stableListener);
    return unsubscribe;
  }, [event, ...deps]);
}

function useEventEmitter() {
  return {
    emit: appEvents.emit.bind(appEvents),
    on: appEvents.on.bind(appEvents),
    off: appEvents.off.bind(appEvents),
    once: appEvents.once.bind(appEvents)
  };
}

// 使用示例
function UserProfile(): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const { emit } = useEventEmitter();
  
  // 监听用户登录事件
  useEventListener('user:login', (loggedInUser) => {
    setUser(loggedInUser);
  });
  
  // 监听用户更新事件
  useEventListener('user:update', (updatedUser, changes) => {
    if (user?.id === updatedUser.id) {
      setUser(updatedUser);
    }
  });
  
  const handleLogin = () => {
    const newUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      roles: ['user']
    };
    
    emit('user:login', newUser);
    emit('notification:show', 'Welcome back!', 'success');
  };
  
  const handleLogout = () => {
    emit('user:logout');
    emit('notification:show', 'You have been logged out', 'info');
    setUser(null);
  };
  
  return (
    <div>
      {user ? (
        <div>
          <h2>Welcome, {user.name}!</h2>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <h2>Please log in</h2>
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
}

// 解析：
// 1. 使用泛型约束确保事件类型安全
// 2. 提供完整的事件监听器管理功能
// 3. 集成React Hooks实现组件级事件处理
// 4. 支持一次性监听和自动清理
// 5. 错误处理和边界情况处理
```

### 面试题3：实现高阶组件类型推断

```typescript
// 题目：实现一个能够正确推断Props类型的高阶组件

// 工具类型：提取组件的Props类型
type ComponentProps<T> = T extends React.ComponentType<infer P> ? P : never;

// 工具类型：排除特定属性
type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

// 注入属性的类型
interface InjectedProps {
  loading: boolean;
  error: string | null;
  retry: () => void;
}

// 高阶组件选项
interface WithAsyncDataOptions {
  loadingComponent?: React.ComponentType;
  errorComponent?: React.ComponentType<{ error: string; retry: () => void }>;
}

// 高阶组件实现
function withAsyncData<
  TData,
  TProps extends InjectedProps,
  TComponent extends React.ComponentType<TProps>
>(
  fetchData: () => Promise<TData>,
  options: WithAsyncDataOptions = {}
) {
  return function <P extends TProps>(
    WrappedComponent: React.ComponentType<P>
  ): React.ComponentType<Omit<P, keyof InjectedProps> & { data?: TData }> {
    
    const WithAsyncDataComponent = (props: Omit<P, keyof InjectedProps> & { data?: TData }) => {
      const [data, setData] = useState<TData | null>(null);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState<string | null>(null);
      
      const loadData = useCallback(async () => {
        try {
          setLoading(true);
          setError(null);
          const result = await fetchData();
          setData(result);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
          setLoading(false);
        }
      }, []);
      
      const retry = useCallback(() => {
        loadData();
      }, [loadData]);
      
      useEffect(() => {
        loadData();
      }, [loadData]);
      
      // 显示加载状态
      if (loading) {
        const { loadingComponent: LoadingComponent } = options;
        if (LoadingComponent) {
          return <LoadingComponent />;
        }
        return <div>Loading...</div>;
      }
      
      // 显示错误状态
      if (error) {
        const { errorComponent: ErrorComponent } = options;
        if (ErrorComponent) {
          return <ErrorComponent error={error} retry={retry} />;
        }
        return (
          <div>
            <p>Error: {error}</p>
            <button onClick={retry}>Retry</button>
          </div>
        );
      }
      
      // 渲染包装的组件
      const injectedProps: InjectedProps = {
        loading,
        error,
        retry
      };
      
      return (
        <WrappedComponent 
          {...(props as P)} 
          {...injectedProps}
          data={data}
        />
      );
    };
    
    WithAsyncDataComponent.displayName = `withAsyncData(${WrappedComponent.displayName || WrappedComponent.name})`;
    
    return WithAsyncDataComponent;
  };
}

// 使用示例
interface UserListProps extends InjectedProps {
  data?: User[];
  onUserClick: (user: User) => void;
}

const UserListComponent: React.FC<UserListProps> = ({ 
  data = [], 
  loading, 
  error, 
  retry, 
  onUserClick 
}) => {
  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error} <button onClick={retry}>Retry</button></div>;
  
  return (
    <div>
      <h2>Users ({data.length})</h2>
      {data.map(user => (
        <div key={user.id} onClick={() => onUserClick(user)}>
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
};

// 应用高阶组件
const EnhancedUserList = withAsyncData<User[], UserListProps, typeof UserListComponent>(
  async () => {
    const response = await fetch('/api/users');
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },
  {
    loadingComponent: () => <div className="spinner">Loading...</div>,
    errorComponent: ({ error, retry }) => (
      <div className="error-state">
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button onClick={retry}>Try Again</button>
      </div>
    )
  }
)(UserListComponent);

// 使用增强后的组件（注意：不需要传递loading、error、retry等属性）
function App(): JSX.Element {
  const handleUserClick = (user: User) => {
    console.log('User clicked:', user);
  };
  
  return (
    <div>
      <h1>My App</h1>
      <EnhancedUserList onUserClick={handleUserClick} />
    </div>
  );
}

// 解析：
// 1. 使用条件类型和infer关键字提取组件Props类型
// 2. 正确处理泛型约束和类型推断
// 3. 使用Omit工具类型排除注入的属性
// 4. 提供灵活的配置选项
// 5. 保持组件的displayName用于调试
```

## 💡 面试技巧

### 回答策略

1. **展示类型安全意识**
   - 强调TypeScript在React开发中的价值
   - 说明如何避免运行时错误
   - 展示对类型推断的理解

2. **实际项目经验**
   - 分享具体的项目案例
   - 说明遇到的问题和解决方案
   - 展示对性能优化的考虑

3. **最佳实践**
   - 组件设计原则
   - 状态管理策略
   - 错误处理方案

### 常见陷阱

1. **过度使用React.FC**
   ```typescript
   // ❌ 不推荐
   const Component: React.FC<Props> = ({ children }) => {
     return <div>{children}</div>;
   };
   
   // ✅ 推荐
   function Component({ children }: Props): JSX.Element {
     return <div>{children}</div>;
   }
   ```

2. **忽略事件类型**
   ```typescript
   // ❌ 不推荐
   const handleClick = (e: any) => {
     e.preventDefault();
   };
   
   // ✅ 推荐
   const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
     e.preventDefault();
   };
   ```

3. **不正确的Ref类型**
   ```typescript
   // ❌ 不推荐
   const ref = useRef<any>(null);
   
   // ✅ 推荐
   const ref = useRef<HTMLDivElement>(null);
   ```

### 加分回答

1. **性能优化**
   - 使用React.memo和useMemo
   - 正确的依赖数组
   - 避免不必要的重渲染

2. **错误边界**
   - 实现类型安全的错误边界
   - 错误恢复策略
   - 错误上报机制

3. **测试策略**
   - 组件单元测试
   - 类型测试
   - 集成测试

## 🏋️ 练习题

### 基础练习

1. **实现类型安全的Modal组件**
   - 支持不同尺寸和位置
   - 可配置的关闭行为
   - 键盘事件处理

2. **创建通用的数据表格组件**
   - 支持排序和筛选
   - 分页功能
   - 自定义列渲染

3. **实现拖拽排序列表**
   - 类型安全的拖拽事件
   - 动画效果
   - 回调函数类型定义

### 进阶练习

1. **设计状态机Hook**
   - 类型安全的状态转换
   - 副作用处理
   - 状态历史记录

2. **实现虚拟滚动组件**
   - 性能优化
   - 动态高度支持
   - 类型安全的渲染函数

3. **创建表单构建器**
   - 动态表单生成
   - 验证规则引擎
   - 条件显示逻辑

## 📚 扩展阅读

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Deep Dive - React](https://basarat.gitbook.io/typescript/tsx)
- [React Hooks in TypeScript](https://fettblog.eu/typescript-react/hooks/)
- [Advanced React Component Patterns](https://kentcdodds.com/blog/advanced-react-component-patterns)

## ✅ 学习检查清单

- [ ] 掌握函数组件和类组件的类型定义
- [ ] 理解Props和State的类型安全处理
- [ ] 熟练使用各种Hooks的TypeScript应用
- [ ] 能够实现类型安全的高阶组件
- [ ] 掌握Context API的类型定义
- [ ] 了解状态管理库的TypeScript集成
- [ ] 能够处理复杂的事件类型
- [ ] 理解组件性能优化的类型考虑
- [ ] 掌握错误边界的类型安全实现
- [ ] 能够编写类型安全的自定义Hooks


**导航**
- [上一节：框架与库的类型应用概述](../README.md)
- [下一节：Vue 3与TypeScript集成](./02-Vue3与TypeScript集成.md)