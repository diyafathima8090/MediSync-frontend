import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import profileService from '../../services/profile.service';
import { useAuth } from '../../hooks/useAuth';
import { ProfileForm } from '../../components/profile/ProfileForm';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

export const EditProfile = () => {
  const [profile, setProfile] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth(); // We might want to trigger a context update, but a page reload is easier for now

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
      } catch (error) {
        toast.error('Failed to load profile data');
        navigate('/profile');
      } finally {
        setIsFetching(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await profileService.updateProfile(data);
      toast.success('Profile updated successfully');
      
      // Optionally could reload the user context here if we exposed a function in AuthContext
      // For now, we just redirect back to profile which fetches fresh data
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isFetching) return <Loader fullScreen />;

  return (
    <div className="max-w-2xl mx-auto pb-12">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/profile')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title mb-0">Edit Profile</h1>
          <p className="text-muted">Update your personal details</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <ProfileForm 
            initialData={profile} 
            onSubmit={handleSubmit} 
            isLoading={isUpdating} 
          />
        </div>
      </Card>
    </div>
  );
};
