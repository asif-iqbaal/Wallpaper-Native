import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const AiStudioHeader =  () => {
    return(
        <View style={styles.container}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
                <Ionicons
                    name="arrow-back" 
                    size={30}
                    color="#FFFFFF"
                />
            </Pressable>
            <View>
                <Text style = {styles.header}>Ai Studio</Text>
            </View>
        </View>
    );

}

export default AiStudioHeader;

const styles = StyleSheet.create( {
    container : {
        flexDirection : 'row',
        width : "100%",height: "10%"  ,
        justifyContent : 'space-between'
    },
    backButton: {
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
    },
    header : {
        padding : 10,
        fontWeight : "800",
        fontSize : 24,
        color : "black"
    }
});