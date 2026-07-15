import api from '../api/axios';

class PatientService {
  async getPatients(params = {}) {
    const response = await api.get('/patients', { params });
    return response.data;
  }

  async getPatientById(id) {
    const response = await api.get(`/patients/${id}`);
    return response.data.data.patient;
  }

  async createPatient(data) {
    const response = await api.post('/patients', data);
    return response.data.data.patient;
  }

  async updatePatient(id, data) {
    const response = await api.put(`/patients/${id}`, data);
    return response.data.data.patient;
  }

  async togglePatientStatus(id, status) {
    const response = await api.put(`/patients/${id}`, { status });
    return response.data.data.patient;
  }
}

export default new PatientService();
