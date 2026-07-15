import React from 'react';
import { Card } from '../common/Card';
import { format } from 'date-fns';

export const RecentPatients = ({ patients = [] }) => {
  return (
    <Card className="dashboard-table-card">
      <div className="card-header">
        <h3 className="card-title">Recently Registered Patients</h3>
      </div>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Registered On</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-muted">No recent patients</td>
              </tr>
            ) : (
              patients.map((patient) => (
                <tr key={patient._id}>
                  <td className="font-medium text-primary-blue">{patient.patientId}</td>
                  <td>{patient.firstName} {patient.lastName}</td>
                  <td>{patient.mobileNumber}</td>
                  <td>{patient.createdAt ? format(new Date(patient.createdAt), 'MMM dd, yyyy') : '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
