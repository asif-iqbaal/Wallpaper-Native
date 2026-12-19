
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@clerk/expo";

import ImageCard from "@/components/card";
import { getLibrary } from "@/services/libraryService";
import { WallpaperInterface } from "@/constants/interface";

const Tab = createMaterialTopTabNavigator();

// Reusable wallpaper list
function WallpaperList({
  wallpapers,
}: {
  wallpapers: WallpaperInterface[];
}) {
  return (
    <FlatList
      data={wallpapers}
      numColumns={2}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <ImageCard wallpaper={item} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          No wallpapers found.
        </Text>
      }
    />
  );
}

export default function ForYou() {
  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "left", "right"]}
    >
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: "700",
            textTransform: "none",
          },
          tabBarActiveTintColor: "#8050F5",
          tabBarInactiveTintColor: "#888899",
          tabBarIndicatorStyle: {
            backgroundColor: "#8050F5",
            height: 3,
            borderRadius: 10,
          },
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: "#EEEEEE",
          },
          tabBarPressColor: "#EDE5FF",
          tabBarItemStyle: {
            paddingVertical: 5,
          },
        }}
      >
        <Tab.Screen name="Suggested" component={Suggested} />
        <Tab.Screen name="Liked" component={Liked} />
        <Tab.Screen name="Library" component={Library} />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

// Suggested Screen
function Suggested() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/favicon.png")}
          style={styles.headerImage}
        />

        <View>
          <Text style={styles.headerTitle}>
            Claim Suggested Wallpapers
          </Text>
          <Text style={styles.headerSubtitle}>
            Explore wallpapers picked for you.
          </Text>
        </View>
      </View>

      <WallpaperList wallpapers={[]} />
    </View>
  );
}

// Liked Screen
function Liked() {
  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Your Favorites</Text>
        <Text style={styles.pageSubtitle}>
          Your liked wallpapers will appear here.
        </Text>
      </View>

      <WallpaperList wallpapers={[]} />
    </View>
  );
}

// Library Screen

function Library() {
  const { getToken } = useAuth();

  const [wallpaper, setWallpaper] = useState<WallpaperInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUserLibrary = async () => {
      try {
        setLoading(true);
        setError("");

        const token = await getToken();

        if (!token) {
          throw new Error("Authentication token not found");
        }

        const data = await getLibrary(token);

        // Extract actual wallpaper objects from library records
        const wallpapers = data.library
          .map((item: any) => item.wallpaper)
          .filter(Boolean);

        setWallpaper(wallpapers);

      } catch (error: any) {
        console.log("Library error:", error);

        setError(
          error.response?.data?.message || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    getUserLibrary();
  }, [getToken]);

  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Your Library</Text>

        <Text style={styles.pageSubtitle}>
          Your wallpaper collection.
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#8050F5"
        />
      ) : error ? (
        <Text style={styles.emptyText}>{error}</Text>
      ) : (
        <WallpaperList wallpapers={wallpaper} />
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  headerImage: {
    width: 55,
    height: 55,
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111111",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 4,
  },
  pageHeader: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111111",
  },
  pageSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 5,
  },
  listContent: {
    paddingHorizontal: 0,
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: "center",
    color: "#888899",
    marginTop: 30,
  },
});
