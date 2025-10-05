import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error(err?.response || err);
    throw err;
  }
);
