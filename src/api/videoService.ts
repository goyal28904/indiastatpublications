import apiClient from "./apiClient";

export const getVideoPageBySlug = (videourl: string) => {
  return apiClient.get(`/cmsvideopage/${videourl}`);
};