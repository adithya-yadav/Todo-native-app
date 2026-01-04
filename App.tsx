/**
 * Main App Component
 * Root component that wraps the app with providers and navigation
 */

import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {AuthProvider} from './src/context/AuthContext';
import {TodoProvider} from './src/context/TodoContext';
import {AppNavigator} from './src/navigation/AppNavigator';

function App(): JSX.Element {
  return (
    <AuthProvider>
      <TodoProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <AppNavigator />
      </TodoProvider>
    </AuthProvider>
  );
}

export default App;
