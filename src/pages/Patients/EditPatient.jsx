import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PatientForm } from '../../components/patients/PatientForm';
import patientService from '../../services/patient.service';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const EditPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await patientService.getPatientById(id);
        setPatient(data);
      } catch (error) {
        toast.error('Failed to load patient profile');
        navigate('/patients');
      } finally {
        setIsFetching(false);
      }
    };
    fetchPatient();
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await patientService.updatePatient(id, data);
      toast.success('Patient profile updated successfully');
      navigate('/patients');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update patient');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isFetching) return <Loader fullScreen />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/patients')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Edit Patient Profile</h1>
          <p className="text-muted">Update demographics and medical details</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <PatientForm 
            initialData={patient} 
            onSubmit={handleSubmit} 
            isLoading={isUpdating} 
          />
        </div>
      </Card>
    </div>
  );
};
