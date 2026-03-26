# Vue 3与TypeScript集成

> 掌握Vue 3与TypeScript的深度集成，实现类型安全的Vue应用开发

## 🎯 学习目标

- 掌握Vue 3 Composition API的TypeScript应用
- 理解组件Props和Emits的类型定义
- 熟练使用Ref和Reactive的类型处理
- 掌握Pinia状态管理的TypeScript集成
- 理解Vue Router的类型安全配置
- 掌握自定义指令和插件的类型定义
- 能够处理复杂的Vue 3类型场景

## 📖 Vue 3组件类型定义

### 基础组件定义

```typescript
// 使用<script setup>语法
<template>
  <div class="user-card">
    <img :src="user.avatar" :alt="user.name" />
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
    <button @click="handleEdit" :disabled="loading">
      {{ loading ? 'Saving...' : 'Edit' }}
    </button>
    <button @click="handleDelete" class="danger">
      Delete
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

// 定义Props类型
interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'user' | 'guest';
}

interface Props {
  user: User;
  editable?: boolean;
  deletable?: boolean;
}

// 定义Emits类型
interface Emits {
  edit: [user: User];
  delete: [userId: number];
  'status-change': [status: 'active' | 'inactive'];
}

// 使用defineProps和defineEmits
const props = withDefaults(defineProps<Props>(), {
  editable: true,
  deletable: false
});

const emit = defineEmits<Emits>();

// 响应式数据
const loading = ref<boolean>(false);
const isActive = ref<boolean>(true);

// 计算属性
const userDisplayName = computed(() => {
  return `${props.user.name} (${props.user.role})`;
});

const canEdit = computed(() => {
  return props.editable && props.user.role !== 'guest';
});

// 方法
const handleEdit = async (): Promise<void> => {
  if (!canEdit.value) return;
  
  loading.value = true;
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    emit('edit', props.user);
  } catch (error) {
    console.error('Edit failed:', error);
  } finally {
    loading.value = false;
  }
};

const handleDelete = (): void => {
  if (confirm(`Are you sure you want to delete ${props.user.name}?`)) {
    emit('delete', props.user.id);
  }
};

const toggleStatus = (): void => {
  isActive.value = !isActive.value;
  emit('status-change', isActive.value ? 'active' : 'inactive');
};
</script>

<style scoped>
.user-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin: 8px;
}

.danger {
  background-color: #dc3545;
  color: white;
}
</style>
```

### 使用Options API的组件

```typescript
<template>
  <div class="todo-list">
    <h2>{{ title }}</h2>
    <form @submit.prevent="addTodo">
      <input 
        v-model="newTodoText" 
        type="text" 
        placeholder="Add a new todo..."
        required
      />
      <button type="submit" :disabled="!newTodoText.trim()">
        Add Todo
      </button>
    </form>
    
    <ul>
      <li 
        v-for="todo in filteredTodos" 
        :key="todo.id"
        :class="{ completed: todo.completed }"
      >
        <input 
          type="checkbox" 
          v-model="todo.completed"
          @change="updateTodo(todo)"
        />
        <span>{{ todo.text }}</span>
        <button @click="removeTodo(todo.id)" class="remove-btn">
          Remove
        </button>
      </li>
    </ul>
    
    <div class="filters">
      <button 
        v-for="filter in filters" 
        :key="filter"
        @click="currentFilter = filter"
        :class="{ active: currentFilter === filter }"
      >
        {{ filter }}
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';

// 定义接口
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

type FilterType = 'all' | 'active' | 'completed';

interface TodoListData {
  todos: Todo[];
  newTodoText: string;
  currentFilter: FilterType;
  nextId: number;
}

export default defineComponent({
  name: 'TodoList',
  
  props: {
    title: {
      type: String,
      default: 'My Todo List'
    },
    initialTodos: {
      type: Array as PropType<Todo[]>,
      default: () => []
    },
    maxTodos: {
      type: Number,
      default: 100
    }
  },
  
  emits: {
    'todo-added': (todo: Todo) => {
      return todo && typeof todo.text === 'string' && todo.text.length > 0;
    },
    'todo-removed': (todoId: number) => {
      return typeof todoId === 'number' && todoId > 0;
    },
    'todo-updated': (todo: Todo) => {
      return todo && typeof todo.id === 'number';
    }
  },
  
  data(): TodoListData {
    return {
      todos: [...this.initialTodos],
      newTodoText: '',
      currentFilter: 'all',
      nextId: Math.max(...this.initialTodos.map(t => t.id), 0) + 1
    };
  },
  
  computed: {
    filteredTodos(): Todo[] {
      switch (this.currentFilter) {
        case 'active':
          return this.todos.filter(todo => !todo.completed);
        case 'completed':
          return this.todos.filter(todo => todo.completed);
        default:
          return this.todos;
      }
    },
    
    filters(): FilterType[] {
      return ['all', 'active', 'completed'];
    },
    
    completedCount(): number {
      return this.todos.filter(todo => todo.completed).length;
    },
    
    activeCount(): number {
      return this.todos.filter(todo => !todo.completed).length;
    }
  },
  
  methods: {
    addTodo(): void {
      const text = this.newTodoText.trim();
      if (!text || this.todos.length >= this.maxTodos) return;
      
      const newTodo: Todo = {
        id: this.nextId++,
        text,
        completed: false,
        createdAt: new Date()
      };
      
      this.todos.push(newTodo);
      this.newTodoText = '';
      this.$emit('todo-added', newTodo);
    },
    
    removeTodo(id: number): void {
      const index = this.todos.findIndex(todo => todo.id === id);
      if (index > -1) {
        this.todos.splice(index, 1);
        this.$emit('todo-removed', id);
      }
    },
    
    updateTodo(todo: Todo): void {
      const index = this.todos.findIndex(t => t.id === todo.id);
      if (index > -1) {
        this.todos[index] = { ...todo };
        this.$emit('todo-updated', todo);
      }
    },
    
    clearCompleted(): void {
      const completedIds = this.todos
        .filter(todo => todo.completed)
        .map(todo => todo.id);
      
      this.todos = this.todos.filter(todo => !todo.completed);
      
      completedIds.forEach(id => {
        this.$emit('todo-removed', id);
      });
    }
  },
  
  watch: {
    todos: {
      handler(newTodos: Todo[]) {
        // 保存到localStorage
        localStorage.setItem('todos', JSON.stringify(newTodos));
      },
      deep: true
    }
  },
  
  mounted() {
    // 从localStorage加载数据
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        const parsed: Todo[] = JSON.parse(savedTodos);
        this.todos = parsed.map(todo => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
      } catch (error) {
        console.error('Failed to parse saved todos:', error);
      }
    }
  }
});
</script>

<style scoped>
.todo-list {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.filters button.active {
  background-color: #007bff;
  color: white;
}

.remove-btn {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
```

## 🎣 Composition API深度应用

### 自定义Composables

