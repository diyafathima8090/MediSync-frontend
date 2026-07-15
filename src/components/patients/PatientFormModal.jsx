import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { PatientForm } from './PatientForm';
import patientService from '../../services/patient.service';
import { toast } from 'react-hot-toast';

export const PatientFormModal = ({ isOpen, onClose, patient = null, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      if (patient) {
        const updatedPatient = await patientService.updatePatient(patient._id, data);
        toast.success('Patient updated successfully');
        onSuccess(updatedPatient);
      } else {
        const newPatient = await patientService.createPatient(data);
        toast.success('Patient registered successfully');
        onSuccess(newPatient);
      }
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${patient ? 'update' : 'register'} patient`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={patient ? 'Edit Patient Profile' : 'Register New Patient'}
      maxWidth="800px"
    >
      <PatientForm 
        initialData={patient} 
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </Modal>
  );
};
