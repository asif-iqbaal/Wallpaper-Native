
import DownloadPicture from "@/components/bottomSheet";
import ImageCard from "@/components/card";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { WallpaperInterface } from "@/constants/interface";
import { getAllWallpaper } from "@/services/wallpaperService";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState, useEffect } from "react";

import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { router } from "expo-router";

const categories = ["All", "Nature", "Abstract", "Minimal", "Dark"];

export default function Explore() {
  const [wallpapers, setWallpapers] = useState<WallpaperInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();
  const [openSheet, setOpenSheet] =
    useState<WallpaperInterface | null>(null);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Fetch wallpapers from backend
  const fetchWallpapers = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getAllWallpaper();
    
      setWallpapers(data.wallpaper || []);
    } catch (error: any) {
      console.log("Error fetching wallpapers:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load wallpapers. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallpapers();
  }, []);

  // Search and category filtering
  const filteredWallpapers = useMemo(() => {
    return wallpapers.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        item.category.toLowerCase() === activeCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [wallpapers, search, activeCategory]);

  return (
    <SafeAreaView
      style={[styles.safeArea, {backgroundColor : theme.background}]}
      edges={["left", "right", "top"]}
    >
      <ParallaxScrollView
        
        headerBackgroundColor={{
          dark: "#0F172A",
          light: "#F8FAFC",
        }}
        headerImage={
          <Image
            style={styles.headerImage}
            source={{
              uri: "https://images.unsplash.com/photo-1542810444-515316abdc7a?w=900&auto=format&fit=crop&q=80",
            }}
          />
        }
      >
        <View style={[styles.container, {backgroundColor : theme.background}]}>
          {/* Header */}
          <View style={[styles.header, {backgroundColor : theme.background }]}>
            <View>
              <Text style={[styles.greeting, { color: theme.text }]}>DISCOVER</Text>

              <Text style={[styles.title, { color: theme.text }]}>
                Explore Wallpapers
              </Text>

              <Text style={[styles.subtitle,{ color: theme.text }]}>
                Find the perfect wallpaper for your screen.
              </Text>
            </View>

            <Pressable style={styles.headerIcon}
             onPress={() => router.push("/ai-studio")}
            >

              <Ionicons
                name="sparkles"
                size={23}
                color="#705dff"
              />
            </Pressable>
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={21}
              color="#94A3B8"
            />

            <TextInput
              placeholder="Search wallpapers..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />

            {search.length > 0 && (
              <Pressable onPress={() => setSearch("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color="#94A3B8"
                />
              </Pressable>
            )}
          </View>

          {/* Categories */}
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>
              Categories
            </Text>

            <FlatList
              data={categories}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => {
                const selected = activeCategory === item;

                return (
                  <Pressable
                    onPress={() => setActiveCategory(item)}
                    style={[
                      styles.categoryButton,
                      selected && styles.activeCategory,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.activeCategoryText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>

          {/* Wallpaper Header */}
          <View style={styles.wallpaperHeader}>
            <View>
              <Text style={[styles.sectionTitle,{color : theme.text }]}>
                Popular Wallpapers
              </Text>

              <Text style={styles.wallpaperSubtitle}>
                Explore beautiful collections
              </Text>
            </View>

            <Text style={styles.count}>
              {filteredWallpapers.length} items
            </Text>
          </View>

          {/* Loading State */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color="#6366F1"
              />

              <Text style={[styles.loadingText, { color: theme.text }]}>
                Loading wallpapers...
              </Text>
            </View>
          ) : error ? (
            /* Error State */
            <View style={styles.emptyContainer}>
              <Ionicons
                name="cloud-offline-outline"
                size={45}
                color="#94A3B8"
              />

              <Text style={styles.emptyTitle}>
                Something went wrong
              </Text>

              <Text style={styles.emptySubtitle}>
                {error}
              </Text>

              <Pressable
                style={styles.retryButton}
                onPress={fetchWallpapers}
              >
                <Text style={styles.retryText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          ) : (
            /* Wallpaper Grid */
            <FlatList
              data={filteredWallpapers}
              numColumns={2}
              style={{width:"100%"}}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => (
                <ImageCard
                  wallpaper={item}
                  onPress={() => setOpenSheet(item)}
                />
              )}
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapper}
              contentContainerStyle={styles.grid}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Ionicons
                    name="image-outline"
                    size={45}
                    color="#94A3B8"
                  />

                  <Text style={styles.emptyTitle}>
                    No wallpapers found
                  </Text>

                  <Text style={styles.emptySubtitle}>
                    Try searching for something else.
                  </Text>
                </View>
              }
            />
          )}
        </View>
      </ParallaxScrollView>

      {/* Download Bottom Sheet */}
      {openSheet && (
        <DownloadPicture
          wallpaper={openSheet}
          onClose={() => setOpenSheet(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  headerImage: {
    width: "100%",
    height: "100%",
  },

  container: {
    paddingHorizontal: 0,
    paddingTop: 22,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  greeting: {
    fontSize: 11,
    fontWeight: "800",
    color: "#6366F1",
    letterSpacing: 2,
    marginBottom: 7,
  },

  title: {
    fontSize: 25,
    fontWeight: "800",
    color: "#1E293B",
  },

  subtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 7,
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    height: 54,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 27,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#1E293B",
  },

  categorySection: {
    marginBottom: 27,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#1E293B",
  },

  categoryList: {
    gap: 10,
    paddingTop: 14,
  },

  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  activeCategory: {
    backgroundColor: "#6366F1",
    borderColor: "#6366F1",
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },

  activeCategoryText: {
    color: "#FFFFFF",
  },

  wallpaperHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  wallpaperSubtitle: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 5,
  },

  count: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6366F1",
  },

  grid: {
    paddingBottom: 15,
  },

  columnWrapper: {
    justifyContent: "space-between",
    gap: 5,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 55,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#334155",
    marginTop: 12,
  },

  emptySubtitle: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 5,
    textAlign: "center",
  },

  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 70,
  },

  loadingText: {
    marginTop: 14,
    fontSize: 14,
    color: "#64748B",
    fontWeight: "600",
  },

  retryButton: {
    backgroundColor: "#6366F1",
    paddingHorizontal: 24,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 16,
  },

  retryText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
});
