import React, { useState, useEffect } from 'react';
import { Skill, AdMonkSettings } from '../types';
import DailySkillCard from '../components/DailySkillCard';
import AdBanner from '../components/AdBanner';

interface HomePageProps {
  skills: Skill[];
  onSelectSkill: (skill: Skill) => void;
  onGoToSkills: () => void;
  completedSkillIds: number[];
  adMonkSettings: AdMonkSettings;
}

// Placeholder components to replicate the 3D graphic from the image
const BookIcon = () => (
    <div className="relative w-40 h-52 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg shadow-2xl transform -rotate-12 z-10 p-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-lg">
        <div style={{width: 0, height: 0, borderTop: '1rem solid transparent', borderLeft: '1.5rem solid #007BFF', borderBottom: '1rem solid transparent', marginLeft: '0.25rem'}}></div>
      </div>
      <div className="absolute bottom-0 left-4 w-6 h-8 bg-secondary rounded-b-sm"></div>
    </div>
);
const LightbulbIcon = () => (
    <div className="absolute top-10 -left-12 w-20 h-28 transform rotate-12">
        <div className="w-20 h-20 bg-secondary rounded-full shadow-lg"></div>
        <div className="w-12 h-8 bg-gray-400 mx-auto rounded-b-lg -mt-2"></div>
    </div>
);
const CoinIcon = () => (
     <div className="absolute top-20 -right-12 w-24 h-24 bg-secondary rounded-full shadow-2xl flex items-center justify-center text-yellow-900 text-5xl font-bold transform rotate-12 z-20 border-4 border-white/50">
        $
    </div>
);
const CertificateIcon = () => (
     <div className="absolute bottom-4 -right-8 w-32 h-40 bg-white/90 backdrop-blur-sm border border-white/50 rounded-lg shadow-2xl p-4 transform rotate-12 z-0">
        <div className="w-full h-2 bg-gray-300 mt-4 rounded-full"></div>
        <div className="w-3/4 h-2 bg-gray-300 mt-3 rounded-full"></div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-secondary rounded-full flex items-center justify-center border-2 border-white">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
     </div>
);


const HomePage: React.FC<HomePageProps> = ({ skills, onSelectSkill, onGoToSkills, adMonkSettings }) => {
  const [dailySkill, setDailySkill] = useState<Skill | null>(null);

  useEffect(() => {
    // Deterministic daily skill based on day of the year
    if (skills.length > 0) {
      const today = new Date();
      const start = new Date(today.getFullYear(), 0, 0);
      const diff = (today.getTime() - start.getTime()) + ((start.getTimezoneOffset() - today.getTimezoneOffset()) * 60 * 1000);
      const oneDay = 1000 * 60 * 60 * 24;
      const day = Math.floor(diff / oneDay);
      const index = day % skills.length;
      setDailySkill(skills[index]);
    }
  }, [skills]);

  const activeBannerAd = adMonkSettings.ads.find(ad => ad.status === 'active' && ad.name.toLowerCase().includes('banner'));

  return (
    <div>
      <div className="bg-primary rounded-2xl shadow-lg p-8 md:p-12 text-white overflow-hidden">
        <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
            {/* Text Content */}
            <div className="relative z-10 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                Learn Fast. Earn Smart.
              </h1>
              <p className="mt-4 text-lg md:text-xl text-blue-100 max-w-md mx-auto md:mx-0">
                Learn short, practical skills and start earning rewards.
              </p>
              <div className="mt-8">
                <button
                  onClick={onGoToSkills}
                  className="bg-white text-primary font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-100 transition-transform duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Get Started
                </button>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="hidden md:flex justify-center items-center h-80 relative mt-12 md:mt-0">
                <div className="relative">
                    <CertificateIcon />
                    <CoinIcon />
                    <LightbulbIcon />
                    <BookIcon />
                </div>
            </div>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Daily Skill</h2>
        {dailySkill ? (
          <DailySkillCard skill={dailySkill} onSelect={onSelectSkill} />
        ) : (
           // Placeholder for Daily Skill Card
           <div className="bg-white p-6 rounded-xl shadow-md animate-pulse">
             <div className="flex justify-between items-center">
               <div className="w-2/3 space-y-3">
                   <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                   <div className="h-6 bg-gray-200 rounded w-full"></div>
                   <div className="h-4 bg-gray-200 rounded w-1/4"></div>
               </div>
               <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
             </div>
           </div>
        )}
      </section>

      <section className="mt-8">
        {activeBannerAd && <AdBanner adId={activeBannerAd.adId} />}
      </section>
    </div>
  );
};
export default HomePage;