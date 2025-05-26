// api/authStorage.js
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'auth_tokens';

export const saveTokens = async (accessToken, refreshToken, userId) => {
  try {
    const tokenData = JSON.stringify({
      accessToken,
      refreshToken,
      userId
    });
    await SecureStore.setItemAsync(TOKEN_KEY, tokenData);
    return true;
  } catch (error) {
    console.error('Error saving tokens:', error);
    return false;
  }
};

export const getTokens = async () => {
  try {
    const tokenData = await SecureStore.getItemAsync(TOKEN_KEY);
    return tokenData ? JSON.parse(tokenData) : null;
  } catch (error) {
    console.error('Error getting tokens:', error);
    return null;
  }
};

export const removeTokens = async () => {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    return true;
  } catch (error) {
    console.error('Error removing tokens:', error);
    return false;
  }
};