import React from 'react';
import { Skill } from '../types';

interface DailySkillCardProps {
  skill: Skill;
  onSelect: (skill: Skill) => void;
}

const DailySkillCard: React.FC<DailySkillCardProps> = ({ skill, onSelect }) => {
  const getInitials = (title: string) => {
    const words = title.split(' ');
    if (words.length > 1 && words[0].length < 3) {
      return words[1].charAt(0).toUpperCase();
    }
    return title.charAt(0).toUpperCase();
  };
  
  const getCategoryColor = () => {
      const charCodeSum = skill.category.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
      const colors = ['bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-green-500'];
      return colors[charCodeSum % colors.length];
  }

  return (
    <div
      onClick={() => onSelect(skill)}
      className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
    >
      <div className="p-6 flex items-center justify-between">
        <div>
          <span className="inline-block bg-primary bg-opacity-10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-2">
            Skill of the Day
          </span>
          <h3 className="block text-xl leading-tight font-bold text-gray-800">{skill.title}</h3>
          <p className="mt-1 text-gray-500 text-sm">5 min</p>
        </div>
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 ${getCategoryColor()} rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-inner`}>
            {getInitials(skill.title)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailySkillCard;
