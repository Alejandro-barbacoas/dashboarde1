
import React from 'react';
import { Text } from 'react-native';

interface CustomTextProperties{
    text:string;
    variant?: "normal" | "subtitle" | "title";
}

const CustomText = ({text, variant="normal"}:CustomTextProperties) => {
  return (
      <Text className={selectVariant(variant)}>
        {text}
    </Text>
  )
}

export default CustomText

function selectVariant(variant:string):string{
  switch (variant) {
    case "normal":
      return "font-bold text-black"
    case "subtitle":
      return "text-xl font-bold text-gray-500"
    case "title":
      return "text-2xl font-bold text-black"
    default:
      return "text-base font-normal text-gray-700"    
  }
}
