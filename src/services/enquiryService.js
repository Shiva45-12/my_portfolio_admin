import apiRequest from './api';

export const enquiryService = {
  /**
   * Fetch all enquiries from MongoDB Atlas
   */
  async getEnquiries() {
    return await apiRequest('/enquiries');
  },

  /**
   * Update enquiry status (New, Read, Replied)
   */
  async updateEnquiryStatus(id, status) {
    return await apiRequest(`/enquiries/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  /**
   * Delete an enquiry by ID
   */
  async deleteEnquiry(id) {
    return await apiRequest(`/enquiries/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Submit new enquiry (public)
   */
  async submitEnquiry(data) {
    return await apiRequest('/enquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  /**
   * Seed/Reset initial enquiries in MongoDB
   */
  async seedEnquiries() {
    return await apiRequest('/enquiries/seed', {
      method: 'POST',
    });
  },
};

export default enquiryService;
