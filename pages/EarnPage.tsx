
import React, { useState, useMemo } from 'react';
import { User, Category, Service, Review } from '../types';
import SellerCard from '../components/SellerCard';
import ServiceForm from '../components/ServiceForm';
import { SKILLS } from '../constants';
import { PlusIcon, XIcon, ChevronDownIcon } from '../components/icons/Icons';

interface EarnPageProps {
  providers: User[];
  services: Service[];
  reviews: Review[];
  onSelectSeller: (seller: User) => void;
  currentUser: User;
  onCreateService: (serviceData: Omit<Service, 'id' | 'sellerId'>) => void;
  categories: Category[];
}

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-scale-in">
                <style>{`
                  @keyframes scale-in {
                    0% { transform: scale(0.95); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                  }
                  .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
                `}</style>
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100">
                        <XIcon />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
};

const EarnPage: React.FC<EarnPageProps> = ({ providers, services, reviews, onSelectSeller, currentUser, onCreateService, categories }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isCreateServiceModalOpen, setCreateServiceModalOpen] = useState(false);
  
  const canOfferServices = currentUser.completedSkillIds.length > 0;
  const userCompletedSkills = useMemo(() => SKILLS.filter(skill => currentUser.completedSkillIds.includes(skill.id)), [currentUser.completedSkillIds]);

  const filterCategories: ('All' | Category)[] = ['All', ...categories];

  const filteredProviders = useMemo(() => {
    return providers.filter(provider => {
      const providerSkills = SKILLS.filter(s => provider.completedSkillIds.includes(s.id));
      
      const matchesCategory = selectedCategory === 'All' || providerSkills.some(s => s.category === selectedCategory);
      
      const matchesSearch = 
        provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        providerSkills.some(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [providers, searchTerm, selectedCategory]);

  const handleServiceFormSubmit = (serviceData: Omit<Service, 'id' | 'sellerId'>) => {
    onCreateService(serviceData);
    setCreateServiceModalOpen(false);
  };

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Hire an Expert</h1>
      <p className="text-center text-gray-500 mb-8">Find skilled professionals to help you with your projects.</p>

      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <input
          type="text"
          placeholder="Search by name, skill, or keyword..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Search for experts"
        />
        <div className="relative">
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as Category | 'All')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-white pr-10"
            aria-label="Filter by skill category"
          >
            {filterCategories.map(category => (
              <option key={category} value={category}>
                {category === 'All' ? 'All Skill Categories' : category}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
            <ChevronDownIcon className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredProviders.length > 0 ? (
          filteredProviders.map(provider => {
            const providerServices = services.filter(s => s.sellerId === provider.id);
            return (
                <SellerCard 
                    key={provider.id} 
                    seller={provider} 
                    services={providerServices}
                    reviews={reviews}
                    onSelect={onSelectSeller}
                />
            )
          })
        ) : (
          <p className="text-center text-gray-500 md:col-span-2">No experts found. Try a different search or filter.</p>
        )}
      </div>

       {canOfferServices && (
          <button
              onClick={() => setCreateServiceModalOpen(true)}
              className="fixed bottom-24 right-6 bg-secondary text-yellow-900 rounded-full p-4 shadow-lg hover:bg-secondary-dark transform hover:scale-110 transition-transform duration-200 z-40"
              aria-label="Create a new service"
          >
              <PlusIcon className="w-8 h-8" />
          </button>
      )}

      <Modal
        isOpen={isCreateServiceModalOpen}
        onClose={() => setCreateServiceModalOpen(false)}
        title="Create a New Service"
      >
        <ServiceForm
            userSkills={userCompletedSkills}
            onCancel={() => setCreateServiceModalOpen(false)}
            onSubmit={handleServiceFormSubmit}
        />
      </Modal>
    </div>
  );
};

export default EarnPage;