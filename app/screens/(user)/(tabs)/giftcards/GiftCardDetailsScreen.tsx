import { CloseIcon, DownArrow, GoBack } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Modal from "react-native-modal";
const { width, height } = Dimensions.get("window");



export default function CardDetailsScreen() {
  const { headerTitle = 'Adidas', headerImage = 'https://placehold.co/120x80', countryImage = images.usa, currency = "USD", currencySign, countryName} = useLocalSearchParams<{
    headerTitle?: string;
    headerImage?: string;
    countryImage: string;
    currency: string;
    currencySign: string;
    countryName: string;
  }>();
    const [minValue, setMinValue] = useState('');
    const [maxValue, setMaxValue] = useState('');
    const [isRangeModalVisible, setIsRangeModalVisible] = useState(false);
    const [cardValue, setCardValue] = useState("")
   // const [isContinueEnabled, setIsContinueEnabled] = useState(false)

    const handleOnRangeSelect = (min:string, max:string) => {
        setMinValue(min);
        setMaxValue(max);
        setIsRangeModalVisible(false)
    }
    const onContinue = () => {
        router.push({pathname: "/screens/giftcards/SelectGiftCardType", params:{
            headerTitle,
            countryImage,
            currency,
            headerImage,
            range: `${currencySign} ${minValue} - ${currencySign} ${maxValue}`,
            amount: cardValue,
            rate: `1560 NGNB = 1 ${currency}`,
            nairaValue: "₦ 1000",
            countryName
        }})
    }
    const isContinueEnabled = minValue !==""  && cardValue !== ''
  return (
    <View style={styles.container}>

      {/* Top Section */}
      <View style={styles.topSection}>
        {/* Header Nav */}
        <View style={styles.headerRow}>
          <GoBack />
          <View style={{ width: 24, height: 24 }} />
        </View>

        <CardRangeModal currencySign={currencySign} isVisible={isRangeModalVisible} handleRangeSelect={handleOnRangeSelect} onClose={() => setIsRangeModalVisible(false)}  />

        {/* Progress */}
        <View style={styles.progressRow}>
          <View style={[styles.progressSegment, { backgroundColor: '#0A5' }]} />
          <View style={[styles.progressSegment, { backgroundColor: '#0A5' }]} />
          <View style={[styles.progressSegment, { width: 80, backgroundColor: '#0A5' }]} />
          <View style={[styles.progressSegment, { backgroundColor: '#D9F4E4' }]} />
          <View style={[styles.progressSegment, { backgroundColor: '#D9F4E4' }]} />
        </View>

        {/* Image Card */}
        <View style={styles.imageCard}>
          <Image source={headerImage} style={styles.cardImage} />
          <Text style={styles.cardLabel}>{headerTitle}</Text>
        </View>

        {/* Form Inputs */}
        <View style={styles.formSection}>
          {/* Card Range */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Card Range</Text>
            <TouchableOpacity onPress={() => setIsRangeModalVisible(true)} style={styles.inputBox}>
              <Text style={[styles.inputText, minValue? {color: 'black'} : {color:'#D4D4D8'}]}>{minValue === '' ? `Select a range`:`${currencySign} ${minValue} - ${currencySign} ${maxValue}`}</Text>
             <DownArrow />
            </TouchableOpacity>
          </View>

          {/* Card Value */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Card Value</Text>
            <View style={styles.valueRow}>
              <TextInput 
                style={styles.inputText}
                placeholder='Enter amount on card'
                placeholderTextColor={"#D4D4D8"}
                keyboardType='numeric'
                onChangeText={setCardValue}
              />
              <View style={styles.currencyBox}>
                
                  <Image source={countryImage}  style={{width: 16, height: 16, marginRight: 4, borderRadius:50}}/>
                <Text style={styles.currencyText}>{currency}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Cash Value & Rate */}
        <View style={styles.cashRateSection}>
          <View style={styles.cashValueBox}>
            <Text style={styles.labelSmall}>Cash Value</Text>
            <Text style={styles.cashText}>0 NGN</Text>
          </View>
          <View style={styles.rateRow}>
            <Text style={styles.labelSmall}>Rate</Text>
            <Text style={styles.rateValue}>-</Text>
          </View>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity onPress={onContinue} style={[styles.buttonDisabled, isContinueEnabled ? {backgroundColor: "#007337"} : {backgroundColor: "#D4D4D8"}]} disabled={!isContinueEnabled}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}


interface CardRangeModalProps {
isVisible: boolean;
  onClose: () => void;
  handleRangeSelect: (min: string, max: string) => void;
  currencySign: string
}

const CardRangeModal: React.FC<CardRangeModalProps> = ({ isVisible, onClose, handleRangeSelect, currencySign }) => {


const cardRanges = [
  ["10", "50"],
  ["50", "100"],
  ["150", "500"],
  ["500", "750"],
];


const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    width: "100%",
    height: 320,
    backgroundColor: "#ffffff",
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderColor: "#1A1A1A",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#1A1A1A",
  },
  scrollContainer: {
    gap: 16,
  },
  rangeItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#D1D5DB", // Tailwind 'Stroke' equivalent
    gap: 8,
  },
  rangeGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  radio: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#1A1A1A",
  },
  rangeText: {
    fontSize: 14,
    color: "#1A1A1A",
    fontWeight: "400",
  },
});



  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      backdropOpacity={0.5}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Card Range</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        {/* Ranges */}
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {cardRanges.map(([min, max], index) => (
            <TouchableOpacity onPress={() => handleRangeSelect(min, max)} key={index} style={styles.rangeItem}>
              <View style={styles.rangeGroup}>
                {/* <View style={styles.radio} /> */}
                <Text style={styles.rangeText}>{currencySign}{min}</Text>
              </View>
              <Text style={styles.rangeText}>-</Text>
              <View style={styles.rangeGroup}>
                {/* <View style={styles.radio} /> */}
                <Text style={styles.rangeText}>{currencySign}{max}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );


  
};



const styles = StyleSheet.create({
  container: {
        backgroundColor: "#ffffff",
    width: width,
    height: '100%',
    alignSelf: 'center',
    padding: 24,
    justifyContent: 'space-between',
  },
  topSection: {
    gap: 32,
  },
  headerRow: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#0A0A0A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleInner: {
    width: 6,
    height: 10,
    backgroundColor: '#0A0A0A',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressSegment: {
    flex: 1,
    height: 2,
    borderRadius: 80,
  },
  imageCard: {
    height: 144,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 12,
    borderWidth: 0.5,
    borderColor: '#E4E4E7',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardImage: {
    width: 112,
    height: 80,
    borderRadius: 8,
    borderWidth: 0.2,
    borderColor: '#E4E4E7',
  },
  cardLabel: {
    fontSize: 16,
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
  formSection: {
    gap: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
  inputBox: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#D4D4D8',
    paddingVertical: 16,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputText: {
    color: 'black',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  arrowBox: {
    width: 10,
    height: 6,
    backgroundColor: '#52525B',
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    height: 48,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#D4D4D8',
  },
  currencyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderWidth: 0.5,
    borderColor: '#D4D4D8',
    borderRadius: 8,
    backgroundColor: '#FFF',
  },

  flagRed: {
    backgroundColor: '#B91C1C',
    width: 16,
    height: 16,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  flagWhite: {
    backgroundColor: '#FFF',
    width: 16,
    height: 14,
    position: 'absolute',
    top: 1,
    left: 0,
  },
  flagBlue: {
    backgroundColor: '#1E3A8A',
    width: 10,
    height: 10,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  flagDot: {
    backgroundColor: '#FFF',
    width: 8,
    height: 8,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  currencyText: {
    fontSize: 14,
    color: '#0A0A0A',
  },
  cashRateSection: {
    gap: 16,
  },
  cashValueBox: {
    backgroundColor: '#F4F4F5',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#E4E4E7',
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  labelSmall: {
    fontSize: 12,
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
  cashText: {
    fontSize: 24,
    fontWeight: '500',
    color: '#0A0A0A',
  },
  rateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rateValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0A0A0A',
  },
  buttonDisabled: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#D4D4D8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: 'Geist',
  },
});
