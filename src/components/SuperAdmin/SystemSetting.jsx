import React, { useState } from 'react';
import { Settings, Server, Shield, Bell, Database, Save } from 'lucide-react';

const SystemSetting = () => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [allowNewColleges, setAllowNewColleges] = useState(true);
  const [backupFrequency, setBackupFrequency] = useState('daily');
  const [notifyAdmins, setNotifyAdmins] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Settings className="w-7 h-7 mr-2 text-violet-600" />
          System Setting
        </h1>
        <p className="text-gray-600 mt-1">Platform-wide configuration</p>
      </div>

      <div className="space-y-8">
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Server className="w-5 h-5 mr-2 text-violet-600" />
            Platform
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Maintenance mode</span>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
              />
            </label>
            <p className="text-sm text-gray-500">When enabled, only super admins can access the platform.</p>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Allow new college onboarding</span>
              <input
                type="checkbox"
                checked={allowNewColleges}
                onChange={(e) => setAllowNewColleges(e.target.checked)}
                className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
              />
            </label>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-violet-600" />
            Security
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Session timeout (minutes)</label>
              <input
                type="number"
                defaultValue="30"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
            </div>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Require 2FA for super admins</span>
              <input type="checkbox" className="rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
            </label>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Database className="w-5 h-5 mr-2 text-violet-600" />
            Backup
          </h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Backup frequency</label>
            <select
              value={backupFrequency}
              onChange={(e) => setBackupFrequency(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 bg-white"
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-violet-600" />
            Notifications
          </h2>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-gray-700">Notify all super admins on critical events</span>
            <input
              type="checkbox"
              checked={notifyAdmins}
              onChange={(e) => setNotifyAdmins(e.target.checked)}
              className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
            />
          </label>
        </section>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="inline-flex items-center px-6 py-2.5 bg-violet-600 text-white rounded-lg hover:bg-violet-700 font-medium"
          >
            <Save className="w-5 h-5 mr-2" />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemSetting;
