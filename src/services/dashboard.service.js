import api from '../api/axios';

class DashboardService {
  async getAdminDashboard() {
    const response = await api.get('/dashboard/admin');
    return response.data.data;
  }

  async getReceptionistDashboard() {
    const response = await api.get('/dashboard/receptionist');
    return response.data.data;
  }

  async getDoctorDashboard() {
    const response = await api.get('/dashboard/doctor');
    return response.data.data;
  }
}

export default new DashboardService();
