import FontAwesome from "@expo/vector-icons/FontAwesome";
import {useHostedAuth} from '@clerk/expo/hosted-auth'
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Account() {
const { startHostedAuth} = useHostedAuth();

const handleSignIn = async ()=> {
    try {
      await startHostedAuth({mode : 'sign-in'});

    } catch (error) {
      console.log("Failed Sign in : ",error);
       Alert.alert(
        "Login failed",
        "Please try signing in again."
      );
    }
}

  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar barStyle="dark-content" /> */}

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <FontAwesome name="user-circle" size={65} color="#6366F1" />
          </View>

          <Text style={styles.title}>Save & Sync Your Favorites</Text>

          <Text style={styles.subtitle}>
            Sign in to keep your favorite places saved and access them anytime,
            anywhere.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.googleButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleSignIn}
          >
            <FontAwesome name="google" size={22} color="#DB4437" />

            <Text style={styles.buttonText}>Continue with Google</Text>
          </Pressable>

          <Text style={styles.footerText}>
            Your favorites, always with you ❤️
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  header: {
    alignItems: "center",
    marginBottom: 55,
  },

  avatarContainer: {
    width: 115,
    height: 115,
    borderRadius: 60,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E293B",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 23,
    paddingHorizontal: 10,
  },

  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },

  googleButton: {
    width: "100%",
    height: 58,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#334155",
  },

  footerText: {
    marginTop: 25,
    fontSize: 13,
    color: "#94A3B8",
  },
});
