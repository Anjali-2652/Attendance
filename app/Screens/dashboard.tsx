import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Ionicons, FontAwesome, MaterialIcons } from "../../utils/icons";
import Svg, { Circle } from "react-native-svg";

const CIRCLE_SIZE = 110;
const STROKE_WIDTH = 10;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Dashboard() {
  const router = useRouter();

  // sample data (replace with real API / state)
  const attendance = {
    present: 12,
    absent: 2,
    percent: 86, // 0 - 100
  };

  const recent = [
    { id: "1", title: "Math - marked present", date: "Today" },
    { id: "2", title: "Physics - absent", date: "2025-10-01" },
    { id: "3", title: "Chemistry - present", date: "2025-09-30" },
  ];

  // circle stroke offset for percentage
  const progress = Math.max(0, Math.min(100, attendance.percent));
  const strokeDashoffset = CIRCUMFERENCE - (CIRCUMFERENCE * progress) / 100;

  return (
    <LinearGradient colors={["#F8FAFC", "#FFFFFF"]} className="flex-1">
      {/* Header */}
      <View className="px-6 pt-10">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-bold text-[#0F172A]">
              Hi, Anjali <Text>👋</Text>
            </Text>
            <Text className="text-sm text-slate-500">Welcome back</Text>
          </View>

          <TouchableOpacity
            className="p-2 rounded-full bg-white shadow"
            onPress={() => router.push("/Screens/profile")}
            activeOpacity={0.8}
          >
            <Ionicons name="person-circle-outline" size={30} color="#1E3A8A" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Card */}
      <View className="px-6 mt-6">
        <View className="bg-white rounded-2xl p-4 shadow-md">
          <TouchableOpacity
            className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-xl px-4 py-3 self-start"
            activeOpacity={0.9}
            onPress={() => router.push("/Screens/attendance")}
            style={{ elevation: 2 }}
          >
            <View className="flex-row items-center">
              {/* <FontAwesome name="fingerprint" size={18} color="#fff" /> */}
              <Text className="text-white font-semibold ml-3">
                Mark Attendance
              </Text>
            </View>
          </TouchableOpacity>

          <Text className="text-lg font-semibold text-[#0F172A] mt-4">
            My Attendance
          </Text>

          <View className="flex-row mt-4 items-center justify-between">
            {/* Left: numbers */}
            <View>
              <Text className="text-sm text-slate-500">Present</Text>
              <Text className="text-xl font-bold text-[#0F172A]">
                {attendance.present}
              </Text>

              <Text className="text-sm text-slate-500 mt-3">Absent</Text>
              <Text className="text-xl font-bold text-[#0F172A]">
                {attendance.absent}
              </Text>
            </View>

            {/* Right: Circular progress */}
            <View className="items-center justify-center">
              <Svg
                width={CIRCLE_SIZE}
                height={CIRCLE_SIZE}
                viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}
              >
                {/* background ring */}
                <Circle
                  cx={CIRCLE_SIZE / 2}
                  cy={CIRCLE_SIZE / 2}
                  r={RADIUS}
                  stroke="#EEF2FF"
                  strokeWidth={STROKE_WIDTH}
                  fill="transparent"
                />
                {/* progress ring */}
                <Circle
                  cx={CIRCLE_SIZE / 2}
                  cy={CIRCLE_SIZE / 2}
                  r={RADIUS}
                  stroke="#2563EB"
                  strokeWidth={STROKE_WIDTH}
                  strokeLinecap="round"
                  fill="transparent"
                  strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                  strokeDashoffset={strokeDashoffset}
                  rotation="-90"
                  originX={CIRCLE_SIZE / 2}
                  originY={CIRCLE_SIZE / 2}
                />
              </Svg>
              <View className="absolute items-center justify-center">
                <Text className="text-xl font-bold text-[#0F172A]">
                  {attendance.percent}%
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Recent Activity */}
      <View className="px-6 mt-6 flex-1">
        <Text className="text-lg font-semibold text-[#0F172A] mb-3">
          Recent Activity
        </Text>

        <FlatList
          data={recent}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="bg-white rounded-xl p-4 mb-3 flex-row justify-between items-center shadow-sm">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-lg bg-[#E0F2FE] items-center justify-center mr-3">
                  <MaterialIcons name="event-note" size={20} color="#2563EB" />
                </View>
                <View>
                  <Text className="font-medium text-[#0F172A]">
                    {item.title}
                  </Text>
                  <Text className="text-xs text-slate-400">{item.date}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Bottom Tab (visual only) */}
      <View className="px-6 pb-6">
        <View className="bg-white rounded-2xl px-4 py-3 flex-row justify-around items-center shadow-lg">
          <TouchableOpacity
            className="items-center"
            onPress={() => router.push("/Screens/attendance")}
          >
            <Ionicons name="home" size={22} color="#2563EB" />
            <Text className="text-xs text-[#2563EB] mt-1">Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="items-center"
            onPress={() => router.push("/Screens/attendance")}
          >
            <MaterialIcons name="bar-chart" size={22} color="#94A3B8" />
            <Text className="text-xs text-slate-400 mt-1">Attendance</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="items-center"
            onPress={() => router.push("/Screens/profile")}
          >
            <Ionicons name="person" size={22} color="#94A3B8" />
            <Text className="text-xs text-slate-400 mt-1">Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}
