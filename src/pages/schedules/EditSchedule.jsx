import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ScheduleForm } from '../../components/schedules/ScheduleForm';
import scheduleService from '../../services/schedule.service';
import { Loader } from '../../components/common/Loader';
import { toast } from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';

export const EditSchedule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [schedule, setSchedule] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const data = await scheduleService.getScheduleById(id);
        setSchedule(data);
      } catch (error) {
        toast.error('Failed to load schedule details');
        navigate('/schedules');
      } finally {
        setIsFetching(false);
      }
    };
    fetchSchedule();
  }, [id, navigate]);

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await scheduleService.updateSchedule(id, data);
      toast.success('Schedule updated successfully');
      navigate('/schedules');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update schedule');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isFetching) return <Loader fullScreen />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
        <Button variant="outline" size="sm" onClick={() => navigate('/schedules')} className="mr-4">
          <ArrowLeft size={16} />
        </Button>
        <div>
          <h1 className="page-title">Edit Doctor Schedule</h1>
          <p className="text-muted">Modify timings and availability</p>
        </div>
      </div>

      <Card>
        <div className="p-6">
          <ScheduleForm 
            initialData={schedule} 
            onSubmit={handleSubmit} 
            isLoading={isUpdating} 
          />
        </div>
      </Card>
    </div>
  );
};
