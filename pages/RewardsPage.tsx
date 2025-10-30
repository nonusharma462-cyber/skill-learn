
import React from 'react';
import { User } from '../types';
import Leaderboard from '../components/Leaderboard';
import CertificateCard from '../components/CertificateCard';

interface RewardsPageProps {
  user: User;
  allUsers: User[];
}

const RewardsPage: React.FC<RewardsPageProps> = ({ user, allUsers }) => {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">Your Rewards</h1>

      <div className="text-center bg-primary text-white p-6 rounded-xl shadow-lg mb-8">
        <p className="text-lg">Your Coin Balance</p>
        <p className="text-5xl font-extrabold">{user.coins}</p>
      </div>

      <div className="mb-8">
        <Leaderboard currentUser={user} allUsers={allUsers} />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-700 mb-4 text-center">Your Certificates</h2>
        {user.certificates.length > 0 ? (
          <div className="space-y-6">
            {user.certificates.map(cert => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 bg-white p-6 rounded-xl shadow">
            Complete 3 skills in any category to earn your first certificate!
          </p>
        )}
      </div>
    </div>
  );
};

export default RewardsPage;
