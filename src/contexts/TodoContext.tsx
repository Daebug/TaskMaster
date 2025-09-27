import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from "sonner"; // Import toast function directly from sonner

// Types
export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  priority: 'low' | 'medium' | 'high' | 'none';
  category: string;
};

export type Category = {
  id: string;
  name: string;
  color: string;
  createdAt: number;
};

export type FilterType = 'all' | 'active' | 'completed';
export type SortType = 'newest' | 'oldest' | 'priority' | 'alphabetical';

export type TodoContextType = {
  todos: Todo[];
  filteredTodos: Todo[];
  categories: Category[];
  addTodo: (text: string, priority: Todo['priority'], category: string) => void;
  updateTodo: (id: string, text: string, priority: Todo['priority'], category: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  sortBy: SortType;
  setSortBy: (sort: SortType) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  startEdit: (todo: Todo) => void;
  cancelEdit: () => void;
  isEditing: boolean;
  editingTodo: Todo | null;
  newTodoText: string;
  setNewTodoText: (text: string) => void;
  newTodoPriority: Todo['priority'];
  setNewTodoPriority: (priority: Todo['priority']) => void;
  newTodoCategory: string;
  setNewTodoCategory: (category: string) => void;
  reorderTodos: (sourceId: string, targetId: string) => void;
  addCategory: (name: string, color: string) => void;
  deleteCategory: (id: string) => void;
  updateCategory: (id: string, name: string, color: string) => void;
  stats: {
    total: number;
    active: number;
    completed: number;
    progress: number;
    storage: {
      used: number;
      total: number;
      percentage: number;
    };
  };
  getCategoryStats: (categoryId: string) => { total: number; active: number; completed: number };
};

// Create context
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Provider component
// Default categories
const defaultCategories: Category[] = [
  { id: 'general', name: 'General', color: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200', createdAt: Date.now() },
  { id: 'work', name: 'Work', color: 'bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200', createdAt: Date.now() },
  { id: 'personal', name: 'Personal', color: 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200', createdAt: Date.now() },
  { id: 'shopping', name: 'Shopping', color: 'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', createdAt: Date.now() },
  { id: 'ideas', name: 'Ideas', color: 'bg-purple-200 text-purple-800 dark:bg-purple-900 dark:text-purple-200', createdAt: Date.now() }
];

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('newest');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [newTodoText, setNewTodoText] = useState('');
  const [newTodoPriority, setNewTodoPriority] = useState<Todo['priority']>('none');
  const [newTodoCategory, setNewTodoCategory] = useState<string>('general');

  // Load data from localStorage on initial render
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      try {
        const parsedTodos = JSON.parse(storedTodos);
        // Add default category to existing todos without one
        const todosWithCategories = parsedTodos.map((todo: Todo) => ({
          ...todo,
          category: todo.category || 'general'
        }));
        setTodos(todosWithCategories);
      } catch {
        console.error('Failed to parse stored todos');
      }
    }

    const storedCategories = localStorage.getItem('categories');
    if (storedCategories) {
      try {
        setCategories(JSON.parse(storedCategories));
      } catch {
        console.error('Failed to parse stored categories');
        setCategories(defaultCategories);
      }
    }

    const storedFilter = localStorage.getItem('filter');
    if (storedFilter && ['all', 'active', 'completed'].includes(storedFilter)) {
      setFilter(storedFilter as FilterType);
    }

    const storedSort = localStorage.getItem('sortBy');
    if (storedSort && ['newest', 'oldest', 'priority', 'alphabetical'].includes(storedSort)) {
      setSortBy(storedSort as SortType);
    }
  }, []);

  // Save data to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('filter', filter);
  }, [filter]);

  useEffect(() => {
    localStorage.setItem('sortBy', sortBy);
  }, [sortBy]);

  // Apply filter, search, category, and sorting to todos
  const filteredTodos = todos
    .filter((todo) => {
      // Apply status filter
      const statusMatch =
        filter === 'all' ? true :
        filter === 'active' ? !todo.completed :
        todo.completed;

      // Apply search filter
      const searchMatch = !searchQuery.trim() ||
        todo.text.toLowerCase().includes(searchQuery.toLowerCase());

      // Apply category filter
      const categoryMatch = !selectedCategory || todo.category === selectedCategory;

      return statusMatch && searchMatch && categoryMatch;
    })
    .sort((a, b) => {
      // Apply sorting
      switch (sortBy) {
        case 'oldest':
          return a.createdAt - b.createdAt;
        case 'priority': {
          const priorityOrder = { 'high': 0, 'medium': 1, 'low': 2, 'none': 3 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        case 'alphabetical':
          return a.text.toLowerCase().localeCompare(b.text.toLowerCase());
        case 'newest':
        default:
          return b.createdAt - a.createdAt;
      }
    });

  // Calculate stats
  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    progress: todos.length > 0 ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0,
    storage: {
      used: Math.round((JSON.stringify({ todos, categories }).length / 1024) * 100) / 100, // KB
      total: 100, // 100 KB simulated limit
      percentage: Math.min(Math.round((JSON.stringify({ todos, categories }).length / (100 * 1024)) * 100), 100)
    }
  };

  // Get category stats
  const getCategoryStats = (categoryId: string) => {
    const categoryTodos = todos.filter(t => t.category === categoryId);
    return {
      total: categoryTodos.length,
      active: categoryTodos.filter(t => !t.completed).length,
      completed: categoryTodos.filter(t => t.completed).length
    };
  };

  // Add a new todo
  const addTodo = (text: string, priority: Todo['priority'], category: string = 'general') => {
    if (!text.trim()) {
      toast.error("Task cannot be empty");
      return;
    }

    const newTodoItem: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
      priority,
      category
    };

    setTodos(prev => [newTodoItem, ...prev]);
    setNewTodoText('');
    setNewTodoPriority('none');
    setNewTodoCategory('general');

    toast.success("Task added successfully");
  };
  
  // Update an existing todo
  const updateTodo = (id: string, text: string, priority: Todo['priority'], category: string) => {
    if (!text.trim()) {
      toast.error("Task cannot be empty");
      return;
    }

    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, text: text.trim(), priority, category } : todo
    );

    setTodos(updatedTodos);
    setNewTodoText('');
    setNewTodoPriority('none');
    setNewTodoCategory('general');
    setIsEditing(false);
    setEditingTodo(null);

    toast.success("Task updated successfully");
  };
  
  // Start editing a todo
  const startEdit = (todo: Todo) => {
    setIsEditing(true);
    setEditingTodo(todo);
    setNewTodoText(todo.text);
    setNewTodoPriority(todo.priority);
    setNewTodoCategory(todo.category || 'general');
  };

  // Cancel editing
  const cancelEdit = () => {
    setIsEditing(false);
    setEditingTodo(null);
    setNewTodoText('');
    setNewTodoPriority('none');
    setNewTodoCategory('general');
  };

  // Toggle todo completion status
  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
    
    const completedTodo = updatedTodos.find(todo => todo.id === id);
    if (completedTodo?.completed) {
      toast("Task completed! 🎉");
    }
  };

  // Delete a todo
  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter((todo) => todo.id !== id));
    toast("Task deleted");
  };

  // Clear all completed todos
  const clearCompleted = () => {
    const completedCount = todos.filter(t => t.completed).length;
    setTodos(prev => prev.filter((todo) => !todo.completed));
    toast(`${completedCount} completed tasks cleared`);
  };

  // Category management functions
  const addCategory = (name: string, color: string) => {
    if (!name.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }

    if (categories.some(cat => cat.name.toLowerCase() === name.toLowerCase())) {
      toast.error("Category already exists");
      return;
    }

    const newCategory: Category = {
      id: Date.now().toString(),
      name: name.trim(),
      color,
      createdAt: Date.now()
    };

    setCategories(prev => [...prev, newCategory]);
    toast.success("Category added successfully");
  };

  const deleteCategory = (id: string) => {
    if (['general', 'work', 'personal', 'shopping', 'ideas'].includes(id)) {
      toast.error("Cannot delete default categories");
      return;
    }

    // Move todos from deleted category to general
    setTodos(prev => prev.map(todo =>
      todo.category === id ? { ...todo, category: 'general' } : todo
    ));

    setCategories(prev => prev.filter(cat => cat.id !== id));

    if (selectedCategory === id) {
      setSelectedCategory(null);
    }

    toast.success("Category deleted");
  };

  const updateCategory = (id: string, name: string, color: string) => {
    if (!name.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }

    if (categories.some(cat => cat.id !== id && cat.name.toLowerCase() === name.toLowerCase())) {
      toast.error("Category name already exists");
      return;
    }

    setCategories(prev => prev.map(cat =>
      cat.id === id ? { ...cat, name: name.trim(), color } : cat
    ));

    toast.success("Category updated successfully");
  };
  
  // Reorder todos with drag and drop
  const reorderTodos = (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    
    const newTodos = [...todos];
    const sourceIndex = newTodos.findIndex(todo => todo.id === sourceId);
    const targetIndex = newTodos.findIndex(todo => todo.id === targetId);
    
    if (sourceIndex !== -1 && targetIndex !== -1) {
      const [removed] = newTodos.splice(sourceIndex, 1);
      newTodos.splice(targetIndex, 0, removed);
      setTodos(newTodos);
    }
  };

  // Context value
  const value = {
    todos,
    filteredTodos,
    categories,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    startEdit,
    cancelEdit,
    isEditing,
    editingTodo,
    newTodoText,
    setNewTodoText,
    newTodoPriority,
    setNewTodoPriority,
    newTodoCategory,
    setNewTodoCategory,
    reorderTodos,
    addCategory,
    deleteCategory,
    updateCategory,
    getCategoryStats,
    stats
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

// Custom hook to use the context
export const useTodo = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};