import React from 'react'
import { View } from 'react-native'
import CustomText from './ui/CustomText'
import IconButton from './ui/IconButton'

const MoreDetails = () => {
  return (
    <View className='h-1/2 w-screen bg-blue-950 rounded-t-3xl p-6 flex flex-col justify-start gap-4'>
      <CustomText value="Habilidades de:" variant="subtitle"></CustomText>
      <View className="flex-row justify-center items-center gap-4">
        <IconButton icon="bar-chart-outline" pulsar={() => console.log("Instagram")} color="black"></IconButton>
        <IconButton icon="battery-charging-outline" pulsar={() => console.log("Whatsapp")} color="green"></IconButton>
        <IconButton icon="pizza" pulsar={() => console.log("Facebook")} color="orange"></IconButton>
        <IconButton icon="heart" pulsar={() => console.log("Linkedin")} color="red"></IconButton>
      </View>
    </View>
  )
}

export default MoreDetails