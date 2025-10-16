import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
    "Authorization" : process.env.NEXT_PUBLIC_TOKEN
  },
});

export default api;