```typescript
// composables/useApi.ts
import { ref, Ref } from 'vue';

interface UseApiOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

interface UseApiReturn<T> {
  data: Ref<T | null>;
  loading: Ref<boolean>;
  error: Ref<Error | null>;
  execute: () => Promise<void>;
  reset: () => void;
}

export function useApi<T>(
  url: string | Ref<string>,
  options: UseApiOptions = {}
): UseApiReturn<T> {
  const { immediate = false, onSuccess, onError } = options;
  
  const data = ref<T | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<Error | null>(null);
  
  const execute = async (): Promise<void> => {
    try {
      loading.value = true;
      error.value = null;
      
      const apiUrl = typeof url === 'string' ? url : url.value;
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result: T = await response.json();
      data.value = result;
      onSuccess?.(result);
    } catch (err) {
      const apiError = err instanceof Error ? err : new Error('Unknown error');
      error.value = apiError;
      onError?.(apiError);
    } finally {
      loading.value = false;
    }
  };
  
  const reset = (): void => {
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
    execute,
    reset
  };
}

// composables/useLocalStorage.ts
import { ref, watch, Ref } from 'vue';

export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  serializer?: {
    read: (value: string) => T;
    write: (value: T) => string;
  }
): [Ref<T>, (value: T) => void] {
  const defaultSerializer = {
    read: (v: string) => {
      try {
        return JSON.parse(v);
      } catch {
        return v as T;
      }
    },
    write: (v: T) => JSON.stringify(v)
  };
  
  const ser = serializer || defaultSerializer;
  
  const storedValue = localStorage.getItem(key);
  const initialValue = storedValue !== null 
    ? ser.read(storedValue) 
    : defaultValue;
  
  const state = ref<T>(initialValue);
  
  const setState = (value: T): void => {
    state.value = value;
  };
  
  watch(
    state,
    (newValue) => {
      if (newValue === undefined || newValue === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, ser.write(newValue));
      }
    },
    { deep: true }
  );
  
  return [state, setState];
}

// composables/useDebounce.ts
import { ref, watch, Ref } from 'vue';

export function useDebounce<T>(
  value: Ref<T>,
  delay: number = 300
): Ref<T> {
  const debouncedValue = ref<T>(value.value);
  
  watch(
    value,
    (newValue) => {
      const timeoutId = setTimeout(() => {
        debouncedValue.value = newValue;
      }, delay);
      
      return () => clearTimeout(timeoutId);
    },
    { immediate: true }
  );
  
  return debouncedValue;
}

// composables/useForm.ts
import { reactive, computed, ComputedRef } from 'vue';

type FormErrors<T> = {
  [K in keyof T]?: string;
};

type ValidationRule<T> = (value: T) => string | undefined;

type ValidationRules<T> = {
  [K in keyof T]?: ValidationRule<T[K]>[];
};

interface UseFormOptions<T> {
  initialValues: T;
  validationRules?: ValidationRules<T>;
  onSubmit?: (values: T) => void | Promise<void>;
}

interface UseFormReturn<T> {
  values: T;
  errors: ComputedRef<FormErrors<T>>;
  isValid: ComputedRef<boolean>;
  isSubmitting: boolean;
  handleSubmit: () => Promise<void>;
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldError: <K extends keyof T>(field: K, error: string) => void;
  resetForm: () => void;
}

export function useForm<T extends Record<string, any>>(
  options: UseFormOptions<T>
): UseFormReturn<T> {
  const { initialValues, validationRules = {}, onSubmit } = options;
  
  const values = reactive<T>({ ...initialValues });
  const fieldErrors = reactive<FormErrors<T>>({});
  const isSubmitting = ref<boolean>(false);
  
  const errors = computed<FormErrors<T>>(() => {
    const computedErrors: FormErrors<T> = { ...fieldErrors };
    
    // 运行验证规则
    Object.keys(validationRules).forEach((key) => {
      const field = key as keyof T;
      const rules = validationRules[field];
      const value = values[field];
      
      if (rules) {
        for (const rule of rules) {
          const error = rule(value);
          if (error) {
            computedErrors[field] = error;
            break;
          }
        }
      }
    });
    
    return computedErrors;
  });
  
  const isValid = computed<boolean>(() => {
    return Object.keys(errors.value).length === 0;
  });
  
  const handleSubmit = async (): Promise<void> => {
    if (!isValid.value || !onSubmit) return;
    
    try {
      isSubmitting.value = true;
      await onSubmit(values);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      isSubmitting.value = false;
    }
  };
  
  const setFieldValue = <K extends keyof T>(field: K, value: T[K]): void => {
    values[field] = value;
    // 清除字段错误
    delete fieldErrors[field];
  };
  
  const setFieldError = <K extends keyof T>(field: K, error: string): void => {
    fieldErrors[field] = error;
  };
  
  const resetForm = (): void => {
    Object.assign(values, initialValues);
    Object.keys(fieldErrors).forEach(key => {
      delete fieldErrors[key as keyof T];
    });
    isSubmitting.value = false;
  };
  
  return {
    values,
    errors,
    isValid,
    isSubmitting: isSubmitting.value,
    handleSubmit,
    setFieldValue,
    setFieldError,
    resetForm
  };
}

// 使用Composables的组件
<template>
  <div class="user-search">
    <input 
      v-model="searchQuery" 
      type="text" 
      placeholder="Search users..."
    />
    
    <div v-if="loading">Searching...</div>
    <div v-else-if="error" class="error">
      Error: {{ error.message }}
      <button @click="execute">Retry</button>
    </div>
    <div v-else-if="data">
      <h3>Search Results ({{ data.length }})</h3>
      <ul>
        <li v-for="user in data" :key="user.id">
          {{ user.name }} - {{ user.email }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useApi } from '@/composables/useApi';
import { useDebounce } from '@/composables/useDebounce';

interface User {
  id: number;
  name: string;
  email: string;
}

const searchQuery = ref<string>('');
const debouncedQuery = useDebounce(searchQuery, 500);

const { data, loading, error, execute } = useApi<User[]>(
  computed(() => `/api/users/search?q=${debouncedQuery.value}`),
  {
    immediate: false,
    onSuccess: (users) => {
      console.log(`Found ${users.length} users`);
    },
    onError: (err) => {
      console.error('Search failed:', err);
    }
  }
);

// 监听搜索查询变化
watch(debouncedQuery, (newQuery) => {
  if (newQuery.trim()) {
    execute();
  }
});
</script>
```

## 🏪 Pinia状态管理集成

