import { useState } from 'react';
import { useATSContext } from '@/hooks/useATSContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Settings, User, Bell, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
  const { currentUser, recruiters } = useATSContext();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User size={18} className="text-brand-600" /> Profile
            </h2>
            {currentUser && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      readOnly
                      value={currentUser.name}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      readOnly
                      value={currentUser.email}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <input
                      readOnly
                      value={currentUser.role}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <input
                      readOnly
                      value={currentUser.department}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bell size={18} className="text-brand-600" /> Notifications
            </h2>
            <div className="space-y-3">
              {[
                { label: 'New application received', checked: true },
                { label: 'Stage changes', checked: true },
                { label: 'Interview reminders', checked: false },
                { label: 'Offer responses', checked: true },
              ].map(item => (
                <label key={item.label} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked={item.checked} className="w-4 h-4 rounded text-brand-600" />
                  <span className="text-sm text-gray-700">{item.label}</span>
                </label>
              ))}
            </div>
            <div className="mt-4">
              <Button onClick={handleSave}>{saved ? 'Saved!' : 'Save Preferences'}</Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield size={18} className="text-brand-600" /> Team Members
            </h2>
            <div className="space-y-3">
              {recruiters.map(r => (
                <div key={r.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                    {r.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database size={18} className="text-brand-600" /> Data
            </h2>
            <p className="text-xs text-gray-500 mb-3">All data is stored locally in your browser using localStorage.</p>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (confirm('Clear all data? This cannot be undone.')) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
            >
              Clear All Data
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
