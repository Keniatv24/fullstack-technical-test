import api from '../lib/api';
import type {
  CreateProductPayload,
  Product,
  ProductsResponse,
} from '../types/product';

export const getProductsRequest = async (
  page = 1,
  limit = 10,
): Promise<ProductsResponse> => {
  const { data } = await api.get(`/products?page=${page}&limit=${limit}`);
  return data;
};

export const createProductRequest = async (
  payload: CreateProductPayload,
): Promise<Product> => {
  const { data } = await api.post('/products', payload);
  return data;
};

export const updateProductRequest = async (
  id: string,
  payload: Partial<CreateProductPayload>,
): Promise<Product> => {
  const { data } = await api.patch(`/products/${id}`, payload);
  return data;
};

export const deleteProductRequest = async (
  id: string,
): Promise<{ message: string }> => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};