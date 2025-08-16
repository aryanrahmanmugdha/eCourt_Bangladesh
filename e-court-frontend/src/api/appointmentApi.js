import axiosInstance from "./axiosInstance";

export const getUserAppointments = async () => {
  const res = await axiosInstance.get("/appointments/my");
  return res.data;
};
