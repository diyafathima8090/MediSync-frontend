import React from 'react';
import { Card } from '../common/Card';

export const StatisticCard = ({ title, value, icon: Icon, colorClass = 'text-primary-blue', bgClass = 'bg-blue-50', trend }) => {
  return (
    <Card className="dashboard-stat-card">
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div className={`stat-icon-wrapper ${bgClass} ${colorClass}`} style={{ width: '48px', height: '48px', minWidth: '48px' }}>
          <Icon size={24} />
        </div>
        <div>
          <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', marginBottom: '4px' }}>{title}</p>
          <h3 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a', lineHeight: '1' }}>{value}</h3>
          {trend && (
            <p style={{ fontSize: '11px', fontWeight: '600', marginTop: '6px', color: colorClass.includes('blue') ? '#2563eb' : colorClass.includes('green') ? '#16a34a' : colorClass.includes('orange') ? '#ea580c' : '#64748b' }}>
              <span style={{ marginRight: '4px' }}>↗</span> {trend}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};
