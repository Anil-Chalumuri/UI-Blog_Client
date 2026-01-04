export default {
  BASE_URL: import.meta.env.VITE_BASE_URL,

  // Auth Endpoints
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  LOGGED_IN_USER_PROFILE: "/auth/profile",
  REFRESH_ACCESS_TOKEN: "/auth/refresh-token",
  LOGOUT: "/auth/logout",

  // Blog Endpoints
  FETCH_ALL_ARTICLES: "/blogs",
  CREATE_ARTICLE: "/blogs",
  UPDATE_ARTICLE: (id) => `/blogs/${id}`, // TODO: Take-Home Excercise
  DELETE_ARTICLE: (id) => `/blogs/${id}`,
  PUBLISH_ARTICLE: `/blogs/publish`,
  FETCH_ARTICLE_BY_SLUG: (slug) => `/blogs/${slug}`,

  // Comment Endpoints
};
