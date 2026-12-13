import { WallpaperInterface } from "@/constants/interface";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import React, { useCallback, useRef } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

interface Props {
  onClose: () => void;
  wallpaper: WallpaperInterface;
}

const DownloadPicture = ({ onClose, wallpaper }: Props) => {
  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("Sheet index:", index);
  }, []);

  const colorScheme = useColorScheme();

  const isDark = colorScheme === "dark";

  const theme = {
    background: isDark ? "#0F172A" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#000000",
    secondary: isDark ? "#AAAAAA" : "#666666",
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={["75%"]}
      enablePanDownToClose={true}
      onClose={onClose}
      onChange={handleSheetChanges}
      handleComponent={null}
      backgroundStyle={{
        backgroundColor: theme.background,
      }}
    >
      <BottomSheetView style={styles.contentContainer}>
        <View>
          <Image
            source={{ uri: wallpaper.uri }}
            style={styles.image}
            resizeMode="cover"
          />
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={[styles.name, { color: theme.text }]}>
              {wallpaper.name}
            </Text>
            <Pressable>
              <Text style={[styles.Button]}>Download</Text>
            </Pressable>
          </View>
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 10,
  },
  image: {
    width: "100%",
    height: 500,
    borderRadius: 16,
  },
  name: {
    fontSize: 30,
    fontWeight: "800",
    marginTop: 12,
  },
  Button: {
    padding: 10,
    color: "white",
    textAlign: "center",
    margin: 8,
    width: 100,
    fontSize: 20,
    fontWeight: "800",
    backgroundColor: "red",
    borderBlockColor: "black",
    borderCurve: "continuous",
    borderRadius: 10,
  },
});

export default DownloadPicture;
