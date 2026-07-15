import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import profileService from '../../services/profile.service';
import { ChangePasswordForm } from '../../components/profile/ChangePasswordForm';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { toast } from 'react-hot-toast';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const ChangePassword = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await profileService.changePassword(data);
      toast.success('Password changed successfully. Please log in again.');
      
      // Force logout for security
      setTimeout(() => {
        logout();
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-12">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/profile')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title mb-0">Security Settings</h1>
          <p className="text-muted">Update your account password</p>
        </div>
      </div>

      <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-lg flex items-start">
        <AlertCircle className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-bold">Security Notice</p>
          <p>Changing your password will automatically sign you out of all active sessions, including this one. You will be required to log in again with your new credentials.</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <ChangePasswordForm onSubmit={handleSubmit} isLoading={isUpdating} />
        </div>
      </Card>
    </div>
  );
};
