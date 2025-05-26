// api/services/walletService.js
import httpClient from '../httpClient';
import handleApiError from '../utils/errorHandler';

export const getBalance = async (balanceType) => {
  try {
    const response = await httpClient.get(`/balance/balance?type=${balanceType}`);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getWalletAddress = async (token) => {
  try {
    const response = await httpClient.get(`/wallets/${token}`);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};