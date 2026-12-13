import { WallpaperInterface } from "@/constants/interface";
import { Image, StyleSheet, View } from "react-native";

interface Props {
  wallpaper: WallpaperInterface;
}
export default function ImageCard({ wallpaper }: Props) {
  return (
    <View>
      <Image source={{ uri: wallpaper.uri }} style={style.Image} />
    </View>
  );
}

const style = StyleSheet.create({
  Image: {
    flex: 1,
    height: 300,
  },
});
