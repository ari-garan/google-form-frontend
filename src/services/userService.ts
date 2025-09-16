import { API_URI } from "../common/constants";
import axios from "axios";

export const apiService = axios.create({
    baseURL: API_URI,
});

export const login = async (email: string, password: string) => {
  try {
    const response = await apiService.post("auth/login", { email, password });
    return response.data;
  } catch (error) {
    throw error;
  }
}

export const signup = async (firstName:string, lastName:string, email: string, password: string) => {
  try{
    console.log(email, password);
    const response = await apiService.post('auth/signup', { firstName, lastName, email, password });
    return response.data;
    } catch (error) {
      console.log(error);
      throw error;
    }
}

export const logout = () => {
  localStorage.removeItem('token');
};
