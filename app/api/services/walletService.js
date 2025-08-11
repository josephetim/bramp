// api/services/walletService.js
import httpClient from '../httpClient';
import handleApiError from '../utils/errorHandler';

export const getBalance = async (balanceType) => {
  try {
    const response = await httpClient.post(`/balance/balance`, balanceType);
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

export const fetchSwapQuote = async (swapDetails) => {
  try {
    const response = await httpClient.post(`/swap/quote`, swapDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const executeCryptoSwap = async (swapDetails) => {
  try {
    const response = await httpClient.post(`/swap/crypto`, swapDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const tranferCryptoToExternalWallet = async (transferDetails) => {
  try {
    const response = await httpClient.post(`/withdraw/crypto`, transferDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getDollarValue = async (tokenPayload) => {
  try {
    const response = await httpClient.post(`/dollarvalue/value`, tokenPayload);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const tranferCryptoToBrampUser = async (transferDetails) => {
  try {
    const response = await httpClient.post(`/transfer/internal`, transferDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getAssetTransactionHistory = async (details) => {
  try {
    const response = await httpClient.post(`/history/token-specific`, details);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getAllUtilitiesTransactionHistory = async (details) => {
  try {
    const response = await httpClient.post(`/history/all-utilities`, details);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getAllTokensTransactionHistory = async (details) => {
  try {
    const response = await httpClient.post(`/history/all-tokens`, details);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const getCompleteTransactionHistory = async (details) => {
  try {
    const response = await httpClient.post(`/history/complete-history`, details);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

