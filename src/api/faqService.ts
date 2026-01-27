import apiClient from "./apiClient";

export interface FaqDto {
  id: number;
  question: string;
  answer: string;
  isActive: number;
}

export const FaqService = {
  getFaqs: async (): Promise<FaqDto[]> => {
    const response = await apiClient.get<FaqDto[]>("/faqs");
    return response.data;
  },
};