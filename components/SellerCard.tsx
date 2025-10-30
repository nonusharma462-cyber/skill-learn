
import React from 'react';
import { User, Service, Review } from '../types';
import { SKILLS } from '../constants';
import StarRating from './StarRating';

interface SellerCardProps {
  seller: User;
  services: Service[];
  reviews: Review[];
  onSelect: (seller: User) => void;
}

const SellerCard: React.FC<SellerCardProps> = ({ seller, services, reviews, onSelect }) => {
  const completedSkills = SKILLS.filter(s => seller.completedSkillIds.includes(s.id));
  const skillBadges = [...new Set(completedSkills.map(s => s.category))];
  
  const sellerReviews = reviews.filter(r => r.sellerId === seller.id);
  const avgRating = sellerReviews.length > 0 ? sellerReviews.reduce((sum, r) => sum + r.rating, 0) / sellerReviews.length : 0;

  return (
    <div 
        onClick={() => onSelect(seller)}
        className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer group"
    >
      <div className="p-6">
        <div className="flex items-start">
          <img className="w-20 h-20 rounded-full shadow-md border-4 border-white object-cover" src={seller.avatarUrl} alt={seller.name} />
          <div className="ml-4 flex-1">
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors">{seller.name}</h3>
            {sellerReviews.length > 0 && (
                <div className="flex items-center gap-2 mt-1">
                    <StarRating rating={avgRating} />
                    <span className="text-sm text-gray-500">({avgRating.toFixed(1)} from {sellerReviews.length} reviews)</span>
                </div>
            )}
            <p className="text-gray-600 text-sm mt-1 line-clamp-2 min-h-[40px]">{seller.bio}</p>
          </div>
        </div>
        
        <div className="mt-4">
            <h4 className="text-sm font-semibold text-gray-500 mb-2">Verified Skills</h4>
            <div className="flex flex-wrap gap-2">
              {skillBadges.length > 0 ? skillBadges.map(category => (
                <span key={category} className="px-3 py-1 text-xs font-semibold text-primary bg-blue-100 rounded-full">
                  {category}
                </span>
              )) : <p className="text-sm text-gray-400">No skills listed yet.</p>}
            </div>
        </div>

        {services.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-500 mb-2">Top Services</h4>
                <ul className="space-y-1 text-sm text-gray-700">
                    {services.slice(0, 2).map(service => (
                        <li key={service.id} className="truncate">
                           - {service.title}
                        </li>
                    ))}
                </ul>
            </div>
        )}
      </div>

      <div className="mt-auto p-4 bg-gray-50 group-hover:bg-primary transition-colors duration-300">
        <p className="w-full text-center text-primary font-bold group-hover:text-white transition-colors duration-300">
          View Profile & Chat
        </p>
      </div>
    </div>
  );
};

export default SellerCard;