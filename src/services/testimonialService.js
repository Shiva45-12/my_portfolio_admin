import apiRequest from './api';

export const testimonialService = {
  /**
   * Fetch all testimonials
   */
  async getTestimonials() {
    return await apiRequest('/testimonials');
  },

  /**
   * Create new testimonial (supports JSON or FormData with avatar file)
   */
  async createTestimonial(data) {
    const isFormData = data instanceof FormData;
    return await apiRequest('/testimonials', {
      method: 'POST',
      body: isFormData ? data : JSON.stringify(data),
    });
  },

  /**
   * Update existing testimonial (supports JSON or FormData with avatar file)
   */
  async updateTestimonial(id, data) {
    const isFormData = data instanceof FormData;
    return await apiRequest(`/testimonials/${id}`, {
      method: 'PUT',
      body: isFormData ? data : JSON.stringify(data),
    });
  },

  /**
   * Delete testimonial
   */
  async deleteTestimonial(id) {
    return await apiRequest(`/testimonials/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Re-import 10 authentic Indian men testimonials
   */
  async seedIndianTestimonials() {
    return await apiRequest('/testimonials/seed', {
      method: 'POST',
    });
  },
};

export default testimonialService;
