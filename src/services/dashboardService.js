import apiRequest from './api';

export const dashboardService = {
  /**
   * Fetch aggregated live dashboard metrics, active CV, and recent activity
   */
  async getDashboardStats() {
    return await apiRequest('/dashboard/stats');
  },
};

export default dashboardService;
