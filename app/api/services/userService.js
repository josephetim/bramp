// api/services/userService.js
import httpClient from '../httpClient';
import handleApiError from '../utils/errorHandler';

export const getUserDetails = async () => {
  try {
    const response = await httpClient.get('/api/dashboard');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updatePin = async (pinData) => {
  try {
    const response = await httpClient.post('/securitypin/update-pin', pinData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const updateAvatar = async (avatarUrl) => {
  try {
    const response = await httpClient.post('/avatar-update/avatar', { avatarUrl });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};


export const searchUser = async (q, limit = 20) => {
  try {
    const response = await httpClient.post('/query/search', { q, limit });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};


