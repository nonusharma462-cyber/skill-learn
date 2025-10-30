import React from 'react';

interface AdBannerProps {
  adId: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ adId }) => {
  return (
    <div className="bg-gray-200 border border-gray-300 rounded-lg p-4 text-center">
      <p className="text-sm font-semibold text-gray-600">Advertisement</p>
      <p className="text-xs text-gray-400 mt-1">
        Placeholder for Ad ID: <span className="font-mono">{adId}</span>
      </p>
    </div>
  );
};

export default AdBanner;