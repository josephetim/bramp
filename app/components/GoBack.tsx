import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import images from '@/assets/images/images'
import { router } from 'expo-router'

const GoBack = () => {
  return (
    <TouchableOpacity onPress={() => router.back}>
        <View>
        <Image
            source={images.caretLeftRound}
            style={{width: 24, height: 24}}
        />
    </View>
    </TouchableOpacity>
  )
}

export default GoBack