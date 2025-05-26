// api/services/userService.js
import httpClient from '../httpClient';
import handleApiError from '../utils/errorHandler';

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
    const response = await httpClient.post('/update-avatar/avatar', { avatarUrl });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};