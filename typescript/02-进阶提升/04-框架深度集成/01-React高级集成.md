# React高级集成

**重要等级：⭐️⭐️⭐️⭐️⭐️**

## 🎯 学习目标

通过本节学习，你将：
- 掌握React与TypeScript的深度集成技巧
- 学会高级组件类型定义和泛型应用
- 理解React Hooks的TypeScript最佳实践
- 掌握状态管理的类型安全实现
- 学会性能优化的TypeScript技巧
- 理解服务端渲染（SSR）的类型处理
- 掌握React生态系统的TypeScript集成
- 学会构建类型安全的组件库

## 🚀 高级组件类型定义

### 泛型组件设计

```typescript
// components/GenericComponents.tsx - 泛型组件设计
import React, { ReactNode, ComponentProps, ElementType } from 'react';

/**
 * 泛型列表组件
 */
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string | number;
  emptyComponent?: ReactNode;
  loading?: boolean;
  onItemClick?: (item: T, index: number) => void;
  className?: string;
}

function List<T>({ 
  items, 
  renderItem, 
  keyExtractor, 
  emptyComponent, 
  loading, 
  onItemClick,
  className 
}: ListProps<T>) {
  if (loading) {
    return <div className="loading">Loading...</div>;
  }
  
  if (items.length === 0) {
    return <div className="empty">{emptyComponent || 'No items found'}</div>;
  }
  
  return (
    <div className={className}>
      {items.map((item, index) => (
        <div 
          key={keyExtractor(item, index)}
          onClick={() => onItemClick?.(item, index)}
          className="list-item"
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}

// 使用示例
interface User {
  id: number;
  name: string;
  email: string;
}

const UserList: React.FC = () => {
  const users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ];
  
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
      onItemClick={(user) => console.log('Clicked:', user.name)}
    />
  );
};

/**
 * 多态组件（Polymorphic Component）
 */
type PolymorphicRef<C extends ElementType> = ComponentProps<C>['ref'];

type PolymorphicComponentProp<C extends ElementType, Props = {}> = {
  as?: C;
} & Props & Omit<ComponentProps<C>, keyof Props | 'as'>;

type PolymorphicComponent<C extends ElementType, Props = {}> = <T extends ElementType = C>(
  props: PolymorphicComponentProp<T, Props> & { ref?: PolymorphicRef<T> }
) => ReactNode;

interface BoxOwnProps {
  color?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  children: ReactNode;
}

const Box: PolymorphicComponent<'div', BoxOwnProps> = React.forwardRef(
  <C extends ElementType = 'div'>(
    { as, color = 'primary', size = 'medium', children, className, ...props }: PolymorphicComponentProp<C, BoxOwnProps>,
    ref?: PolymorphicRef<C>
  ) => {
    const Component = as || 'div';
    
    return (
      <Component
        ref={ref}
        className={`box box--${color} box--${size} ${className || ''}`}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

// 使用示例
const PolymorphicExample: React.FC = () => {
  return (
    <div>
      {/* 作为div使用 */}
      <Box color="primary" size="large">
        This is a div box
      </Box>
      
      {/* 作为button使用 */}
      <Box as="button" color="danger" onClick={() => alert('Clicked!')}>
        This is a button box
      </Box>
      
      {/* 作为链接使用 */}
      <Box as="a" href="https://example.com" color="secondary">
        This is a link box
      </Box>
    </div>
  );
};

/**
 * 高阶组件（HOC）类型定义
 */
type Subtract<T, K> = Omit<T, keyof K>;

interface WithLoadingProps {
  loading: boolean;
}

function withLoading<P extends WithLoadingProps>(
  Component: React.ComponentType<P>
): React.ComponentType<Subtract<P, WithLoadingProps> & { isLoading?: boolean }> {
  return ({ isLoading = false, ...props }) => {
    if (isLoading) {
      return <div className="loading-spinner">Loading...</div>;
    }
    
    return <Component {...(props as P)} loading={isLoading} />;
  };
}

// 使用示例
interface DataComponentProps extends WithLoadingProps {
  data: string[];
  onRefresh: () => void;
}

const DataComponent: React.FC<DataComponentProps> = ({ data, loading, onRefresh }) => {
  return (
    <div>
      <button onClick={onRefresh} disabled={loading}>
        Refresh
      </button>
      {data.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
};

const DataComponentWithLoading = withLoading(DataComponent);

/**
 * Render Props模式
 */
interface RenderPropsState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface DataFetcherProps<T> {
  url: string;
  children: (state: RenderPropsState<T>) => ReactNode;
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [state, setState] = React.useState<RenderPropsState<T>>({
    data: null,
    loading: true,
    error: null
  });
  
  React.useEffect(() => {
    let cancelled = false;
    
    fetch(url)
      .then(response => response.json())
      .then((data: T) => {
        if (!cancelled) {
          setState({ data, loading: false, error: null });
        }
      })
      .catch((error: Error) => {
        if (!cancelled) {
          setState({ data: null, loading: false, error });
        }
      });
    
    return () => {
      cancelled = true;
    };
  }, [url]);
  
  return <>{children(state)}</>;
}

// 使用示例
interface ApiUser {
  id: number;
  name: string;
  username: string;
}

const UserProfile: React.FC<{ userId: number }> = ({ userId }) => {
  return (
    <DataFetcher<ApiUser> url={`/api/users/${userId}`}>
      {({ data, loading, error }) => {
        if (loading) return <div>Loading user...</div>;
        if (error) return <div>Error: {error.message}</div>;
        if (!data) return <div>No user found</div>;
        
        return (
          <div>
            <h1>{data.name}</h1>
            <p>@{data.username}</p>
          </div>
        );
      }}
    </DataFetcher>
  );
};
```

