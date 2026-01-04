# React Native Todo App with Authentication

A beautiful, feature-rich Todo application built with React Native CLI and TypeScript. This app includes user authentication, task management with priority levels, deadlines, and intelligent sorting algorithms.

## Features

### Core Features
- ✅ **User Authentication**
  - User registration with email and password
  - Secure login system
  - Session management with AsyncStorage

- ✅ **Task Management**
  - Create tasks with title, description, deadline, and priority
  - Mark tasks as completed/pending
  - Delete tasks with confirmation
  - Edit existing tasks

- ✅ **Advanced Features**
  - Filter tasks by status (All, Pending, Completed)
  - Multiple sorting options:
    - **Smart Sort (Mixed)**: Intelligent algorithm considering priority, deadline proximity, and status
    - **By Priority**: High to Low priority
    - **By Deadline**: Earliest deadline first
    - **By Date**: Most recently created first
  - Visual indicators for overdue tasks
  - Priority badges with color coding
  - Beautiful, modern UI design

### Technical Features
- TypeScript for type safety
- Context API for state management
- AsyncStorage for local data persistence
- React Navigation for screen navigation
- Responsive and accessible UI components
- Clean, organized project structure
- Comprehensive code comments

## Project Structure

```
Todo-native-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── TaskCard.tsx
│   ├── context/             # State management
│   │   ├── AuthContext.tsx
│   │   └── TodoContext.tsx
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/             # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── TodoListScreen.tsx
│   │   └── AddTodoScreen.tsx
│   ├── services/            # Business logic
│   │   ├── authService.ts
│   │   └── todoService.ts
│   ├── types/               # TypeScript definitions
│   │   └── index.ts
│   └── utils/               # Utility functions
│       └── sorting.ts
├── App.tsx                  # Root component
├── index.js                 # Entry point
└── package.json
```

## Installation

### Prerequisites
- Node.js >= 16
- React Native development environment set up
- Android Studio (for Android) or Xcode (for iOS)

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **For iOS (Mac only):**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Run the app:**
   ```bash
   # For Android
   npm run android

   # For iOS
   npm run ios
   ```

## Usage

### Getting Started

1. **Register a new account:**
   - Open the app
   - Tap "Sign Up"
   - Enter your email and password (minimum 6 characters)
   - Confirm your password
   - Tap "Sign Up"

2. **Login:**
   - Enter your registered email and password
   - Tap "Sign In"

3. **Create a Task:**
   - Tap the "+" button in the bottom right
   - Enter task title (required)
   - Add description (optional)
   - Select deadline date and time
   - Choose priority level (Low, Medium, High)
   - Tap "Create Task"

4. **Manage Tasks:**
   - Tap a task to edit it
   - Tap the checkbox to mark as completed/pending
   - Tap the delete icon to remove a task
   - Use filter and sort options to organize tasks

### Sorting Algorithm

The **Smart Sort (Mixed)** algorithm calculates an urgency score based on:
- **Priority Weight**: High (3), Medium (2), Low (1)
- **Deadline Urgency**: 
  - Overdue: 10 points
  - Due today: 5 points
  - Due tomorrow: 3 points
  - Due this week: 1 point
- **Status Weight**: Pending tasks get 2 bonus points

Tasks are sorted by their combined urgency score (highest first).

## Dependencies

### Main Dependencies
- `react`: 18.2.0
- `react-native`: 0.72.7
- `@react-navigation/native`: ^6.1.9
- `@react-navigation/native-stack`: ^6.9.17
- `@react-native-async-storage/async-storage`: ^1.19.5
- `@react-native-community/datetimepicker`: ^7.6.2
- `react-native-screens`: ^3.27.0
- `react-native-safe-area-context`: ^4.7.4
- `react-native-gesture-handler`: ^2.14.0

## Code Quality

- ✅ TypeScript for type safety
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ Code comments explaining functionality
- ✅ Clean, modular architecture
- ✅ Reusable components
- ✅ Consistent code style

## Future Enhancements

Potential features for future versions:
- Backend API integration (Node.js/Nest.js + MongoDB)
- Task categories/tags
- Task search functionality
- Push notifications for deadlines
- Dark mode support
- Task sharing/collaboration
- Cloud sync across devices
- Task attachments
- Recurring tasks

## Notes

- Authentication uses AsyncStorage for local persistence. In production, implement proper password hashing and consider using Firebase Authentication or a backend service.
- All data is stored locally on the device. For multi-device sync, implement a backend API.
- The app is optimized for mobile devices and follows React Native best practices.

## License

This project is created for educational/assessment purposes.

## Author

Built with React Native CLI and TypeScript.
