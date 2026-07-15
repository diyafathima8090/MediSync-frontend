import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

export const DeleteDepartmentModal = ({ isOpen, onClose, onConfirm, departmentName, isDeleting }) => {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Delete Department"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isDeleting}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm} isLoading={isDeleting}>Delete Department</Button>
        </>
      }
    >
      <div className="py-4">
        <p className="text-gray-700">
          Are you sure you want to delete the department <strong>{departmentName}</strong>? 
        </p>
        <p className="text-sm text-danger-red mt-2 font-medium">
          This action cannot be undone. All associated doctors must be reassigned first.
        </p>
      </div>
    </Modal>
  );
};
