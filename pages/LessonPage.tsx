import React from 'react';
import { Skill } from '../types';
import { ArrowLeftIcon } from '../components/icons/Icons';

interface LessonPageProps {
  skill: Skill;
  onComplete: (skill: Skill) => void;
  onBack: () => void;
  isCompleted: boolean;
}

const LessonPage: React.FC<LessonPageProps> = ({ skill, onComplete, onBack, isCompleted }) => {
  return (
    <div className="py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-primary font-semibold mb-4 hover:underline">
        <ArrowLeftIcon />
        Back to Skills
      </button>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="aspect-w-16 aspect-h-9 bg-black">
          {skill.videoUrl.includes('youtube.com') ? (
            <iframe 
              src={skill.videoUrl}
              title={skill.title} 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full"
            >
            </iframe>
          ) : (
             <video
              src={skill.videoUrl}
              controls
              className="w-full h-full"
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">{skill.category}</p>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">{skill.title}</h1>
            </div>
            <div className="text-center bg-secondary text-yellow-900 font-bold px-4 py-2 rounded-lg">
                +{skill.coins} Coins
            </div>
          </div>
          <p className="mt-4 text-gray-600">{skill.longDescription}</p>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">Your Challenge</h2>
            <p className="mt-2 text-gray-600">{skill.challenge}</p>
          </div>

          <div className="mt-8">
            <button 
              onClick={() => onComplete(skill)} 
              disabled={isCompleted}
              className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-colors duration-300 ${
                isCompleted 
                  ? 'bg-green-500 cursor-not-allowed' 
                  : 'bg-primary hover:bg-primary-dark'
              }`}
            >
              {isCompleted ? 'Completed!' : 'Mark as Complete & Earn Coins'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPage;