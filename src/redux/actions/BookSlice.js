import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8080/user";

// --- THUNKS ---

// 1. Fetch All Available Books (Matches @GetMapping("/view-books"))
export const fetchAllBooks = createAsyncThunk(
    "books/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(`${API_URL}/view-books`);
            return res.data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch books");
        }
    }
);

// 2. Borrow a Book (Matches @PostMapping("/borrow-book"))
export const borrowBook = createAsyncThunk(
    "books/borrow",
    async (borrowRequest, { getState, rejectWithValue }) => {
        try {
            // Automatically get the logged-in user's email from the Auth state
            const email = getState().auth.user?.email;

            const res = await axios.post(`${API_URL}/borrow-book`, borrowRequest, {
                headers: { userEmail: email }
            });
            return res.data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Borrowing failed");
        }
    }
);

// 3. View User's Borrowed Books (Matches @GetMapping("/view-borrowed-books"))
export const fetchBorrowedBooks = createAsyncThunk(
    "books/fetchBorrowed",
    async (_, { getState, rejectWithValue }) => {
        try {
            const email = getState().auth.user?.email;
            const res = await axios.get(`${API_URL}/view-borrowed-books`, {
                headers: { userEmail: email }
            });
            return res.data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Failed to fetch borrowed books");
        }
    }
);

// 4. Return a Book (Matches @PostMapping("/Return-book"))
export const returnBook = createAsyncThunk(
    "books/return",
    async (returnRequest, { getState, rejectWithValue }) => {
        try {
            const email = getState().auth.user?.email;
            const res = await axios.post(`${API_URL}/Return-book`, returnRequest, {
                headers: { email: email } // Note: Your Java controller uses "email" here instead of "userEmail"
            });
            return res.data.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || "Return failed");
        }
    }
);

// --- SLICE ---

const bookSlice = createSlice({
    name: "books",
    initialState: {
        allBooks: [],
        myBorrowedBooks: [],
        loading: false,
        error: null,
        successMessage: null
    },
    reducers: {
        resetBookStatus: (state) => {
            state.error = null;
            state.successMessage = null;
            state.loading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            // View All Books
            .addCase(fetchAllBooks.pending, (state) => { state.loading = true; })
            .addCase(fetchAllBooks.fulfilled, (state, action) => {
                state.loading = false;
                state.allBooks = action.payload;
            })
            .addCase(fetchAllBooks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // View My Borrowed Books
            .addCase(fetchBorrowedBooks.fulfilled, (state, action) => {
                state.myBorrowedBooks = action.payload;
            })
            // Borrow/Return Actions
            .addCase(borrowBook.fulfilled, (state) => {
                state.successMessage = "Book borrowed successfully!";
            })
            .addCase(returnBook.fulfilled, (state) => {
                state.successMessage = "Book returned successfully!";
            });
    }
});

export const { resetBookStatus } = bookSlice.actions;
export default bookSlice.reducer;