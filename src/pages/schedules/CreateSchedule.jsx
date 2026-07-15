import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScheduleForm } from '../../components/schedules/ScheduleForm';
import scheduleService from '../../services/schedule.service';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const CreateSchedule = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      await scheduleService.createSchedule(data);
      toast.success('Schedule created successfully');
      navigate('/schedules');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create schedule');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/schedules')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Create Doctor Schedule</h1>
          <p className="text-muted">Configure availability and sessions for a doctor</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <ScheduleForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </Card>
    </div>
  );
};
