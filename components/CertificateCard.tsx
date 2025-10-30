import React from 'react';
import { Certificate } from '../types';
// FIX: Replaced non-existent SealCheckIcon with existing CheckCircleIcon to resolve import error.
import { CheckCircleIcon } from './icons/Icons';

interface CertificateCardProps {
  certificate: Certificate;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ certificate }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center border-2 border-secondary relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary opacity-20 rounded-full"></div>
      <div className="absolute -bottom-16 -left-12 w-40 h-40 bg-primary opacity-10 rounded-full"></div>
      
      <div className="text-secondary mb-3">
        <CheckCircleIcon className="w-16 h-16"/>
      </div>
      <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-widest">Certificate of Completion</h3>
      <p className="text-xl font-bold text-primary mt-2">{certificate.category}</p>
      <div className="w-20 h-0.5 bg-gray-200 my-4"></div>
      <p className="text-gray-600">This certifies that</p>
      <p className="text-2xl font-bold text-gray-800 my-1">{certificate.userName}</p>
      <p className="text-gray-600">has successfully completed the coursework for the specified category.</p>
      <p className="text-xs text-gray-400 mt-4">Issued on: {certificate.issueDate}</p>
    </div>
  );
};

export default CertificateCard;
