import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export const ToggleDoctorStatusModal = ({ isOpen, onClose, onConfirm, doctorName, currentStatus, isToggling }) => {
  const isActivating = currentStatus === 'INACTIVE';
  
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`${isActivating ? 'Activate' : 'Deactivate'} Doctor Account`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isToggling}>Cancel</Button>
          <Button 
            variant={isActivating ? 'success' : 'danger'} 
            onClick={onConfirm} 
            isLoading={isToggling}
          >
            {isActivating ? 'Activate Doctor' : 'Deactivate Doctor'}
          </Button>
        </>
      }
    >
      <div className="py-4">
        <p className="text-gray-700 mb-2">
          Are you sure you want to <strong>{isActivating ? 'activate' : 'deactivate'}</strong> Dr. {doctorName}?
        </p>
        
        {!isActivating && (
          <p className="text-sm text-danger-red mt-2 font-medium">
            Deactivating a doctor will prevent them from logging in and they will no longer appear in the active roster for new appointments. Existing appointments will remain untouched.
          </p>
        )}
      </div>
    </Modal>
  );
};
