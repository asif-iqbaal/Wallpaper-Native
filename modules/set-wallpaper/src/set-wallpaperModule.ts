import { requireNativeModule } from "expo-modules-core";

export type WallpaperTarget = "home" | "lock" | "both";

interface SetWallpaperModuleType {
  setWallpaper(imageUri: string, target: WallpaperTarget): Promise<string>;
}

const SetWallpaperModule =
  requireNativeModule<SetWallpaperModuleType>("set-wallpaper");

export default SetWallpaperModule;
