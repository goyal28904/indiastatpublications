import apiClient from "../api/apiClient";

export interface AcademicPartnerDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitAcademicPartner = async (
  data: AcademicPartnerDto
) => {
  return await apiClient.post("/academicpartners", data);
};