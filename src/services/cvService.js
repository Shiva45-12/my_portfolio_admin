import apiRequest from './api';

export const cvService = {
  /**
   * Fetch currently active CV
   */
  async getActiveCV() {
    return await apiRequest('/cv');
  },

  /**
   * Fetch all CV upload versions
   */
  async getAllCVs() {
    return await apiRequest('/cv/all');
  },

  /**
   * Upload new CV PDF file
   * @param {FormData} formData - Contains 'cv' file field
   */
  async uploadCV(formData) {
    return await apiRequest('/cv/upload', {
      method: 'POST',
      body: formData,
    });
  },

  /**
   * Set specific CV as active
   */
  async setActiveCV(id) {
    return await apiRequest(`/cv/${id}/active`, {
      method: 'PUT',
    });
  },

  /**
   * Delete an inactive CV version
   */
  async deleteCV(id) {
    return await apiRequest(`/cv/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get direct download URL
   */
  getDownloadUrl() {
    const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
    return `${base}/cv/download`;
  },
};

export default cvService;
