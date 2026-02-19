"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchQuotes = createAsyncThunk(
  "quotes/fetchQuotes",
  async () => {
    const response = await fetch("https://dummyjson.com/quotes");
    const data = await response.json();
    return data.quotes;
  }
);

const quotesSlice = createSlice({
  name: "quotes",
  initialState: {
    quotes: [],
  },
  extraReducers: (builder) => {
    builder.addCase(fetchQuotes.fulfilled, (state, action) => {
      state.quotes = action.payload;
    });
  },
});

export default quotesSlice.reducer;
