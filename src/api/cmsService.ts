import apiClient from "./apiClient";

export const getPages = () => {
  return apiClient.get("/cmspage");
};

export const getPageBySlug = (slug: string) => {
  return apiClient.get(`/cmspage/${slug}`);
};