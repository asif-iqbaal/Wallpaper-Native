import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeProvider } from "@/context/ThemeContext";
import { UserProvider } from "@/context/UserContext";
import  Toast  from "react-native-toast-message";

export default function RootLayout() {
  const publishableKey =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("Missing Clerk Publishable Key");
};

  return (
    <ClerkProvider
    publishableKey={publishableKey}
    tokenCache={tokenCache}
    >
    <UserProvider>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="(tabs)"
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="(notbottombar)"
          options={{
            headerShown: true,
            title: "Account",
            headerBackTitle: "Back",
          }}
        />
        <Stack.Screen name="ai-studio"
        options={{
          headerShown : true,
        }}
        />
      </Stack>
      <Toast />
      </ThemeProvider>
    </GestureHandlerRootView>
    </UserProvider>
    </ClerkProvider>
  );
}
