import axios from "axios";

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api"
export const axiosInstance = axios.create({
  baseURL: BASE_URL, //prefix edhi /users ki rasthe baseUrl+/users ki call avthundhi
  withCredentials: true //send cookies with the req....aka cookies kuda pampi ani ardham
})