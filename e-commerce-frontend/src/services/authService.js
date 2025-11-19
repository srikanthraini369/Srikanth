// Service for user authentication with backend API

// API Base URL for authentication
const API_BASE_URL = import.meta.env.VITE_PRODUCTS_API_URL
  ? import.meta.env.VITE_PRODUCTS_API_URL
  : import.meta.env.DEV
    ? '/api'
    : 'http://localhost:8080';

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        password: password
      }),
    });

    const result = await response.json();
    console.log('Login API response:', result);

    if (response.ok && result.status === 200) {
      const userData = result.data || result; 
      return {
        success: true,
        user: {
          userId: userData.userId,
          fullName: userData.fullName,
          email: userData.email,
          phoneNo: userData.phoneNo,
          role: userData.role
        },
        message: result.message
      };
    } else {
      return {
        success: false,
        error: result.message || 'Login failed'
      };
    }
  } catch (error) {
    console.error('Login API error:', error);
    return {
      success: false,
      error: 'Network error. Please try again.'
    };
  }
};

export const verifyUserCredentials = async (email, password) => {
  return await loginUser(email, password);
};

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: userData.fullName,
        email: userData.email,
        password: userData.password,
        phoneNo: userData.phoneNo,
        role: userData.role || 'USER'
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Registration failed' }));
      throw new Error(errorData.message || `Registration failed with status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Registration API error:', error);
    throw error;
  }
};

export const fetchUserData = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/fetch?userId=${userId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();
    console.log('Fetch API response:', result);

    if (response.ok || result.status === 302) {
      return {
        success: true,
        data: result.data || result
      };
    } else {
      return {
        success: false,
        error: result.message || 'Failed to fetch user data'
      };
    }
  } catch (error) {
    console.error('Fetch user data API error:', error);
    return {
      success: false,
      error: 'Network error. Please try again.'
    };
  }
};

export const updateUserData = async (userId, userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/user/update/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();
    console.log('Update API response:', result);

    if (response.ok) {
      return {
        success: true,
        message: result.message || 'Updated successfully'
      };
    } else {
      return {
        success: false,
        error: result.message || 'Failed to update user data'
      };
    }
  } catch (error) {
    console.error('Update user data API error:', error);
    return {
      success: false,
      error: 'Network error. Please try again.'
    };
  }
};