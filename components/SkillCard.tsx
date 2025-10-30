
import React from 'react';
import { Skill } from '../types';
import { CheckCircleIcon } from './icons/Icons';

interface SkillCardProps {
  skill: Skill;
  onSelect: (skill: Skill) => void;
  isCompleted: boolean;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill, onSelect, isCompleted }) => {
  return (
    <div
      onClick={() => onSelect(skill)}
      className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 cursor-pointer relative"
    >
      {isCompleted && (
        <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 z-10">
          <CheckCircleIcon />
        </div>
      )}
      <div className="relative">
        <img className="h-40 w-full object-cover" src={skill.thumbnailUrl} alt={skill.title} />
        {isCompleted && <div className="absolute inset-0 bg-black bg-opacity-30"></div>}
      </div>
      <div className="p-4">
        <div className="uppercase tracking-wide text-sm text-primary font-semibold">{skill.category}</div>
        <h3 className="block mt-1 text-lg leading-tight font-bold text-black">{skill.title}</h3>
        <p className="mt-2 text-gray-500 text-sm">{skill.description}</p>
      </div>
    </div>
  );
};

export default SkillCard;
