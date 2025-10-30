

import React, { useState, useCallback, useMemo } from 'react';
import { Page, User, Skill, Certificate, Category, Service, Payment, PaymentStatus, Currency, ExchangeRates, Review, AdMonkSettings } from './types';
import { MOCK_USER, SKILLS, ALL_USERS, MOCK_SERVICES, MOCK_PAYMENTS, EXCHANGE_RATES, MOCK_REVIEWS, INITIAL_CATEGORIES, INITIAL_ADMONK_SETTINGS } from './constants';
import Navbar from './components/Navbar';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SkillsPage from './pages/SkillsPage';
import ProfilePage from './pages/ProfilePage';
import LessonPage from './pages/LessonPage';
import LoginPage from './pages/LoginPage';
import EarnPage from './pages/EarnPage';
import SellerProfilePage from './pages/SellerProfilePage';
import AdminPanelPage from './pages/AdminPanelPage';
import AdminLoginModal from './components/admin/AdminLoginModal';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [page, setPage] = useState<Page>('home');
  const [allUsers, setAllUsers] = useState<User[]>(ALL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [selectedSeller, setSelectedSeller] = useState<User | null>(null);
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
  const [skills, setSkills] = useState<Skill[]>(SKILLS);
  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminLoginVisible, setIsAdminLoginVisible] = useState(false);
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('USD');
  const [exchangeRates] = useState<ExchangeRates>(EXCHANGE_RATES);
  const [adMonkSettings, setAdMonkSettings] = useState<AdMonkSettings>(INITIAL_ADMONK_SETTINGS);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminAuthenticated(false); // Reset admin auth
  };

  const handleAdminLogin = (password: string) => {
    if (password === 'nonu') {
      setIsAdminAuthenticated(true);
      setIsAdminLoginVisible(false);
      setPage('admin');
    } else {
      alert('Incorrect admin password!');
    }
  };

  const navigate = (page: Page) => {
    if (page === 'admin' && currentUser.isAdmin && !isAdminAuthenticated) {
      setIsAdminLoginVisible(true);
      return; // Stop navigation until password is entered
    }
    setPage(page);
    setSelectedSkill(null);
    setSelectedSeller(null);
  };

  const viewSkill = (skill: Skill) => {
    setSelectedSkill(skill);
  };
  
  const viewSeller = (seller: User) => {
    setSelectedSeller(seller);
  };

  const completeSkill = useCallback((skill: Skill) => {
    if (currentUser.completedSkillIds.includes(skill.id)) {
      alert("You've already completed this skill!");
      return;
    }

    setCurrentUser(prevUser => {
      const updatedUser = {
        ...prevUser,
        coins: prevUser.coins + skill.coins,
        completedSkillIds: [...prevUser.completedSkillIds, skill.id],
      };

      const completedSkills = skills.filter(s => updatedUser.completedSkillIds.includes(s.id));
      const skillsByCategory = completedSkills.reduce((acc, s) => {
        acc[s.category] = (acc[s.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const newCertificates: Certificate[] = [];
      for (const category in skillsByCategory) {
        const cat = category as Category;
        const hasCertificate = prevUser.certificates.some(c => c.category === cat);
        if (skillsByCategory[cat] >= 3 && !hasCertificate) {
          newCertificates.push({
            id: `cert-${Date.now()}-${cat}`,
            userName: prevUser.name,
            category: cat,
            issueDate: new Date().toISOString().split('T')[0],
          });
        }
      }
      
      if (newCertificates.length > 0) {
        alert(`Congratulations! You've earned a new certificate in ${newCertificates.map(c => c.category).join(', ')}!`);
      }
      
      const finalUser = {
        ...updatedUser,
        certificates: [...updatedUser.certificates, ...newCertificates],
      };
      
      setAllUsers(prevAll => prevAll.map(u => u.id === finalUser.id ? finalUser : u));
      return finalUser;
    });

    setSelectedSkill(null);
    setPage('skills');
  }, [currentUser.completedSkillIds, skills]);
  
  const handleCreateService = (serviceData: Omit<Service, 'id' | 'sellerId'>) => {
    const newService: Service = {
      ...serviceData,
      id: `service-${Date.now()}`,
      sellerId: currentUser.id,
    };
    setServices(prevServices => [newService, ...prevServices]);
    alert('Your new service has been published!');
  };

  const handleCreateSkill = (skillData: Omit<Skill, 'id'>) => {
    const newSkill: Skill = {
      ...skillData,
      id: Date.now(),
    };
    setSkills(prevSkills => [newSkill, ...prevSkills]);
    alert('New skill has been created and published!');
  };

  const handleUpdatePayment = (paymentId: string, status: PaymentStatus) => {
    setPayments(prevPayments => prevPayments.map(p => p.id === paymentId ? { ...p, status } : p));
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setAllUsers(prevAll => prevAll.map(u => u.id === updatedUser.id ? updatedUser : u));
    alert('Your information has been updated!');
  };

  const handleCreatePayment = (paymentData: Omit<Payment, 'id' | 'currency'>) => {
    const newPayment: Payment = {
      ...paymentData,
      id: `pay-${Date.now()}`,
      currency: currentCurrency,
    };
    setPayments(prev => [newPayment, ...prev]);
    alert('Payment submitted! The seller will be notified to verify.');
  };

  const handleAddReview = (reviewData: Omit<Review, 'id' | 'date' | 'reviewerId'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      reviewerId: currentUser.id,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews(prev => [newReview, ...prev]);
    alert('Thank you for your review!');
  };

  const handleAddCategory = (newCategoryName: string) => {
    // Validation is now handled in the modal, making this function simpler.
    setCategories(prev => [...prev, newCategoryName]);
  };
  
  const handleUpdateAdMonkSettings = (settings: AdMonkSettings) => {
    setAdMonkSettings(settings);
    alert('AdMonk settings have been updated!');
  };

  const goBackFromLesson = () => {
    setSelectedSkill(null);
  };

  const goBackFromSeller = () => {
    setSelectedSeller(null);
  };

  const goToSkillsPage = () => navigate('skills');
  
  const serviceProviders = useMemo(() => allUsers.filter(u => u.completedSkillIds.length > 0 && u.id !== currentUser.id), [allUsers, currentUser.id]);

  const renderPage = () => {
    if (selectedSkill) {
      return <LessonPage skill={selectedSkill} onComplete={completeSkill} onBack={goBackFromLesson} isCompleted={currentUser.completedSkillIds.includes(selectedSkill.id)} />;
    }
    if (selectedSeller) {
      const sellerServices = services.filter(s => s.sellerId === selectedSeller.id);
      return <SellerProfilePage seller={selectedSeller} allUsers={allUsers} reviews={reviews} currentUser={currentUser} onBack={goBackFromSeller} services={sellerServices} onCreatePayment={handleCreatePayment} currentCurrency={currentCurrency} exchangeRates={exchangeRates} />;
    }
    if (page === 'admin') {
      if (!currentUser.isAdmin || !isAdminAuthenticated) {
        return <HomePage skills={skills} onSelectSkill={viewSkill} onGoToSkills={goToSkillsPage} completedSkillIds={currentUser.completedSkillIds} adMonkSettings={adMonkSettings} />;
      }
      return <AdminPanelPage 
        allUsers={allUsers}
        skills={skills}
        services={services}
        payments={payments}
        categories={categories}
        adMonkSettings={adMonkSettings}
        onCreateSkill={handleCreateSkill}
        onAddCategory={handleAddCategory}
        onUpdatePayment={handleUpdatePayment}
        onUpdateAdMonkSettings={handleUpdateAdMonkSettings}
        currentCurrency={currentCurrency}
        exchangeRates={exchangeRates}
      />;
    }

    switch (page) {
      case 'home':
        return <HomePage skills={skills} onSelectSkill={viewSkill} onGoToSkills={goToSkillsPage} completedSkillIds={currentUser.completedSkillIds} adMonkSettings={adMonkSettings} />;
      case 'skills':
        return <SkillsPage skills={skills} onSelectSkill={viewSkill} completedSkillIds={currentUser.completedSkillIds} categories={categories} />;
      case 'earn':
        return <EarnPage providers={serviceProviders} services={services} reviews={reviews} onSelectSeller={viewSeller} currentUser={currentUser} onCreateService={handleCreateService} categories={categories} />;
      case 'profile':
        // FIX: Replaced `onLogout` with the defined `handleLogout` function to resolve a "Cannot find name" error.
        return <ProfilePage user={currentUser} skills={skills} payments={payments} reviews={reviews} onAddReview={handleAddReview} onLogout={handleLogout} onCreateService={handleCreateService} onUpdateUser={handleUpdateUser} currentCurrency={currentCurrency} exchangeRates={exchangeRates}/>;
      default:
        return <HomePage skills={skills} onSelectSkill={viewSkill} onGoToSkills={goToSkillsPage} completedSkillIds={currentUser.completedSkillIds} adMonkSettings={adMonkSettings} />;
    }
  };
  
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <Header currentUser={currentUser} currentCurrency={currentCurrency} onCurrencyChange={setCurrentCurrency} exchangeRates={exchangeRates} />
      <main className="pb-20 pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {renderPage()}
        </div>
      </main>
      <Navbar activePage={page} navigate={navigate} currentUser={currentUser} />
      {isAdminLoginVisible && (
        <AdminLoginModal
          onClose={() => setIsAdminLoginVisible(false)}
          onSubmit={handleAdminLogin}
        />
      )}
    </div>
  );
};

export default App;