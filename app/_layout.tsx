import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeProvider } from "@/context/ThemeContext";
import { UserProvider } from "@/context/UserContext";

export default function RootLayout() {
  return (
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
      </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
    </UserProvider>
  );
}
