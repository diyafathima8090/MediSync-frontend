import React, { useState } from 'react';
import { Button } from '../../common/Button';
import { Sun, Moon, Monitor, Type, Languages, LayoutTemplate } from 'lucide-react';
import { toast } from 'react-hot-toast';

export const AppearanceTab = () => {
  const [theme, setTheme] = useState('system'); // light, dark, system
  const [compact, setCompact] = useState(false);
  const [language, setLanguage] = useState('en-US');
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large

  const handleSave = () => {
    toast.success('Appearance settings saved');
  };

  const handleReset = () => {
    setTheme('system');
    setCompact(false);
    setLanguage('en-US');
    setFontSize('medium');
    toast.success('Appearance reset to defaults');
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>Appearance & Interface</h2>
        <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>Customize how the EMR system looks and feels on this device.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Theme Selection */}
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Monitor size={18} className="text-gray-400" /> Interface Theme
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            
            <div 
              onClick={() => setTheme('light')}
              style={{ padding: '16px', borderRadius: '12px', border: `2px solid ${theme === 'light' ? '#2563eb' : '#e2e8f0'}`, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', backgroundColor: theme === 'light' ? '#eff6ff' : 'white', transition: 'all 0.2s' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                <Sun size={24} />
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Light Mode</span>
            </div>

            <div 
              onClick={() => setTheme('dark')}
              style={{ padding: '16px', borderRadius: '12px', border: `2px solid ${theme === 'dark' ? '#2563eb' : '#e2e8f0'}`, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', backgroundColor: theme === 'dark' ? '#eff6ff' : 'white', transition: 'all 0.2s' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f8fafc' }}>
                <Moon size={24} />
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Dark Mode</span>
            </div>

            <div 
              onClick={() => setTheme('system')}
              style={{ padding: '16px', borderRadius: '12px', border: `2px solid ${theme === 'system' ? '#2563eb' : '#e2e8f0'}`, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', backgroundColor: theme === 'system' ? '#eff6ff' : 'white', transition: 'all 0.2s' }}
            >
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #f1f5f9 50%, #1e293b 50%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                <Monitor size={24} color="#3b82f6" />
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>System Match</span>
            </div>

          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        {/* Layout & Typography */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
          
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LayoutTemplate size={18} className="text-gray-400" /> Data Density
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="radio" name="density" checked={!compact} onChange={() => setCompact(false)} style={{ width: '18px', height: '18px', accentColor: '#2563eb' }} />
                <span style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>Standard (Spacious)</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="radio" name="density" checked={compact} onChange={() => setCompact(true)} style={{ width: '18px', height: '18px', accentColor: '#2563eb' }} />
                <span style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>Compact (More data on screen)</span>
              </label>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Type size={18} className="text-gray-400" /> Font Size
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="radio" name="fontsize" checked={fontSize === 'small'} onChange={() => setFontSize('small')} style={{ width: '18px', height: '18px', accentColor: '#2563eb' }} />
                <span style={{ fontSize: '13px', color: '#0f172a', fontWeight: '500' }}>Small</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="radio" name="fontsize" checked={fontSize === 'medium'} onChange={() => setFontSize('medium')} style={{ width: '18px', height: '18px', accentColor: '#2563eb' }} />
                <span style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>Medium (Default)</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="radio" name="fontsize" checked={fontSize === 'large'} onChange={() => setFontSize('large')} style={{ width: '18px', height: '18px', accentColor: '#2563eb' }} />
                <span style={{ fontSize: '16px', color: '#0f172a', fontWeight: '500' }}>Large</span>
              </label>
            </div>
          </div>

        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        {/* Language */}
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#334155', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Languages size={18} className="text-gray-400" /> Display Language
          </h3>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ width: '100%', maxWidth: '300px', padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', backgroundColor: 'white' }}
          >
            <option value="en-US">English (United States)</option>
            <option value="en-GB">English (United Kingdom)</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
          </select>
        </div>

      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
        <Button type="button" variant="outline" onClick={handleReset} style={{ padding: '10px 24px' }}>Reset Defaults</Button>
        <Button type="button" onClick={handleSave} style={{ padding: '10px 24px' }}>Apply Changes</Button>
      </div>

    </div>
  );
};
