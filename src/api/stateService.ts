import apiClient from "./apiClient";

export interface StateItem {
  id: number;
  name: string;
  slug: string;
  stateMap:string;
  bookCount: number;
}

export const getStates = async () => {
  const response = await apiClient.get<StateItem[]>("/books/states");
  return response.data;
};