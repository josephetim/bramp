// api/services/authService.js
import handleApiError from '@/app/api/utils/errorHandler';
import { removeTokens, saveTokens } from '../authStorage';
import httpClient from '../httpClient';

export const signup = async (userData) => {
  try {
    const response = await httpClient.post('/signup/add-user', userData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const verifyOTP = async (verificationData) => {
  try {
    const response = await httpClient.post('/verify-otp/verify-otp', verificationData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};


export const usernameAvailability = async (verificationData) => {
  try {
    const response = await httpClient.post('/verify-otp/verify-otp', verificationData);
  
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const signin = async (credentials) => {
  try {
    const response = await httpClient.post('/signin/signin', credentials);
    
    if (response.data.accessToken && response.data.refreshToken) {
      await saveTokens(
        response.data.accessToken,
        response.data.refreshToken,
        response.data.userId || response.data.user?.id
      );
    }
    
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const logout = async () => {
  try {
    const tokenData = await getTokens();
    
    if (!tokenData) {
      throw new Error('No authentication data found');
    }
    
    await httpClient.post('/logout/logout', {
      userId: tokenData.userId,
      refreshToken: tokenData.refreshToken
    });
    
    await removeTokens();
    return true;
  } catch (error) {
    await removeTokens(); // Clean up anyway
    throw handleApiError(error);
  }
};