import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import articleReducer from "../features/blog/blogSlice";
import commentReducer from "../features/comment/commentSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    article: articleReducer,
    comment: commentReducer,
  },
});

export default store;
