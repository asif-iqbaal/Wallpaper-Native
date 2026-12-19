import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Text,
  View,
} from "react-native";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export default function HostedAuthCallback() {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const [synced, setSynced] = useState(false);
  const [error, setError] = useState("");

  // Prevent duplicate API requests
  const syncStarted = useRef(false);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    if (syncStarted.current) return;

    syncStarted.current = true;

    const syncUser = async () => {
      try {
        if (!API_URL) {
          throw new Error("API URL is missing");
        }

        console.log("Clerk authentication successful");

        const token = await getToken();

        if (!token) {
          throw new Error("Clerk session token not found");
        }

        const response = await fetch(`${API_URL}/api/auth/sync`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "User sync failed");
        }

        console.log("MongoDB user:", data.user);

        setSynced(true);
      } catch (err) {
        console.error("User sync failed:", err);

        setError(
          "Unable to save your account. Please try again."
        );

        syncStarted.current = false;
      }
    };

    syncUser();
  }, [isLoaded, isSignedIn, getToken]);

  // Wait for Clerk to initialize
  if (!isLoaded) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.text}>Initializing authentication...</Text>
      </View>
    );
  }

  // Don't redirect immediately when Clerk hasn't updated its session state
  if (!isSignedIn) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.text}>Verifying your session...</Text>
      </View>
    );
  }

  // Show synchronization errors
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  // Wait for MongoDB synchronization
  if (!synced) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.text}>Saving your account...</Text>
      </View>
    );
  }

  // Navigate after successful synchronization
  return <Redirect href="/(tabs)/account" />;
}

const styles = {
  container: {
    flex: 1,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },
  text: {
    marginTop: 12,
    fontSize: 15,
    color: "#64748B",
  },
  error: {
    fontSize: 16,
    color: "#DC2626",
    textAlign: "center" as const,
  },
};
