import apiClient from "../api/apiClient";

export interface UserSupportDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitUserSupport = async (
  data: UserSupportDto
) => {
  return await apiClient.post("/usersupports", data);
};