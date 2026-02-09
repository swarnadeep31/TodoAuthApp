import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { TaskContext } from "../context/TaskContext";
import { HomeScreenStyle } from "../styles/commonStyles";

export default function TasksScreen() {
  const taskContext = useContext(TaskContext);
  if (!taskContext) return null;

  const { tasks, toggleTask, deleteTask } = taskContext;

  return (
    <View style={HomeScreenStyle.container}>
      <Text style={HomeScreenStyle.heading}>All Tasks</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={HomeScreenStyle.taskCard}>
            <TouchableOpacity onPress={() => toggleTask(item.id)}>
              <Text
                style={[
                  HomeScreenStyle.taskTitle,
                  item.completed && HomeScreenStyle.completed,
                ]}
              >
                {item.title}
              </Text>

              <Text>{item.description}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={HomeScreenStyle.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={HomeScreenStyle.deleteButtonText}>
                DELETE
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
