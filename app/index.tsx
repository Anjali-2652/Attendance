import { useRouter } from "expo-router";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import "../global.css";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const token = await AsyncStorage.getItem("token");
      const role = await AsyncStorage.getItem("role");

      if (token && role) {
        if (role === "teacher") {
          router.replace("/Screens/dashboard/teacherDashboard");
        } else {
          router.replace("/Screens/dashboard/studentDashboard");
        }
      } else {
        router.replace("/Screens/Home");
      }
    };

    checkUser();
  }, []);

  return null;
}
