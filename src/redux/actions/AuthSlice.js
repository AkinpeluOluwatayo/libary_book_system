import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authService } from "../../services/AuthServices.js";

// --- SIGNUP THUNK ---
export const signupUser = createAsyncThunk("auth/adminsignup", async (data, thunkAPI) => {
    try {
        return await authService.signup(data);
    } catch (err) {
        // Returns the message from your APIResponse if backend fails
        const message = err.response?.data?.message || "Registration failed. Try again.";
        return thunkAPI.rejectWithValue(message);
    }
});

// --- LOGIN THUNK ---
export const loginUser = createAsyncThunk("auth/adminlogin", async (data, thunkAPI) => {
    try {
        return await authService.login(data);
    } catch (err) {
        if (err.response && err.response.status === 401) {
            return thunkAPI.rejectWithValue("Wrong Login details. Please try again.");
        }
        const message = err.response?.data?.message || "Could not connect to the Archive.";
        return thunkAPI.rejectWithValue(message);
    }
});

const initialState = {
    user: authService.getCurrentAuth()?.user || null,
    token: authService.getCurrentAuth()?.token || null,
    loading: false,
    error: null,
    isSuccess: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        resetAuthState: (state) => {
            state.isSuccess = false;
            state.error = null;
            state.loading = false;
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isSuccess = false;
            state.error = null;
            authService.logout();
        }
    },
    extraReducers: (builder) => {
        builder
            /* --- Signup --- */
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signupUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isSuccess = true;
                state.user = action.payload?.user;
                state.token = action.payload?.token;
            })
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            /* --- Login --- */
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isSuccess = true;
                state.user = action.payload?.user;
                state.token = action.payload?.token;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { resetAuthState, logout } = authSlice.actions;
export default authSlice.reducer;