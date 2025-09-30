import "@/global.css"
import React from 'react'
import { Image, View } from 'react-native'
import CustomText from "./ui/CustomText"
import IconButton from "./ui/IconButton"

const ProfileDetails = () => {
  return (
    <View className="flex justify-center items-center h-1/2 w-screen">
      <Image
        source={require('../assets/images/fa.jpg')}
        className="max-h-36 max-w-36 rounded-full"
      />
      <CustomText variant="title" value="Fernando Alonso"/>
      <CustomText variant="subtitle" value="Piloto de F1"/>
      
      <View className="flex-row justify-center mt-4 gap-4">
        <IconButton icon="logo-steam" pulsar={() => console.log("Instagram")} color="darkblue"></IconButton>
        <IconButton icon="logo-whatsapp" pulsar={() => console.log("Whatsapp")} color="green"></IconButton>
        <IconButton icon="logo-tiktok" pulsar={() => console.log("Facebook")} color="black"></IconButton>
        <IconButton icon="logo-google" pulsar={() => console.log("Linkedin")} color="darkorange"></IconButton>
      </View>

    </View>
  )
}

export default ProfileDetails