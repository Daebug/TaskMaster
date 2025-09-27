
import React, { useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTodo, Todo } from '../../contexts/TodoContext';

// Priority options
export const priorityOptions = [
  { value: 'none', label: 'None', color: 'bg-gray-200 dark:bg-gray-700' },
  { value: 'low', label: 'Low', color: 'bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  { value: 'high', label: 'High', color: 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200' },
];

type TodoInputProps = {
  setError: (error: string | null) => void;
};

const TodoInput = ({ setError }: TodoInputProps) => {
  const {
    addTodo,
    updateTodo,
    isEditing,
    editingTodo,
    cancelEdit,
    newTodoText,
    setNewTodoText,
    newTodoPriority,
    setNewTodoPriority,
    newTodoCategory,
    setNewTodoCategory,
    categories
  } = useTodo();
  
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Focus input when edit mode is enabled
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);
  
  // Listen for keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + N to focus new todo input
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
    if (e.key === 'Escape' && isEditing) {
      cancelEdit();
    }
  };
  
  // Handle form submission
  const handleSubmit = () => {
    setError(null);
    
    if (!newTodoText.trim()) {
      setError('Task cannot be empty');
      return;
    }
    
    if (isEditing && editingTodo) {
      updateTodo(editingTodo.id, newTodoText, newTodoPriority, newTodoCategory);
    } else {
      addTodo(newTodoText, newTodoPriority, newTodoCategory);
    }
  };

  return (
    <Card className="border dark:border-gray-700 dark:bg-gray-800 overflow-hidden transition-all duration-300 ease-in-out">
      <CardContent className="p-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <Input
              type="text"
              placeholder={isEditing ? "Update task..." : "Add a new task... (Ctrl+N)"}
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              onKeyUp={handleKeyPress}
              className="flex-1 dark:bg-gray-700 dark:border-gray-600"
              ref={inputRef}
            />
            {isEditing ? (
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" onClick={cancelEdit} className="flex-1 sm:flex-none">
                  Cancel
                </Button>
                <Button size="sm" onClick={handleSubmit} className="flex-1 sm:flex-none">Update</Button>
              </div>
            ) : (
              <Button onClick={handleSubmit} className="sm:w-auto">Add</Button>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">Priority:</span>
              <div className="flex flex-wrap gap-1 flex-1">
                {priorityOptions.map(option => (
                  <Badge
                    key={option.value}
                    variant={newTodoPriority === option.value ? "default" : "outline"}
                    className={`cursor-pointer text-xs ${newTodoPriority === option.value ? option.color : ''}`}
                    onClick={() => setNewTodoPriority(option.value as Todo['priority'])}
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">Category:</span>
              <div className="flex flex-wrap gap-1 flex-1">
                {categories.map(category => (
                  <Badge
                    key={category.id}
                    variant={newTodoCategory === category.id ? "default" : "outline"}
                    className={`cursor-pointer text-xs ${newTodoCategory === category.id ? category.color : ''}`}
                    onClick={() => setNewTodoCategory(category.id)}
                  >
                    {category.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TodoInput;