### 复合组件模式

```typescript
// components/CompoundComponents.tsx - 复合组件模式
import React, { createContext, useContext, ReactNode, ReactElement } from 'react';

/**
 * 选项卡复合组件
 */
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tab components must be used within a Tabs component');
  }
  return context;
};

interface TabsProps {
  defaultTab?: string;
  children: ReactNode;
  onChange?: (activeTab: string) => void;
}

interface TabListProps {
  children: ReactNode;
  className?: string;
}

interface TabProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

interface TabPanelsProps {
  children: ReactNode;
}

interface TabPanelProps {
  value: string;
  children: ReactNode;
  className?: string;
}

// 主容器组件
const Tabs: React.FC<TabsProps> & {
  List: React.FC<TabListProps>;
  Tab: React.FC<TabProps>;
  Panels: React.FC<TabPanelsProps>;
  Panel: React.FC<TabPanelProps>;
} = ({ defaultTab = '', children, onChange }) => {
  const [activeTab, setActiveTab] = React.useState(defaultTab);
  
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    onChange?.(tab);
  };
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab: handleTabChange }}>
      <div className="tabs">
        {children}
      </div>
    </TabsContext.Provider>
  );
};

// 选项卡列表组件
const TabList: React.FC<TabListProps> = ({ children, className }) => {
  return (
    <div className={`tab-list ${className || ''}`} role="tablist">
      {children}
    </div>
  );
};

// 单个选项卡组件
const Tab: React.FC<TabProps> = ({ value, children, disabled = false, className }) => {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === value;
  
  return (
    <button
      className={`tab ${isActive ? 'tab--active' : ''} ${className || ''}`}
      onClick={() => !disabled && setActiveTab(value)}
      disabled={disabled}
      role="tab"
      aria-selected={isActive}
      aria-controls={`panel-${value}`}
    >
      {children}
    </button>
  );
};

// 面板容器组件
const TabPanels: React.FC<TabPanelsProps> = ({ children }) => {
  return (
    <div className="tab-panels">
      {children}
    </div>
  );
};

// 单个面板组件
const TabPanel: React.FC<TabPanelProps> = ({ value, children, className }) => {
  const { activeTab } = useTabs();
  const isActive = activeTab === value;
  
  if (!isActive) return null;
  
  return (
    <div
      className={`tab-panel ${className || ''}`}
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
    >
      {children}
    </div>
  );
};

// 组合组件
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panels = TabPanels;
Tabs.Panel = TabPanel;

// 使用示例
const TabsExample: React.FC = () => {
  return (
    <Tabs defaultTab="profile" onChange={(tab) => console.log('Active tab:', tab)}>
      <Tabs.List>
        <Tabs.Tab value="profile">Profile</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Tab value="notifications" disabled>
          Notifications
        </Tabs.Tab>
      </Tabs.List>
      
      <Tabs.Panels>
        <Tabs.Panel value="profile">
          <h2>Profile Information</h2>
          <p>Your profile details go here.</p>
        </Tabs.Panel>
        
        <Tabs.Panel value="settings">
          <h2>Settings</h2>
          <p>Your settings go here.</p>
        </Tabs.Panel>
        
        <Tabs.Panel value="notifications">
          <h2>Notifications</h2>
          <p>Your notifications go here.</p>
        </Tabs.Panel>
      </Tabs.Panels>
    </Tabs>
  );
};

/**
 * 表单复合组件
 */
interface FormContextValue {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: string) => void;
  setTouched: (name: string, touched: boolean) => void;
  validateField: (name: string) => void;
}

const FormContext = createContext<FormContextValue | null>(null);

const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('Form components must be used within a Form component');
  }
  return context;
};

interface FormProps {
  initialValues?: Record<string, any>;
  validationSchema?: Record<string, (value: any) => string | undefined>;
  onSubmit: (values: Record<string, any>) => void;
  children: ReactNode;
}

interface FieldProps {
  name: string;
  children: (props: {
    value: any;
    onChange: (value: any) => void;
    onBlur: () => void;
    error?: string;
    touched: boolean;
  }) => ReactNode;
}

interface ErrorMessageProps {
  name: string;
  className?: string;
}

// 表单主组件
const Form: React.FC<FormProps> & {
  Field: React.FC<FieldProps>;
  ErrorMessage: React.FC<ErrorMessageProps>;
} = ({ initialValues = {}, validationSchema = {}, onSubmit, children }) => {
  const [values, setValues] = React.useState(initialValues);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [touched, setTouchedState] = React.useState<Record<string, boolean>>({});
  
  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    // 清除错误
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const setError = (name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  
  const setTouched = (name: string, touched: boolean) => {
    setTouchedState(prev => ({ ...prev, [name]: touched }));
  };
  
  const validateField = (name: string) => {
    const validator = validationSchema[name];
    if (validator) {
      const error = validator(values[name]);
      if (error) {
        setError(name, error);
      }
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证所有字段
    const newErrors: Record<string, string> = {};
    Object.keys(validationSchema).forEach(name => {
      const validator = validationSchema[name];
      const error = validator(values[name]);
      if (error) {
        newErrors[name] = error;
      }
    });
    
    setErrors(newErrors);
    
    // 如果没有错误，提交表单
    if (Object.keys(newErrors).length === 0) {
      onSubmit(values);
    }
  };
  
  return (
    <FormContext.Provider value={{
      values,
      errors,
      touched,
      setValue,
      setError,
      setTouched,
      validateField
    }}>
      <form onSubmit={handleSubmit}>
        {children}
      </form>
    </FormContext.Provider>
  );
};

// 字段组件
const Field: React.FC<FieldProps> = ({ name, children }) => {
  const { values, errors, touched, setValue, setTouched, validateField } = useForm();
  
  return (
    <>
      {children({
        value: values[name] || '',
        onChange: (value: any) => setValue(name, value),
        onBlur: () => {
          setTouched(name, true);
          validateField(name);
        },
        error: errors[name],
        touched: touched[name] || false
      })}
    </>
  );
};

// 错误消息组件
const ErrorMessage: React.FC<ErrorMessageProps> = ({ name, className }) => {
  const { errors, touched } = useForm();
  const error = errors[name];
  const isTouched = touched[name];
  
  if (!error || !isTouched) return null;
  
  return (
    <div className={`error-message ${className || ''}`}>
      {error}
    </div>
  );
};

// 组合组件
Form.Field = Field;
Form.ErrorMessage = ErrorMessage;

// 使用示例
const FormExample: React.FC = () => {
  const validationSchema = {
    email: (value: string) => {
      if (!value) return 'Email is required';
      if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid';
      return undefined;
    },
    password: (value: string) => {
      if (!value) return 'Password is required';
      if (value.length < 6) return 'Password must be at least 6 characters';
      return undefined;
    }
  };
  
  return (
    <Form
      initialValues={{ email: '', password: '' }}
      validationSchema={validationSchema}
      onSubmit={(values) => console.log('Form submitted:', values)}
    >
      <div>
        <Form.Field name="email">
          {({ value, onChange, onBlur, error, touched }) => (
            <div>
              <label>Email:</label>
              <input
                type="email"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className={error && touched ? 'error' : ''}
              />
            </div>
          )}
        </Form.Field>
        <Form.ErrorMessage name="email" />
      </div>
      
      <div>
        <Form.Field name="password">
          {({ value, onChange, onBlur, error, touched }) => (
            <div>
              <label>Password:</label>
              <input
                type="password"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className={error && touched ? 'error' : ''}
              />
            </div>
          )}
        </Form.Field>
        <Form.ErrorMessage name="password" />
      </div>
      
      <button type="submit">Submit</button>
    </Form>
  );
};

export { List, Box, DataFetcher, Tabs, Form };
```

