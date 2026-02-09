import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Alert, Text, TextInput, View, TouchableOpacity } from "react-native";
import { commonStyles } from "../styles/commonStyles";

type Props = NativeStackScreenProps<any>;

export default function LoginScreen({ navigation }: Props) {
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!auth) return null;
  const { login } = auth;

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    const success = await login(email, password);
    if (!success) Alert.alert("Error", "Invalid credentials");
  };

  return (
    <View style={commonStyles.container}>
      <Text style={commonStyles.title}>Login</Text>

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
        onPress={handleLogin}
        style={commonStyles.primaryButton}
      >
        <Text style={commonStyles.primaryButtonText}>LOGIN</Text>
      </TouchableOpacity>

      <Text
        style={commonStyles.link}
        onPress={() => navigation.navigate("Register")}
      >
        Don't have an account? Register
      </Text>
    </View>
  );
}