```typescript
// stores/user.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  roles: string[];
}

interface UserState {
  currentUser: User | null;
  users: User[];
  loading: boolean;
  error: string | null;
}

// 使用Composition API风格
export const useUserStore = defineStore('user', () => {
  // 状态
  const currentUser = ref<User | null>(null);
  const users = ref<User[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);
  
  // Getters
  const isLoggedIn = computed(() => currentUser.value !== null);
  const isAdmin = computed(() => 
    currentUser.value?.roles.includes('admin') ?? false
  );
  const userCount = computed(() => users.value.length);
  const getUserById = computed(() => {
    return (id: string) => users.value.find(user => user.id === id);
  });
  
  // Actions
  const setLoading = (value: boolean) => {
    loading.value = value;
  };
  
  const setError = (message: string | null) => {
    error.value = message;
  };
  
  const setCurrentUser = (user: User | null) => {
    currentUser.value = user;
  };
  
  const setUsers = (userList: User[]) => {
    users.value = userList;
  };
  
  const addUser = (user: User) => {
    users.value.push(user);
  };
  
  const updateUser = (id: string, updates: Partial<User>) => {
    const index = users.value.findIndex(user => user.id === id);
    if (index !== -1) {
      users.value[index] = { ...users.value[index], ...updates };
    }
    
    // 如果更新的是当前用户
    if (currentUser.value?.id === id) {
      currentUser.value = { ...currentUser.value, ...updates };
    }
  };
  
  const removeUser = (id: string) => {
    users.value = users.value.filter(user => user.id !== id);
    
    // 如果删除的是当前用户
    if (currentUser.value?.id === id) {
      currentUser.value = null;
    }
  };
  
  // 异步Actions
  const fetchUsers = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const userList: User[] = await response.json();
      setUsers(userList);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  
  const login = async (email: string, password: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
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
      setCurrentUser(user);
      
      // 保存到localStorage
      localStorage.setItem('user', JSON.stringify(user));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };
  
  const logout = async (): Promise<void> => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setCurrentUser(null);
      localStorage.removeItem('user');
    }
  };
  
  const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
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
      
      const newUser: User = await response.json();
      addUser(newUser);
      
      return newUser;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user');
      throw err;
    } finally {
      setLoading(false);
    }
  };
  
  // 初始化
  const initialize = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const user: User = JSON.parse(savedUser);
        setCurrentUser(user);
      } catch (err) {
        console.error('Failed to parse saved user:', err);
        localStorage.removeItem('user');
      }
    }
  };
  
  return {
    // 状态
    currentUser,
    users,
    loading,
    error,
    
    // Getters
    isLoggedIn,
    isAdmin,
    userCount,
    getUserById,
    
    // Actions
    setLoading,
    setError,
    setCurrentUser,
    setUsers,
    addUser,
    updateUser,
    removeUser,
    fetchUsers,
    login,
    logout,
    createUser,
    initialize
  };
});

// stores/app.ts - 使用Options API风格
export const useAppStore = defineStore('app', {
  state: (): {
    theme: 'light' | 'dark';
    sidebarCollapsed: boolean;
    notifications: Array<{
      id: string;
      type: 'info' | 'success' | 'warning' | 'error';
      title: string;
      message: string;
      timestamp: Date;
    }>;
    loading: boolean;
  } => ({
    theme: 'light',
    sidebarCollapsed: false,
    notifications: [],
    loading: false
  }),
  
  getters: {
    isDarkTheme: (state) => state.theme === 'dark',
    unreadNotifications: (state) => state.notifications.length,
    recentNotifications: (state) => 
      state.notifications
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
        .slice(0, 5)
  },
  
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', this.theme);
    },
    
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed;
    },
    
    addNotification(notification: {
      type: 'info' | 'success' | 'warning' | 'error';
      title: string;
      message: string;
    }) {
      const newNotification = {
        id: Date.now().toString(),
        ...notification,
        timestamp: new Date()
      };
      
      this.notifications.push(newNotification);
      
      // 自动移除通知
      setTimeout(() => {
        this.removeNotification(newNotification.id);
      }, 5000);
    },
    
    removeNotification(id: string) {
      const index = this.notifications.findIndex(n => n.id === id);
      if (index > -1) {
        this.notifications.splice(index, 1);
      }
    },
    
    clearAllNotifications() {
      this.notifications = [];
    },
    
    setLoading(loading: boolean) {
      this.loading = loading;
    },
    
    initialize() {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
      if (savedTheme) {
        this.theme = savedTheme;
      }
    }
  }
});

// 在组件中使用Store
<template>
  <div class="app" :class="{ 'dark-theme': isDarkTheme }">
    <header>
      <h1>My App</h1>
      <div class="user-info">
        <span v-if="isLoggedIn">Welcome, {{ currentUser?.name }}!</span>
        <button @click="toggleTheme">
          Switch to {{ isDarkTheme ? 'Light' : 'Dark' }} Theme
        </button>
        <button v-if="isLoggedIn" @click="handleLogout">
          Logout
        </button>
      </div>
    </header>
    
    <main>
      <div v-if="loading" class="loading">Loading...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else>
        <p>Total users: {{ userCount }}</p>
        <!-- 其他内容 -->
      </div>
    </main>
    
    <!-- 通知组件 -->
    <div class="notifications">
      <div 
        v-for="notification in recentNotifications" 
        :key="notification.id"
        :class="['notification', notification.type]"
      >
        <h4>{{ notification.title }}</h4>
        <p>{{ notification.message }}</p>
        <button @click="removeNotification(notification.id)">×</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/stores/user';
import { useAppStore } from '@/stores/app';

const userStore = useUserStore();
const appStore = useAppStore();

// 使用storeToRefs保持响应性
const { currentUser, users, loading, error, isLoggedIn, userCount } = storeToRefs(userStore);
const { theme, isDarkTheme, recentNotifications } = storeToRefs(appStore);

// 解构actions（不需要storeToRefs）
const { fetchUsers, logout } = userStore;
const { toggleTheme, addNotification, removeNotification } = appStore;

const handleLogout = async () => {
  try {
    await logout();
    addNotification({
      type: 'success',
      title: 'Logged out',
      message: 'You have been successfully logged out.'
    });
  } catch (error) {
    addNotification({
      type: 'error',
      title: 'Logout failed',
      message: 'Failed to logout. Please try again.'
    });
  }
};

onMounted(async () => {
  // 初始化stores
  userStore.initialize();
  appStore.initialize();
  
  // 获取用户数据
  if (isLoggedIn.value) {
    await fetchUsers();
  }
});
</script>
```

## 🛣️ Vue Router类型安全配置

