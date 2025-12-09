// src/api.ts (또는 src/api/api.ts 같은 곳)
import axios from "axios";
import type { ProductType } from "../types";

// 필요하면 이런 식으로 쓰면 됨 (타입은 제네릭으로)
export const getProducts = () =>
  axios.get<{ products: ProductType[] }>("/product");

export const getProduct = (id: string) =>
  axios.get<{ product: ProductType }>(`/product/${id}`);

export const createProduct = (
  newProduct: Omit<ProductType, "id" | "thumbnail">
) => axios.post("/product", newProduct);

export const modifyThumbnail = (productId: string, thumbnail: File) => {
  const formData = new FormData();
  formData.append("thumbnail", thumbnail);
  return axios.patch(`/product/thumbnail/${productId}`, formData);
};

export const deleteProduct = (id: string) =>
  axios.delete(`/product/${id}`);
