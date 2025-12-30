import axios from "axios";


const API_URL = "http://localhost:8080/user";

export const bookServices = {

    getAllBooks: async () => {
        const response = await axios.get(`${API_URL}/view-books`);
        return response.data.data;
    },

    borrowBook: async (email, borrowRequest) => {
        const response = await axios.post(`${API_URL}/borrow-book`, borrowRequest, {
            headers: {
                userEmail: email
            },
        });
        return response.data.data;
    },

    getBorrowedBooks: async (email) => {
        const response = await axios.get(`${API_URL}/view-borrowed-books`, {
            headers: {
                userEmail: email
            },
        });
        return response.data.data;
    },
    returnBook: async (email, returnRequest) => {
        const response = await axios.post(`${API_URL}/Return-book`, returnRequest, {
            headers: {
                email: email
            },
        });
        return response.data.data;
    }
};