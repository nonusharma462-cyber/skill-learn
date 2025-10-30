
import React, { useState } from 'react';
import { User, Service, Payment, Review } from '../types';
import { ArrowLeftIcon, ImageCarouselIcon } from '../components/icons/Icons';
import { SKILLS } from '../constants';
import ChatWindow from '../components/ChatWindow';
import PurchaseModal from '../components/PurchaseModal';
import { formatCurrency } from '../utils/currency';
import StarRating from '../components/StarRating';
import ReviewCard from '../components/ReviewCard';

interface SellerProfilePageProps {
  seller: User;
  allUsers: User[];
  reviews: Review[];
  currentUser: User;
  onBack: () => void;
  services: Service[];
  onCreatePayment: (paymentData: Omit<Payment, 'id' | 'currency'>) => void;
  currentCurrency: any;
  exchangeRates: any;
}

const SellerProfilePage: React.FC<SellerProfilePageProps> = ({ seller, allUsers, reviews, currentUser, onBack, services, onCreatePayment, currentCurrency, exchangeRates }) => {
  const sellerSkills = SKILLS.filter(s => seller.completedSkillIds.includes(s.id));
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  const sellerReviews = reviews.filter(r => r.sellerId === seller.id);
  const avgRating = sellerReviews.length > 0 ? sellerReviews.reduce((sum, r) => sum + r.rating, 0) / sellerReviews.length : 0;

  const handlePurchaseClick = (service: Service) => {
    if(!seller.upiId) {
        alert("This seller has not set up their payment details yet.");
        return;
    }
    setSelectedService(service);
    setPurchaseModalOpen(true);
  };

  return (
    <div className="py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-primary font-semibold mb-4 hover:underline">
        <ArrowLeftIcon />
        Back to Experts
      </button>

      <div className="space-y-8">
        {/* Profile Header */}
        <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <img className="w-24 h-24 rounded-full shadow-md border-4 border-white mx-auto -mt-16" src={seller.avatarUrl} alt={seller.name} />
            <h1 className="text-3xl font-bold text-gray-800 mt-4">{seller.name}</h1>
            <p className="text-gray-500">{seller.email}</p>
            <p className="text-center text-gray-600 mt-2 max-w-md mx-auto">{seller.bio}</p>
        </div>
        
        {/* Reviews & Ratings */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Reviews & Ratings</h2>
          {sellerReviews.length > 0 ? (
            <div>
              <div className="flex items-center justify-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                <div className="text-5xl font-bold text-primary">{avgRating.toFixed(1)}</div>
                <div>
                  <StarRating rating={avgRating} size="w-7 h-7" />
                  <p className="text-gray-500 text-sm">Based on {sellerReviews.length} reviews</p>
                </div>
              </div>
              <div className="space-y-4">
                {sellerReviews.map(review => {
                  const reviewer = allUsers.find(u => u.id === review.reviewerId);
                  return reviewer ? <ReviewCard key={review.id} review={review} reviewer={reviewer} /> : null;
                })}
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">This seller doesn't have any reviews yet.</p>
          )}
        </div>

        {/* Verified Skills */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Verified Skills</h2>
          <div className="flex flex-wrap gap-3">
             {sellerSkills.map(skill => (
              <div key={skill.id} className="flex items-center bg-gray-100 p-2 rounded-lg">
                <img src={skill.thumbnailUrl} alt={skill.title} className="w-8 h-8 rounded-md object-cover mr-3" />
                <div>
                  <h4 className="font-semibold text-sm text-gray-800">{skill.title}</h4>
                  <p className="text-xs text-gray-500">{skill.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Services */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">Services Offered</h2>
            {services.length > 0 ? (
                <div className="space-y-6">
                    {services.map(service => (
                        <div key={service.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="p-4">
                                <div className="flex justify-between items-start gap-4">
                                    <h3 className="font-bold text-primary text-lg flex-1">{service.title}</h3>
                                    {service.price && <p className="text-xl font-bold text-gray-800 bg-secondary px-3 py-1 rounded-md whitespace-nowrap">{formatCurrency(service.price, currentCurrency, exchangeRates)}</p>}
                                </div>
                                <p className="text-gray-600 mt-2">{service.description}</p>
                            </div>
                            {service.portfolioImageUrls.length > 0 && (
                                <div className="p-4 bg-gray-50 border-t">
                                     <h4 className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2"><ImageCarouselIcon className="w-5 h-5" /> Portfolio</h4>
                                     <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                                        {service.portfolioImageUrls.map((url, index) => (
                                            <a key={index} href={url} target="_blank" rel="noopener noreferrer">
                                                <img src={url} alt={`Portfolio for ${service.title} #${index+1}`} className="w-full h-24 object-cover rounded-md cursor-pointer hover:scale-105 transition-transform border" />
                                            </a>
                                        ))}
                                     </div>
                                </div>
                            )}
                            {service.price && (
                                <div className="p-4 border-t bg-gray-50">
                                    <button onClick={() => handlePurchaseClick(service)} className="w-full bg-primary text-white font-bold py-2 rounded-lg hover:bg-primary-dark transition-colors">
                                        Purchase Service
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500">This user has not listed any services yet.</p>
            )}
        </div>

        {/* Free Chat */}
        <ChatWindow currentUser={currentUser} seller={seller} />
        
      </div>
      
      {purchaseModalOpen && selectedService && (
        <PurchaseModal 
            isOpen={purchaseModalOpen}
            onClose={() => setPurchaseModalOpen(false)}
            seller={seller}
            service={selectedService}
            currentUser={currentUser}
            onCreatePayment={onCreatePayment}
            currentCurrency={currentCurrency}
            exchangeRates={exchangeRates}
        />
      )}
    </div>
  );
};

export default SellerProfilePage;