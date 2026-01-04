/**
 * Sorting utilities for tasks
 * Implements mixed sorting algorithm considering time, deadline, and priority
 */

import {Task, SortOption} from '../types';

/**
 * Get priority weight for sorting (higher = more important)
 */
const getPriorityWeight = (priority: string): number => {
  switch (priority) {
    case 'high':
      return 3;
    case 'medium':
      return 2;
    case 'low':
      return 1;
    default:
      return 0;
  }
};

/**
 * Calculate urgency score for mixed sorting
 * Considers: deadline proximity, priority, and completion status
 */
const calculateUrgencyScore = (task: Task): number => {
  const now = new Date().getTime();
  const deadline = new Date(task.deadline).getTime();
  const timeUntilDeadline = deadline - now;
  const hoursUntilDeadline = timeUntilDeadline / (1000 * 60 * 60);

  // Priority weight (0-3)
  const priorityWeight = getPriorityWeight(task.priority);

  // Deadline urgency (closer deadline = higher score)
  // Tasks due within 24 hours get high urgency
  let deadlineUrgency = 0;
  if (hoursUntilDeadline < 0) {
    deadlineUrgency = 10; // Overdue tasks
  } else if (hoursUntilDeadline < 24) {
    deadlineUrgency = 5; // Due today
  } else if (hoursUntilDeadline < 48) {
    deadlineUrgency = 3; // Due tomorrow
  } else if (hoursUntilDeadline < 168) {
    deadlineUrgency = 1; // Due this week
  }

  // Status weight (pending tasks are more urgent)
  const statusWeight = task.status === 'pending' ? 2 : 0;

  // Combined urgency score
  return priorityWeight * 3 + deadlineUrgency * 2 + statusWeight;
};

/**
 * Sort tasks based on the selected option
 * @param tasks - Array of tasks to sort
 * @param sortOption - Sorting option
 * @returns Sorted array of tasks
 */
export const sortTasks = (tasks: Task[], sortOption: SortOption): Task[] => {
  const sortedTasks = [...tasks];

  switch (sortOption) {
    case 'date':
      // Sort by creation date (newest first)
      return sortedTasks.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

    case 'deadline':
      // Sort by deadline (earliest first)
      return sortedTasks.sort(
        (a, b) =>
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
      );

    case 'priority':
      // Sort by priority (high to low)
      return sortedTasks.sort(
        (a, b) => getPriorityWeight(b.priority) - getPriorityWeight(a.priority),
      );

    case 'mixed':
      // Mixed algorithm: considers priority, deadline, and status
      return sortedTasks.sort(
        (a, b) => calculateUrgencyScore(b) - calculateUrgencyScore(a),
      );

    default:
      return sortedTasks;
  }
};

