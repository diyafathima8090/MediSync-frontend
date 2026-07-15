import api from '../api/axios';

class DoctorService {
  async getDoctors(params = {}) {
    const response = await api.get('/doctors', { params });
    return response.data;
  }

  async getDoctorById(id) {
    const response = await api.get(`/doctors/${id}`);
    return response.data.data.doctor;
  }

  async createDoctor(data) {
    const response = await api.post('/doctors', data);
    return response.data.data.doctor;
  }

  async updateDoctor(id, data) {
    const response = await api.put(`/doctors/${id}`, data);
    return response.data.data.doctor;
  }

  async toggleDoctorStatus(id, status) {
    // Send standard PUT request for updating status
    const response = await api.put(`/doctors/${id}`, { status });
    return response.data.data.doctor;
  }
}

export default new DoctorService();
