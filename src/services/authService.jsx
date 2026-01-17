import api from './api.jsx'

// Register
export const register = async (userData) => {
  try {
    console.log('Registering user:', userData.email) 
    
    const response = await api.post('/auth/register', userData)
    
    console.log('Register response:', response) 
    
    if (!response.data || !response.data.token) {
      throw new Error('No token received from server')
    }
    
    return response 
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.message
    console.error('Register Error:', errorMsg)
    throw new Error(errorMsg)
  }
}

// Login
export const login = async (credentials) => {
  try {
    console.log('Logging in user:', credentials.email) 
    
    const response = await api.post('/auth/login', credentials)
    
    console.log('Login response:', response) 

    
    if (!response.data || !response.data.token) {
      console.error('Invalid response structure:', response)
      throw new Error('No token received from server')
    }
    
    console.log('Token received:', response.data.token.substring(0, 20) + '...') 
    
    return response 
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.message
    console.error('Login Error:', errorMsg)
    throw new Error(errorMsg)
  }
}

// Get Current User
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me')
    
    console.log('Get user response:', response) 
    
    return response 
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.message
    console.error('Get User Error:', errorMsg)
    throw new Error(errorMsg)
  }
}

// Logout
export const logout = () => {
  console.log('🚪 Logging out...') 
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}