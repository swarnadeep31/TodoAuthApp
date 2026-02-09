import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/AuthContext";
import { HomeScreenStyle } from "../styles/commonStyles";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function HomeScreen() {
  const taskContext = useContext(TaskContext);
  const authContext = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [priority, setPriority] = useState("");
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  if (!taskContext || !authContext) return null;

  const { tasks, addTask, toggleTask, deleteTask } = taskContext;
  const { logout } = authContext;

  const calculateDuration = (start: string, end: string) => {
    if (!start || !end) return "";
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    const diff = eh * 60 + em - (sh * 60 + sm);
    if (diff <= 0) return "Invalid Time";
    return `${Math.floor(diff / 60)}h ${diff % 60}m`;
  };

  const handleAddTask = () => {
    if (!title.trim()) {
      Alert.alert("Error", "Title is required");
      return;
    }

    const duration = calculateDuration(startTime, endTime);

    addTask({
      id: Date.now().toString(),
      title,
      description,
      startTime,
      endTime,
      duration,
      priority,
      completed: false,
    });

    setTitle("");
    setDescription("");
    setStartTime("");
    setEndTime("");
    setPriority("");
  };

  return (
    <View style={HomeScreenStyle.container}>
      <Text style={HomeScreenStyle.heading}>Task Manager</Text>

      <TextInput
        placeholder="Title"
        style={HomeScreenStyle.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Description"
        style={HomeScreenStyle.input}
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        style={HomeScreenStyle.input}
        onPress={() => setShowStartPicker(true)}
      >
        <Text>
          {startTime ? `Start: ${startTime}` : "Select Start Time"}
        </Text>
      </TouchableOpacity>

      {showStartPicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          is24Hour
          onChange={(e, d) => {
            setShowStartPicker(false);
            if (d) {
              const h = d.getHours().toString().padStart(2, "0");
              const m = d.getMinutes().toString().padStart(2, "0");
              setStartTime(`${h}:${m}`);
            }
          }}
        />
      )}

      <TouchableOpacity
        style={HomeScreenStyle.input}
        onPress={() => setShowEndPicker(true)}
      >
        <Text>
          {endTime ? `End: ${endTime}` : "Select End Time"}
        </Text>
      </TouchableOpacity>

      {showEndPicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          is24Hour
          onChange={(e, d) => {
            setShowEndPicker(false);
            if (d) {
              const h = d.getHours().toString().padStart(2, "0");
              const m = d.getMinutes().toString().padStart(2, "0");
              setEndTime(`${h}:${m}`);
            }
          }}
        />
      )}


      <TouchableOpacity
        onPress={handleAddTask}
        style={HomeScreenStyle.primaryButton}
      >
        <Text style={HomeScreenStyle.primaryButtonText}>ADD TASK</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 20 }}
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

              <Text>Description: {item.description}</Text>
              <Text>Start: {item.startTime}</Text>
              <Text>End: {item.endTime}</Text>
              <Text>Duration: {item.duration}</Text>

              <View
                style={[
                  HomeScreenStyle.priorityBadge,
                  {
                    backgroundColor:
                      item.priority === "High"
                        ? "#EF4444"
                        : item.priority === "Medium"
                        ? "#F59E0B"
                        : "#10B981",
                  },
                ]}
              >
                <Text style={HomeScreenStyle.badgeText}>
                  {item.priority || "Low"}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => deleteTask(item.id)}
              style={HomeScreenStyle.deleteButton}
            >
              <Text style={HomeScreenStyle.deleteButtonText}>DELETE</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        onPress={logout}
        style={[HomeScreenStyle.primaryButton, { marginTop: 20 }]}
      >
        <Text style={HomeScreenStyle.primaryButtonText}>LOGOUT</Text>
      </TouchableOpacity>
    </View>
  );
}
