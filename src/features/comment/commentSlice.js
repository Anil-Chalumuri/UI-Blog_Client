import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  comments: [],
  isLoading: false,
  isLoadingWhileAdding: false,
  isLoadingWhileDeleting: false,
  error: null,
};

const commentSlice = createSlice({
  name: "comment",
  initialState,
  extraReducers: (builder) => {},
});
export const {} = commentSlice.actions;

export default commentSlice.reducer;