## 🎣 React Hooks高级应用

### 自定义Hooks类型安全

```typescript
// hooks/useAdvancedHooks.ts - 高级自定义Hooks
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

/**
 * 类型安全的异步数据获取Hook
 */
interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

interface UseAsyncOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

function useAsync<T>(
  asyncFunction: () => Promise<T>,
  deps: React.DependencyList = [],
  options: UseAsyncOptions = {}
): UseAsyncState<T> & {
  execute: () => Promise<void>;
  reset: () => void;
} {
  const { immediate = true, onSuccess, onError } = options;
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: immediate,
    error: null
  });
  
  const execute = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const data = await asyncFunction();
      setState({ data, loading: false, error: null });
      onSuccess?.(data);
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      setState({ data: null, loading: false, error: err });
      onError?.(err);
    }
  }, deps);
  
  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);
  
  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);
  
  return { ...state, execute, reset };
}

/**
 * 防抖Hook
 */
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

/**
 * 节流Hook
 */
function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef(Date.now());
  
  return useCallback(
    ((...args) => {
      if (Date.now() - lastRun.current >= delay) {
        callback(...args);
        lastRun.current = Date.now();
      }
    }) as T,
    [callback, delay]
  );
}

/**
 * 本地存储Hook
 */
function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, () => void] {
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
  
  // 设置值
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );
  
  // 删除值
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);
  
  return [storedValue, setValue, removeValue];
}

/**
 * 媒体查询Hook
 */
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches;
    }
    return false;
  });
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };
    
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);
  
  return matches;
}

/**
 * 交集观察器Hook
 */
interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

function useIntersectionObserver(
  elementRef: React.RefObject<Element>,
  options: UseIntersectionObserverOptions = {}
): IntersectionObserverEntry | null {
  const { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false } = options;
  
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  
  const frozen = entry?.isIntersecting && freezeOnceVisible;
  
  const updateEntry = ([entry]: IntersectionObserverEntry[]): void => {
    setEntry(entry);
  };
  
  useEffect(() => {
    const node = elementRef?.current;
    const hasIOSupport = !!window.IntersectionObserver;
    
    if (!hasIOSupport || frozen || !node) return;
    
    const observerParams = { threshold, root, rootMargin };
    const observer = new IntersectionObserver(updateEntry, observerParams);
    
    observer.observe(node);
    
    return () => observer.disconnect();
  }, [elementRef, threshold, root, rootMargin, frozen]);
  
  return entry;
}

/**
 * 表单Hook
 */
interface UseFormOptions<T> {
  initialValues: T;
  validationSchema?: Partial<Record<keyof T, (value: any) => string | undefined>>;
  onSubmit: (values: T) => void | Promise<void>;
}

interface UseFormReturn<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
  handleChange: (name: keyof T) => (value: any) => void;
  handleBlur: (name: keyof T) => () => void;
  handleSubmit: (e: React.FormEvent) => void;
  setFieldValue: (name: keyof T, value: any) => void;
  setFieldError: (name: keyof T, error: string) => void;
  resetForm: () => void;
}

function useForm<T extends Record<string, any>>(
  options: UseFormOptions<T>
): UseFormReturn<T> {
  const { initialValues, validationSchema = {}, onSubmit } = options;
  
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validateField = useCallback(
    (name: keyof T, value: any): string | undefined => {
      const validator = validationSchema[name];
      return validator ? validator(value) : undefined;
    },
    [validationSchema]
  );
  
  const handleChange = useCallback(
    (name: keyof T) => (value: any) => {
      setValues(prev => ({ ...prev, [name]: value }));
      
      // 清除错误
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );
  
  const handleBlur = useCallback(
    (name: keyof T) => () => {
      setTouched(prev => ({ ...prev, [name]: true }));
      
      const error = validateField(name, values[name]);
      if (error) {
        setErrors(prev => ({ ...prev, [name]: error }));
      }
    },
    [validateField, values]
  );
  
  const setFieldValue = useCallback((name: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
  }, []);
  
  const setFieldError = useCallback((name: keyof T, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);
  
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);
  
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      
      // 验证所有字段
      const newErrors: Partial<Record<keyof T, string>> = {};
      Object.keys(values).forEach(key => {
        const error = validateField(key as keyof T, values[key as keyof T]);
        if (error) {
          newErrors[key as keyof T] = error;
        }
      });
      
      setErrors(newErrors);
      
      // 如果没有错误，提交表单
      if (Object.keys(newErrors).length === 0) {
        try {
          await onSubmit(values);
        } catch (error) {
          console.error('Form submission error:', error);
        }
      }
      
      setIsSubmitting(false);
    },
    [values, validateField, onSubmit]
  );
  
  const isValid = useMemo(() => {
    return Object.keys(errors).length === 0;
  }, [errors]);
  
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

/**
 * 无限滚动Hook
 */
interface UseInfiniteScrollOptions {
  hasNextPage: boolean;
  fetchNextPage: () => void;
  threshold?: number;
}

function useInfiniteScroll(
  options: UseInfiniteScrollOptions
): React.RefObject<HTMLDivElement> {
  const { hasNextPage, fetchNextPage, threshold = 1.0 } = options;
  const loadMoreRef = useRef<HTMLDivElement>(null);
  
  const entry = useIntersectionObserver(loadMoreRef, {
    threshold,
    rootMargin: '0px 0px 100px 0px'
  });
  
  useEffect(() => {
    if (entry?.isIntersecting && hasNextPage) {
      fetchNextPage();
    }
  }, [entry, hasNextPage, fetchNextPage]);
  
  return loadMoreRef;
}

export {
  useAsync,
  useDebounce,
  useThrottle,
  useLocalStorage,
  useMediaQuery,
  useIntersectionObserver,
  useForm,
  useInfiniteScroll
};
```

## 🔗 相关资源

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [React Patterns](https://reactpatterns.com/)
- [Advanced React Patterns](https://kentcdodds.com/blog/advanced-react-patterns)
- [React Hook Form](https://react-hook-form.com/)
- [React Query](https://tanstack.com/query/latest)

## ✅ 学习检查清单

完成本节学习后，你应该能够：

- [ ] 设计和实现泛型React组件
- [ ] 创建多态组件和高阶组件
- [ ] 实现复合组件模式
- [ ] 编写类型安全的自定义Hooks
- [ ] 处理复杂的组件状态和副作用
- [ ] 优化组件性能和渲染
- [ ] 集成第三方库和工具
- [ ] 构建可重用的组件库
- [ ] 实现高级表单处理
- [ ] 处理异步数据和状态管理


**下一节：** [02-Vue高级集成.md](./02-Vue高级集成.md)