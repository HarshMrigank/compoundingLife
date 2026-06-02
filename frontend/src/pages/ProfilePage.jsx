import React, { useState } from 'react';
import { User, Mail, Shield, Camera, Save } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/ui/Card';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    bio: user?.bio || 'I am on a quest to level up my life.',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage({ type: '', text: '' });
    
    try {
      // Assuming updateProfile is available in AuthContext or use an API call here
      // await updateProfile(formData);
      
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setSaveMessage({ type: 'error', text: 'Failed to update profile.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-white mb-6">Character Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Character Avatar & Level */}
        <Card className="md:col-span-1 flex flex-col items-center text-center p-6 h-fit">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-blue-500 p-1">
              <div className="w-full h-full rounded-full bg-dark border-4 border-dark flex items-center justify-center text-5xl">
                🧙‍♂️
              </div>
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-dark-lighter border border-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
              <Camera size={16} />
            </button>
          </div>
          
          <h2 className="text-xl font-bold text-white mb-1">{user?.username || 'Player'}</h2>
          <p className="text-primary font-medium mb-4">Level 12 Wanderer</p>
          
          <div className="w-full text-left mb-6">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-400">XP Progress</span>
              <span className="text-gray-300">2,450 / 3,000</span>
            </div>
            <div className="w-full h-2 bg-dark-lighter rounded-full overflow-hidden">
              <div className="h-full bg-primary w-3/4"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-dark-lighter rounded-lg p-3 border border-gray-800">
              <div className="text-gray-400 text-xs uppercase font-bold mb-1">Joined</div>
              <div className="text-white text-sm font-medium">Oct 2023</div>
            </div>
            <div className="bg-dark-lighter rounded-lg p-3 border border-gray-800">
              <div className="text-gray-400 text-xs uppercase font-bold mb-1">Rank</div>
              <div className="text-white text-sm font-medium">Gold III</div>
            </div>
          </div>
        </Card>

        {/* Profile Details Form */}
        <Card className="md:col-span-2">
          <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-800 pb-4">Account Details</h3>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-500" />
                  </div>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-500" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Bio / Quest Statement</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 bg-dark border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-colors resize-none"
                ></textarea>
              </div>
            </div>
            
            {saveMessage.text && (
              <div className={`p-3 rounded-lg text-sm ${saveMessage.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {saveMessage.text}
              </div>
            )}

            <div className="pt-4 border-t border-gray-800 flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="bg-primary hover:bg-primary-dark text-dark px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-dark border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Save size={18} />
                )}
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </Card>

        {/* Security Settings */}
        <Card className="md:col-span-3">
          <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-800 pb-4 flex items-center gap-2">
            <Shield size={20} className="text-primary" />
            Security
          </h3>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-dark border border-gray-800 rounded-lg">
            <div>
              <h4 className="text-white font-medium mb-1">Password</h4>
              <p className="text-sm text-gray-400">Last changed 3 months ago</p>
            </div>
            <button className="px-4 py-2 border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white rounded-lg transition-colors text-sm font-medium">
              Update Password
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
