import "@/global.css"
import React from 'react'
import { Image, View } from 'react-native'
import CustomText from "./ui/CustomText"
import IconButton from "./ui/IconButton"

const ProfileDetails = () => {
  return (
    <View className="flex justify-center items-center h-1/2 w-screen">
      <Image
        source={require('../assets/images/icon.png')}
        className="w-32 h-32 rounded-full"
      />
      <Image
        source={require('../assets/images/icon.png')}
        className="mt-4 w-36 rounded-full"
      />
      <CustomText variant="title" value="Alejandro Jimenez"/>
      <CustomText variant="subtitle" value="Estudiante xd"/>
      
      <View className="flex-row justify-center mt-4 gap-4">
        <IconButton icon="logo-instagram" pulsar={() => console.log("Instagram")} color="red"></IconButton>
        <IconButton icon="logo-whatsapp" pulsar={() => console.log("Whatsapp")} color="green"></IconButton>
        <IconButton icon="logo-facebook" pulsar={() => console.log("Facebook")} color="blue"></IconButton>
        <IconButton icon="logo-linkedin" pulsar={() => console.log("Linkedin")} color="lightblue"></IconButton>
      </View>

    </View>
  )
}

export default ProfileDetails