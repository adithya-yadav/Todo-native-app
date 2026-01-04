/**
 * Todo List Screen
 * Main screen displaying all tasks with filtering and sorting options
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import {TaskCard} from '../components/TaskCard';
import {Button} from '../components/Button';
import {useTodo} from '../context/TodoContext';
import {useAuth} from '../context/AuthContext';
import {FilterOption, SortOption, Task} from '../types';

interface TodoListScreenProps {
  navigation: any;
}

export const TodoListScreen: React.FC<TodoListScreenProps> = ({navigation}) => {
  const {
    filteredAndSortedTasks,
    filter,
    sortOption,
    setFilter,
    setSortOption,
    toggleTask,
    removeTask,
    loading,
    refreshTasks,
  } = useTodo();
  const {logout} = useAuth();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);

  const handleToggleTask = async (taskId: string) => {
    await toggleTask(taskId);
  };

  const handleDeleteTask = (task: Task) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await removeTask(task.id);
          },
        },
      ],
    );
  };

  const handleEditTask = (task: Task) => {
    navigation.navigate('AddTodo', {taskId: task.id});
  };

  const renderFilterButton = (option: FilterOption, label: string) => (
    <TouchableOpacity
      style={[
        styles.filterOption,
        filter === option && styles.filterOptionActive,
      ]}
      onPress={() => {
        setFilter(option);
        setShowFilterModal(false);
      }}>
      <Text
        style={[
          styles.filterOptionText,
          filter === option && styles.filterOptionTextActive,
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderSortButton = (option: SortOption, label: string) => (
    <TouchableOpacity
      style={[
        styles.filterOption,
        sortOption === option && styles.filterOptionActive,
      ]}
      onPress={() => {
        setSortOption(option);
        setShowSortModal(false);
      }}>
      <Text
        style={[
          styles.filterOptionText,
          sortOption === option && styles.filterOptionTextActive,
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📝</Text>
      <Text style={styles.emptyStateText}>
        {filter === 'all'
          ? 'No tasks yet'
          : filter === 'pending'
          ? 'No pending tasks'
          : 'No completed tasks'}
      </Text>
      <Text style={styles.emptyStateSubtext}>
        {filter === 'all'
          ? 'Tap the + button to add your first task'
          : 'All tasks are completed!'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Tasks</Text>
          <Text style={styles.headerSubtitle}>
            {filteredAndSortedTasks.length} task
            {filteredAndSortedTasks.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Filter and Sort Buttons */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, styles.controlButtonLast]}
          onPress={() => setShowFilterModal(true)}>
          <Text style={styles.controlButtonText}>
            Filter: {filter === 'all' ? 'All' : filter === 'pending' ? 'Pending' : 'Completed'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setShowSortModal(true)}>
          <Text style={styles.controlButtonText}>
            Sort: {sortOption === 'mixed' ? 'Smart' : sortOption.charAt(0).toUpperCase() + sortOption.slice(1)}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={filteredAndSortedTasks}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TaskCard
            task={item}
            onPress={() => handleEditTask(item)}
            onToggle={() => handleToggleTask(item.id)}
            onDelete={() => handleDeleteTask(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        refreshing={loading}
        onRefresh={refreshTasks}
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddTodo')}
        activeOpacity={0.8}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Tasks</Text>
            {renderFilterButton('all', 'All Tasks')}
            {renderFilterButton('pending', 'Pending')}
            {renderFilterButton('completed', 'Completed')}
            <Button
              title="Close"
              onPress={() => setShowFilterModal(false)}
              variant="secondary"
              style={styles.modalButton}
            />
          </View>
        </View>
      </Modal>

      {/* Sort Modal */}
      <Modal
        visible={showSortModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort Tasks</Text>
            {renderSortButton('mixed', 'Smart Sort (Recommended)')}
            {renderSortButton('priority', 'By Priority')}
            {renderSortButton('deadline', 'By Deadline')}
            {renderSortButton('date', 'By Date')}
            <Button
              title="Close"
              onPress={() => setShowSortModal(false)}
              variant="secondary"
              style={styles.modalButton}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  logoutText: {
    color: '#6366f1',
    fontWeight: '600',
    fontSize: 14,
  },
  controls: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  controlButton: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    marginRight: 12,
  },
  controlButtonLast: {
    marginRight: 0,
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  addButtonText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
  },
  filterOption: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#f9fafb',
  },
  filterOptionActive: {
    backgroundColor: '#6366f1',
  },
  filterOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  filterOptionTextActive: {
    color: '#fff',
  },
  modalButton: {
    marginTop: 20,
  },
});

