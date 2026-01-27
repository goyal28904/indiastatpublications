import apiClient from "../api/apiClient";

export interface BulkOrderDto {
  fullName: string;
  email: string;
  organisation: string;
  designation: string;
  mobileNo: string;
  address: string;
  query: string;
}

export const submitBulkOrder = async (
  data: BulkOrderDto
) => {
  return await apiClient.post("/bulkorders", data);
};