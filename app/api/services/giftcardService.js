// api/services/giftCardService.js
import httpClient from '../httpClient';
import handleApiError from '../utils/errorHandler';

export const calculateRate = async (giftCardDetails) => {
  try {
    const response = await httpClient.post('/giftcardrates/calculate-rate', giftCardDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

export const submitGiftCard = async (giftCardDetails) => {
  try {
    const response = await httpClient.post('/giftcard/submit', giftCardDetails);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

 




