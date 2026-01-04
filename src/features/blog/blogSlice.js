import {
  createArticle,
  deleteArticleById,
  fetchAllArticles,
  fetchArticleBySlug,
  publishArticleById,
  updateArticleById,
} from "@/src/services/blogService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  articles: [],
  currentArticle: null,
  isLoading: false,
  isLoadingWhileAdding: false,
  isLoadingWhileUpdating: false,
  isLoadingWhileDeleting: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalBlogs: 0,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  },
  filters: {
    status: "all",
    sortOrder: "desc",
    search: "",
  },
};

// Fetch All Articles Action
export const fetchAllPublicArticles = createAsyncThunk(
  "blog/fetchAllArticles",
  async ({ page = 1, limit = 10, search, status, sortOrder }, thunkAPI) => {
    try {
      const data = await fetchAllArticles({
        page,
        limit,
        search,
        status,
        sortOrder,
      });

      if (data && data.status === "success") {
        console.log("fetchAllPublicArticles: ", data);
        return data;
      }
    } catch (error) {
      console.error("Fetch All Articles Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Fetch All Articles failed"
      );
    }
  }
);

// Fetch Article By Slug Action
export const fetchArticleByUrlSlug = createAsyncThunk(
  "blog/fetchArticleBySlug",
  async (slug, thunkAPI) => {
    try {
      const data = await fetchArticleBySlug(slug);

      if (data && data.status === "success") {
        return data.data;
      }
    } catch (error) {
      console.error("Fetch Article By Slug Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Fetch Article By Slug failed"
      );
    }
  }
);

// Create Article Action
export const createNewArticle = createAsyncThunk(
  "blog/createArticle",
  async (articleData, thunkAPI) => {
    try {
      const data = await createArticle(articleData);
      console.log("data: ", data);

      if (data && data.status === "success") {
        thunkAPI.dispatch(fetchAllPublicArticles());
        return data.data;
      }
    } catch (error) {
      console.error("Create New Article Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Create New Article failed"
      );
    }
  }
);

// Delete Article By ID Action
export const deleteArticle = createAsyncThunk(
  "blog/deleteArticleById",
  async (articleId, thunkAPI) => {
    try {
      const data = await deleteArticleById(articleId);
      console.log("data: ", data);

      if (data && data.status === "success") {
        thunkAPI.dispatch(fetchAllPublicArticles());
        return data.data;
      }
    } catch (error) {
      console.error("Delete Article Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Delete Article failed"
      );
    }
  }
);

// Publish Article By ID Action
export const publishArticle = createAsyncThunk(
  "blog/publishArticleById",
  async ({ articleId, slug }, thunkAPI) => {
    try {
      const data = await publishArticleById(articleId);
      console.log("data: ", data);

      if (data && data.status === "success") {
        thunkAPI.dispatch(fetchArticleByUrlSlug(slug));
        return data.data;
      }
    } catch (error) {
      console.error("Delete Article Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Delete Article failed"
      );
    }
  }
);

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllPublicArticles.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchAllPublicArticles.fulfilled, (state, action) => {
      state.isLoading = false;
      state.articles = action.payload.data;
      state.pagination = action.payload.pagination || state.pagination;
    });
    builder.addCase(fetchAllPublicArticles.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    // Create Article Cases
    builder
      .addCase(createNewArticle.pending, (state) => {
        state.isLoadingWhileAdding = true;
      })
      .addCase(createNewArticle.fulfilled, (state, action) => {
        state.isLoadingWhileAdding = false;
        state.articles.push(action.payload);
      })
      .addCase(createNewArticle.rejected, (state, action) => {
        state.isLoadingWhileAdding = false;
        state.error = action.payload;
      })
      // Fetch Article By Slug Cases
      .addCase(fetchArticleByUrlSlug.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchArticleByUrlSlug.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentArticle = action.payload;
      })
      .addCase(fetchArticleByUrlSlug.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters } = blogSlice.actions;
export default blogSlice.reducer;
