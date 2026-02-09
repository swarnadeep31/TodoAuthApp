import React, { useContext } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { commonStyles } from "../styles/commonStyles";

export default function ProfileScreen() {
  const auth = useContext(AuthContext);
  if (!auth) return null;

  const { logout, user } = auth;

  return (
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Profile</Text>
      <Text style={{ marginBottom: 20 }}>User: {user}</Text>

      <TouchableOpacity
        style={commonStyles.primaryButton}
        onPress={logout}
      >
        <Text style={commonStyles.primaryButtonText}>
          LOGOUT
        </Text>
      </TouchableOpacity>
    </View>
  );
}
