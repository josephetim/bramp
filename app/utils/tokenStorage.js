import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeTokens = async (accessToken, refreshToken) => {
  try {
    await AsyncStorage.setItem('accessToken', accessToken);
    await AsyncStorage.setItem('refreshToken', refreshToken);
  } catch (error) {
    console.error('Error storing tokens', error);
  }
};

export const getRefreshToken = async () => {
  try {
    return await AsyncStorage.getItem('refreshToken');
  } catch (error) {
    console.error('Error getting refresh token', error);
    return null;
  }
};

export const removeTokens = async () => {
  await AsyncStorage.multiRemove(['accessToken', 'refreshToken']);
};
