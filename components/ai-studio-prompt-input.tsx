import { Pressable, StyleSheet, TextInput, View} from "react-native";
import { Ionicons } from "@expo/vector-icons";


interface PromptInputProps {
    prompt: string;
    setPrompt: (value: string) => void;
    onSend : () => void;
}

const PromptInput = ({prompt, setPrompt, onSend} : PromptInputProps) => {
    return(
        
        <View style={styles.container
        }>
            <TextInput 
            style={styles.input}
                multiline = {true}
                scrollEnabled = {false}
                placeholder="create a anime wallpaper, 4k wallpaper"
                value={prompt}
                onChangeText={setPrompt}
                
            />
            <Pressable style={styles.sendButton} onPress={onSend}>
                <Ionicons 
                    name="send"
                    size={25}
                    color="#FFFFFF"
                    style={{ transform: [{ rotate: "-45deg" }] }}
                />
            </Pressable>
        </View>
    );
}

export default PromptInput;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        padding: 5,
        height : "10%",
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    input: {
    flex: 1,
    color: "black",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#705dff",
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 48,
    },
    sendButton: {
    justifyContent: "center",
    alignItems: "center",
    width: 45,
    height: 45,
    backgroundColor : "#705dff",
    borderRadius : 100
}

})