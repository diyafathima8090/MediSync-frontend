import api from '../api/axios';

class AppointmentService {
  async getAppointments(params = {}) {
    const response = await api.get('/appointments', { params });
    return response.data;
  }

  async getAppointmentById(id) {
    const response = await api.get(`/appointments/${id}`);
    return response.data.data.appointment;
  }

  async bookAppointment(data) {
    const response = await api.post('/appointments', data);
    return response.data.data.appointment;
  }

  async updateAppointment(id, data) {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data.data.appointment;
  }

  async cancelAppointment(id, reason) {
    const response = await api.delete(`/appointments/${id}`, { data: { reason } });
    return response.data;
  }

  async markAsArrived(id) {
    const response = await api.post(`/appointments/${id}/arrive`);
    return response.data.data.appointment;
  }

  async completeAppointment(id, consultationNotes) {
    const response = await api.post(`/appointments/${id}/complete`, { consultationNotes });
    return response.data.data.appointment;
  }
}

export default new AppointmentService();
