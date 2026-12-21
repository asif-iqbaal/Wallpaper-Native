
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useTheme } from "@/context/ThemeContext";
export default function TabLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const {theme, isDark} = useTheme();
   const borderColor = isDark ? "#353544" : "#E2E8F0";
  if (!isLoaded) {
    return null;
  }

  return (
  <Tabs
    screenOptions={{
      headerShown: false,

      tabBarActiveTintColor: "#8050F5",
      tabBarInactiveTintColor: isDark ? "#999999" : "#64748B",

      tabBarStyle: {
        backgroundColor: theme.background,
        borderTopColor: borderColor,
      },

      tabBarLabelStyle: {
        fontWeight: "600",
      },
    }}
  >
      <Tabs.Screen
        name="foryou"
        options={{
          title: "For You",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="compass" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          href: isSignedIn ? undefined : null,
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="user" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="accountLogin"
        options={{
          title: "Account",
          href: isSignedIn ? null : undefined,
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="user" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
