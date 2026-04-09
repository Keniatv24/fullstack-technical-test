import { create } from 'zustand';
import {
  createProductRequest,
  deleteProductRequest,
  getProductsRequest,
  updateProductRequest,
} from '../services/products.service';
import type { CreateProductPayload, Product } from '../types/product';

interface ProductsState {
  items: Product[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  fetchProducts: (page?: number, limit?: number) => Promise<void>;
  createProduct: (payload: CreateProductPayload) => Promise<void>;
  updateProduct: (id: string, payload: Partial<CreateProductPayload>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  items: [],
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  isLoading: false,
  error: null,

  fetchProducts: async (page = 1, limit = 10) => {
    try {
      set({ isLoading: true, error: null });

      const response = await getProductsRequest(page, limit);

      set({
        items: response.data,
        page: response.meta.page,
        limit: response.meta.limit,
        total: response.meta.total,
        totalPages: response.meta.totalPages,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'No se pudieron cargar los productos',
        isLoading: false,
      });
    }
  },

  createProduct: async (payload) => {
    await createProductRequest(payload);
    const { page, limit, fetchProducts } = get();
    await fetchProducts(page, limit);
  },

  updateProduct: async (id, payload) => {
    await updateProductRequest(id, payload);
    const { page, limit, fetchProducts } = get();
    await fetchProducts(page, limit);
  },

  deleteProduct: async (id) => {
    await deleteProductRequest(id);
    const { page, limit, fetchProducts } = get();
    await fetchProducts(page, limit);
  },

  clearError: () => set({ error: null }),
}));
