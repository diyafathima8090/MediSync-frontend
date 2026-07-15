import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export const ChangePasswordForm = ({ onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  
  const newPassword = watch('newPassword');

  const submitForm = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className="space-y-6 max-w-md">
      <Input
        label="Current Password"
        type="password"
        {...register('currentPassword', { required: 'Current password is required' })}
        error={errors.currentPassword?.message}
      />
      
      <Input
        label="New Password"
        type="password"
        {...register('newPassword', { 
          required: 'New password is required',
          minLength: { value: 8, message: 'Password must be at least 8 characters' }
        })}
        error={errors.newPassword?.message}
      />
      
      <Input
        label="Confirm New Password"
        type="password"
        {...register('confirmPassword', { 
          required: 'Please confirm your new password',
          validate: value => value === newPassword || 'Passwords do not match'
        })}
        error={errors.confirmPassword?.message}
      />

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" isLoading={isLoading} variant="primary">
          Change Password
        </Button>
      </div>
    </form>
  );
};
