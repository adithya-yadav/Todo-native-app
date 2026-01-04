/**
 * Add/Edit Todo Screen
 * Screen for creating new tasks or editing existing ones
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {Button} from '../components/Button';
import {Input} from '../components/Input';
import {useTodo} from '../context/TodoContext';
import {Priority, Task} from '../types';

interface AddTodoScreenProps {
  navigation: any;
  route: any;
}

export const AddTodoScreen: React.FC<AddTodoScreenProps> = ({
  navigation,
  route,
}) => {
  const {addTask, updateTask, tasks} = useTodo();
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  const existingTask = taskId
    ? tasks.find(t => t.id === taskId)
    : undefined;

  const [title, setTitle] = useState(existingTask?.title || '');
  const [description, setDescription] = useState(
    existingTask?.description || '',
  );
  const [deadline, setDeadline] = useState(
    existingTask ? new Date(existingTask.deadline) : new Date(),
  );
  const [priority, setPriority] = useState<Priority>(
    existingTask?.priority || 'medium',
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{title?: string; deadline?: string}>({});

  useEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Task' : 'New Task',
    });
  }, [isEditing, navigation]);

  const validate = (): boolean => {
    const newErrors: {title?: string; deadline?: string} = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (deadline.getTime() < new Date().getTime() && !isEditing) {
      newErrors.deadline = 'Deadline cannot be in the past';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      if (isEditing && existingTask) {
        const updatedTask: Task = {
          ...existingTask,
          title: title.trim(),
          description: description.trim(),
          deadline: deadline.toISOString(),
          priority,
        };
        const success = await updateTask(updatedTask);
        if (success) {
          navigation.goBack();
        } else {
          Alert.alert('Error', 'Failed to update task');
        }
      } else {
        const success = await addTask(
          title.trim(),
          description.trim(),
          deadline.toISOString(),
          priority,
        );
        if (success) {
          navigation.goBack();
        } else {
          Alert.alert('Error', 'Failed to create task');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (date: Date): string => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const renderPriorityButton = (value: Priority, label: string) => {
    const isSelected = priority === value;
    const colors = {
      low: '#10b981',
      medium: '#f59e0b',
      high: '#ef4444',
    };

    return (
      <TouchableOpacity
        style={[
          styles.priorityButton,
          isSelected && {
            backgroundColor: colors[value],
            borderColor: colors[value],
          },
        ]}
        onPress={() => setPriority(value)}>
        <Text
          style={[
            styles.priorityButtonText,
            isSelected && styles.priorityButtonTextActive,
          ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Input
            label="Title *"
            placeholder="Enter task title"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
          />

          <Input
            label="Description"
            placeholder="Enter task description (optional)"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={styles.descriptionInput}
          />

          <View style={styles.section}>
            <Text style={styles.label}>Deadline *</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}>
              <Text style={styles.dateButtonText}>
                {formatDateTime(deadline)}
              </Text>
            </TouchableOpacity>
            {errors.deadline && (
              <Text style={styles.errorText}>{errors.deadline}</Text>
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Priority *</Text>
            <View style={styles.priorityContainer}>
              <View style={styles.priorityButtonWrapper}>
                {renderPriorityButton('low', 'Low')}
              </View>
              <View style={styles.priorityButtonWrapper}>
                {renderPriorityButton('medium', 'Medium')}
              </View>
              <View style={styles.priorityButtonWrapperLast}>
                {renderPriorityButton('high', 'High')}
              </View>
            </View>
          </View>

          <Button
            title={isEditing ? 'Update Task' : 'Create Task'}
            onPress={handleSave}
            loading={loading}
            style={styles.saveButton}
          />
        </View>
      </ScrollView>

      {showDatePicker && (
        <DateTimePicker
          value={deadline}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            if (Platform.OS === 'android') {
              setShowDatePicker(false);
            }
            if (event.type === 'set' && selectedDate) {
              setDeadline(selectedDate);
              if (Platform.OS === 'ios') {
                setShowTimePicker(true);
                setShowDatePicker(false);
              } else {
                // On Android, show time picker after date is selected
                setTimeout(() => setShowTimePicker(true), 100);
              }
            } else if (event.type === 'dismissed') {
              setShowDatePicker(false);
            }
          }}
          minimumDate={isEditing ? undefined : new Date()}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={deadline}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedTime) => {
            if (Platform.OS === 'android') {
              setShowTimePicker(false);
            }
            if (event.type === 'set' && selectedTime) {
              const newDeadline = new Date(deadline);
              newDeadline.setHours(selectedTime.getHours());
              newDeadline.setMinutes(selectedTime.getMinutes());
              setDeadline(newDeadline);
            } else if (event.type === 'dismissed') {
              setShowTimePicker(false);
            }
          }}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 20,
  },
  descriptionInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#111827',
  },
  priorityContainer: {
    flexDirection: 'row',
  },
  priorityButtonMargin: {
    marginRight: 12,
  },
  priorityButtonWrapper: {
    flex: 1,
    marginRight: 12,
  },
  priorityButtonWrapperLast: {
    marginRight: 0,
  },
  priorityButton: {
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  priorityButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  priorityButtonTextActive: {
    color: '#fff',
  },
  saveButton: {
    marginTop: 20,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
});

