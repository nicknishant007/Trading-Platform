import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// your API URL here
const url =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=true";

// thunk for fetching
export const fetchMarketData = createAsyncThunk(
  "market/fetchMarketData",
  async () => {
    const response = await axios.get(url, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  }
);

const marketSlice = createSlice({
  name: "market",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMarketData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchMarketData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default marketSlice.reducer;
