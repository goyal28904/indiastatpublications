import apiClient from "./apiClient";

/* ===============================
   PROFILE APIs
   =============================== */

export const getProfile = async () => {
   return apiClient.get("/userprofiles");
};

export const updateProfile = async (data: any) => {
  return apiClient.post("/userprofiles/update-profile", data);
};

export const uploadProfileImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  return apiClient.post("/userprofiles/upload-image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) => {
  return apiClient.post("/userprofiles/change-password", data);
};