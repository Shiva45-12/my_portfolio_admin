import { apiRequest } from './api';

export const authService = {
  /**
   * Admin Login
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    return await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  /**
   * Register Admin (if needed)
   * @param {object} userData
   */
  async register(userData) {
    return await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Get Current Admin Profile
   */
  async getProfile() {
    return await apiRequest('/auth/profile', {
      method: 'GET',
    });
  },

  /**
   * Update Admin Profile Details
   * @param {object} profileData
   */
  async updateProfile(profileData) {
    return await apiRequest('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  /**
   * Change Password
   * @param {string} currentPassword
   * @param {string} newPassword
   */
  async changePassword(currentPassword, newPassword) {
    return await apiRequest('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },

  /**
   * Upload Avatar (File or Base64 Image)
   * @param {File|string} avatarData
   */
  async uploadAvatar(avatarData) {
    if (avatarData instanceof File) {
      const formData = new FormData();
      formData.append('avatar', avatarData);
      return await apiRequest('/auth/upload-avatar', {
        method: 'POST',
        body: formData,
      });
    } else {
      // Base64 data URL
      return await apiRequest('/auth/upload-avatar', {
        method: 'POST',
        body: JSON.stringify({ image: avatarData }),
      });
    }
  },
};

export default authService;
