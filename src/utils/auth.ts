// src/utils/auth.ts
export const AUTH_TOKEN_KEY = "access_token";
export const USER_ID_KEY = "user_id";

export const isLoggedIn = () => {
  return !!localStorage.getItem(AUTH_TOKEN_KEY);
};

export const loginSuccess = (token: string, userId?: string) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  if (userId) {
    localStorage.setItem(USER_ID_KEY, userId);
  }
  window.dispatchEvent(new Event("authChanged"));
};

export const logout = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(USER_ID_KEY); // 🔥 THIS FIX
  window.dispatchEvent(new Event("authChanged"));
};
