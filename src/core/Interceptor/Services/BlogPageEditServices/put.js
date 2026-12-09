import apiClient from "../../interceptor";

export const UpdateNews = (data) => {
  return apiClient.put("/News/UpdateNews", data);
};

export const UpdateNewsFile = (data) => {
  return apiClient.put("/News/UpdateNewsFile", data);
};
