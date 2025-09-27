export type Todo = {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
    priority: 'low' | 'medium' | 'high' | 'none';
  };
  
  export type FilterType = 'all' | 'active' | 'completed';
  
  export type PriorityOption = {
    value: 'none' | 'low' | 'medium' | 'high';
    label: string;
    color: string;
  };
  
  export type TodoStats = {
    total: number;
    completed: number;
    active: number;
  };