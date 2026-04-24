import { create } from "zustand";
import { Myaxios } from "../utils/token";

export interface IProduct {
  id: number;
  productName: string;
  image: string;
  color: string;
  price: number;
  hasDiscount: boolean;
  discountPrice: number;
  quantity: number;
  productInMyCart: boolean;
  categoryId: number;
  categoryName: string;
}

interface ProductState {
  products: IProduct[];
  product: IProduct | null;
  isLoading: boolean;
  getProducts: () => Promise<void>;
  getProductById: (id: number) => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  product: null,
  isLoading: false,

  getProducts: async () => {
    try {
      set({ isLoading: true });
      const res = await Myaxios.get("/Product/get-products");
      set({ products: res.data.data.products });
    } catch (e) {
      console.log(e);
    } finally {
      set({ isLoading: false });
    }
  },

  getProductById: async (id: number) => {
    try {
      set({ isLoading: true, product: null });
      const res = await Myaxios.get(`/Product/get-product-by-id?id=${id}`);
      set({ product: res.data.data });
    } catch (e) {
      console.error(e);
    } finally {
      set({ isLoading: false });
    }
  },
}));