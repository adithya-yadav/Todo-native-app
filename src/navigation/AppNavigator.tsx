/**
 * App Navigator
 * Main navigation setup for the application
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {LoginScreen} from '../screens/LoginScreen';
import {RegisterScreen} from '../screens/RegisterScreen';
import {TodoListScreen} from '../screens/TodoListScreen';
import {AddTodoScreen} from '../screens/AddTodoScreen';
import {useAuth} from '../context/AuthContext';
import {View, ActivityIndicator, StyleSheet} from 'react-native';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Auth Stack Navigator
 * Handles login and registration screens
 */
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

/**
 * Main Stack Navigator
 * Handles authenticated user screens
 */
const MainStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animation: 'slide_from_right',
    }}>
    <Stack.Screen name="TodoList" component={TodoListScreen} />
    <Stack.Screen
      name="AddTodo"
      component={AddTodoScreen}
      options={{
        presentation: 'modal',
        headerShown: true,
        title: 'New Task',
        headerStyle: {
          backgroundColor: '#6366f1',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    />
  </Stack.Navigator>
);

/**
 * Root Navigator
 * Conditionally renders Auth or Main stack based on authentication status
 */
export const AppNavigator = () => {
  const {isAuthenticated, loading} = useAuth();

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
});

