import DownloadPicture from "@/components/bottomSheet";
import ImageCard from "@/components/card";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { WallpaperInterface } from "@/constants/interface";
import { useWallpaper } from "@/hooks/useWallpaper";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = ["All", "Nature", "Abstract", "Minimal", "Dark"];

export default function Explore() {
  const wallpapers = useWallpaper();

  const [openSheet, setOpenSheet] = useState<WallpaperInterface | null>(null);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredWallpapers = useMemo(() => {
    return wallpapers.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      // Add category filtering here if your wallpaper
      // interface contains a category property.
      return matchesSearch;
    });
  }, [wallpapers, search]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right", "top"]}>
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
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>DISCOVER</Text>
              <Text style={styles.title}>Explore Wallpapers</Text>
              <Text style={styles.subtitle}>
                Find the perfect wallpaper for your screen.
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Ionicons name="sparkles" size={23} color="#6366F1" />
            </View>
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={21} color="#94A3B8" />

            <TextInput
              placeholder="Search wallpapers..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />

            {search.length > 0 && (
              <Pressable onPress={() => setSearch("")}>
                <Ionicons name="close-circle" size={20} color="#94A3B8" />
              </Pressable>
            )}
          </View>

          {/* Categories */}
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>Categories</Text>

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

          {/* Wallpaper Grid */}
          <View style={styles.wallpaperHeader}>
            <View>
              <Text style={styles.sectionTitle}>Popular Wallpapers</Text>
              <Text style={styles.wallpaperSubtitle}>
                Explore beautiful collections
              </Text>
            </View>

            <Text style={styles.count}>{filteredWallpapers.length} items</Text>
          </View>

          <FlatList
            data={filteredWallpapers}
            numColumns={2}
            keyExtractor={(item, index) => `${item.name}-${index}`}
            renderItem={({ item }) => (
              <ImageCard wallpaper={item} onPress={() => setOpenSheet(item)} />
            )}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.grid}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="image-outline" size={45} color="#94A3B8" />
                <Text style={styles.emptyTitle}>No wallpapers found</Text>
                <Text style={styles.emptySubtitle}>
                  Try searching for something else.
                </Text>
              </View>
            }
          />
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
    backgroundColor: "#F8FAFC",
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
    gap: 12,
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
  },
});
