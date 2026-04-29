import { api } from "./api";

export const getArticles = async (token: string) => {
  const res = await api.get("/articles", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const getArticleById = async (id: string, token: string) => {
  const res = await api.get(`/articles/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};