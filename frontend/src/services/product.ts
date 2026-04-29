import { api } from "./api";

export const getProducts = async (token: string) => {
    const res = await api.get("/products",{
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return res.data
}

export const getProductById = async (id: string, token: string) => {
  const res = await api.get(`/products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};