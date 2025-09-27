import React, { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Trash2 } from 'lucide-react';
import { useTodo } from '../../contexts/TodoContext';
import { priorityOptions } from './TodoInput';
import { Todo } from '../../contexts/TodoContext';

type TodoItemProps = {
  todo: Todo;
};

const TodoItem = ({ todo }: TodoItemProps) => {
  const { toggleTodo, deleteTodo, startEdit, reorderTodos, categories } = useTodo();
  const [isDragging, setIsDragging] = useState(false);
  const [isDropTarget, setIsDropTarget] = useState(false);

  // Find priority color and label
  const priority = priorityOptions.find(p => p.value === todo.priority);
  // Find category info
  const category = categories.find(c => c.id === todo.category);
  
  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', todo.id);
    setIsDragging(true);
  };
  
  const handleDragEnd = () => {
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDropTarget(true);
  };
  
  const handleDragLeave = () => {
    setIsDropTarget(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const sourceId = e.dataTransfer.getData('text/plain');
    reorderTodos(sourceId, todo.id);
    setIsDropTarget(false);
  };

  return (
    <li
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-md border
        ${todo.completed ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-800'}
        ${isDropTarget ? 'border-primary' : 'dark:border-gray-700'}
        ${isDragging ? 'opacity-50' : 'opacity-100'}
        hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-150 ease-in-out
        cursor-grab active:cursor-grabbing`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Checkbox
          id={`todo-${todo.id}`}
          checked={todo.completed}
          onCheckedChange={() => toggleTodo(todo.id)}
          className="h-5 w-5 flex-shrink-0"
        />
        <div className="flex flex-col min-w-0 flex-1">
          <label
            htmlFor={`todo-${todo.id}`}
            className={`cursor-pointer text-sm sm:text-base break-words ${
              todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
            }`}
          >
            {todo.text}
          </label>
          <div className="flex items-center gap-1 mt-1 flex-wrap">
            {todo.priority !== 'none' && priority && (
              <Badge
                variant="outline"
                className={`text-xs ${priority.color}`}
              >
                {priority.label}
              </Badge>
            )}
            {category && (
              <Badge
                variant="outline"
                className={`text-xs ${category.color}`}
              >
                {category.name}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 justify-end sm:justify-start flex-shrink-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => startEdit(todo)}
                className="h-8 w-8 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                </svg>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Edit</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTodo(todo.id)}
                className="h-8 w-8 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </li>
  );
};

export default TodoItem;