import axios from "axios";

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:3000",
  timeout: 10000,
});

const useAxiosSecure = () => {
  return axiosSecure;
};

export default useAxiosSecure;