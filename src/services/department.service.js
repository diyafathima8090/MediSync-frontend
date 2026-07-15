import api from '../api/axios';

class DepartmentService {
  async getDepartments(params = {}) {
    const response = await api.get('/departments', { params });
    return response.data;
  }

  async getDepartmentById(id) {
    const response = await api.get(`/departments/${id}`);
    return response.data.data.department;
  }

  async createDepartment(data) {
    const response = await api.post('/departments', data);
    return response.data.data.department;
  }

  async updateDepartment(id, data) {
    const response = await api.put(`/departments/${id}`, data);
    return response.data.data.department;
  }

  async deleteDepartment(id) {
    const response = await api.delete(`/departments/${id}`);
    return response.data;
  }

  async getDepartmentStats() {
    const response = await api.get('/departments/stats');
    return response.data.data;
  }
}

export default new DepartmentService();
