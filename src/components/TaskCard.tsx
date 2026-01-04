/**
 * Task Card Component
 * Beautiful card component to display individual tasks
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {Task, Priority} from '../types';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onPress,
  onToggle,
  onDelete,
}) => {
  const getPriorityColor = (priority: Priority): string => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `Overdue by ${Math.abs(diffDays)} day(s)`;
    } else if (diffDays === 0) {
      return 'Due today';
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  const isOverdue = new Date(task.deadline).getTime() < new Date().getTime();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        task.status === 'completed' && styles.cardCompleted,
        isOverdue && task.status === 'pending' && styles.cardOverdue,
      ]}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <View style={styles.titleRow}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              task.status === 'completed' && styles.checkboxChecked,
            ]}
            onPress={e => {
              e.stopPropagation();
              onToggle();
            }}>
            {task.status === 'completed' && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
          <Text
            style={[
              styles.title,
              task.status === 'completed' && styles.titleCompleted,
            ]}
            numberOfLines={1}>
            {task.title}
          </Text>
        </View>
        <View
          style={[
            styles.priorityBadge,
            {backgroundColor: getPriorityColor(task.priority)},
          ]}>
          <Text style={styles.priorityText}>{task.priority.toUpperCase()}</Text>
        </View>
      </View>

      {task.description ? (
        <Text
          style={[
            styles.description,
            task.status === 'completed' && styles.descriptionCompleted,
          ]}
          numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}

      <View style={styles.cardFooter}>
        <Text
          style={[
            styles.deadline,
            isOverdue && task.status === 'pending' && styles.deadlineOverdue,
          ]}>
          {formatDate(task.deadline)}
        </Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={e => {
            e.stopPropagation();
            onDelete();
          }}>
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#6366f1',
  },
  cardCompleted: {
    opacity: 0.7,
    borderLeftColor: '#10b981',
  },
  cardOverdue: {
    borderLeftColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d1d5db',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  descriptionCompleted: {
    textDecorationLine: 'line-through',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deadline: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  deadlineOverdue: {
    color: '#ef4444',
    fontWeight: '600',
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 18,
  },
});

