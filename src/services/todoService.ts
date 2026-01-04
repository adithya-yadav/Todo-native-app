/**
 * Todo Service
 * Handles CRUD operations for tasks using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {Task, Priority} from '../types';

const TASKS_KEY = '@todoapp_tasks';

/**
 * Get all tasks for a user
 * @param userId - User ID
 * @returns Promise with array of tasks
 */
export const getTasks = async (userId: string): Promise<Task[]> => {
  try {
    const tasksJson = await AsyncStorage.getItem(TASKS_KEY);
    const allTasks: Task[] = tasksJson ? JSON.parse(tasksJson) : [];
    return allTasks.filter(task => task.userId === userId);
  } catch (error) {
    console.error('Get tasks error:', error);
    return [];
  }
};

/**
 * Save a task
 * @param task - Task object
 * @returns Promise with success status
 */
export const saveTask = async (task: Task): Promise<boolean> => {
  try {
    const tasksJson = await AsyncStorage.getItem(TASKS_KEY);
    const allTasks: Task[] = tasksJson ? JSON.parse(tasksJson) : [];

    const existingIndex = allTasks.findIndex(t => t.id === task.id);
    if (existingIndex >= 0) {
      // Update existing task
      allTasks[existingIndex] = task;
    } else {
      // Add new task
      allTasks.push(task);
    }

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(allTasks));
    return true;
  } catch (error) {
    console.error('Save task error:', error);
    return false;
  }
};

/**
 * Delete a task
 * @param taskId - Task ID
 * @returns Promise with success status
 */
export const deleteTask = async (taskId: string): Promise<boolean> => {
  try {
    const tasksJson = await AsyncStorage.getItem(TASKS_KEY);
    const allTasks: Task[] = tasksJson ? JSON.parse(tasksJson) : [];

    const filteredTasks = allTasks.filter(t => t.id !== taskId);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filteredTasks));
    return true;
  } catch (error) {
    console.error('Delete task error:', error);
    return false;
  }
};

/**
 * Toggle task completion status
 * @param taskId - Task ID
 * @param userId - User ID
 * @returns Promise with success status
 */
export const toggleTaskStatus = async (
  taskId: string,
  userId: string,
): Promise<boolean> => {
  try {
    const tasksJson = await AsyncStorage.getItem(TASKS_KEY);
    const allTasks: Task[] = tasksJson ? JSON.parse(tasksJson) : [];

    const task = allTasks.find(t => t.id === taskId && t.userId === userId);
    if (task) {
      task.status = task.status === 'completed' ? 'pending' : 'completed';
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(allTasks));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Toggle task status error:', error);
    return false;
  }
};

/**
 * Create a new task
 * @param userId - User ID
 * @param title - Task title
 * @param description - Task description
 * @param deadline - Task deadline (ISO string)
 * @param priority - Task priority
 * @returns Promise with created task
 */
export const createTask = async (
  userId: string,
  title: string,
  description: string,
  deadline: string,
  priority: Priority,
): Promise<Task> => {
  const newTask: Task = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    userId,
    title,
    description,
    createdAt: new Date().toISOString(),
    deadline,
    priority,
    status: 'pending',
  };

  await saveTask(newTask);
  return newTask;
};

