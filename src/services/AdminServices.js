import axios from "axios";

const API_URL = "http://localhost:8080/admin";

export const adminServices = {
    /**
     * Matches @PostMapping("/register user")
     * Allows Admin to manually register a user
     */
    registerUser: async (userData, token) => {
        const response = await axios.post(`${API_URL}/register user`, userData, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
    },

    /**
     * Matches @GetMapping("/view users")
     * Fetch list of all registered users
     */
    viewAllUsers: async (token) => {
        const response = await axios.get(`${API_URL}/view users`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
    },

    /**
     * Matches @GetMapping("/borrowed books")
     * Admin view of all books currently out on loan
     */
    viewAllBorrowedBooks: async (token) => {
        const response = await axios.get(`${API_URL}/borrowed books`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
    },

    /**
     * Matches @GetMapping("/all books")
     * Admin view of the entire library inventory
     */
    viewInventory: async (token) => {
        const response = await axios.get(`${API_URL}/all books`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
    },

    /**
     * Matches @PostMapping("/add-book")
     * Adds a new book to the library system
     */
    addBook: async (bookData, token) => {
        const response = await axios.post(`${API_URL}/add-book`, bookData, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.data;
    }
};