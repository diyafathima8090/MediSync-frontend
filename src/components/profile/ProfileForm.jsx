import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export const ProfileForm = ({ initialData, onSubmit, isLoading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: initialData?.firstName || '',
      lastName: initialData?.lastName || '',
      email: initialData?.email || '',
      mobileNumber: initialData?.mobileNumber || '',
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          {...register('firstName', { required: 'First name is required' })}
          error={errors.firstName?.message}
        />
        <Input
          label="Last Name"
          {...register('lastName', { required: 'Last name is required' })}
          error={errors.lastName?.message}
        />
        <Input
          label="Email Address"
          type="email"
          disabled
          className="bg-gray-100 cursor-not-allowed text-gray-500"
          {...register('email')}
        />
        <Input
          label="Mobile Number"
          {...register('mobileNumber', { required: 'Mobile number is required' })}
          error={errors.mobileNumber?.message}
        />
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <Button type="submit" isLoading={isLoading}>
          Save Changes
        </Button>
      </div>
    </form>
  );
};
