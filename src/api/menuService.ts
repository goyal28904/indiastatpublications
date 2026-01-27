import apiClient from "./apiClient";
import type { MenuItem } from "../api/menu";

export const getMenu = async (): Promise<MenuItem[]> => {
  try {
    const res = await apiClient.get("/menu/menulist", {});
    console.log("Menu API Response:", res.data);
    return res.data.data ?? [];
  } catch (error) {
    console.error("Failed to fetch menu:", error);
    return [];
  }
};