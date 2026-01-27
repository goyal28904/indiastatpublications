import apiClient from "../api/apiClient";

export interface ContactEnquiryDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitContactEnquiry = async (
  data: ContactEnquiryDto
) => {
  return await apiClient.post("/contactenquiries", data);
};