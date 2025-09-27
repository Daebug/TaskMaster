import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useTodo } from '../../contexts/TodoContext';

const TodoFilters = () => {
  const { filter, setFilter, sortBy, setSortBy, clearCompleted, stats } = useTodo();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="grid grid-cols-3 w-full sm:w-auto gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
        <Button 
          variant={filter === 'all' ? "default" : "ghost"} 
          size="sm"
          onClick={() => setFilter('all')}
          className={filter === 'all' ? '' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}
        >
          All
          <Badge variant="outline" className="ml-2 bg-transparent border-none">
            {stats.total}
          </Badge>
        </Button>
        <Button 
          variant={filter === 'active' ? "default" : "ghost"} 
          size="sm"
          onClick={() => setFilter('active')}
          className={filter === 'active' ? '' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}
        >
          Active
          <Badge variant="outline" className="ml-2 bg-transparent border-none">
            {stats.active}
          </Badge>
        </Button>
        <Button 
          variant={filter === 'completed' ? "default" : "ghost"} 
          size="sm"
          onClick={() => setFilter('completed')}
          className={filter === 'completed' ? '' : 'hover:bg-gray-200 dark:hover:bg-gray-600'}
        >
          Done
          <Badge variant="outline" className="ml-2 bg-transparent border-none">
            {stats.completed}
          </Badge>
        </Button>
      </div>
      
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Sort: {sortBy === 'newest' ? 'Newest' : sortBy === 'oldest' ? 'Oldest' : sortBy === 'priority' ? 'Priority' : 'A-Z'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
            <DropdownMenuItem onClick={() => setSortBy('newest')}>
              Newest First
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('oldest')}>
              Oldest First
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('priority')}>
              Priority
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('alphabetical')}>
              Alphabetical
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <Button
          variant="outline"
          size="sm"
          onClick={clearCompleted}
          disabled={!stats.completed}
          className="dark:border-gray-600 dark:hover:bg-gray-700"
        >
          Clear done
        </Button>
      </div>
    </div>
  );
};

export default TodoFilters;