/* eslint-disable @typescript-eslint/no-unused-vars */
import api from "./api";

export const getAllWallpaper = async () => {
    try {
        const response:any = await api.get('/wallpapers');
        
        return response.data;

    } catch (error:any) {
        return error.message;
    }
}