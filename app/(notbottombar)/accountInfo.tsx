import DownloadPicture from "@/components/bottomSheet";
import { useState } from "react";
import { Text, Button, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AccountInfo(){
    const [picture,setPicture] = useState(false);
    return <SafeAreaView style={{flex : 1}}>
        <View style={{flex : 1, backgroundColor: "blue"}}>
        <Text>HI this this accouint info</Text>
        <Button title="Open" onPress={() => {
            setPicture(true);
        }}></Button>
    {picture && <DownloadPicture onClose={() => {setPicture(false)}} />}
    </View>
    </SafeAreaView>
}