import { KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AiStudioHeader from "@/components/ai-studio-header";
import WelcomeScreen from "@/components/ai-studio-welcome-screen";
import PromptInput from "@/components/ai-studio-prompt-input";
import ChatContainer from "@/components/ai-studio/ai-studio-chat-container";
import { useState } from "react";
import { Message } from "@/constants/interface";
import { CreateWallpaper } from "@/services/ai-studio";

const AiStudio = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [prompt, setPrompt] = useState<string>("");

   
const onSend = async () => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) return;

    const userMessageId = `${Date.now()}-user`;
    const assistantMessageId = `${Date.now()}-assistant`;

    const userMessage: Message = {
        id: userMessageId,
        role: "user",
        content: trimmedPrompt,
        imageUrl: null,
        status: "completed"
    };

    const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "Creating your wallpaper...",
        imageUrl: null,
        status: "pending"
    };

    setMessages(prev => [
        ...prev,
        userMessage,
        assistantMessage
    ]);

    setPrompt("");

    try {
        const res = await CreateWallpaper(trimmedPrompt);

        if (!res.success) {
            throw new Error("Wallpaper generation failed");
        }

        setMessages(prev =>
            prev.map(message =>
                message.id === assistantMessageId
                    ? {
                        ...message,
                        content: "Your wallpaper is ready!",
                        imageUrl: res.imageUrl,
                        status: "completed"
                    }
                    : message
            )
        );

    } catch (error) {
        console.log("Generation error:", error);

        setMessages(prev =>
            prev.map(message =>
                message.id === assistantMessageId
                    ? {
                        ...message,
                        content: "Failed to generate wallpaper. Please try again.",
                        status: "failed"
                    }
                    : message
            )
        );

        } 
    };


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <AiStudioHeader />
                {messages.length === 0 ? 
                <WelcomeScreen />
                :
                <ChatContainer messages={messages}/>
                }
                <PromptInput 
                prompt={prompt}
                setPrompt={setPrompt}
                onSend={onSend}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default AiStudio;