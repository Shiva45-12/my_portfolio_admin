import apiRequest from './api';

export const projectService = {
  /**
   * Fetch all projects
   */
  async getProjects() {
    return await apiRequest('/projects');
  },

  /**
   * Create new project (supports JSON or FormData with image file)
   */
  async createProject(projectData) {
    const isFormData = projectData instanceof FormData;
    return await apiRequest('/projects', {
      method: 'POST',
      body: isFormData ? projectData : JSON.stringify(projectData),
    });
  },

  /**
   * Update existing project (supports JSON or FormData with image file)
   */
  async updateProject(id, projectData) {
    const isFormData = projectData instanceof FormData;
    return await apiRequest(`/projects/${id}`, {
      method: 'PUT',
      body: isFormData ? projectData : JSON.stringify(projectData),
    });
  },

  /**
   * Delete project
   */
  async deleteProject(id) {
    return await apiRequest(`/projects/${id}`, {
      method: 'DELETE',
    });
  },
};

export default projectService;
