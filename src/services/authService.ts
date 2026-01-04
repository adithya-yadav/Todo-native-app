/**
 * Authentication Service
 * Handles user registration, login, and session management using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {User} from '../types';

const USERS_KEY = '@todoapp_users';
const CURRENT_USER_KEY = '@todoapp_current_user';

/**
 * Register a new user
 * @param email - User email
 * @param password - User password
 * @returns Promise with success status and message
 */
export const registerUser = async (
  email: string,
  password: string,
): Promise<{success: boolean; message: string}> => {
  try {
    // Validate input
    if (!email || !password) {
      return {success: false, message: 'Email and password are required'};
    }

    if (password.length < 6) {
      return {
        success: false,
        message: 'Password must be at least 6 characters',
      };
    }

    // Get existing users
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return {success: false, message: 'User already exists'};
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      email: email.toLowerCase().trim(),
      password, // In production, hash this password
    };

    // Save user
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

    return {success: true, message: 'Registration successful'};
  } catch (error) {
    console.error('Registration error:', error);
    return {success: false, message: 'Registration failed. Please try again.'};
  }
};

/**
 * Login user
 * @param email - User email
 * @param password - User password
 * @returns Promise with success status, message, and user data
 */
export const loginUser = async (
  email: string,
  password: string,
): Promise<{success: boolean; message: string; user?: User}> => {
  try {
    // Validate input
    if (!email || !password) {
      return {success: false, message: 'Email and password are required'};
    }

    // Get existing users
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];

    // Find user
    const user = users.find(
      u => u.email === email.toLowerCase().trim() && u.password === password,
    );

    if (!user) {
      return {success: false, message: 'Invalid email or password'};
    }

    // Save current user session
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    return {success: true, message: 'Login successful', user};
  } catch (error) {
    console.error('Login error:', error);
    return {success: false, message: 'Login failed. Please try again.'};
  }
};

/**
 * Logout user
 */
export const logoutUser = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error('Logout error:', error);
  }
};

/**
 * Get current logged in user
 * @returns Promise with current user or null
 */
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
};

