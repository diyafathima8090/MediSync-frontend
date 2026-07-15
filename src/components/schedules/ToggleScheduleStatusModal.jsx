import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export const ToggleScheduleStatusModal = ({ isOpen, onClose, onConfirm, doctorName, currentStatus, isToggling }) => {
  const isActivating = currentStatus === 'INACTIVE';
  
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`${isActivating ? 'Activate' : 'Deactivate'} Schedule`}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isToggling}>Cancel</Button>
          <Button 
            variant={isActivating ? 'success' : 'danger'} 
            onClick={onConfirm} 
            isLoading={isToggling}
          >
            {isActivating ? 'Activate Schedule' : 'Deactivate Schedule'}
          </Button>
        </>
      }
    >
      <div className="py-4">
        <p className="text-gray-700 mb-2">
          Are you sure you want to <strong>{isActivating ? 'activate' : 'deactivate'}</strong> the schedule for Dr. {doctorName}?
        </p>
        
        {!isActivating && (
          <p className="text-sm text-danger-red mt-2 font-medium">
            Deactivating this schedule will prevent dynamic slot generation for this doctor, and patients will no longer be able to book new appointments with them. Existing appointments will remain.
          </p>
        )}
      </div>
    </Modal>
  );
};
