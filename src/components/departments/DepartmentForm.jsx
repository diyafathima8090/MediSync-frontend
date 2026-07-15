import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export const DepartmentForm = ({ initialData, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      description: initialData?.description || '',
      status: initialData?.status || 'ACTIVE',
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-container">
      <div className="form-grid-2">
        <Input 
          label="Department Name" 
          placeholder="e.g. Cardiology"
          {...register('name', { required: 'Department Name is required' })}
          error={errors.name?.message}
        />
        <Input 
          label="Department Code" 
          placeholder="e.g. CARD"
          {...register('code', { required: 'Department Code is required' })}
          error={errors.code?.message}
        />
      </div>
      
      <div className="input-wrapper">
        <label className="input-label">Description</label>
        <textarea 
          className={`input-field min-h-[100px] ${errors.description ? 'border-danger-red' : ''}`}
          placeholder="Detailed description of the department..."
          {...register('description')}
        ></textarea>
        {errors.description && <p className="mt-1 text-sm text-danger-red">{errors.description.message}</p>}
      </div>

      <div className="input-wrapper mb-8">
        <label className="input-label">Status</label>
        <select className="input-field" {...register('status')}>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>

      <div className="form-actions border-t border-gray-100 pt-4 flex justify-end">
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Update Department' : 'Create Department'}
        </Button>
      </div>
    </form>
  );
};
