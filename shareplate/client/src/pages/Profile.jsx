import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { authAPI } from '@/lib/api';
import { cn, getInitials } from '@/lib/utils';
import { User, Mail, Phone, MapPin, Shield, Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '', address: user?.address || { street: '', city: '', state: '' },
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await authAPI.updateProfile(form);
      updateUser(res.data);
      toast.success('Profile updated');
    } catch {}
    setSaving(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display mb-8">Profile</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="card p-6 text-center sticky top-24">
              <div className="w-20 h-20 rounded-full gradient-green flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {user?.photoURL ? <img src={user.photoURL} className="w-20 h-20 rounded-full object-cover" /> : getInitials(user?.name)}
              </div>
              <h2 className="text-xl font-bold font-display">{user?.name}</h2>
              <p className="text-gray-500 text-sm">{user?.email}</p>
              <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-medium capitalize">
                <Shield className="w-3 h-3" /> {user?.role?.replace('_', ' ')}
              </div>
              <div className="mt-4 text-left space-y-2 text-sm text-gray-500">
                <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {user?.email}</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> {user?.phone || 'Not set'}</p>
                <p className="flex items-center gap-2"><User className="w-4 h-4" /> {user?.totalDonations || 0} donations</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="card p-6">
              <h3 className="font-semibold mb-6">Edit Profile</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name</label>
                  <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Phone</label>
                  <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Street Address</label>
                  <input className="input-field" value={form.address.street} onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">City</label>
                    <input className="input-field" value={form.address.city} onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">State</label>
                    <input className="input-field" value={form.address.state} onChange={(e) => setForm({ ...form, address: { ...form.address, state: e.target.value } })} />
                  </div>
                </div>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Saving...</> : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
