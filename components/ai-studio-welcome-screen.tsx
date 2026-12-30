import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const WelcomeScreen = () => {
    return(
        <View style = {styles.container}>
            <View>
            <Ionicons
                name="sparkles"
                size={30}
                color="#705dff"
              />
            </View>
            <View style={{justifyContent : "center", alignItems : "center",gap : 2}}>
                <Text style = {styles.largeMessage}>Imagine it. Create it.</Text>
                <Text style={styles.smallMessage}>Describe your dream wallpaper and let Ai bring it to life.</Text>
            </View>
        </View>
    );
}

export default WelcomeScreen;

const styles = StyleSheet.create({
    container : {
        width : "100%",
        height : "80%",
        justifyContent : "center",
        alignItems : "center",
        gap : 5
    },
    largeMessage : {
        fontSize : 40,
        fontWeight : "900",
        color : "black"
    },
    smallMessage: {
        fontSize : 15,
        fontWeight : 500,
        color : "grey",
        paddingHorizontal : 10,
        textAlign : "center",
    }
});