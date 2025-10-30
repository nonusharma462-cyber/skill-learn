

import React, { useState } from 'react';
import { User, Skill, Service, Payment, PaymentStatus, Currency, ExchangeRates, Category, AdMonkSettings } from '../types';
import { DashboardIcon, BookOpenIcon, ClipboardCheckIcon, CreditCardIcon, CurrencyDollarIcon } from '../components/icons/Icons';
import AdminDashboard from '../components/admin/Dashboard';
import CourseManagement from '../components/admin/CourseManagement';
import TestManagement from '../components/admin/TestManagement';
import PaymentManagement from '../components/admin/PaymentManagement';
import AdMonkSystem from '../components/admin/AdMonkSystem';

type AdminTab = 'dashboard' | 'skills' | 'tests' | 'payments' | 'ads';

interface AdminPanelPageProps {
  allUsers: User[];
  skills: Skill[];
  services: Service[];
  payments: Payment[];
  categories: Category[];
  adMonkSettings: AdMonkSettings;
  onCreateSkill: (skillData: Omit<Skill, 'id'>) => void;
  onAddCategory: (categoryName: string) => void;
  onUpdatePayment: (paymentId: string, status: PaymentStatus) => void;
  onUpdateAdMonkSettings: (settings: AdMonkSettings) => void;
  currentCurrency: Currency;
  exchangeRates: ExchangeRates;
}

const AdminPanelPage: React.FC<AdminPanelPageProps> = (props) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard users={props.allUsers} services={props.services} payments={props.payments} />;
      case 'skills':
        return <CourseManagement skills={props.skills} categories={props.categories} onCreateSkill={props.onCreateSkill} onAddCategory={props.onAddCategory} />;
      case 'tests':
        return <TestManagement skills={props.skills} />;
      case 'payments':
        return <PaymentManagement payments={props.payments} users={props.allUsers} onUpdatePayment={props.onUpdatePayment} />;
      case 'ads':
        return <AdMonkSystem settings={props.adMonkSettings} onUpdateSettings={props.onUpdateAdMonkSettings} />;
      default:
        return null;
    }
  };

  const NavItem: React.FC<{ tab: AdminTab; label: string; icon: React.ReactNode }> = ({ tab, label, icon }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
        activeTab === tab ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </button>
  );

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Panel</h1>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <aside className="w-full md:w-56 bg-white p-4 rounded-xl shadow-md flex-shrink-0">
          <nav className="space-y-1">
            <NavItem tab="dashboard" label="Dashboard" icon={<DashboardIcon />} />
            <NavItem tab="skills" label="Skills" icon={<BookOpenIcon />} />
            <NavItem tab="tests" label="Tests" icon={<ClipboardCheckIcon />} />
            <NavItem tab="payments" label="Payments" icon={<CreditCardIcon />} />
            <NavItem tab="ads" label="AdMonk System" icon={<CurrencyDollarIcon />} />
          </nav>
        </aside>
        <main className="flex-1 w-full bg-white p-6 rounded-xl shadow-md min-h-[60vh]">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminPanelPage;