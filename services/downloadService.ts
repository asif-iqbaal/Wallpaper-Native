import api from "./api";

export const downloadWallpaper  = async (wallpaperId: string, token: string | null) => {
    try {
        const response = await api.post(`/download/${wallpaperId}`,
            {},
            {
                headers : {
                Authorization : `Bearer ${token}`
            }
        }
        );

        return response.data;
    } catch (error:any) {
        return error.message;
    }
}