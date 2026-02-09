import React, { useContext } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { commonStyles } from "../styles/commonStyles";

export default function DashboardScreen({ navigation }: any) {
  const auth = useContext(AuthContext);
  if (!auth) return null;

  return (
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Welcome 👋</Text>

      <TouchableOpacity
        style={commonStyles.primaryButton}
        onPress={() => navigation.navigate("Add Task")}
      >
        <Text style={commonStyles.primaryButtonText}>
          ADD NEW TASK
        </Text>
      </TouchableOpacity>
    </View>
  );
}
