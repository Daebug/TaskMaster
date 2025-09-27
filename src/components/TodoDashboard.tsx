import React from 'react';
import TodoHeader from './todo/TodoHeader';
import TodoInput from './todo/TodoInput';
import TodoList from './todo/TodoList';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const TodoDashboard = () => {
  const [error, setError] = React.useState<string | null>(null);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <TodoHeader setError={setError} />
      
      {/* Error alert */}
      {error && (
        <Alert variant="destructive" className="animate-in slide-in-from-top">
          <AlertTitle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      <TodoInput setError={setError} />
      <TodoList />
    </div>
  );
};

export default TodoDashboard;