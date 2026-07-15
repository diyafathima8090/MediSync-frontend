import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export const TogglePatientStatusModal = ({ isOpen, onClose, onConfirm, patientName, currentStatus, isToggling }) => {
  const isActivating = currentStatus === 'INACTIVE';
  
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`${isActivating ? 'Activate' : 'Deactivate'} Patient Account`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isToggling}>Cancel</Button>
          <Button 
            variant={isActivating ? 'success' : 'danger'} 
            onClick={onConfirm} 
            isLoading={isToggling}
          >
            {isActivating ? 'Activate Patient' : 'Deactivate Patient'}
          </Button>
        </>
      }
    >
      <div className="py-4">
        <p className="text-gray-700 mb-2">
          Are you sure you want to <strong>{isActivating ? 'activate' : 'deactivate'}</strong> the file for {patientName}?
        </p>
        
        {!isActivating && (
          <p className="text-sm text-danger-red mt-2 font-medium">
            Deactivating a patient will prevent them from booking new appointments. Their medical history and previous appointments will be safely retained.
          </p>
        )}
      </div>
    </Modal>
  );
};
