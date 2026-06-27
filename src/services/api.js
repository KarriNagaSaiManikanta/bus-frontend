import axios from "axios";

const api = axios.create({
 baseURL: "https://bus-backend-ro1q.onrender.com/"
});

export default api;