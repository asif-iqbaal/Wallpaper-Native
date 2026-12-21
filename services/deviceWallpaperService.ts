import * as FileSystem from "expo-file-system/legacy";

export const downloadImage = async (imageUrl: string, wallpaperId: string) => {
  if (!FileSystem.cacheDirectory) {
    throw new Error("Device cache directory unavailable");
  }

  const fileUri = `${FileSystem.cacheDirectory}${wallpaperId}.jpg`;

  const result = await FileSystem.downloadAsync(imageUrl, fileUri);

  if (result.status !== 200) {
    throw new Error("Image download failed");
  }

  return result.uri;
};
