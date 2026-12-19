import api from "./api";

export const getLibrary = async (token: string | null) => {
  try {
    if (!token) {
      throw new Error("Authentication token is missing");
    }

    const response = await api.get("/library", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    throw error;
  }
};
