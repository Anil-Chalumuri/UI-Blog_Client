import endpoint from "../constants/endpoint";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../utils/showToastMessage";
import apiService from "./apiService";

export const fetchAllArticles = async ({
  page,
  limit,
  search,
  status,
  sortOrder,
}) => {
  try {
    const response = await apiService.get(endpoint.FETCH_ALL_ARTICLES, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}`,
      },
      params: {
        page,
        limit,
        search,
        status,
        sortOrder,
      },
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const createArticle = async (jsonData) => {
  try {
    const formData = new FormData();
    formData.append("title", jsonData.title);
    formData.append("shortDescription", jsonData.description);
    formData.append("tags", JSON.stringify(jsonData.tags));
    formData.append("content", jsonData.content);

    if (jsonData.image) {
      formData.append("image", jsonData.image);
    }

    const response = await apiService.post(endpoint.CREATE_ARTICLE, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const fetchArticleBySlug = async (slug) => {
  try {
    const fetchArticleBySlugEndpoint = endpoint.FETCH_ARTICLE_BY_SLUG(slug);
    const response = await apiService.get(fetchArticleBySlugEndpoint);
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const deleteArticleById = async (id) => {
  try {
    const deleteArticleEndpoint = endpoint.DELETE_ARTICLE(id);
    const response = await apiService.delete(deleteArticleEndpoint);
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const publishArticleById = async (id) => {
  try {
    const response = await apiService.post(endpoint.PUBLISH_ARTICLE, {
      blogId: id,
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const updateArticleById = () => {
  // TODO: Take-Home Excercise
};
