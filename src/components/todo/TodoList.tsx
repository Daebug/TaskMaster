import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useTodo } from '../../contexts/TodoContext';
import TodoItem from './TodoItem';
import TodoFilters from './TodoFilters';

const TodoList = () => {
  const { filteredTodos, filter, setFilter, stats } = useTodo();

  // Render empty state message
  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center py-10 text-gray-500 dark:text-gray-400">
      <CheckCircle2 className="h-12 w-12 mb-2 opacity-20" />
      <p className="font-medium">No tasks here</p>
      <p className="text-sm mt-1">
        {filter === 'all' 
          ? "Start by adding a new task above" 
          : filter === 'active' 
            ? "No active tasks found" 
            : "No completed tasks found"}
      </p>
      {filter !== 'all' && (
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => setFilter('all')}
        >
          View all tasks
        </Button>
      )}
    </div>
  );

  return (
    <Card className="border dark:border-gray-700 dark:bg-gray-800">
      <CardHeader className="px-6 pt-6 pb-4">
        <TodoFilters />
      </CardHeader>

      <CardContent className="px-6 pt-2 pb-6">
        {filteredTodos.length === 0 ? (
          renderEmptyState()
        ) : (
          <ul className="space-y-2">
            {filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter className="flex justify-between border-t px-6 py-4 dark:border-gray-700">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {stats.active} tasks left
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Drag to reorder tasks
        </div>
      </CardFooter>
    </Card>
  );
};

export default TodoList;