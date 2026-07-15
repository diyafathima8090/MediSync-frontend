import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { ScheduleForm } from './ScheduleForm';
import scheduleService from '../../services/schedule.service';
import { toast } from 'react-hot-toast';

export const ScheduleFormModal = ({ isOpen, onClose, schedule = null, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      if (schedule) {
        await scheduleService.updateSchedule(schedule._id, data);
        toast.success('Schedule updated successfully');
      } else {
        await scheduleService.createSchedule(data);
        toast.success('Schedule created successfully');
      }
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${schedule ? 'update' : 'create'} schedule`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={schedule ? 'Edit Doctor Schedule' : 'Create Doctor Schedule'}
      maxWidth="800px"
    >
      <ScheduleForm 
        initialData={schedule} 
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </Modal>
  );
};
