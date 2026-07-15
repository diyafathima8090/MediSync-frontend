import React from 'react';
import { Card } from '../common/Card';
import { User, Phone, Mail, Award, Clock, DollarSign, Building2 } from 'lucide-react';

export const DoctorProfileCard = ({ doctor }) => {
  if (!doctor) return null;

  return (
    <Card className="max-w-4xl mx-auto overflow-hidden">
      <div className="bg-primary-blue h-32 w-full relative">
        <div className="absolute -bottom-16 left-8">
          <div className="w-32 h-32 rounded-full border-4 border-white bg-blue-50 flex items-center justify-center text-primary-blue shadow-lg overflow-hidden">
            {doctor.profileImage ? (
              <img src={doctor.profileImage} alt={doctor.user?.fullName} className="w-full h-full object-cover" />
            ) : (
              <User size={64} />
            )}
          </div>
        </div>
      </div>
      
      <div className="pt-20 px-8 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Dr. {doctor.user?.fullName}</h1>
            <p className="text-lg text-primary-blue font-medium mb-2">{doctor.specialization}</p>
            <span className={`status-badge status-${doctor.status?.toLowerCase()}`}>
              {doctor.status}
            </span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 font-medium">Employee ID</p>
            <p className="font-bold text-gray-900">{doctor.employeeId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <Mail className="w-5 h-5 mr-3 text-gray-400" />
                <span>{doctor.user?.email}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Phone className="w-5 h-5 mr-3 text-gray-400" />
                <span>{doctor.user?.mobileNumber}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Professional Details</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-700">
                <Building2 className="w-5 h-5 mr-3 text-gray-400" />
                <span><span className="font-medium">Department:</span> {doctor.department?.name || 'N/A'}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Award className="w-5 h-5 mr-3 text-gray-400" />
                <span><span className="font-medium">Qualification:</span> {doctor.qualification}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Clock className="w-5 h-5 mr-3 text-gray-400" />
                <span><span className="font-medium">Experience:</span> {doctor.experience} Years</span>
              </div>
              <div className="flex items-center text-gray-700">
                <DollarSign className="w-5 h-5 mr-3 text-gray-400" />
                <span><span className="font-medium">Consultation Fee:</span> ${doctor.consultationFee}</span>
              </div>
            </div>
          </div>
        </div>

        {doctor.bio && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 border-b pb-2">Professional Biography</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {doctor.bio}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};
