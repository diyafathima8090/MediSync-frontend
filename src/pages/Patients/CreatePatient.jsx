import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PatientForm } from '../../components/patients/PatientForm';
import patientService from '../../services/patient.service';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const CreatePatient = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      await patientService.createPatient(data);
      toast.success('Patient registered successfully');
      navigate('/patients');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to register patient');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/patients')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Register New Patient</h1>
          <p className="text-muted">Create a new patient file and demographics record</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <PatientForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </Card>
    </div>
  );
};
