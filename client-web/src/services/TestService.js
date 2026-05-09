import apiClient from "./apiClient";

export const testServerAPI = async () => {

  const response = await apiClient.get("/testapi");

  return response.data;
};