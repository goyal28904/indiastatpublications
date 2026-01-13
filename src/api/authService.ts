import apiClient from "./apiClient";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  password: string;
}

export const login = (data: LoginPayload) => {
  return apiClient.post("/auth/login", data);
};

export const signup = (data: SignupPayload) => {
  return apiClient.post("/auth/signup", data);
};