import { create } from "zustand";
import { Myaxios, SaveToken } from "../utils/token";

export const UseLogin = create((set) => ({
  Getlogin: async (obj) => {
    try {
      const { data } = await Myaxios.
      post("/Account/login", obj);
      SaveToken(data.data);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  },
}));