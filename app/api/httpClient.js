// api/httpClient.js
import axios from 'axios';
import { getTokens, removeTokens, saveTokens } from './authStorage';
import { API_BASE_URL } from './config';

// Create axios instance
const httpClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


// Request interceptor for adding auth token
httpClient.interceptors.request.use(
  async (config) => {
    const tokenData = await getTokens();
    if (tokenData && tokenData.accessToken) {
      config.headers.Authorization = `Bearer ${tokenData.accessToken}`;
    }


      if (config.data instanceof FormData) {
        console.log("Detected FormData");
        config.headers['Content-Type'] = 'multipart/form-data';
      }


    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling token refresh and automatic token saving
httpClient.interceptors.response.use(
  async (response) => {
    // Check if the response has accessToken and refreshToken and save them
    const data = response.data;

    if (data?.accessToken && data?.refreshToken) {
      await saveTokens(
        data.accessToken,
        data.refreshToken,
        data.userId || null // Optional userId
      );
      console.log('Tokens automatically saved from response');
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 and we haven't tried refreshing the token yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const tokenData = await getTokens();
        
        if (!tokenData || !tokenData.refreshToken || !tokenData.userId) {
          // No refresh token available, logout user
          await removeTokens();
          return Promise.reject(error);
        }
        
        // Attempt to refresh the token
        const response = await axios.post(`${API_BASE_URL}/refresh-token/refresh-token`, {
          userId: tokenData.userId,
          refreshToken: tokenData.refreshToken
        });
        
        if (response.data && response.data.accessToken && response.data.refreshToken) {
          // Save new tokens
          await saveTokens(
            response.data.accessToken,
            response.data.refreshToken,
            tokenData.userId
          );
          
          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
          return httpClient(originalRequest);
        }
      } catch (refreshError) {
        // If refresh token fails, logout user
        await removeTokens();
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default httpClient;