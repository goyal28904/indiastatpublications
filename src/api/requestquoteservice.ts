import apiClient from "../api/apiClient";

export interface RequestQuoteDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitRequestQuote = async (
  data: RequestQuoteDto
) => {
  return await apiClient.post("/requestquotes", data);
};