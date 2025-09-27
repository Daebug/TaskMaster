import React, { useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useTodo } from '../contexts/TodoContext';

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const { filteredTodos, searchQuery, setSearchQuery, toggleTodo } = useTodo();
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  // Focus input when search is opened
  useEffect(() => {
    if (open && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dark:bg-gray-800 sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Search Tasks</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
          <Input
            type="search"
            placeholder="Start typing to search..."
            className="w-full pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            ref={searchInputRef}
          />
        </div>
        {searchQuery.trim() !== '' && (
          <div className="max-h-56 overflow-y-auto">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                No tasks found for "{searchQuery}"
              </div>
            ) : (
              <ul className="space-y-2">
                {filteredTodos.map((todo) => (
                  <li key={todo.id} className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">
                    <Checkbox 
                      id={`search-todo-${todo.id}`} 
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className="mr-3"
                    />
                    <label
                      htmlFor={`search-todo-${todo.id}`}
                      className={`flex-1 cursor-pointer ${
                        todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
                      }`}
                    >
                      {todo.text}
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;