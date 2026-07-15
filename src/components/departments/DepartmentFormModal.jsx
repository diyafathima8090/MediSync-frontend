import React from 'react';
import { Modal } from '../common/Modal';
import { DepartmentForm } from './DepartmentForm';

export const DepartmentFormModal = ({ isOpen, onClose, onSubmit, initialData, isLoading }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Department' : 'Add Department'}
    >
      <DepartmentForm
        initialData={initialData}
        onSubmit={onSubmit}
        isLoading={isLoading}
      />
    </Modal>
  );
};
