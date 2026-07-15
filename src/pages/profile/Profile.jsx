import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import profileService from '../../services/profile.service';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { User, Mail, Phone, Shield, Edit2, Lock } from 'lucide-react';

export const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading || !profile) return <Loader fullScreen />;

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="page-title mb-0">My Profile</h1>
          <p className="text-muted">Manage your personal information and account security</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Quick Actions */}
        <div className="space-y-6">
          <Card>
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-primary-blue text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-sm">
                {profile.firstName?.charAt(0)}{profile.lastName?.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{profile.fullName}</h2>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-50 text-primary-blue rounded-full text-xs font-bold border border-blue-100 uppercase tracking-wider">
                {profile.role}
              </span>
            </div>
          </Card>

          <Card>
            <div className="p-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start text-left font-medium text-gray-700" 
                onClick={() => navigate('/profile/edit')}
              >
                <Edit2 size={16} className="mr-3 text-primary-blue" /> Edit Profile
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-left font-medium text-gray-700" 
                onClick={() => navigate('/profile/security')}
              >
                <Lock size={16} className="mr-3 text-warning-orange" /> Change Password
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Detailed Info */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-bold border-b pb-4 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2 text-primary-blue" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">First Name</p>
                  <p className="text-gray-900 font-semibold mt-1">{profile.firstName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Last Name</p>
                  <p className="text-gray-900 font-semibold mt-1">{profile.lastName}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-gray-900 font-semibold mt-1 flex items-center">
                    <Mail size={14} className="mr-2 text-gray-400" /> {profile.email}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm font-medium text-gray-500">Mobile Number</p>
                  <p className="text-gray-900 font-semibold mt-1 flex items-center">
                    <Phone size={14} className="mr-2 text-gray-400" /> {profile.mobileNumber || 'Not provided'}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-bold border-b pb-4 mb-4 flex items-center text-gray-700">
                <Shield className="w-5 h-5 mr-2 text-gray-500" />
                Account Status
              </h3>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className="text-gray-900 font-semibold mt-1">
                    <span className="text-success-green flex items-center">
                      <span className="w-2 h-2 bg-success-green rounded-full mr-2"></span>
                      Active
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">User ID</p>
                  <p className="text-gray-900 font-mono text-sm mt-1">{profile._id}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
