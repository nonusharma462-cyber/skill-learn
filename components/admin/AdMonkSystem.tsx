
import React, { useState, useEffect } from 'react';
import { AdMonkSettings, Ad } from '../../types';
import ToggleSwitch from '../ToggleSwitch';
import { PlusIcon, TrashIcon } from '../icons/Icons';
import AddAdModal from './AddAdModal';

interface AdMonkSystemProps {
  settings: AdMonkSettings;
  onUpdateSettings: (settings: AdMonkSettings) => void;
}

const AdMonkSystem: React.FC<AdMonkSystemProps> = ({ settings, onUpdateSettings }) => {
  const [currentSettings, setCurrentSettings] = useState<AdMonkSettings>(settings);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setCurrentSettings(settings);
  }, [settings]);

  const handleAppIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentSettings(prev => ({ ...prev, appId: e.target.value }));
  };

  const handleAddAd = (newAd: Omit<Ad, 'id' | 'status'>) => {
    const ad: Ad = {
        ...newAd,
        id: `ad-${Date.now()}`,
        status: 'active',
    };
    setCurrentSettings(prev => ({ ...prev, ads: [...prev.ads, ad] }));
  };

  const handleDeleteAd = (adId: string) => {
    if (window.confirm('Are you sure you want to delete this ad?')) {
        setCurrentSettings(prev => ({ ...prev, ads: prev.ads.filter(ad => ad.id !== adId) }));
    }
  };

  const handleToggleAdStatus = (adId: string, newStatus: boolean) => {
    setCurrentSettings(prev => ({
        ...prev,
        ads: prev.ads.map(ad => ad.id === adId ? { ...ad, status: newStatus ? 'active' : 'inactive' } : ad)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(currentSettings);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">AdMonk System</h2>
        <button
            onClick={handleSubmit}
            className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors"
        >
            Save Changes
        </button>
      </div>
      
      <div className="space-y-6">
        {/* App ID Input */}
        <div>
          <label htmlFor="appId" className="block text-sm font-semibold text-gray-700 mb-1">
            AdMonk App ID
          </label>
          <input
            type="text"
            id="appId"
            name="appId"
            value={currentSettings.appId}
            onChange={handleAppIdChange}
            placeholder="ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Ads Table */}
        <div>
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-700">Managed Ads</h3>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 text-sm bg-secondary text-yellow-900 font-bold py-1 px-3 rounded-lg hover:bg-secondary-dark transition-colors"
                >
                    <PlusIcon className="w-4 h-4" />
                    Add New Ad
                </button>
            </div>
            <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full bg-white text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left font-semibold text-gray-600 p-3">Ad Name</th>
                            <th className="text-left font-semibold text-gray-600 p-3">Ad ID</th>
                            <th className="text-left font-semibold text-gray-600 p-3">Status</th>
                            <th className="text-center font-semibold text-gray-600 p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {currentSettings.ads.map(ad => (
                            <tr key={ad.id}>
                                <td className="p-3 font-medium">{ad.name}</td>
                                <td className="p-3 font-mono text-gray-600">{ad.adId}</td>
                                <td className="p-3">
                                    <ToggleSwitch
                                        checked={ad.status === 'active'}
                                        onChange={(isChecked) => handleToggleAdStatus(ad.id, isChecked)}
                                    />
                                </td>
                                <td className="p-3 text-center">
                                    <button onClick={() => handleDeleteAd(ad.id)} className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50">
                                        <TrashIcon />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {currentSettings.ads.length === 0 && (
                    <p className="text-center text-gray-500 py-6">No ads have been added yet.</p>
                )}
            </div>
        </div>
      </div>
      <AddAdModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddAd}
      />
    </div>
  );
};

export default AdMonkSystem;
