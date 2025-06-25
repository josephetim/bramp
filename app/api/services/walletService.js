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

export const getDepositAddress = async (tokenInfo) => {
  try {
    const response = await httpClient.post(`/deposit/address`, tokenInfo);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const fetchSwapQuote = async (fromCurrency, toCurrency, amount, swapTypes, twoFactorCode) => {
  try {
    const response = await httpClient.post(`/balance/balance`, {fromCurrency, toCurrency, amount, swapTypes, twoFactorCode });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const executeCryptoSwap = async ( fromCurrency, toCurrency, amount, swapTypes, twoFactorCode
) => {
  try {
    const response = await httpClient.post(`/swap/crypto`, {fromCurrency, toCurrency, amount, swapTypes, twoFactorCode });
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};



