import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const giftCards = [
  // { name: 'Adidas', image: images.adidas },
   { name: 'Amazon', image: images.amazon },
  // { name: 'American Express', image: images.americanExpress },
  // { name: 'Apple Store', image: images.appleAppStore },
  // { name: 'Best Buy', image: images.bestbuy },
  { name: 'Ebay', image: images.ebay },
  { name: 'Foot Locker', image: images.footlocker },
  // { name: 'GameStop', image: images.gamestop },
  { name: 'Google', image: images.googleplay },
  { name: 'Itunes', image: images.itunes },
  { name: "Macy's", image: images.macys },
  // { name: 'Netflix', image: images.netflix },
  { name: 'Nike', image: images.nike },
  { name: 'Nordstrom', image: images.nordstrom },
 // { name: 'OffGamers', image: images.offgamers },
  { name: 'OneVanilla', image: images.vanilla },
 // { name: 'PlayStation', image: images.playstation },
  { name: 'Razer', image: images.razer },
  { name: 'Sephora', image: images.sephora },
  { name: 'Steam', image: images.steam },
 // { name: 'Target', image: images.target },
  { name: 'Visa', image: images.homedepot },
 // { name: 'Walmart', image: images.walmart },
  { name: 'Xbox', image: images.xbox },

];

const GiftCardGrid = () => {
  const handleGiftCardPress = (item: {name: string, image: string}) => {
    router.push({pathname: "/screens/giftcards/GiftCardCountrySelect", params: {headerTitle: item.name, headerImage: item.image} })
  }
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Trade Giftcards</Text>
        <View style={styles.historyContainer}>
          <View >
            <Image style={{width: 20, height: 20}} source={images.activityIcon} />
          </View>
          <Text style={styles.historyText}>History</Text>
        </View>
      </View>
     
      {/* Search Box */}
      <View style={[styles.searchBox]}>
        <Image style={{width: 16, height: 16}} source={images.search} />
        <TextInput
          placeholder="Search for giftcards"
          placeholderTextColor="#B0B0B0"
          style={styles.searchInput}
        />
      </View>
      
      {/* Grid */}
      <FlatList
        data={giftCards}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleGiftCardPress(item)} style={styles.card}>
            <Image source={item.image } style={styles.cardImage} />
            <Text style={styles.cardText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginTop: 36,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  historyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  historyIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderColor: '#000',
    borderWidth: 1,
  },
  historyText: {
    fontSize: 14,
    color: '#000',
  },
  searchBox: {
    backgroundColor: '#fff',
    borderColor: '#D3D3D3',
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    gap: 8,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center'
  },
  searchInput: {
    fontSize: 14,
    color: '#000',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    width: (width - 48) / 2,
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 12,
    borderColor: '#E0E0E0',
    borderWidth: 0.5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  cardImage: {
    width: 120,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#000',
  },
});

export default GiftCardGrid;
