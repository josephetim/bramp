import axios from 'axios';

export default async function checkUsername(username) {
  try {
    const response = await axios.post('https://bramp-server.onrender.com/usernamecheck/check-username', { username });

    // If successful (200 OK)
    return {
      success: true,
      available: response.data.available,
      suggestions: response.data.suggestions || [],
      meta: response.data.meta,
    };

  } catch (error) {
    if (error.response) {
      // Backend responded with a status other than 2xx
      if (error.response.status === 400) {
        // Validation failed
        return {
          success: false,
          errors: error.response.data.errors,
        };
      }

      // Other server-side error (e.g. 500)
      return {
        success: false,
        errors: [error.response.data.message || 'Server error'],
      };

    } else if (error.request) {
      // Request was made but no response received
      return {
        success: false,
        errors: ['No response from server. Please try again.'],
      };

    } else {
      // Something else went wrong
      return {
        success: false,
        errors: [error.message],
      };
    }
  }
}