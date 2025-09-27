import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useTodo } from '../../contexts/TodoContext';

type TodoHeaderProps = {
  setError: (error: string | null) => void;
};

const TodoHeader = ({ setError }: TodoHeaderProps) => {
  const { stats } = useTodo();
  
  // Focus the input field when the Add Task button is clicked
  const focusInput = () => {
    setError(null);
    const input = document.querySelector('input[placeholder*="Add a new task"]');
    if (input instanceof HTMLInputElement) {
      input.focus();
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <p className="text-gray-500 dark:text-gray-400">
          {stats.active} active, {stats.completed} completed
        </p>
      </div>
      
      <div className="w-full md:w-auto flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-full md:w-32 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${stats.progress}%` }}
            />
          </div>
          <span className="text-sm font-medium">{stats.progress}%</span>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                size="sm" 
                className="md:hidden self-end" 
                onClick={focusInput}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Task
              </Button>
            </TooltipTrigger>
            <TooltipContent>Ctrl+N</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default TodoHeader;