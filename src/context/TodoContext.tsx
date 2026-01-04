/**
 * Todo Context
 * Manages todo tasks state and operations
 */

import React, {createContext, useState, useEffect, useContext} from 'react';
import {Task, FilterOption, SortOption, Priority} from '../types';
import {
  getTasks,
  saveTask,
  deleteTask,
  toggleTaskStatus,
  createTask,
} from '../services/todoService';
import {sortTasks} from '../utils/sorting';
import {useAuth} from './AuthContext';

interface TodoContextType {
  tasks: Task[];
  loading: boolean;
  filter: FilterOption;
  sortOption: SortOption;
  setFilter: (filter: FilterOption) => void;
  setSortOption: (sort: SortOption) => void;
  addTask: (
    title: string,
    description: string,
    deadline: string,
    priority: Priority,
  ) => Promise<boolean>;
  updateTask: (task: Task) => Promise<boolean>;
  removeTask: (taskId: string) => Promise<boolean>;
  toggleTask: (taskId: string) => Promise<boolean>;
  refreshTasks: () => Promise<void>;
  filteredAndSortedTasks: Task[];
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const {user} = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<FilterOption>('all');
  const [sortOption, setSortOption] = useState<SortOption>('mixed');

  // Load tasks when user changes
  useEffect(() => {
    if (user) {
      refreshTasks();
    } else {
      setTasks([]);
    }
  }, [user]);

  const refreshTasks = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const userTasks = await getTasks(user.id);
      setTasks(userTasks);
    } catch (error) {
      console.error('Refresh tasks error:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (
    title: string,
    description: string,
    deadline: string,
    priority: Priority,
  ): Promise<boolean> => {
    if (!user) return false;

    try {
      await createTask(user.id, title, description, deadline, priority);
      await refreshTasks();
      return true;
    } catch (error) {
      console.error('Add task error:', error);
      return false;
    }
  };

  const updateTask = async (task: Task): Promise<boolean> => {
    try {
      const success = await saveTask(task);
      if (success) {
        await refreshTasks();
      }
      return success;
    } catch (error) {
      console.error('Update task error:', error);
      return false;
    }
  };

  const removeTask = async (taskId: string): Promise<boolean> => {
    try {
      const success = await deleteTask(taskId);
      if (success) {
        await refreshTasks();
      }
      return success;
    } catch (error) {
      console.error('Remove task error:', error);
      return false;
    }
  };

  const toggleTask = async (taskId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      const success = await toggleTaskStatus(taskId, user.id);
      if (success) {
        await refreshTasks();
      }
      return success;
    } catch (error) {
      console.error('Toggle task error:', error);
      return false;
    }
  };

  // Get filtered and sorted tasks
  const filteredAndSortedTasks = React.useMemo(() => {
    let filtered = tasks;

    // Apply filter
    if (filter === 'pending') {
      filtered = tasks.filter(t => t.status === 'pending');
    } else if (filter === 'completed') {
      filtered = tasks.filter(t => t.status === 'completed');
    }

    // Apply sorting
    return sortTasks(filtered, sortOption);
  }, [tasks, filter, sortOption]);

  return (
    <TodoContext.Provider
      value={{
        tasks,
        loading,
        filter,
        sortOption,
        setFilter,
        setSortOption,
        addTask,
        updateTask,
        removeTask,
        toggleTask,
        refreshTasks,
        filteredAndSortedTasks,
      }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

