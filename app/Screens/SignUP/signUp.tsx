import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import {
  Ionicons,
  Feather,
  FontAwesome,
  MaterialIcons,
  MaterialCommunityIcons,
  Octicons,
} from "../../../utils/icons";

export default function RegisterScreen() {
  const router = useRouter();
  const [role, setRole] = useState("student");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [semester, setSemester] = useState("");

  const handleRegister = async () => {
    if (password != confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const payload =
      role === "student"
        ? {
            role,
            username,
            name,
            rollNumber,
            semester,
            address,
            email,
            phoneNumber,
            password,
            confirmPassword,
          }
        : {
            role,
            name,
            subject,
            semester,
            email,
            phoneNumber,
            address,
            username,
            password,
            confirmPassword,
          };

    console.log("Registering:", payload);
    router.replace("/Screens/login");
    // TODO: API call or navigation

    try {
      const res = await fetch("http://192.168.1.75:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Register response:", data);

      if (res.ok) {
        alert("Registration successful!");
        router.replace("/Screens/login");
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("An error occurred during registration.");
    }
  };

  return (
    <LinearGradient colors={["#ffffff", "#93C5FD"]} className="flex-1 ">
      <View className="flex-1 items-center justify-center  px-6 py-10">
        <Ionicons
          className="text-center"
          name="checkbox-sharp"
          color="#00a"
          size={60}
        />
        <Text className="mb-6 text-blue-800 text-[30px] font-semibold">
          Register
        </Text>

        {/* Role Selector */}
        <View className="flex-row mb-8 rounded-lg mx-8  gap-x-5 ">
          {["student", "teacher"].map((r) => {
            const isActive = role === r;
            return (
              <Pressable
                key={r}
                onPress={() => setRole(r)}
                className="flex-1 rounded-lg  "
              >
                {isActive ? (
                  <View className="px-6 py-3 bg-sky-900 rounded-xl">
                    <Text className=" text-center text-white font-semibold text-xl capitalize">
                      {r}
                    </Text>
                  </View>
                ) : (
                  <View className="px-6 py-3 bg-blue-400 rounded-xl">
                    <Text className="text-center   text-xl text-black font-semibold capitalize">
                      {r}
                    </Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Common Fields */}
        <View className="w-full border-none flex-row gap-x-2 items-center bg-white rounded-xl px-4  mb-4 text-gray-800">
          <FontAwesome name="user" color="#00b" size={24} />

          <TextInput
            placeholder="anjali1"
            value={username}
            onChangeText={setUsername}
            className="text-black text-lg"
          />
        </View>
        <View className="w-full border-none  flex-row items-center gap-x-2 bg-white rounded-xl px-4  mb-4 text-gray-800">
          <MaterialIcons
            name="drive-file-rename-outline"
            color="#00b"
            size={24}
          />

          <TextInput
            placeholder="Anjali Gupta"
            value={name}
            onChangeText={setName}
            className="text-lg"
          />
        </View>
        <View className="w-full border-none flex-row gap-x-2 items-center  bg-white rounded-xl px-4  mb-4 text-gray-800">
          <Ionicons name="location" color="#00b" size={24} />

          <TextInput
            placeholder="Janakpur"
            value={address}
            onChangeText={setAddress}
          />
        </View>

        <View className="w-full border-none  flex-row gap-x-2 items-center bg-white rounded-xl px-4 mb-4 text-gray-800">
          <MaterialCommunityIcons name="email" color="#00b" size={24} />

          <TextInput
            placeholder="anjali@gmail.com"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View className="w-full border-none  flex-row gap-x-2 items-center bg-white rounded-xl px-4  mb-4 text-gray-800">
          <FontAwesome name="phone" color="#00b" size={24} />

          <TextInput
            placeholder="9800000000"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>
        <View className="w-full border-none flex-row gap-x-2 items-center  bg-white rounded-xl px-4  mb-4 text-gray-800">
          <MaterialIcons name="password" color="#00b" size={24} />

          <TextInput
            placeholder="********"
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <View className="w-full border-none  flex-row gap-x-2 items-center bg-white rounded-xl px-4  mb-4 text-gray-800">
          <MaterialIcons name="password" color="#00b" size={24} />

          <TextInput
            placeholder="********"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
        </View>

        {/* Student Fields */}
        {role === "student" && (
          <View className="w-full">
            <View className="w-full border-none gap-x-2 flex-row items-center px-4 bg-white rounded-xl   mb-4 text-gray-800">
              <Octicons name="number" color="#00b" size={24} />

              <TextInput
                placeholder="129011343"
                value={rollNumber}
                onChangeText={setRollNumber}
              />
            </View>
            <View className="w-full border-none flex-row gap-x-2 items-center  bg-white rounded-xl px-4  mb-4 text-gray-800">
              <MaterialIcons name="class" color="#00b" size={24} />

              <TextInput
                placeholder="6th"
                value={semester}
                onChangeText={setSemester}
              />
            </View>
          </View>
        )}

        {/* Teacher Fields */}
        {role === "teacher" && (
          <View className="w-full">
             <View className="w-full border-none flex-row gap-x-2 items-center  bg-white rounded-xl px-4  mb-4 text-gray-800">
              <MaterialIcons name="class" color="#00b" size={24} />

              <TextInput
                placeholder="6th"
                value={semester}
                onChangeText={setSemester}
              />
            </View>
          <View className="w-full flex-row items-center border-none bg-white rounded-xl px-4  mb-4 text-gray-800">
            <Ionicons name="book" color="#00b" size={24} />

            <TextInput
              placeholder="Software Engineering"
              value={subject}
              onChangeText={setSubject}
            />
          </View>
          </View>
          
        )}

        {/* Register Button */}
        <TouchableOpacity
          className="bg-blue-800 px-10 py-3 rounded-full  mt-4"
          onPress={handleRegister}
        >
          <Text className="text-white font-semibold px-10 text-xl">
            Register
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
