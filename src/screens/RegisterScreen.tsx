import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Alert, Text, TextInput, View, TouchableOpacity } from "react-native";
import { commonStyles } from "../styles/commonStyles";

type Props = NativeStackScreenProps<any>;

export default function RegisterScreen({ navigation }: Props) {
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!auth) return null;
  const { register } = auth;

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    await register(email, password);
    Alert.alert("Success", "Account created. Please login");
    navigation.navigate("Login");
  };

  return (
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Register</Text>

      <TextInput
        placeholder="Email"
        style={commonStyles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        style={commonStyles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        onPress={handleRegister}
        style={commonStyles.primaryButton}
      >
        <Text style={commonStyles.primaryButtonText}>REGISTER</Text>
      </TouchableOpacity>

      <Text
        style={commonStyles.link}
        onPress={() => navigation.navigate("Login")}
      >
        Already have an account? Login
      </Text>
    </View>
  );
}