```typescript
// router/types.ts
import { RouteRecordRaw } from 'vue-router';

// 扩展路由元信息类型
declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    requiresAuth?: boolean;
    roles?: string[];
    layout?: 'default' | 'auth' | 'admin';
    icon?: string;
    hidden?: boolean;
    keepAlive?: boolean;
  }
}

// 定义路由名称类型
export type RouteNames = 
  | 'Home'
  | 'About'
  | 'Login'
  | 'Dashboard'
  | 'UserList'
  | 'UserDetail'
  | 'Profile'
  | 'Settings'
  | 'NotFound';

// 定义路由参数类型
export interface RouteParams {
  Home: {};
  About: {};
  Login: { redirect?: string };
  Dashboard: {};
  UserList: { page?: string; search?: string };
  UserDetail: { id: string };
  Profile: {};
  Settings: { tab?: string };
  NotFound: {};
}

// router/index.ts
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useAppStore } from '@/stores/app';
import type { RouteNames } from './types';

// 路由组件懒加载
const Home = () => import('@/views/Home.vue');
const About = () => import('@/views/About.vue');
const Login = () => import('@/views/Login.vue');
const Dashboard = () => import('@/views/Dashboard.vue');
const UserList = () => import('@/views/UserList.vue');
const UserDetail = () => import('@/views/UserDetail.vue');
const Profile = () => import('@/views/Profile.vue');
const Settings = () => import('@/views/Settings.vue');
const NotFound = () => import('@/views/NotFound.vue');

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Home',
      layout: 'default'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: 'About',
      layout: 'default'
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: 'Login',
      layout: 'auth'
    },
    beforeEnter: (to, from, next) => {
      const userStore = useUserStore();
      if (userStore.isLoggedIn) {
        next({ name: 'Dashboard' });
      } else {
        next();
      }
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: 'Dashboard',
      requiresAuth: true,
      layout: 'default',
      icon: 'dashboard'
    }
  },
  {
    path: '/users',
    name: 'UserList',
    component: UserList,
    meta: {
      title: 'Users',
      requiresAuth: true,
      roles: ['admin', 'manager'],
      layout: 'default',
      icon: 'users'
    }
  },
  {
    path: '/users/:id',
    name: 'UserDetail',
    component: UserDetail,
    meta: {
      title: 'User Detail',
      requiresAuth: true,
      layout: 'default'
    },
    props: (route) => ({
      id: route.params.id,
      tab: route.query.tab || 'profile'
    })
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: 'Profile',
      requiresAuth: true,
      layout: 'default',
      keepAlive: true
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: {
      title: 'Settings',
      requiresAuth: true,
      layout: 'default'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: 'Page Not Found',
      layout: 'default'
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 全局前置守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const appStore = useAppStore();
  
  // 显示加载状态
  appStore.setLoading(true);
  
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - My App`;
  }
  
  // 检查认证要求
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({
      name: 'Login',
      query: { redirect: to.fullPath }
    });
    return;
  }
  
  // 检查角色权限
  if (to.meta.roles && to.meta.roles.length > 0) {
    const userRoles = userStore.currentUser?.roles || [];
    const hasPermission = to.meta.roles.some(role => userRoles.includes(role));
    
    if (!hasPermission) {
      appStore.addNotification({
        type: 'error',
        title: 'Access Denied',
        message: 'You do not have permission to access this page.'
      });
      next({ name: 'Dashboard' });
      return;
    }
  }
  
  next();
});

// 全局后置钩子
router.afterEach((to, from) => {
  const appStore = useAppStore();
  
  // 隐藏加载状态
  appStore.setLoading(false);
  
  // 页面切换动画或其他逻辑
  console.log(`Navigated from ${from.name} to ${to.name}`);
});

export default router;

// 类型安全的路由导航函数
export function navigateTo<T extends RouteNames>(
  name: T,
  params?: RouteParams[T],
  query?: Record<string, string>
) {
  return router.push({
    name,
    params: params as any,
    query
  });
}

// 在组件中使用类型安全的路由
<template>
  <div class="user-detail">
    <h1>User Detail: {{ userId }}</h1>
    <button @click="goToUserList">Back to Users</button>
    <button @click="goToProfile">View Profile</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { navigateTo } from '@/router';

const route = useRoute();
const router = useRouter();

// 类型安全的路由参数
const userId = computed(() => route.params.id as string);

const goToUserList = () => {
  navigateTo('UserList', {}, { page: '1' });
};

const goToProfile = () => {
  navigateTo('Profile');
};

// 或者使用传统方式
const goBack = () => {
  router.back();
};
</script>
```

## 🎨 自定义指令与插件类型定义

### 自定义指令

```typescript
// directives/focus.ts
import { Directive, DirectiveBinding } from 'vue';

interface FocusElement extends HTMLElement {
  _focusHandler?: () => void;
}

interface FocusBindingValue {
  delay?: number;
  select?: boolean;
}

const vFocus: Directive<FocusElement, FocusBindingValue | boolean> = {
  mounted(el: FocusElement, binding: DirectiveBinding<FocusBindingValue | boolean>) {
    const value = binding.value;
    const options: FocusBindingValue = typeof value === 'boolean' 
      ? { delay: 0, select: value } 
      : value || {};
    
    const { delay = 0, select = false } = options;
    
    const focusHandler = () => {
      setTimeout(() => {
        el.focus();
        if (select && el instanceof HTMLInputElement) {
          el.select();
        }
      }, delay);
    };
    
    el._focusHandler = focusHandler;
    focusHandler();
  },
  
  updated(el: FocusElement, binding: DirectiveBinding<FocusBindingValue | boolean>) {
    if (binding.value !== binding.oldValue) {
      const value = binding.value;
      if (value && el._focusHandler) {
        el._focusHandler();
      }
    }
  },
  
  unmounted(el: FocusElement) {
    delete el._focusHandler;
  }
};

export default vFocus;

// directives/clickOutside.ts
interface ClickOutsideElement extends HTMLElement {
  _clickOutsideHandler?: (event: Event) => void;
}

type ClickOutsideHandler = (event: Event) => void;

const vClickOutside: Directive<ClickOutsideElement, ClickOutsideHandler> = {
  mounted(el: ClickOutsideElement, binding: DirectiveBinding<ClickOutsideHandler>) {
    const handler = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value(event);
      }
    };
    
    el._clickOutsideHandler = handler;
    document.addEventListener('click', handler);
  },
  
  unmounted(el: ClickOutsideElement) {
    if (el._clickOutsideHandler) {
      document.removeEventListener('click', el._clickOutsideHandler);
      delete el._clickOutsideHandler;
    }
  }
};

export default vClickOutside;

// directives/loading.ts
interface LoadingElement extends HTMLElement {
  _loadingOverlay?: HTMLElement;
}

interface LoadingOptions {
  text?: string;
  background?: string;
  spinner?: boolean;
}

const vLoading: Directive<LoadingElement, boolean | LoadingOptions> = {
  mounted(el: LoadingElement, binding: DirectiveBinding<boolean | LoadingOptions>) {
    updateLoading(el, binding);
  },
  
  updated(el: LoadingElement, binding: DirectiveBinding<boolean | LoadingOptions>) {
    updateLoading(el, binding);
  },
  
  unmounted(el: LoadingElement) {
    removeLoading(el);
  }
};

function updateLoading(
  el: LoadingElement, 
  binding: DirectiveBinding<boolean | LoadingOptions>
) {
  const value = binding.value;
  const isLoading = typeof value === 'boolean' ? value : true;
  const options: LoadingOptions = typeof value === 'object' ? value : {};
  
  if (isLoading) {
    showLoading(el, options);
  } else {
    removeLoading(el);
  }
}

