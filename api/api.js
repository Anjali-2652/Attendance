import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem("authToken", res.data.accessToken);



const API = axios.create({
  baseURL: 'http://192.168.1.75:3000/api',
  timeout: 5000,
});

API.interceptors.request.use(async(config)=>{
    const token = await AsyncStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
        return config;
    }
});


//student registration
export const registerStudent = async(data) =>{
    const res = await API.post('/auth/register/student',data);
    return res.data;
};


export const registerTeacher = async(data) =>{
    const res = await API.post('/auth/register/teacher',data);
    return res.data;
};

export const login = async(data)=>{
    const res = await API.post ('/auth/login',data);
    return res.data;
}




export default API;
