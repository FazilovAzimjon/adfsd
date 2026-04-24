import { AxiosRequest, SaveToken } from "../utils/token";

export const loginUser = async (obj: any) => {
    try {
        const { data } = await AxiosRequest.post("/Account/login", obj);
        if (data.data) {
            SaveToken(data.data);
        }
        return data;
    } catch (error) {
        throw error;
    }
};

export const addTask = async (formData: FormData) => {
    try {
        const { data } = await AxiosRequest.post("/api/to-dos", formData);
        return data;
    } catch (error) {
        throw error;
    }
};