function showLoading(el: LoadingElement, options: LoadingOptions) {
  const { text = 'Loading...', background = 'rgba(255, 255, 255, 0.8)', spinner = true } = options;
  
  if (el._loadingOverlay) {
    removeLoading(el);
  }
  
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${background};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    z-index: 1000;
  `;
  
  if (spinner) {
    const spinnerEl = document.createElement('div');
    spinnerEl.style.cssText = `
      width: 20px;
      height: 20px;
      border: 2px solid #f3f3f3;
      border-top: 2px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 10px;
    `;
    overlay.appendChild(spinnerEl);
  }
  
  const textEl = document.createElement('div');
  textEl.textContent = text;
  overlay.appendChild(textEl);
  
  // 确保父元素有相对定位
  if (getComputedStyle(el).position === 'static') {
    el.style.position = 'relative';
  }
  
  el.appendChild(overlay);
  el._loadingOverlay = overlay;
}

function removeLoading(el: LoadingElement) {
  if (el._loadingOverlay) {
    el.removeChild(el._loadingOverlay);
    delete el._loadingOverlay;
  }
}

export default vLoading;
```

### 自定义插件

```typescript
// plugins/toast.ts
import { App, createApp, VNode } from 'vue';

interface ToastOptions {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  position?: 'top' | 'bottom' | 'center';
  showClose?: boolean;
}

interface ToastInstance {
  id: string;
  vm: any;
  close: () => void;
}

class ToastManager {
  private instances: ToastInstance[] = [];
  private seed = 1;
  
  show(options: ToastOptions): ToastInstance {
    const id = `toast_${this.seed++}`;
    
    const ToastComponent = {
      template: `
        <transition name="toast-fade">
          <div 
            v-if="visible"
            :class="['toast', 'toast-' + type, 'toast-' + position]"
          >
            <div class="toast-content">
              <span class="toast-message">{{ message }}</span>
              <button 
                v-if="showClose" 
                @click="close" 
                class="toast-close"
              >
                ×
              </button>
            </div>
          </div>
        </transition>
      `,
      data() {
        return {
          visible: false,
          message: options.message,
          type: options.type || 'info',
          position: options.position || 'top',
          showClose: options.showClose || false
        };
      },
      mounted() {
        this.visible = true;
        if (options.duration !== 0) {
          setTimeout(() => {
            this.close();
          }, options.duration || 3000);
        }
      },
      methods: {
        close() {
          this.visible = false;
          setTimeout(() => {
            this.destroy();
          }, 300);
        },
        destroy() {
          const index = manager.instances.findIndex(instance => instance.id === id);
          if (index > -1) {
            manager.instances.splice(index, 1);
          }
          
          if (this.$el && this.$el.parentNode) {
            this.$el.parentNode.removeChild(this.$el);
          }
          
          this.$destroy();
        }
      }
    };
    
    const container = document.createElement('div');
    document.body.appendChild(container);
    
    const vm = createApp(ToastComponent).mount(container);
    
    const instance: ToastInstance = {
      id,
      vm,
      close: () => vm.close()
    };
    
    this.instances.push(instance);
    return instance;
  }
  
  success(message: string, options?: Omit<ToastOptions, 'message' | 'type'>) {
    return this.show({ ...options, message, type: 'success' });
  }
  
  error(message: string, options?: Omit<ToastOptions, 'message' | 'type'>) {
    return this.show({ ...options, message, type: 'error' });
  }
  
  warning(message: string, options?: Omit<ToastOptions, 'message' | 'type'>) {
    return this.show({ ...options, message, type: 'warning' });
  }
  
  info(message: string, options?: Omit<ToastOptions, 'message' | 'type'>) {
    return this.show({ ...options, message, type: 'info' });
  }
  
  closeAll() {
    this.instances.forEach(instance => instance.close());
  }
}

const manager = new ToastManager();

// 插件安装函数
export default {
  install(app: App) {
    app.config.globalProperties.$toast = manager;
    app.provide('toast', manager);
  }
};

// 类型声明
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $toast: ToastManager;
  }
}

export { ToastManager, ToastOptions };

// plugins/api.ts
import { App, inject } from 'vue';

interface ApiResponse<T = any> {
  data: T;
  message: string;
  code: number;
}

interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  params?: Record<string, any>;
  data?: any;
  timeout?: number;
}

class ApiClient {
  private baseURL: string;
  private defaultHeaders: Record<string, string>;
  
  constructor(baseURL: string = '/api') {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json'
    };
  }
  
  setAuthToken(token: string) {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }
  
  removeAuthToken() {
    delete this.defaultHeaders['Authorization'];
  }
  
  async request<T = any>(
    url: string, 
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const {
      method = 'GET',
      headers = {},
      params,
      data,
      timeout = 10000
    } = config;
    
    let fullUrl = `${this.baseURL}${url}`;
    
    // 添加查询参数
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value));
        }
      });
      fullUrl += `?${searchParams.toString()}`;
    }
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      const response = await fetch(fullUrl, {
        method,
        headers: {
          ...this.defaultHeaders,
          ...headers
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result: ApiResponse<T> = await response.json();
      return result;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }
  
  get<T = any>(url: string, params?: Record<string, any>) {
    return this.request<T>(url, { method: 'GET', params });
  }
  
  post<T = any>(url: string, data?: any) {
    return this.request<T>(url, { method: 'POST', data });
  }
  
  put<T = any>(url: string, data?: any) {
    return this.request<T>(url, { method: 'PUT', data });
  }
  
  delete<T = any>(url: string) {
    return this.request<T>(url, { method: 'DELETE' });
  }
  
  patch<T = any>(url: string, data?: any) {
    return this.request<T>(url, { method: 'PATCH', data });
  }
}

const apiClient = new ApiClient();

export default {
  install(app: App, options: { baseURL?: string } = {}) {
    if (options.baseURL) {
      apiClient['baseURL'] = options.baseURL;
    }
    
    app.config.globalProperties.$api = apiClient;
    app.provide('api', apiClient);
  }
};

// 类型声明
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $api: ApiClient;
  }
}

// 组合式API使用
export function useApi() {
  const api = inject<ApiClient>('api');
  if (!api) {
    throw new Error('API client not provided');
  }
  return api;
}

export { ApiClient, ApiResponse, RequestConfig };
```

## 🎯 经典面试题解析

### 面试题1：实现类型安全的表单验证系统

```typescript
// 题目：设计一个类型安全的表单验证系统，支持多种验证规则和自定义错误消息

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};

type ValidatorFunction<T> = (value: T) => ValidationResult;

type ValidationSchema<T> = {
  [K in keyof T]: ValidatorFunction<T[K]>[];
};

interface FormField<T> {
  value: T;
  errors: string[];
  touched: boolean;
  dirty: boolean;
}

type FormState<T> = {
  [K in keyof T]: FormField<T[K]>;
};

// 内置验证器
class Validators {
  static required<T>(message = 'This field is required'): ValidatorFunction<T> {
    return (value: T): ValidationResult => {
      const isEmpty = value === null || value === undefined || 
        (typeof value === 'string' && value.trim() === '') ||
        (Array.isArray(value) && value.length === 0);
      
      return {
        isValid: !isEmpty,
        errors: isEmpty ? [message] : []
      };
    };
  }
  
  static minLength(min: number, message?: string): ValidatorFunction<string> {
    return (value: string): ValidationResult => {
      const actualMessage = message || `Minimum length is ${min} characters`;
      const isValid = !value || value.length >= min;
      
      return {
        isValid,
        errors: isValid ? [] : [actualMessage]
      };
    };
  }
  
  static maxLength(max: number, message?: string): ValidatorFunction<string> {
    return (value: string): ValidationResult => {
      const actualMessage = message || `Maximum length is ${max} characters`;
      const isValid = !value || value.length <= max;
      
      return {
        isValid,
        errors: isValid ? [] : [actualMessage]
      };
    };
  }
  
  static email(message = 'Please enter a valid email address'): ValidatorFunction<string> {
    return (value: string): ValidationResult => {
      if (!value) return { isValid: true, errors: [] };
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isValid = emailRegex.test(value);
      
      return {
        isValid,
        errors: isValid ? [] : [message]
      };
    };
  }
  
  static pattern(regex: RegExp, message: string): ValidatorFunction<string> {
    return (value: string): ValidationResult => {
      if (!value) return { isValid: true, errors: [] };
      
      const isValid = regex.test(value);
      return {
        isValid,
        errors: isValid ? [] : [message]
      };
    };
  }
  
  static custom<T>(validator: (value: T) => boolean, message: string): ValidatorFunction<T> {
    return (value: T): ValidationResult => {
      const isValid = validator(value);
      return {
        isValid,
        errors: isValid ? [] : [message]
      };
    };
  }
}

// 表单验证Hook
function useFormValidation<T extends Record<string, any>>(
  initialValues: T,
  schema: ValidationSchema<T>
) {
  const formState = reactive<FormState<T>>(
    Object.keys(initialValues).reduce((acc, key) => {
      acc[key as keyof T] = {
        value: initialValues[key],
        errors: [],
        touched: false,
        dirty: false
      };
      return acc;
    }, {} as FormState<T>)
  );
  
  const validateField = <K extends keyof T>(fieldName: K): boolean => {
    const field = formState[fieldName];
    const validators = schema[fieldName] || [];
    
    const allErrors: string[] = [];
    
    for (const validator of validators) {
      const result = validator(field.value);
      if (!result.isValid) {
        allErrors.push(...result.errors);
      }
    }
    
    field.errors = allErrors;
    return allErrors.length === 0;
  };
  
  const validateForm = (): boolean => {
    let isFormValid = true;
    
    Object.keys(formState).forEach(key => {
      const fieldValid = validateField(key as keyof T);
      if (!fieldValid) {
        isFormValid = false;
      }
    });
    
    return isFormValid;
  };
  
  const setFieldValue = <K extends keyof T>(fieldName: K, value: T[K]) => {
    const field = formState[fieldName];
    field.value = value;
    field.dirty = true;
    
    // 实时验证
    if (field.touched) {
      validateField(fieldName);
    }
  };
  
  const setFieldTouched = <K extends keyof T>(fieldName: K, touched = true) => {
    formState[fieldName].touched = touched;
    if (touched) {
      validateField(fieldName);
    }
  };
  
  const resetForm = () => {
    Object.keys(formState).forEach(key => {
      const field = formState[key as keyof T];
      field.value = initialValues[key as keyof T];
      field.errors = [];
      field.touched = false;
      field.dirty = false;
    });
  };
  
  const isFormValid = computed(() => {
    return Object.values(formState).every(field => field.errors.length === 0);
  });
  
  const isDirty = computed(() => {
    return Object.values(formState).some(field => field.dirty);
  });
  
  return {
    formState,
    validateField,
    validateForm,
    setFieldValue,
    setFieldTouched,
    resetForm,
    isFormValid,
    isDirty
  };
}

// 使用示例
interface UserForm {
  name: string;
  email: string;
  age: number;
  password: string;
  confirmPassword: string;
}

const validationSchema: ValidationSchema<UserForm> = {
  name: [
    Validators.required('Name is required'),
    Validators.minLength(2, 'Name must be at least 2 characters')
  ],
  email: [
    Validators.required('Email is required'),
    Validators.email()
  ],
  age: [
    Validators.required('Age is required'),
    Validators.custom<number>(
      (value) => value >= 18 && value <= 120,
      'Age must be between 18 and 120'
    )
  ],
  password: [
    Validators.required('Password is required'),
    Validators.minLength(8, 'Password must be at least 8 characters'),
    Validators.pattern(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one lowercase letter, one uppercase letter, and one number'
    )
  ],
  confirmPassword: [
    Validators.required('Please confirm your password')
  ]
};

// 在组件中使用
<template>
  <form @submit.prevent="handleSubmit" class="user-form">
    <div class="form-group">
      <label for="name">Name:</label>
      <input
        id="name"
        v-model="formState.name.value"
        @blur="setFieldTouched('name')"
        :class="{ error: formState.name.errors.length > 0 }"
        type="text"
      />
      <div v-if="formState.name.errors.length > 0" class="error-messages">
        <span v-for="error in formState.name.errors" :key="error" class="error-message">
          {{ error }}
        </span>
      </div>
    </div>
    
    <div class="form-group">
      <label for="email">Email:</label>
      <input
        id="email"
        v-model="formState.email.value"
        @blur="setFieldTouched('email')"
        :class="{ error: formState.email.errors.length > 0 }"
        type="email"
      />
      <div v-if="formState.email.errors.length > 0" class="error-messages">
        <span v-for="error in formState.email.errors" :key="error" class="error-message">
          {{ error }}
        </span>
      </div>
    </div>
    
    <div class="form-group">
      <label for="age">Age:</label>
      <input
        id="age"
        v-model.number="formState.age.value"
        @blur="setFieldTouched('age')"
        :class="{ error: formState.age.errors.length > 0 }"
        type="number"
      />
      <div v-if="formState.age.errors.length > 0" class="error-messages">
        <span v-for="error in formState.age.errors" :key="error" class="error-message">
          {{ error }}
        </span>
      </div>
    </div>
    
    <div class="form-group">
      <label for="password">Password:</label>
      <input
        id="password"
        v-model="formState.password.value"
        @blur="setFieldTouched('password')"
        :class="{ error: formState.password.errors.length > 0 }"
        type="password"
      />
      <div v-if="formState.password.errors.length > 0" class="error-messages">
        <span v-for="error in formState.password.errors" :key="error" class="error-message">
          {{ error }}
        </span>
      </div>
    </div>
    
    <div class="form-group">
      <label for="confirmPassword">Confirm Password:</label>
      <input
        id="confirmPassword"
        v-model="formState.confirmPassword.value"
        @blur="setFieldTouched('confirmPassword')"
        :class="{ error: formState.confirmPassword.errors.length > 0 }"
        type="password"
      />
      <div v-if="formState.confirmPassword.errors.length > 0" class="error-messages">
        <span v-for="error in formState.confirmPassword.errors" :key="error" class="error-message">
          {{ error }}
        </span>
      </div>
    </div>
    
    <div class="form-actions">
      <button type="submit" :disabled="!isFormValid || !isDirty">
        Submit
      </button>
      <button type="button" @click="resetForm">
        Reset
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { watch } from 'vue';

const initialValues: UserForm = {
  name: '',
  email: '',
  age: 0,
  password: '',
  confirmPassword: ''
};

const {
  formState,
  validateForm,
  setFieldValue,
  setFieldTouched,
  resetForm,
  isFormValid,
  isDirty
} = useFormValidation(initialValues, validationSchema);

// 添加确认密码验证
watch(
  [() => formState.password.value, () => formState.confirmPassword.value],
  ([password, confirmPassword]) => {
    if (formState.confirmPassword.touched) {
      if (confirmPassword && password !== confirmPassword) {
        formState.confirmPassword.errors = ['Passwords do not match'];
      } else if (password === confirmPassword) {
        formState.confirmPassword.errors = [];
      }
    }
  }
);

const handleSubmit = () => {
  if (validateForm()) {
    const formData = Object.keys(formState).reduce((acc, key) => {
      acc[key as keyof UserForm] = formState[key as keyof UserForm].value;
      return acc;
    }, {} as UserForm);
    
    console.log('Form submitted:', formData);
    // 提交表单数据
  }
};
</script>
```

### 面试题2：实现类型安全的事件总线

```typescript
// 题目：实现一个类型安全的事件总线系统，支持事件的订阅、发布和取消订阅

type EventMap = Record<string, any>;

type EventHandler<T = any> = (payload: T) => void;

type EventHandlerMap<T extends EventMap> = {
  [K in keyof T]: EventHandler<T[K]>[];
};

class TypedEventBus<T extends EventMap> {
  private handlers: Partial<EventHandlerMap<T>> = {};
  
  // 订阅事件
  on<K extends keyof T>(event: K, handler: EventHandler<T[K]>): () => void {
    if (!this.handlers[event]) {
      this.handlers[event] = [];
    }
    
    this.handlers[event]!.push(handler);
    
    // 返回取消订阅函数
    return () => this.off(event, handler);
  }
  
  // 取消订阅
  off<K extends keyof T>(event: K, handler?: EventHandler<T[K]>): void {
    const eventHandlers = this.handlers[event];
    if (!eventHandlers) return;
    
    if (handler) {
      const index = eventHandlers.indexOf(handler);
      if (index > -1) {
        eventHandlers.splice(index, 1);
      }
    } else {
      // 如果没有指定handler，清除所有该事件的处理器
      this.handlers[event] = [];
    }
  }
  
  // 发布事件
  emit<K extends keyof T>(event: K, payload: T[K]): void {
    const eventHandlers = this.handlers[event];
    if (!eventHandlers) return;
    
    eventHandlers.forEach(handler => {
      try {
        handler(payload);
      } catch (error) {
        console.error(`Error in event handler for '${String(event)}':`, error);
      }
    });
  }
  
  // 一次性订阅
  once<K extends keyof T>(event: K, handler: EventHandler<T[K]>): () => void {
    const onceHandler: EventHandler<T[K]> = (payload) => {
      handler(payload);
      this.off(event, onceHandler);
    };
    
    return this.on(event, onceHandler);
  }
  
  // 清除所有事件处理器
  clear(): void {
    this.handlers = {};
  }
  
  // 获取事件的处理器数量
  listenerCount<K extends keyof T>(event: K): number {
    return this.handlers[event]?.length || 0;
  }
  
  // 获取所有事件名称
  eventNames(): (keyof T)[] {
    return Object.keys(this.handlers) as (keyof T)[];
  }
}

// 定义应用事件类型
interface AppEvents {
  'user:login': { userId: string; username: string; timestamp: Date };
  'user:logout': { userId: string; timestamp: Date };
  'notification:show': { type: 'success' | 'error' | 'warning' | 'info'; message: string; duration?: number };
  'route:change': { from: string; to: string; params: Record<string, any> };
  'data:update': { entity: string; id: string; data: any };
  'error:global': { error: Error; context: string };
}

// 创建全局事件总线
const eventBus = new TypedEventBus<AppEvents>();

// Vue插件形式
export default {
  install(app: App) {
    app.config.globalProperties.$eventBus = eventBus;
    app.provide('eventBus', eventBus);
  }
};

// 类型声明
declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $eventBus: TypedEventBus<AppEvents>;
  }
}

// Composable
export function useEventBus() {
  const eventBus = inject<TypedEventBus<AppEvents>>('eventBus');
  if (!eventBus) {
    throw new Error('Event bus not provided');
  }
  return eventBus;
}

// 使用示例
<template>
  <div class="event-demo">
    <h2>Event Bus Demo</h2>
    
    <div class="actions">
      <button @click="simulateLogin">Simulate Login</button>
      <button @click="simulateLogout">Simulate Logout</button>
      <button @click="showNotification">Show Notification</button>
      <button @click="simulateError">Simulate Error</button>
    </div>
    
    <div class="event-log">
      <h3>Event Log:</h3>
      <ul>
        <li v-for="log in eventLogs" :key="log.id" :class="log.type">
          <strong>{{ log.event }}</strong>: {{ log.message }} 
          <small>({{ log.timestamp.toLocaleTimeString() }})</small>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useEventBus } from '@/composables/useEventBus';

interface EventLog {
  id: string;
  event: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
  timestamp: Date;
}

const eventBus = useEventBus();
const eventLogs = ref<EventLog[]>([]);
const unsubscribeFunctions: (() => void)[] = [];

const addLog = (event: string, message: string, type: EventLog['type'] = 'info') => {
  eventLogs.value.unshift({
    id: Date.now().toString(),
    event,
    message,
    type,
    timestamp: new Date()
  });
  
  // 限制日志数量
  if (eventLogs.value.length > 50) {
    eventLogs.value = eventLogs.value.slice(0, 50);
  }
};

const simulateLogin = () => {
  const userData = {
    userId: 'user123',
    username: 'john_doe',
    timestamp: new Date()
  };
  
  eventBus.emit('user:login', userData);
};

const simulateLogout = () => {
  eventBus.emit('user:logout', {
    userId: 'user123',
    timestamp: new Date()
  });
};

const showNotification = () => {
  eventBus.emit('notification:show', {
    type: 'success',
    message: 'This is a test notification!',
    duration: 3000
  });
};

const simulateError = () => {
  eventBus.emit('error:global', {
    error: new Error('This is a simulated error'),
    context: 'Event Bus Demo'
  });
};

onMounted(() => {
  // 订阅所有事件
  unsubscribeFunctions.push(
    eventBus.on('user:login', (payload) => {
      addLog('user:login', `User ${payload.username} logged in`, 'success');
    }),
    
    eventBus.on('user:logout', (payload) => {
      addLog('user:logout', `User ${payload.userId} logged out`, 'info');
    }),
    
    eventBus.on('notification:show', (payload) => {
      addLog('notification:show', `${payload.type.toUpperCase()}: ${payload.message}`, payload.type);
    }),
    
    eventBus.on('route:change', (payload) => {
      addLog('route:change', `Route changed from ${payload.from} to ${payload.to}`, 'info');
    }),
    
    eventBus.on('data:update', (payload) => {
      addLog('data:update', `${payload.entity} with ID ${payload.id} was updated`, 'info');
    }),
    
    eventBus.on('error:global', (payload) => {
      addLog('error:global', `Error in ${payload.context}: ${payload.error.message}`, 'error');
    })
  );
});

onUnmounted(() => {
  // 清理所有订阅
  unsubscribeFunctions.forEach(unsubscribe => unsubscribe());
});
</script>
```

### 面试题3：实现高阶组件类型推断

```typescript
// 题目：实现一个高阶组件，能够自动推断被包装组件的Props类型

import { defineComponent, ComponentOptions, PropType } from 'vue';

// 提取组件Props类型的工具类型
type ExtractProps<T> = T extends ComponentOptions<any, any, any, infer P> 
  ? P 
  : T extends { props: infer P } 
    ? P 
    : {};

// 高阶组件类型定义
type HOCComponent<T extends ComponentOptions> = {
  (WrappedComponent: T): ComponentOptions<
    any,
    any,
    any,
    ExtractProps<T> & { loading?: boolean }
  >;
};

// 实现withLoading高阶组件
const withLoading: HOCComponent<any> = (WrappedComponent) => {
  return defineComponent({
    name: `WithLoading(${WrappedComponent.name || 'Component'})`,
    
    props: {
      ...WrappedComponent.props,
      loading: {
        type: Boolean as PropType<boolean>,
        default: false
      }
    },
    
    setup(props, { slots, attrs }) {
      return () => {
        if (props.loading) {
          return (
            <div class="loading-wrapper">
              <div class="spinner">Loading...</div>
            </div>
          );
        }
        
        return <WrappedComponent {...props} {...attrs} v-slots={slots} />;
      };
    }
  });
};

// 使用示例
const UserCard = defineComponent({
  name: 'UserCard',
  props: {
    user: {
      type: Object as PropType<{ id: string; name: string; email: string }>,
      required: true
    },
    editable: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    return () => (
      <div class="user-card">
        <h3>{props.user.name}</h3>
        <p>{props.user.email}</p>
        {props.editable && <button>Edit</button>}
      </div>
    );
  }
});

// 应用高阶组件
const UserCardWithLoading = withLoading(UserCard);

// 类型安全的使用
<template>
  <div>
    <!-- 原始组件 -->
    <UserCard 
      :user="{ id: '1', name: 'John', email: 'john@example.com' }"
      :editable="true"
    />
    
    <!-- 带Loading的组件，自动继承原组件的所有Props -->
    <UserCardWithLoading 
      :user="{ id: '2', name: 'Jane', email: 'jane@example.com' }"
      :editable="false"
      :loading="isLoading"
    />
  </div>
</template>
```

## 💡 面试技巧

### 回答策略

1. **展示实际经验**
   - 分享具体的Vue 3 + TypeScript项目经验
   - 说明遇到的问题和解决方案
   - 展示对最佳实践的理解

2. **强调类型安全的价值**
   - 解释TypeScript如何提升Vue应用的可维护性
   - 举例说明类型检查如何帮助发现潜在问题
   - 讨论团队协作中的类型约束好处

3. **展示深度理解**
   - 解释Composition API的类型推断机制
   - 讨论响应式系统的类型处理
   - 说明组件通信的类型安全实现

### 常见陷阱

1. **过度复杂的类型定义**
   ```typescript
   // ❌ 避免过度复杂
   type ComplexProps<T extends Record<string, any>> = {
     [K in keyof T]: T[K] extends Function 
       ? (...args: Parameters<T[K]>) => ReturnType<T[K]>
       : T[K] extends object 
         ? ComplexProps<T[K]>
         : T[K];
   };
   
   // ✅ 保持简洁实用
   interface UserProps {
     user: User;
     onEdit?: (user: User) => void;
     onDelete?: (id: string) => void;
   }
   ```

2. **忽略响应式类型**
   ```typescript
   // ❌ 忽略响应式包装
   const user: User = reactive(userData);
   
   // ✅ 正确的响应式类型
   const user: UnwrapNestedRefs<User> = reactive(userData);
   // 或者使用ref
   const user = ref<User>(userData);
   ```

3. **组件Props类型不准确**
   ```typescript
   // ❌ 类型过于宽泛
   interface Props {
     data: any;
     callback: Function;
   }
   
   // ✅ 精确的类型定义
   interface Props {
     data: User[];
     callback: (user: User) => Promise<void>;
   }
   ```

### 加分回答

1. **性能优化相关**
   - 讨论如何使用TypeScript优化组件性能
   - 说明类型推断对编译时优化的帮助
   - 展示对Vue 3编译器优化的理解

2. **工程化实践**
   - 分享TypeScript配置的最佳实践
   - 讨论代码规范和ESLint配置
   - 说明类型声明文件的管理策略

3. **生态系统集成**
   - 展示与其他库（如Pinia、Vue Router）的集成经验
   - 讨论第三方库的类型声明处理
   - 说明微前端架构中的类型共享方案

## 📝 练习题

### 基础练习

1. **组件Props类型定义**
   ```typescript
   // 定义一个产品卡片组件的Props类型
   // 要求：产品信息、可选的折扣信息、点击回调
   ```

2. **Composable函数实现**
   ```typescript
   // 实现一个useCounter composable
   // 要求：计数器状态、增减方法、重置方法
   ```

3. **事件处理类型**
   ```typescript
   // 定义表单组件的事件类型
   // 要求：提交事件、验证事件、字段变更事件
   ```

### 进阶练习

1. **复杂表单类型**
   ```typescript
   // 实现一个动态表单系统
   // 要求：支持多种字段类型、验证规则、条件显示
   ```

2. **状态管理集成**
   ```typescript
   // 设计一个类型安全的Pinia store
   // 要求：异步actions、getters类型推断、模块化
   ```

3. **插件系统设计**
   ```typescript
   // 实现一个可扩展的Vue插件系统
   // 要求：类型安全的配置、插件间通信、生命周期钩子
   ```

## 📚 扩展阅读

### 官方文档
- [Vue 3 TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Vue 3 Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Pinia TypeScript](https://pinia.vuejs.org/guide/typescript.html)

### 推荐文章
- "Vue 3 + TypeScript 最佳实践"
- "Composition API 深度解析"
- "Vue 3 性能优化指南"

### 开源项目
- [Vue 3 Admin Template](https://github.com/vbenjs/vue-vben-admin)
- [Element Plus](https://github.com/element-plus/element-plus)
- [Naive UI](https://github.com/tusen-ai/naive-ui)

## ✅ 学习检查清单

### 基础掌握
- [ ] Vue 3基本语法和TypeScript集成
- [ ] Composition API的类型应用
- [ ] 组件Props和Emits类型定义
- [ ] 响应式数据的类型处理
- [ ] 基础Composables编写

### 进阶应用
- [ ] 复杂组件类型设计
- [ ] 高阶组件和渲染函数类型
- [ ] 自定义指令类型定义
- [ ] 插件系统类型安全
- [ ] 状态管理集成

### 高级技巧
- [ ] 类型推断和泛型应用
- [ ] 性能优化相关类型
- [ ] 工程化配置和规范
- [ ] 复杂业务场景类型设计
- [ ] 生态系统集成经验

### 面试准备
- [ ] 常见面试题熟练掌握
- [ ] 实际项目经验总结
- [ ] 最佳实践和陷阱了解
- [ ] 新特性和发展趋势关注
- [ ] 代码演示和解释能力


**导航链接**
- [上一章：React与TypeScript深度集成](./01-React与TypeScript深度集成.md)
- [下一章：Node.js后端TypeScript应用](./03-Node.js后端TypeScript应用.md)
- [返回目录](./README.md)