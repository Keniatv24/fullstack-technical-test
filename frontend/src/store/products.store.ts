import { create } from 'zustand';
import { productsService } from '../services/products.service';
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
  createProduct: (data: CreateProductPayload) => Promise<void>;
  updateProduct: (id: string, data: CreateProductPayload) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  items: [],
  page: 1,
  limit: 6,
  total: 0,
  totalPages: 1,
  isLoading: false,
  error: null,

  fetchProducts: async (page = get().page, limit = get().limit) => {
    set({ isLoading: true, error: null });

    try {
      const response = await productsService.getProducts(page, limit);

      set({
        items: response.data,
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'Error al cargar productos',
        isLoading: false,
      });
    }
  },

  createProduct: async (data) => {
    set({ isLoading: true, error: null });

    try {
      await productsService.createProduct(data);
      set({ isLoading: false });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'Error al crear producto',
        isLoading: false,
      });
      throw error;
    }
  },

  updateProduct: async (id, data) => {
    set({ isLoading: true, error: null });

    try {
      await productsService.updateProduct(id, data);
      set({ isLoading: false });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'Error al actualizar producto',
        isLoading: false,
      });
      throw error;
    }
  },

  deleteProduct: async (id) => {
    set({ isLoading: true, error: null });

    try {
      await productsService.deleteProduct(id);
      set({ isLoading: false });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'Error al eliminar producto',
        isLoading: false,
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
})); 