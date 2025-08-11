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


export const searchUser = async (data) => {
  try {
    const response = await httpClient.post('/query/search', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const purchaseAirtime = async (data) => {
  try {
    const response = await httpClient.post('/airtime/purchase', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getDataPlans = async (data) => {
  try {
    const response = await httpClient.post('/plans/plans', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const buyData = async (data) => {
  try {
    const response = await httpClient.post('/data/purchase', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const fundBettingAccount = async (data) => {
  try {
    const response = await httpClient.post('/betting/fund', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const purchaseElectricity = async (data) => {
  try {
    const response = await httpClient.post('/electricity/purchase', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getCableTvPlans = async (serviceId) => {
  try {
    const response = await httpClient.post('/packages/packages', serviceId);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const purchaseCableSubscription = async (data) => {
  try {
    const response = await httpClient.post('/cabletv/purchase', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const verifyCustomerDetails = async (data) => {
  try {
    const response = await httpClient.post('verifybill/customer', data);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};





