import { useAlert } from "@/app/context/AlertContext";

const {showAlert} = useAlert();

interface ApiCallOptions {
    delay?: number; // Delay in milliseconds (default: 2000)
    shouldFail?: boolean; // Force failure (default: false)
    failureRate?: number; // Probability of failure 0-1 (default: 0.2)
    errorMessage?: string; // Custom error message
    successMessage?: string; // Custom success message
    successTitle?: string; // Custom success title
    errorTitle?: string; // Custom error title
    alertTimeout?: number; // Alert display timeout (default: 3000)
    navigationDelay?: number; // Delay before navigation (default: 500)
    onSuccess?: () => void; // Success callback
    onError?: (error: Error) => void; // Error callback'
   
  }
  
  interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message: string;
  }
  
  /**
   * General dummy API call function that simulates network requests
   * @param setLoading - Loading state setter function
   * @param showAlert - Alert display function
   * @param options - Configuration options for the API call
   * @returns Promise<ApiResponse>
   */
  async function dummyApiCall<T = any>(
    setLoading: (loading: boolean) => void,
    showAlert: (type: 'success' | 'error', message: string, title?: string, timeout?: number) => void,
    options: ApiCallOptions = {}
  ): Promise<ApiResponse<T>> {
    const {
      delay = 2000,
      shouldFail = false,
      failureRate = 0.2,
      errorMessage = 'An unexpected error occurred',
      successMessage = 'Operation completed successfully!',
      successTitle = 'Success',
      errorTitle = 'Error',
      alertTimeout = 3000,
      navigationDelay = 500,
      onSuccess,
      onError
    } = options;
  
    setLoading(true);
  
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, delay));
  
      // Determine if the call should fail
      const willFail = shouldFail || Math.random() < failureRate;
  
      if (willFail) {
        throw new Error(errorMessage);
      }
  
      // Simulate successful response
      const response: ApiResponse<T> = {
        success: true,
        data: {} as T, // You can customize this based on your needs
        message: successMessage
      };
  
      // Show success alert
      showAlert('success', successMessage, successTitle, alertTimeout);
  
      // Execute success callback if provided
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, navigationDelay);
      }
  
      return response;
  
    } catch (error: any) {
      const errorResponse: ApiResponse<T> = {
        success: false,
        message: error.message || errorMessage
      };
  
      // Show error alert
      showAlert('error', error.message || errorMessage, errorTitle, alertTimeout);
  
      // Execute error callback if provided
      if (onError) {
        onError(error);
      }
  
      return errorResponse;
  
    } finally {
      setLoading(false);
    }
  }
  
  // Usage Examples:
  
  // Basic usage
{ /*
     async function handleBasicApiCall(setLoading: any) {
    const response = await dummyApiCall(
      setLoading,
      showAlert
    );
    
    if (response.success) {
      console.log('API call succeeded:', response.data);
    }
  }
  
  // Signup example (like your original)
  async function handleSignup() {
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 3000,
        successMessage: 'Signup successful! Please verify your phone number.',
        successTitle: 'Success',
        errorTitle: 'Signup Failed',
        onSuccess: () => {
          router.push({
            pathname: "/screens/(auth)/PhoneVerification",
            params: {
              phone: `+${country?.callingCode[0] + phoneNumber}`,
              email: email,
            },
          });
        }
      }
    );
  }
  
  // Login example
  async function handleLogin() {
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 1500,
        failureRate: 0.1, // 10% chance of failure
        successMessage: 'Login successful! Welcome back.',
        errorMessage: 'Invalid credentials. Please try again.',
        successTitle: 'Welcome',
        errorTitle: 'Login Failed',
        onSuccess: () => {
          router.push('/dashboard');
        }
      }
    );
  }
  
  // Data fetching example
  async function fetchUserData() { 
    const response = await dummyApiCall<{name: string, email: string}>(
      setLoading,
      showAlert,
      {
        delay: 1000,
        failureRate: 0.05, // 5% chance of failure
        successMessage: 'User data loaded successfully',
        errorMessage: 'Failed to load user data',
        successTitle: 'Data Loaded',
        errorTitle: 'Loading Failed',
        alertTimeout: 2000,
        onSuccess: () => {
          // Handle successful data fetch
          console.log('User data fetched successfully');
        },
        onError: (error) => {
          // Handle error case
          console.error('Failed to fetch user data:', error);
        }
      }
    );
  
    return response;
  }
  
  // Force failure example
  async function handleForceFailure() {
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        shouldFail: true,
        errorMessage: 'This operation is currently unavailable',
        errorTitle: 'Service Unavailable'
      }
    );
  }
  */}
  export { dummyApiCall, type ApiCallOptions, type ApiResponse };

