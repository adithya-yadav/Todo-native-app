/**
 * TypeScript type definitions for the Todo App
 */

// User authentication types
export interface User {
  id: string;
  email: string;
  password: string; // In production, this should be hashed
}

// Task priority levels
export type Priority = 'low' | 'medium' | 'high';

// Task status
export type TaskStatus = 'pending' | 'completed';

// Task interface
export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  createdAt: string; // ISO date string
  deadline: string; // ISO date string
  priority: Priority;
  status: TaskStatus;
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
  TodoList: undefined;
  AddTodo: {taskId?: string};
};

// Filter and sort options
export type FilterOption = 'all' | 'pending' | 'completed';
export type SortOption = 'date' | 'deadline' | 'priority' | 'mixed';

