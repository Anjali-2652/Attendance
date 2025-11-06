import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { Feather, Ionicons } from "../../utils/icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async() => {
    try{
      const payload = {username, password};
      const res = await fetch("http://192.168.1.75:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Login response:", data);
      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      const token = data.accessToken || data.token  ;
      if(!token){
        throw new Error("No token received");
      }
      await AsyncStorage.setItem("authToken", token);
      router.push("/Screens/dashboard");
    } catch (error: unknown) {
  if (error instanceof Error) {
    Alert.alert("Login Failed", error.message);
  } else {
    Alert.alert("Login Failed", "Something went wrong");
  }
}

  };

  return (
    <LinearGradient
      colors={["#93C5FD", "#ffffff"]}
      className="flex-1 bg-white   "
    >
      <View className="flex-1 justify-center items-center">
        <Ionicons
          className="text-center"
          name="checkbox-sharp"
          color="#fff"
          size={60}
        />
        <Text className="text-blue-900  mt-5 text-[30px] font-bold text-center mb-6">
          Login to Continue
        </Text>

        {/* Email / Username Input */}
        <View className="flex-row pl-10  items-center gap-x-4 bg-white border-none rounded-xl mx-10   justify-center">
          <Feather name="user-check" color="#999" size={24} />
          <TextInput
            className=" text-black text-xl w-full "
            placeholder="Username or Symbol No"
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        {/* Password Input */}
        <View className="flex-row pl-10 items-center gap-x-4  bg-white border-none rounded-xl  mx-10  mt-8 justify-center">
          <Feather name="lock" color="#999" size={24} />

          <TextInput
            className="text-black text-xl w-full "
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Forgot password */}
        {/* <TouchableOpacity className="mb-6 self-end">
          <Text className="text-white font-semibold">Forgot Password?</Text>
        </TouchableOpacity> */}

        {/* Login Button */}
        <View className="mx-10 ">
          <TouchableOpacity
            className="bg-blue-800 rounded-xl py-3 mt-10 px-[100px] mb-4"
            onPress={handleLogin}
          >
            <Text className="text-white text-center text-xl font-semibold">
              Login
            </Text>
          </TouchableOpacity>
        </View>

        {/* Signup Prompt */}
        <View className="flex-row justify-center mt-4">
          <Text className="text-black text-xl mr-1">
            Don't have an account?
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/Screens/SignUP/signUp")}
          >
            <Text className="text-blue-800 text-xl font-semibold underline">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}
