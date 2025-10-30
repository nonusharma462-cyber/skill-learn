
import React, { useState } from 'react';
import { XIcon } from '../icons/Icons';
import { Ad } from '../../types';

interface AddAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newAd: Omit<Ad, 'id' | 'status'>) => void;
}

const AddAdModal: React.FC<AddAdModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [adName, setAdName] = useState('');
  const [adId, setAdId] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adName.trim() || !adId.trim()) {
        setError('Both Ad Name and Ad ID are required.');
        return;
    }
    onSubmit({ name: adName, adId: adId });
    handleClose();
  };

  const handleClose = () => {
    setAdName('');
    setAdId('');
    setError(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4" onClick={handleClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">Add New Ad</h2>
          <button onClick={handleClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100">
            <XIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="ad-name" className="block text-sm font-semibold text-gray-700 mb-1">
              Ad Name
            </label>
            <input
              type="text"
              id="ad-name"
              value={adName}
              onChange={(e) => setAdName(e.target.value)}
              required
              autoFocus
              placeholder="e.g., Home Page Banner"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="ad-id" className="block text-sm font-semibold text-gray-700 mb-1">
              Ad ID
            </label>
            <input
              type="text"
              id="ad-id"
              value={adId}
              onChange={(e) => setAdId(e.target.value)}
              required
              placeholder="ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Add Ad
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAdModal;
