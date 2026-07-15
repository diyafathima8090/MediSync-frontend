import api from '../api/axios';

class SlotService {
  async getAvailableSlots(doctorId, date) {
    const response = await api.get('/slots', {
      params: { doctor: doctorId, date }
    });
    return response.data;
  }
}

export default new SlotService();
