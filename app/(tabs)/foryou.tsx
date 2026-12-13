
import React from "react";
import {
  FlatList,
  Image,
  Text,
  View,
  StyleSheet,
} from "react-native";

import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaView } from "react-native-safe-area-context";

import ImageCard from "@/components/card";
import { useWallpaper } from "@/hooks/useWallpaper";

const Tab = createMaterialTopTabNavigator();

export default function ForYou() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top","left","right"]}>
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

// Reusable wallpaper list
function WallpaperList() {
  const wallpapers = useWallpaper();

  return (
    <FlatList
      data={wallpapers}
      numColumns={2}
      keyExtractor={(item, index) => `${item.name}-${index}`}
      renderItem={({ item }) => (
        <ImageCard wallpaper={item} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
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

      <WallpaperList />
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

      <WallpaperList />
    </View>
  );
}

// Library Screen
function Library() {
  return (
    <View style={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Your Library</Text>
        <Text style={styles.pageSubtitle}>
          Your wallpaper collection.
        </Text>
      </View>

      <WallpaperList />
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
    paddingBottom: 0,
  },
});
