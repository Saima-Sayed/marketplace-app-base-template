import axios from "axios";

const interceptor = axios.create();

interceptor.interceptors.request.use((config) => {
  return config;
});

interceptor.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);

export default interceptor;
