import { create } from "zustand"
import { Myaxios } from "../utils/token";
import axios from "axios";

export interface Data2Store {
  dataId: any,
}
export const UserGetbyid = create<Data2Store>((set, get) => ({
  dataId: [],
  getById: async (id) => {
    try {
      const { data } = await Myaxios.get(`/UserProfile/get-user-profile-by-id?id=${id}`)
      set({
        dataId: data.data
      })
    } catch (error) {
      console.error(error);
    }
  },
  EditUser: async (edituser) => {
    try {
      await Myaxios.put("/UserProfile/update-user-profile", edituser)
    } catch (error) {
      console.error(error);
    }
  }
}))