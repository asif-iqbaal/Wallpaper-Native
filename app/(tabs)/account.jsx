
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  Alert,
  ScrollView,
  Switch,
} from "react-native";
import { useUser, useClerk } from "@clerk/expo";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";

export default function AccountScreen() {
  const [notifications, setNotifications] = useState(true);
  const { user } = useUser();
  const {signOut} = useClerk();
  const { theme, isDark, toggleTheme } = useTheme();

  // Dynamic colors for both themes
  const cardBackground = isDark ? "#1A1A29" : "#F1F5F9";
  const secondaryText = isDark ? "#AAAAAA" : "#666666";
  const borderColor = isDark ? "#353544" : "#E2E8F0";

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log Out",
          style: "destructive",
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              console.log("error : ",error);
              Alert.alert("Error","Ubable to logout");
            }
          },
        },
      ]
    );
  };

  // Reusable menu component
  const MenuItem = ({ icon, title, onPress, rightElement }) => {
    return (
      <Pressable
        style={[
          styles.Container3_align,
          { borderBottomColor: borderColor },
        ]}
        onPress={onPress}
      >
        <Ionicons name={icon} size={23} color={theme.icon} />

        <Text style={[styles.menuText, { color: theme.text }]}>
          {title}
        </Text>

        {rightElement || (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={secondaryText}
          />
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
      edges={["left", "right", "top"]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.Container}>

          {/* Profile Header */}
          <View style={styles.profileContainer}>
            <View style={styles.imageContainer}>
              <Image
                source={user?.imageUrl
                  ?{uri : user.imageUrl}
                  :require("../../assets/images/favicon.png")
                }
                style={styles.headerImage}
              />

              <View style={styles.googleBadge}>
                <Text style={styles.googleText}>G</Text>
              </View>
            </View>

            <Text style={[styles.HeaderName, { color: theme.text }]}>
              {user?.fullName || "User"}
            </Text>

            <Text style={[styles.HeaderMail, { color: secondaryText }]}>
              {user?.primaryEmailAddress?.emailAddress}
            </Text>
          </View>

          {/* Statistics */}
          <View
            style={[
              styles.Container2,
              { backgroundColor: cardBackground },
            ]}
          >
            <View style={styles.Download_Heart}>
              <Ionicons name="heart" size={32} color="#F04475" />

              <View style={styles.Content_Align}>
                <Text style={[styles.statLabel, { color: secondaryText }]}>
                  Saved Wallpapers
                </Text>

                <Text style={[styles.statNumber, { color: theme.text }]}>
                  24
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.verticalDivider,
                { backgroundColor: borderColor },
              ]}
            />

            <View style={styles.Download_Heart}>
              <Ionicons name="arrow-down" size={32} color="#299CF5" />

              <View style={styles.Content_Align}>
                <Text style={[styles.statLabel, { color: secondaryText }]}>
                  Downloads
                </Text>

                <Text style={[styles.statNumber, { color: theme.text }]}>
                  24
                </Text>
              </View>
            </View>
          </View>

          {/* Account Settings */}
          <View
            style={[
              styles.Container3,
              { backgroundColor: cardBackground },
            ]}
          >
            <MenuItem
              icon="bookmark-outline"
              title="My Favorites"
              onPress={() => console.log("Favorites")}
            />

            <MenuItem
              icon="time-outline"
              title="Download History"
              onPress={() => console.log("History")}
            />

            <MenuItem
              icon="color-palette-outline"
              title="Appearance"
              onPress={toggleTheme}
              rightElement={
                <View style={styles.modeContainer}>
                  <Text style={[styles.modeText, { color: secondaryText }]}>
                    {isDark ? "Dark" : "Light"}
                  </Text>

                  <Switch
                    value={isDark}
                    onValueChange={toggleTheme}
                    trackColor={{
                      false: "#BBBBBB",
                      true: "#8050F5",
                    }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              }
            />

            <MenuItem
              icon="notifications-outline"
              title="Notifications"
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{
                    false: "#BBBBBB",
                    true: "#8050F5",
                  }}
                  thumbColor="#FFFFFF"
                />
              }
            />
          </View>

          {/* Other Settings */}
          <View
            style={[
              styles.Container3,
              { backgroundColor: cardBackground },
            ]}
          >
            <MenuItem
              icon="help-circle-outline"
              title="Help & Support"
              onPress={() => console.log("Help")}
            />

            <MenuItem
              icon="shield-checkmark-outline"
              title="Privacy Policy"
              onPress={() => console.log("Privacy")}
            />

            <MenuItem
              icon="information-circle-outline"
              title="About App"
              onPress={() => console.log("About")}
            />
          </View>

          {/* Logout */}
          <Pressable
            style={[
              styles.logoutButton,
              {
                backgroundColor: "#f03535",
                borderColor: "#d80656",
              },
            ]}
            onPress={handleLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={24}
              color="#ffffff"
            />

            <Text style={styles.logoutText}>
              Log Out
            </Text>
          </Pressable>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  Container: {
    flex: 1,
    width: "100%",
    padding: 20,
    gap: 22,
  },

  // Profile
  profileContainer: {
    alignItems: "center",
    paddingVertical: 15,
  },

  imageContainer: {
    position: "relative",
  },

  headerImage: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#8050F5",
  },

  googleBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    height: 32,
    width: 32,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  googleText: {
    color: "#4285F4",
    fontWeight: "bold",
    fontSize: 20,
  },

  HeaderName: {
    fontSize: 27,
    fontWeight: "700",
    marginTop: 15,
  },

  HeaderMail: {
    fontSize: 16,
    marginTop: 5,
  },

  // Statistics
  Container2: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 8,
  },

  Download_Heart: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  Content_Align: {
    flexDirection: "column",
  },

  statLabel: {
    fontSize: 13,
  },

  statNumber: {
    fontSize: 27,
    fontWeight: "800",
    marginTop: 3,
  },

  verticalDivider: {
    height: 50,
    width: 1,
  },

  // Menu Cards
  Container3: {
    width: "100%",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 5,
  },

  Container3_align: {
    width: "100%",
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },

  modeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  modeText: {
    fontSize: 14,
  },

  // Logout
  logoutButton: {
    width: "100%",
    height: 55,
    borderRadius: 30,
    borderWidth: 1.5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  logoutText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "600",
  },
});
