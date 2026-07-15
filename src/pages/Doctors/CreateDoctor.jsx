import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DoctorForm } from '../../components/doctors/DoctorForm';
import doctorService from '../../services/doctor.service';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const CreateDoctor = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      await doctorService.createDoctor(data);
      toast.success('Doctor registered successfully');
      navigate('/doctors');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register doctor');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/doctors')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Register New Doctor</h1>
          <p className="text-muted">Create a new doctor profile and system account</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <DoctorForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </Card>
    </div>
  );
};
