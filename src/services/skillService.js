import apiRequest from './api';

/**
 * Skill Service for Admin Panel
 */
export const skillService = {
  /**
   * Fetch all portfolio skills from backend
   */
  async getSkills() {
    return await apiRequest('/skills');
  },

  /**
   * Create single skill
   */
  async createSkill(skillData) {
    return await apiRequest('/skills', {
      method: 'POST',
      body: JSON.stringify(skillData),
    });
  },

  /**
   * Batch add skills from Master Catalog
   */
  async batchAddSkills(skillsList) {
    return await apiRequest('/skills/batch', {
      method: 'POST',
      body: JSON.stringify({ skills: skillsList }),
    });
  },

  /**
   * Update existing skill
   */
  async updateSkill(id, skillData) {
    return await apiRequest(`/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(skillData),
    });
  },

  /**
   * Delete skill from portfolio
   */
  async deleteSkill(id) {
    return await apiRequest(`/skills/${id}`, {
      method: 'DELETE',
    });
  },
};

export default skillService;
