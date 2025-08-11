import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import debounce from 'lodash/debounce';
import React, { useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { searchUser } from '../api/services/userService';
import TransferCard from './TransferCard';

const users = [
  { name: 'Abdulaziz Rakeem', username: '@adeby78', image: images.avatar },
  { name: 'Adnez Brampton', username: '@adddnez', image: images.avatarF },
  { name: 'Hanna Admid', username: '@hunad', image: images.avatar },
];



const UserListScreen: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState({})
  const params = useLocalSearchParams()

  const [filteredUsers, setFilteredUsers] = useState(users);
  const [isCryptoTransferCardVisible, setIsCryptoTransferCardVisible] = useState(false);

  const handleCloseTransferCardModal = () => setIsCryptoTransferCardVisible(false);
  const handleOpenTransferCardModal = (username:string, brampUsername:string, userImage: any) => {
    setSelectedUser({username: username, brampUsername: brampUsername, userImage: userImage})
    setIsCryptoTransferCardVisible(true)
  }

  const handleSearch = async (text: string) => {
    setSearch(text);
    const dataToSend = {
      q: text.trim(), 
      limit: 20
    }
  
    if (text.trim().length < 2) {
      setFilteredUsers([]); // Clear if not enough characters
      return;
    }
  
    try {
      console.log("Calling searchUser with:", text);
      const result = await searchUser(dataToSend);
      console.log("Result:", result);
       const mappedResult = result.map(user => ({
         name: `${user.firstname} ${user.lastname}`,
         username: `@${user.username}`,
         image: { uri: user.avatarUrl || images.avatar }, // fallback if missing
       }));
      // const mappedResult = users.map (user => ({
      //   name: `${user.name}`,
      //   username: `${user.username}`,
      //   image: user.image
      // }) )
      setFilteredUsers(mappedResult);
    } catch (error) {
      console.error('Search failed:', error);
      setFilteredUsers([]);
    }
  };

  const clearSearch = () => {
    setSearch('');
    setFilteredUsers(users);
  };
  const debouncedSearch = useRef(
    debounce((text: string) => {
      handleSearch(text);
    }, 300)
  ).current;  

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.contentWrapper}>
        {/* <CryptoUsenameTransferCard handleCloseModal={handleCloseTransferCardModal} isModalVisible={isCryptoTransferCardVisible}  /> */}
        <TransferCard user={selectedUser} asset={params.token} symbol='BTC' onClose={handleCloseTransferCardModal} isVisible={isCryptoTransferCardVisible}/>
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <View style={styles.searchLeft}>
              <Image style={{ width: 16, height: 16 }} source={images.search} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search user"
                value={search}
                onChangeText={(text) => {
                  setSearch(text);
                  debouncedSearch(text);
                }}
                placeholderTextColor="#999"
              />
            </View>
            {search.length > 0 && (
              <TouchableOpacity style={styles.circleWrapper} onPress={clearSearch}>
                <View style={styles.circle}>
                  <Image style={{ width: 10, height: 10 }} source={images.closeOutline} />
                </View>
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>

        {search.trim() === '' ? (
          <View style={{ marginTop: hp('5%'), alignItems: 'center' }}>
            <Image source={images.noSearchResult} style={{ width: wp('60%'), height: hp('30%') }} resizeMode="contain" />
          </View>
        ) : (
          <View style={styles.userList}>
            {filteredUsers.map((user, index) => (
              <TouchableOpacity onPress={() => handleOpenTransferCardModal(user.name, user.username, user.image)} key={index} style={styles.userRow}>
                
                <Image source={typeof user.image === 'string' ? { uri: user.image } : user.image} style={styles.avatar} />

                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userHandle}>{user.username}</Text>
                </View>
              </TouchableOpacity>
            ))}
            {filteredUsers.length === 0 && (
              <Text style={{ textAlign: 'center', marginTop: hp('5%'), color: '#999' }}>
                No matching results
              </Text>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentWrapper: {
    paddingHorizontal: wp('5%'),
    paddingTop: hp('8%'),
    gap: hp('2.5%'),
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp('4%'),
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    height: 43,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 0.5,
    borderColor: '#868b90',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  searchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  searchInput: {
    flex: 1,
    color: '#04080b',

    fontSize: 16,
    fontFamily: 'Geist',
  },
  circleWrapper: {
    width: 20,
    height: 20,
    borderRadius: 500,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 20,
    height: 20,
    backgroundColor: '#868b90',
    borderRadius: 800,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: '#04080b',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  userList: {
    gap: hp('2.5%'),
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 400,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  userInfo: {
    flexDirection: 'column',
    gap: 2,
  },
  userName: {
    color: '#04080b',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  userHandle: {
    color: '#04080b',
    fontSize: 14,
    fontFamily: 'Geist',
    fontWeight: '300',
  },
});

export default UserListScreen;
