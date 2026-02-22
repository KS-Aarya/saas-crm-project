import axios from "axios";

const instance = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const refresh = localStorage.getItem("refresh");

    if (error.response?.status === 401 && refresh) {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/token/refresh/",
        { refresh }
      );

      localStorage.setItem("access", response.data.access);
      error.config.headers.Authorization =
        "Bearer " + response.data.access;

      return axios(error.config);
    }

    return Promise.reject(error);
  }
);

export default instance;