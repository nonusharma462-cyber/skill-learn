
import React from 'react';
import { User } from '../types';

interface LeaderboardProps {
    currentUser: User;
    allUsers: User[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({currentUser, allUsers}) => {
  
  const sortedUsers = [...allUsers].sort((a, b) => b.coins - a.coins);
  const topUsers = sortedUsers.slice(0, 5);
  
  const isCurrentUserInTop = topUsers.some(u => u.id === currentUser.id);
  
  let displayUsers = [...topUsers];

  if (!isCurrentUserInTop) {
      // Replace the last user with the current user if they are not in top 5
      displayUsers.pop();
      displayUsers.push(currentUser);
      displayUsers.sort((a, b) => b.coins - a.coins);
  }


  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Top Learners</h3>
      <ul className="space-y-4">
        {displayUsers.map((user) => (
          <li
            key={user.id}
            className={`flex items-center p-3 rounded-lg transition-all ${
              user.id === currentUser.id ? 'bg-secondary bg-opacity-30 scale-105 shadow-md' : 'bg-gray-50'
            }`}
          >
            <span className="font-bold text-lg text-gray-500 w-6">{sortedUsers.findIndex(u => u.id === user.id) + 1}</span>
            <img className="w-10 h-10 rounded-full mx-4" src={user.avatarUrl} alt={user.name} />
            <span className="font-semibold text-gray-800 flex-grow">{user.name}</span>
            <span className="font-bold text-primary">{user.coins} Coins</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
