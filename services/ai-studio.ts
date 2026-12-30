import api from "./api";

interface CreateWallpaperResponse{
    success : boolean;
    imageUrl : string;
}
export const CreateWallpaper = async (prompt : string) : Promise<CreateWallpaperResponse> => {
    try {
        const res = await api.post("/ai/generate",{
            prompt
        });
       
        return res.data;
    } catch (error: any) {
           console.error(
             "Wallpaper generation failed:",
             error.response?.data?.message || error.message,
           );

         throw error;
    }
}