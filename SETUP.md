# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **iOS Setup (Mac only)**
   ```bash
   cd ios
   pod install
   cd ..
   ```

3. **Run the App**
   ```bash
   # Android
   npm run android

   # iOS
   npm run ios
   ```

## Important Notes

- Make sure you have Node.js >= 16 installed
- For Android: Ensure Android Studio and Android SDK are properly configured
- For iOS: Ensure Xcode and CocoaPods are installed (Mac only)
- The app uses AsyncStorage for local data persistence
- All user data is stored locally on the device

## Troubleshooting

### Common Issues

1. **Metro bundler issues:**
   ```bash
   npm start -- --reset-cache
   ```

2. **iOS build issues:**
   ```bash
   cd ios
   pod deintegrate
   pod install
   cd ..
   ```

3. **Android build issues:**
   - Clean the build: `cd android && ./gradlew clean && cd ..`
   - Rebuild: `npm run android`

4. **Module not found errors:**
   - Delete node_modules and package-lock.json
   - Run `npm install` again

## Project Structure Overview

- `src/components/` - Reusable UI components
- `src/screens/` - App screens (Login, Register, TodoList, AddTodo)
- `src/context/` - React Context for state management
- `src/services/` - Business logic (auth, todos)
- `src/navigation/` - Navigation configuration
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions (sorting, etc.)

## Testing the App

1. Register a new account with email and password
2. Create tasks with different priorities and deadlines
3. Test filtering (All, Pending, Completed)
4. Test sorting options (Smart, Priority, Deadline, Date)
5. Mark tasks as completed
6. Edit and delete tasks
7. Logout and login again to verify session persistence

