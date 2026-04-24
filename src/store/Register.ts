import { create } from "zustand";
import { Myaxios } from "../utils/token";

interface State {
  status: boolean;
  GetRegister: (obj: any) => Promise<void>;
}

export const useRegister = create<State>((set) => ({
  status: false,
  GetRegister: async (obj) => {
    try {
      const { data } = await Myaxios.post("/Account/register", obj);
      if (data.statusCode === 200) {
        set({ status: true });
      }
    } catch (error) {
      console.error(error);
    }
  },
}));