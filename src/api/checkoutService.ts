import apiClient from "./apiClient";

export const checkoutApi = (payload: any) =>
  apiClient.post("/checkouts", payload);