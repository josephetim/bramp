// api/index.js - Main export file
import httpClient from './httpClient';
import * as authService from './services/authService';
import * as userService from './services/userService';
import * as walletService from './services/walletService';
import { handleApiError } from './utils/errorHandler';

export {
  authService, handleApiError, httpClient, userService,
  walletService
};
