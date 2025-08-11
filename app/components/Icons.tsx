import images from '@/assets/images/images'
import { router } from 'expo-router'
import React from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { useUtilityStore } from '../store/useUtiltyStore'

export const RightArrow = () => {
  return (
    <View>
      <Image style={{width: 16, height: 16}} source={images.caretRightRegular} />
    </View>
  )
}

export const DownArrow = () => {
  return (
    <View>
      <Image style={{width: 16, height: 16}} source={images.caretDown} />
    </View>
  )
}

export const CloseIcon = () => {
    return (
      <View>
        <Image style={{width: 24, height: 24}} source={images.closeIcon} />
      </View>
    )
  }
  
  export const GoBack = () => {
  
    return (
      <TouchableOpacity onPress={() => router.back()}>
          <View>
          <Image
              source={images.caretLeftRound}
              style={{width: 24, height: 24}}
          />
      </View>
      </TouchableOpacity>
    )
  }

  export const NotificationBell = () => {
  
    return (
      <TouchableOpacity >
          <View>
          <Image
              source={images.notificationIcon}
              style={{width: 24, height: 24}}
          />
      </View>
      </TouchableOpacity>
    )
  }

  export const QuestionMark = () => {
  
    return (
      <TouchableOpacity >
          <View>
          <Image
              source={images.questionMarkRound}
              style={{width: 24, height: 24}}
          />
      </View>
      </TouchableOpacity>
    )
  }

  export const ShareIcon = () => {
  
    return (
      <TouchableOpacity >
          <View>
          <Image
              source={images.share}
              style={{width: 20, height: 20}}
          />
      </View>
      </TouchableOpacity>
    )
  }
  type Props = {
    small?: boolean;
    color?: string
  };
  
  export const DollarSign: React.FC<Props> = ({ small, color }) => {
    return (
      <View>
        <Image
          source={images.dollarSign}
          style={small ? { width: 18, height: 18, tintColor: color } : { width: 32, height: 32,tintColor:color }}
        />
      </View>
    );
  };
  
  export const NegativePriceChange = () => {
  
    return (
      
          <View>
          <Image
              source={images.negativePriceChange}
              style={{width: 12, height: 12}}
          />
      </View>
     
    )
  }

  export const PositivePriceChange = () => {
  
    return (
      
          <View>
          <Image
              source={images.positivePriceChange}
              style={{width: 12, height: 12}}
          />
      </View>
     
    )
  }

export const Help = () => {
  const setVisibility = useUtilityStore((state) => state.setVisibility)
  return (
    <View>
      <TouchableOpacity onPress={() => setVisibility(true)}>
        <Image 
          source={images.questionMarkRound}
          style={{width: 24, height: 24}}
        />
      </TouchableOpacity>
    </View>
  )
}

export const NoTransaction = () => {
  return (
    <View style={{alignItems: "center", justifyContent:"center", marginTop: 50}}>  
      <Image 
        style={{width: 160,height:203, }}
        source={images.noTransactionImage}
        />

    </View>
  )
}

export const ActivityIcon = () => {
  return (
    <View >  
      <TouchableOpacity onPress={() => router.push("/components/AllTransactionActivity")}>
        <Image 
          source={images.activityIcon}
          style={{width: 24, height: 24}}
        />
      </TouchableOpacity>

    </View>
  )
}



