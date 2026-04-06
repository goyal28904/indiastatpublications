import apiClient from "./apiClient";

export const getCountriesApi = () => {
  return apiClient.get("/countries");
};
