import apiClient from "../api/apiClient";

export interface LibraryLicenseDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitLibraryLicense = async (
  data: LibraryLicenseDto
) => {
  return await apiClient.post("/librarylicenses", data);
};