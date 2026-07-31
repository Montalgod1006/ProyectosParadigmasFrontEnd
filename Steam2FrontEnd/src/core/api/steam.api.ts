import axios from "axios";

export const steamApi = axios.create({
    baseURL : import.meta.env.VITE_APT_URL,
});