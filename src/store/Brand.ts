import { create } from "zustand";
import { Myaxios } from "../utils/token";

interface ISubCategory {
  id: number;
  subCategoryName: string;
}

interface ICategory {
  id: number;
  categoryName: string;
  categoryImage: string;
  subCategories: ISubCategory[];
}

interface ICategoryStore {
  categories: ICategory[];
  isLoading: boolean;
  getCategories: () => Promise<void>;
}

export const useCategoryStore = create<ICategoryStore>((set) => ({
  categories: [],
  isLoading: false,
  getCategories: async () => {
    set({ isLoading: true });
    try {
      const res = await Myaxios.get("/Category/get-categories");
      set({ categories: res.data.data });
    } catch (e) {
      console.log(e);
      set({ categories: [] });
    } finally {
      set({ isLoading: false });
    }
  },
}));