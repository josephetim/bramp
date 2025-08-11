import { GoBack } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const TransferFiat: React.FC = () => {
  const params = useLocalSearchParams();
 const token = JSON.parse(params.token)

  
  return (
    <View style={styles.container}>
      {/* Top Navigation Button */}
      <View style={styles.topNav}>
        <View style={styles.backBtn}>
          <GoBack />
        </View>
        <View style={styles.placeholder} />
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <View style={styles.headingGroup}>
          <Text style={styles.title}>Transfer to a Bramp username</Text>
          <Text style={styles.subtitle}>Search and select a recipient user</Text>
        </View>

        <View style={styles.searchWrapper}>
          <TouchableOpacity onPress={() => router.push({pathname:"/components/SearchUsernameList", params: {token: JSON.stringify(token)}})} style={styles.searchBox}>
            <View style={styles.searchIcon}>
              <Image style={{width:16, height: 16}} source={images.search} />
            </View>
            <Text style={styles.searchText}>Search by username</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default TransferFiat;

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  topNav: {
    position: 'absolute',
    top: 66,
    left: 0,
    width: width - 1,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backInnerBar: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
    position: 'absolute',
    top: 2.5,
    left: 4.5,
  },
  placeholder: {
    width: 24,
    height: 24,
  },
  content: {
    position: 'absolute',
    top: 114,
    left: 0,
    width: width - 1,
    paddingHorizontal: 24,
    gap: 24,
  },
  headingGroup: {
    gap: 8,
  },
  title: {
    color: '#04080b',
    fontSize: 20,
    fontWeight: '500',
  },
  subtitle: {
    color: '#04080b',
    fontSize: 14,
  },
  searchWrapper: {
    flexDirection: 'row',
    gap: 8,
  },
  searchBox: {
    flex: 1,
    padding: 12,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#868b90',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchIcon: {
    width: 16,
    height: 16,
    position: 'relative',
  },
  searchDot: {
    width: 3,
    height: 3,
    backgroundColor: '#868b90',
    borderWidth: 1.5,
    borderColor: '#868b90',
    position: 'absolute',
    left: 11.67,
    top: 11.67,
    borderRadius: 1.5,
  },
  searchCircle: {
    width: 12,
    height: 12,
    position: 'absolute',
    left: 1.33,
    top: 1.33,
    borderWidth: 1.5,
    borderColor: '#868b90',
    borderRadius: 6,
  },
  searchText: {
    color: '#868b90',
    fontSize: 16,
  },
});
