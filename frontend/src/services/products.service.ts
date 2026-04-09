import { api } from '../lib/api';
import type { CreateProductPayload, Product } from '../types/product';

interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

class ProductsService {
  async getProducts(page = 1, limit = 6): Promise<ProductsResponse> {
    const response = await api.get<ProductsResponse>('/products', {
      params: { page, limit },
    });

    return response.data;
  }

  async createProduct(data: CreateProductPayload): Promise<Product> {
    const response = await api.post<Product>('/products', data);
    return response.data;
  }

  async updateProduct(id: string, data: CreateProductPayload): Promise<Product> {
    const response = await api.patch<Product>(`/products/${id}`, data);
    return response.data;
  }

  async deleteProduct(id: string): Promise<{ message: string }> {
    const response = await api.delete<{ message: string }>(`/products/${id}`);
    return response.data;
  }
}

export const productsService = new ProductsService();