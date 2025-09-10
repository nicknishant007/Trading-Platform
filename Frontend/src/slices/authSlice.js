import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE = "https://cryptofolio-backstack-aiwo.onrender.com"; 

// -------- THUNKS --------

// LOGIN
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Login failed");

      const data = await res.json(); // { authToken, user }
      return { user: data.user, token: data.authToken };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// REGISTER
export const registerNewUser = createAsyncThunk(
  'auth/registerNewUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) throw new Error("Registration failed");

      const data = await res.json(); // { user, authToken }
      return { user: data.user, token: data.authToken };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// -------- STATE --------

const savedToken = localStorage.getItem('authToken');
const savedUser = localStorage.getItem('user');

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: savedToken || null,
  isAuthenticated: !!savedToken,
  status: 'idle',
  error: null,
};

// -------- SLICE --------

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // ✅ Added setCredentials so Login.jsx works
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = !!action.payload.token;

      localStorage.setItem("authToken", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    },
  },
  extraReducers: (builder) => {
    // LOGIN
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        localStorage.setItem("authToken", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });

    // REGISTER
    builder
      .addCase(registerNewUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerNewUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = !!action.payload.token;

        localStorage.setItem("authToken", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(registerNewUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

// ✅ Export both setCredentials & logout
export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
