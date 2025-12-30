import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/auth";

export const authService = {
    signup: async (data) => {
        const response = await axios.post(`${API_URL}/register`, data);

        if (response.data?.success && response.data?.data) {
            localStorage.setItem("book_auth", JSON.stringify(response.data.data));
        }
        return response.data.data;
    },

    login: async (data) => {
        const response = await axios.post(`${API_URL}/login`, data);
        if (response.data?.success && response.data?.data) {
            localStorage.setItem("book_auth", JSON.stringify(response.data.data));
        }
        return response.data.data;
    },

    getCurrentAuth: () => {
        try {
            return JSON.parse(localStorage.getItem("book_auth"));
        } catch {
            return null;
        }
    },

    logout: () => {
        localStorage.removeItem("book_auth");
        window.location.href = "/adminlogin";
    },
};