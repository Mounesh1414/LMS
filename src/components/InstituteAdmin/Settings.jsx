import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Building2, Bell, Shield, Palette } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const Settings = () => {
  const { instituteSettings, updateInstituteSettings } = useAppData();
  const [instituteName, setInstituteName] = useState(instituteSettings.name || '');
  const [supportEmail, setSupportEmail] = useState(instituteSettings.supportEmail || '');
  const [notifyEnrollment, setNotifyEnrollment] = useState(instituteSettings.notifyEnrollment !== false);
  const [notifyCompletion, setNotifyCompletion] = useState(instituteSettings.notifyCompletion !== false);
  const [requireApproval, setRequireApproval] = useState(instituteSettings.requireApproval || false);
  const [theme, setTheme] = useState(instituteSettings.theme || 'light');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setInstituteName(instituteSettings.name || '');
    setSupportEmail(instituteSettings.supportEmail || '');
    setNotifyEnrollment(instituteSettings.notifyEnrollment !== false);
    setNotifyCompletion(instituteSettings.notifyCompletion !== false);
    setRequireApproval(instituteSettings.requireApproval || false);
    setTheme(instituteSettings.theme || 'light');
  }, [instituteSettings]);

  const handleSave = () => {
    updateInstituteSettings({
      name: instituteName,
      supportEmail,
      notifyEnrollment,
      notifyCompletion,
      requireApproval,
      theme,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <SettingsIcon className="w-7 h-7 mr-2 text-slate-600" />
          Settings
        </h1>
        <p className="text-gray-600 mt-1">Institute configuration and preferences</p>
      </div>

      <div className="space-y-8">
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Building2 className="w-5 h-5 mr-2 text-slate-600" />
            Institute Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Institute Name</label>
              <input
                type="text"
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
              <input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-slate-600" />
            Notifications
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Notify on new enrollments</span>
              <input
                type="checkbox"
                checked={notifyEnrollment}
                onChange={(e) => setNotifyEnrollment(e.target.checked)}
                className="rounded border-gray-300 text-slate-600 focus:ring-slate-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Notify on course completions</span>
              <input
                type="checkbox"
                checked={notifyCompletion}
                onChange={(e) => setNotifyCompletion(e.target.checked)}
                className="rounded border-gray-300 text-slate-600 focus:ring-slate-500"
              />
            </label>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-slate-600" />
            Security & Access
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Require approval for new user registration</span>
              <input
                type="checkbox"
                checked={requireApproval}
                onChange={(e) => setRequireApproval(e.target.checked)}
                className="rounded border-gray-300 text-slate-600 focus:ring-slate-500"
              />
            </label>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Palette className="w-5 h-5 mr-2 text-slate-600" />
            Appearance
          </h2>
          <div className="flex gap-4">
            {['light', 'dark', 'system'].map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-4 py-2 rounded-lg font-medium capitalize ${
                  theme === t ? 'bg-slate-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </section>

        <div className="flex justify-end items-center gap-3">
          {saved && <span className="text-sm text-green-600 font-medium">Settings saved.</span>}
          <button onClick={handleSave} className="px-6 py-2.5 bg-slate-700 text-white rounded-lg hover:bg-slate-800 font-medium">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
