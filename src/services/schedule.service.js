import api from '../api/axios';

class ScheduleService {
  async getSchedules(params = {}) {
    const response = await api.get('/schedules', { params });
    return response.data;
  }

  async getScheduleById(id) {
    const response = await api.get(`/schedules/${id}`);
    return response.data.data.schedule;
  }
  
  async getScheduleByDoctorId(doctorId) {
    const response = await api.get(`/schedules/doctor/${doctorId}`);
    return response.data.data.schedule;
  }

  async getMySchedule() {
    const response = await api.get(`/schedules/my-schedule`);
    return response.data.data.schedule;
  }

  async createSchedule(data) {
    const response = await api.post('/schedules', data);
    return response.data.data.schedule;
  }

  async updateSchedule(id, data) {
    const response = await api.put(`/schedules/${id}`, data);
    return response.data.data.schedule;
  }

  async toggleScheduleStatus(id, status) {
    const response = await api.put(`/schedules/${id}`, { status });
    return response.data.data.schedule;
  }
}

export default new ScheduleService();
