import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { TaskContext } from "../context/TaskContext";
import { commonStyles } from "../styles/commonStyles";

export default function AddTaskScreen({ navigation }: any) {
  const taskContext = useContext(TaskContext);


  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
    if (!taskContext) return null;

  const { addTask } = taskContext;

  const handleAdd = () => {
    if (!title) {
      Alert.alert("Error", "Title required");
      return;
    }

    addTask({
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      priority: "Low",
    });

    navigation.navigate("Tasks");
  };

  return (
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Add Task</Text>

      <TextInput
        placeholder="Title"
        style={commonStyles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Description"
        style={commonStyles.input}
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        style={commonStyles.primaryButton}
        onPress={handleAdd}
      >
        <Text style={commonStyles.primaryButtonText}>
          SAVE TASK
        </Text>
      </TouchableOpacity>
    </View>
  );
}
