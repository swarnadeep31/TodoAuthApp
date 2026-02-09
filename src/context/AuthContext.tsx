import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";

interface AuthContextType {
  user: string | null;
  register: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
  const loadUser = async () => {
    const stored = await AsyncStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed.email);
    }
  };

  loadUser();
}, []);

  const register = async (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    await AsyncStorage.setItem(
      "user",
      JSON.stringify({
        email: trimmedEmail,
        password: trimmedPassword,
      })
    );
  };

  const login = async (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    const stored = await AsyncStorage.getItem("user");

    if (!stored) {
      console.log("No user found in storage");
      return false;
    }

    const parsed = JSON.parse(stored);

    console.log("Stored:", parsed);
    console.log("Entered:", trimmedEmail, trimmedPassword);

    if (
      parsed.email === trimmedEmail &&
      parsed.password === trimmedPassword
    ) {
      setUser(trimmedEmail);
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
