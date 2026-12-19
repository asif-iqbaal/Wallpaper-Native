import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { WallpaperInterface } from "@/constants/interface";

interface Props {
  wallpaper: WallpaperInterface;
  onPress?: () => void;
}

export default function ImageCard({ wallpaper, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image
        source={{ uri: wallpaper.imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.overlay}>
        <Text style={styles.name}>{wallpaper.name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#ddd",
    margin: 8,

    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.15)",
  },

  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
});
