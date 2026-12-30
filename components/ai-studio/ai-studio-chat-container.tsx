
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Message } from "@/constants/interface";

interface ChatContainerProps {
  messages: Message[];
}

const ChatContainer = ({ messages }: ChatContainerProps) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          item.role === "user" ? (
            // User message
            <View style={styles.userWrapper}>
              <View style={styles.userBubble}>
                <Text style={styles.userText}>
                  {item.content}
                </Text>
              </View>
            </View>
          ) : (
            // AI message
            <View style={styles.aiWrapper}>
              <View style={styles.aiBubble}>
                <Text style={styles.aiText}>
                  {item.content}
                </Text>

                {item.status === "pending" && (
                  <Text style={styles.statusText}>
                    Creating your wallpaper...
                  </Text>
                )}

                {item.imageUrl && item.status === "completed" && (
                <Image
                    source={{ uri: item.imageUrl }}
                    style={styles.wallpaper}
                    resizeMode="cover"
                    onLoad={() => console.log("Image loaded successfully")}
                    onError={(error) => console.log("Image loading failed:", error.nativeEvent)}
                />
                )}

                {item.status === "failed" && (
                  <Text style={styles.errorText}>
                    Something went wrong. Please try again.
                  </Text>
                )}
              </View>
            </View>
          )
        )}
      />
    </View>
  );
};

export default ChatContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },

  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 18,
  },

  userWrapper: {
    width: "100%",
    alignItems: "flex-end",
  },

  userBubble: {
    maxWidth: "85%",
    backgroundColor: "#705DFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomRightRadius: 5,
  },

  userText: {
    color: "#FFFFFF",
    fontSize: 15,
    lineHeight: 22,
  },

  aiWrapper: {
    width: "100%",
    alignItems: "flex-start",
  },

    aiBubble: {
        width: "95%",
        backgroundColor: "#F1F0F7",
        padding: 14,
        borderRadius: 20,
        borderBottomLeftRadius: 5,
        gap: 12,
    },

  aiText: {
    color: "#222222",
    fontSize: 15,
    lineHeight: 22,
  },

  statusText: {
    color: "#705DFF",
    fontSize: 13,
  },

  errorText: {
    color: "#DC2626",
    fontSize: 13,
  },

  wallpaper: {
    width: "100%",
    height: 240,
    borderRadius: 14,
  },
});
