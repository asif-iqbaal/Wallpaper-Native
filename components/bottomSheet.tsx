
import { WallpaperInterface } from "@/constants/interface";
import { downloadWallpaper } from "@/services/downloadService";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import React, { useCallback, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";

import Toast from "react-native-toast-message";
import { useAuth } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";

import SetWallpaperModule from "@/modules/set-wallpaper/src/set-wallpaperModule";
import { downloadImage } from "@/services/deviceWallpaperService";

interface Props {
  onClose: () => void;
  wallpaper: WallpaperInterface;
}

const DownloadPicture = ({ onClose, wallpaper }: Props) => {

  const bottomSheetRef = useRef<BottomSheet>(null);
  const { getToken } = useAuth();

  const [showSetOptions, setShowSetOptions] = useState(false);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("Sheet index:", index);
  }, []);

type WallpaperTarget = "home" | "lock" | "both";

const [isSettingWallpaper, setIsSettingWallpaper] = useState(false);

const handleSetWallpaper = async (target: WallpaperTarget) => {
  try {
    if (!wallpaper?._id || !wallpaper?.imageUrl) {
      throw new Error("Wallpaper information is missing");
    }

    setIsSettingWallpaper(true);

    // Step 1: Download image to local cache
    const localUri = await downloadImage(
      wallpaper.imageUrl,
      wallpaper._id
    );

    // Step 2: Apply wallpaper using native Kotlin module
    const result = await SetWallpaperModule.setWallpaper(
      localUri,
      target
    );

    // Step 3: Show success
    Toast.show({
      type: "success",
      text1: "Wallpaper Updated!",
      text2: result,
    });

  } catch (error: any) {
    console.error("Set wallpaper error:", error);

    Toast.show({
      type: "error",
      text1: "Set Wallpaper Failed",
      text2: error.message || "Something went wrong",
    });
  } finally {
    setIsSettingWallpaper(false);
  }
};

  const handleDownload = async (wallpaperId: string) => {
    try {
      const token = await getToken();

      const data = await downloadWallpaper(wallpaperId, token);

      Toast.show({
        type: "success",
        text1: "Success",
        text2: data.message || "Wallpaper added to your library!",
      });
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Download failed",
        text2:
          error.response?.data?.message || "Something went wrong",
      });
    }
  };


  
  const { theme, isDark } = useTheme();
  const   secondary =  isDark ? "#9CA3AF" : "#6B7280";
  const   card =  isDark ? "#1F2937" : "#F3F4F6";
  const   border = isDark ? "#374151" : "#E5E7EB";

  const handleSetOption = (option: string) => {
    // Functionality will be implemented later.
    console.log("Selected:", option);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={["78%"]}
      enablePanDownToClose
      onClose={onClose}
      onChange={handleSheetChanges}
      backgroundStyle={{
        backgroundColor: theme.background,
        borderRadius: 28,
      }}
      handleIndicatorStyle={{
        backgroundColor: secondary,
        width: 40,
      }}
    >
      <BottomSheetView style={styles.contentContainer}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.heading, { color: theme.text }]}>
              Wallpaper Preview
            </Text>
            <Text style={[styles.subheading, { color: secondary }]}>
              Customize your device experience
            </Text>
          </View>

          <Pressable
            style={[styles.closeButton, { backgroundColor: card }]}
            onPress={onClose}
          >
            <Ionicons name="close" size={22} color={theme.text} />
          </Pressable>
        </View>

        {/* Wallpaper Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: wallpaper.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />

          <View style={styles.imageOverlay}>
            <Text style={styles.imageLabel}>
              {wallpaper.category}
            </Text>
          </View>
        </View>

        {/* Wallpaper Information */}
        <View style={styles.wallpaperInfo}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: theme.text }]}>
              {wallpaper.name}
            </Text>

            <Text style={[styles.description, { color: secondary }]}>
              Premium wallpaper for your device
            </Text>
          </View>

          <Ionicons
            name="image-outline"
            size={24}
            color="#8050F5"
          />
        </View>

        {/* Set As Button */}
        <Pressable
          style={styles.setButton}
          onPress={() => setShowSetOptions(!showSetOptions)}
        >
          <Ionicons name="phone-portrait-outline" size={22} color="#FFFFFF" />

          <Text style={styles.setButtonText}>Set As</Text>

          <Ionicons
            name={showSetOptions ? "chevron-up" : "chevron-down"}
            size={20}
            color="#FFFFFF"
          />
        </Pressable>

        {/* Set As Options */}
        {showSetOptions && (
          <View
            style={[
              styles.optionsContainer,
              {
                backgroundColor: card,
                borderColor: border,
              },
            ]}
          >
            <Pressable
              style={styles.option}
              onPress={() => handleSetWallpaper("home")}
            
            >
              <View style={styles.optionIcon}>
                <Ionicons
                  name="home-outline"
                  size={22}
                  color="#8050F5"
                />
              </View>

              <View style={styles.optionInfo}>
                <Text style={[styles.optionTitle, { color: theme.text }]}>
                  Home Screen
                </Text>
                <Text style={[styles.optionSubtitle, { color: secondary }]}>
                  Set as your home screen wallpaper
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={secondary}
              />
            </Pressable>

            <View style={[styles.separator, { backgroundColor: border }]} />

            <Pressable
              style={styles.option}
              onPress={() => handleSetWallpaper("lock")}
            >
              <View style={styles.optionIcon}>
                <Ionicons
                  name="lock-closed-outline"
                  size={22}
                  color="#8050F5"
                />
              </View>

              <View style={styles.optionInfo}>
                <Text style={[styles.optionTitle, { color: theme.text }]}>
                  Lock Screen
                </Text>
                <Text style={[styles.optionSubtitle, { color: secondary }]}>
                  Set as your lock screen wallpaper
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={secondary}
              />
            </Pressable>

            <View style={[styles.separator, { backgroundColor: border }]} />

            <Pressable
              style={styles.option}
              onPress={() => handleSetWallpaper("both")}
            >
              <View style={styles.optionIcon}>
                <Ionicons
                  name="phone-portrait-outline"
                  size={22}
                  color="#8050F5"
                />
              </View>

              <View style={styles.optionInfo}>
                <Text style={[styles.optionTitle, { color: theme.text }]}>
                  Both Screens
                </Text>
                <Text style={[styles.optionSubtitle, { color: secondary }]}>
                  Apply to home and lock screens
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color={secondary}
              />
            </Pressable>
          </View>
        )}

        {/* Download Button */}
        <Pressable
          style={styles.downloadButton}
          onPress={() => handleDownload(wallpaper._id)}
        >
          <Ionicons name="download-outline" size={22} color="#8050F5" />
          <Text style={styles.downloadButtonText}>
            Download to Library
          </Text>
        </Pressable>

      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  heading: {
    fontSize: 21,
    fontWeight: "800",
  },

  subheading: {
    fontSize: 12,
    marginTop: 4,
  },

  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  imageContainer: {
    width: "100%",
    height: 310,
    borderRadius: 20,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imageOverlay: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  imageLabel: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  wallpaperInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    marginBottom: 18,
  },

  name: {
    fontSize: 20,
    fontWeight: "800",
  },

  description: {
    fontSize: 12,
    marginTop: 5,
  },

  setButton: {
    backgroundColor: "#8050F5",
    height: 52,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },

  setButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
  },

  optionsContainer: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginTop: 10,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    gap: 12,
  },

  optionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "rgba(128,80,245,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },

  optionInfo: {
    flex: 1,
  },

  optionTitle: {
    fontSize: 14,
    fontWeight: "700",
  },

  optionSubtitle: {
    fontSize: 11,
    marginTop: 4,
  },

  separator: {
    height: StyleSheet.hairlineWidth,
  },

  downloadButton: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#8050F5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 12,
  },

  downloadButtonText: {
    color: "#8050F5",
    fontSize: 15,
    fontWeight: "700",
  },
});

export default DownloadPicture;
