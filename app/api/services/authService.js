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

export const addPasswordPin = async (userData) => {
  try {
    const response = await httpClient.post('/passwordpin/password-pin', userData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const addTransactionPin = async (userData) => {
  try {
    const response = await httpClient.post('/add-pin/add-pin', userData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const verifyOTP = async (verificationData) => {
  try {
    const response = await httpClient.post('/verify-otp/verify-otp', verificationData);
    // console.log(response)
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


export const usernameAvailability = async (username) => {
  try {
    const response = await httpClient.post('/usernamecheck/check-username', username);
    //console.log(response)
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};



export const setProfileUsername = async (username) => {
  try {
    const response = await httpClient.post('username/update-username', username);
    console.log(response)
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};



export const set2FA = async () => {
  
  try {
    const response = await httpClient.get('2FA/setup-2fa');
    console.log(response)
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const verify2FA = async (tokenData) => {
  
  try {
    const response = await httpClient.post('2FA/verify-2fa', tokenData);
    console.log(response)
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const signin = async (credentials) => {
  try {
    const response = await httpClient.post('/signin/signin-pin', credentials);
    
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

export const resendOTP = async (phoneNumber) => {
  
  try {
    const response = await httpClient.post('/resend-otp/resend-otp', { phoneNumber });
    console.log(response)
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