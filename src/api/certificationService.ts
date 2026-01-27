import apiClient from "../api/apiClient";

export interface CertificationImage {
  id: number;
  image_url: string;
}

export interface CertificationResponse {
  id: number;
  title: string;
  description: string;
  banner_image: string;
  certification_images: CertificationImage[];
}

export const CertificationService = {
  getCertifications: async (): Promise<CertificationResponse> => {
    const response = await apiClient.get<CertificationResponse>(
      "/certifications"
    );
    return response.data;
  },
};