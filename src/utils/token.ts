import axios from "axios";
import { jwtDecode } from "jwt-decode";
export function SaveToken(token: string) {
  localStorage.setItem("store_token", token);
}

export function GetToken() {
  return localStorage.getItem("store_token");
}


export const getDecodedToken = () => {
  const token = localStorage.getItem('store_token')
  if (token) {
    try {
      return jwtDecode(token)
    } catch (error) {
      console.log('Invalit Token', error);
      return null
    }
  } 
  return null
} 


export const baseApi = import.meta.env.VITE_API;

export const Myaxios = axios.create({
  baseURL: baseApi,
});

Myaxios.interceptors.request.use(
  (config) => {
    const token = GetToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);