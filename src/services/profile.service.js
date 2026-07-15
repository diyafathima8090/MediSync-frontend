import api from '../api/axios';

class ProfileService {
  async getProfile() {
    const response = await api.get('/auth/profile');
    return response.data.data.user;
  }

  async updateProfile(data) {
    const response = await api.put('/auth/profile', data);
    return response.data.data.user;
  }

  async changePassword(data) {
    const response = await api.put('/auth/profile/change-password', data);
    return response.data;
  }
}

export default new ProfileService();
