import { useState } from 'react';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';
import Card, { CardHeader } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import { PLANS } from '../../utils/plans';
import api from '../../services/api';

const Section = ({ title, subtitle, children }) => (
  <Card className="mb-4">
    <CardHeader title={title} subtitle={subtitle} />
    {children}
  </Card>
);

const SettingsPage = () => {
  const { user, updateUser, logout } = useAuth();
  const [name, setName]   = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async () => {
    if (!name.trim()) return;
    setSaving(true);
    try {
      const { data } = await api.put('/user/profile', { name: name.trim() });
      updateUser({ name: data.data.user.name });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.displayMessage || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const planInfo = PLANS[user?.plan] || PLANS.free;

  return (
    <div className="max-w-2xl mx-auto animate-[fadeUp_.3s_ease_forwards]">
      <div className="mb-6">
        <h2 className="page-title">Settings</h2>
        <p className="text-slate-500 text-sm mt-0.5">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <Section title="Profile" subtitle="Your personal information">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-[#00cfff] font-bold text-xl"
              style={{ background: 'rgba(0,207,255,.15)', border: '2px solid rgba(0,207,255,.3)' }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-100">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <Input label="Display Name" value={name} onChange={e => setName(e.target.value)} />
          <Input label="Email" value={user?.email || ''} disabled
            hint="Email cannot be changed in this version." />
          <div className="flex justify-end">
            <Button loading={saving} onClick={handleSaveProfile} size="sm">Save Profile</Button>
          </div>
        </div>
      </Section>

      {/* Plan */}
      <Section title="Subscription" subtitle="Your current plan and usage">
        <div className="flex items-center justify-between py-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-100">{planInfo.label} Plan</span>
              <Badge color={user?.plan === 'pro' ? 'cyan' : 'gray'}>{user?.plan?.toUpperCase()}</Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {user?.plan === 'free' ? 'Limited to 3 goals, 10 tasks, 5 habits' : 'Unlimited everything + AI features'}
            </p>
          </div>
          {user?.plan === 'free' && (
            <Button size="sm" onClick={() => window.location.href = '/pricing'}>Upgrade →</Button>
          )}
        </div>
        {user?.plan === 'free' && (
          <div className="grid grid-cols-3 gap-3">
            {[['Goals','3 max'],['Tasks','10 max'],['Habits','5 max']].map(([l,v]) => (
              <div key={l} className="text-center p-3 rounded-lg" style={{ background: '#0a0a12' }}>
                <p className="text-xs text-slate-500">{l}</p>
                <p className="text-sm font-mono text-amber-400 mt-0.5">{v}</p>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Preferences */}
      <Section title="Preferences" subtitle="App behavior settings">
        <div className="flex flex-col gap-4">
          {[
            { label: 'Timezone', value: user?.timezone || 'UTC', hint: 'Used for habit scheduling and analytics' },
          ].map(({ label, value, hint }) => (
            <div key={label}>
              <Input label={label} value={value} readOnly hint={hint} />
            </div>
          ))}
          <div className="flex items-center justify-between py-3 border-t border-[#1e1e30]">
            <div>
              <p className="text-sm text-slate-200">Onboarding tour</p>
              <p className="text-xs text-slate-500 mt-0.5">Reset and show the welcome guide again</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => {
              sessionStorage.removeItem('bos_onboarding_seen');
              toast.success('Onboarding reset — reload the dashboard');
            }}>Reset</Button>
          </div>
        </div>
      </Section>

      {/* Danger zone */}
      <Section title="Account" subtitle="Session and account management">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between py-3 border border-[#1e1e30] rounded-lg px-4">
            <div>
              <p className="text-sm text-slate-200">Sign out</p>
              <p className="text-xs text-slate-500 mt-0.5">End your current session</p>
            </div>
            <Button variant="secondary" size="sm" onClick={async () => { await logout(); window.location.href = '/login'; }}>
              Sign Out
            </Button>
          </div>
          <div className="flex items-center justify-between py-3 border border-red-500/20 rounded-lg px-4"
            style={{ background: 'rgba(255,71,87,.03)' }}>
            <div>
              <p className="text-sm text-red-400">Delete account</p>
              <p className="text-xs text-slate-500 mt-0.5">Permanently remove all data. Cannot be undone.</p>
            </div>
            <Button variant="danger" size="sm"
              onClick={() => toast.error('Contact support to delete your account.')}>
              Delete
            </Button>
          </div>
        </div>
      </Section>

      <p className="text-center text-xs text-slate-600 mt-6 font-mono">
        BuilderOS v1.0.0 · © {new Date().getFullYear()} BuilderOS, Inc.
      </p>
    </div>
  );
};

export default SettingsPage;
