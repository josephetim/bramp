import images from "@/assets/images/images";
import { Image, Text, View } from "react-native";

const Wallet = () => {
return (
    <View style={{backgroundColor: "black", alignItems: "center", paddingTop: "30%"}}>
    <Text style= {{color:"white", fontSize: 20, fontStyle: 'italic'}}>Wallet Page Coming Soon</Text>
    <Image 
    style={{width: "100%", height: "100%"}}
        source={images.comingSoon}
        resizeMode="contain"
    />
    </View>
)
}

export default Wallet