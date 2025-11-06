import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialIcons, FontAwesome } from "../../utils/icons";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  return (
    <LinearGradient colors={["#2563EB", "#93C5FD"]} className="h-full pb-10 ">
      <View className="flex-1 justify-center items-center space-y-6">
        <Ionicons
          className="text-center"
          name="checkbox-sharp"
          color="#fff"
          size={60}
        />

        <Text className="text-[38px] font-bold text-white">
          Smart Attendance
        </Text>
        <Text className="text-center text-white text-[18px]">
          Track. Manage. Attend
        </Text>
        <View className="mt-10 bottom-0 absolute right-6">
          <View className="flex-row  justify-end items-end">
            <TouchableOpacity onPress={() => router.push("/Screens/login")}>
              <Text className="text-blue-900 text-2xl font-semibold mr-2">
                Next
              </Text>
            </TouchableOpacity>
            <FontAwesome name="angle-double-right" color="#1E40AF" size={24} />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
