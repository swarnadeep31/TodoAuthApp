import React from "react";
import { AuthProvider } from "./src/context/AuthContext";
import { TaskProvider } from "./src/context/TaskContext";
import AppNavigator from "./src/navigation/AppNavigator";
import { GestureHandlerRootView } from 'react-native-gesture-handler';



export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>

    <AuthProvider>
      <TaskProvider>
        <AppNavigator />
      </TaskProvider>
    </AuthProvider>
    </GestureHandlerRootView>
  );
}
