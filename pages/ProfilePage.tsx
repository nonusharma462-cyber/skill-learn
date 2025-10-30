

import React, { useState } from 'react';
import { User, Skill, Service, Payment, PaymentStatus, Currency, ExchangeRates, Review } from '../types';
import ServiceForm from '../components/ServiceForm';
import { UserCircleIcon, PaymentIcon, ReceiptIcon } from '../components/icons/Icons';
import { formatCurrency } from '../utils/currency';
import ReviewModal from '../components/ReviewModal';
import StarRating from '../components/StarRating';
import ToggleSwitch from '../components/ToggleSwitch';

interface ProfilePageProps {
  user: User;
  skills: Skill[];
  payments: Payment[];
  reviews: Review[];
  onAddReview: (reviewData: Omit<Review, 'id' | 'date' | 'reviewerId'>) => void;
  onLogout: () => void;
  onCreateService: (serviceData: Omit<Service, 'id' | 'sellerId'>) => void;
  onUpdateUser: (user: User) => void;
  currentCurrency: Currency;
  exchangeRates: ExchangeRates;
}

type ProfileTab = 'profile' | 'paymentSettings' | 'transactions';

const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert("File is too large! Please upload an image under 5MB.");
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setter(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
};


const ProfilePage: React.FC<ProfilePageProps> = ({ user, skills, payments, reviews, onAddReview, onLogout, onCreateService, onUpdateUser, currentCurrency, exchangeRates }) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
  const [isReviewModalOpen, setReviewModalOpen] = useState(false);
  const [paymentToReview, setPaymentToReview] = useState<Payment | null>(null);

  const completedSkills = skills.filter(skill => user.completedSkillIds.includes(skill.id));
  const canOfferServices = completedSkills.length > 0;

  const myEarnings = payments.filter(p => p.sellerId === user.id);
  const myPayments = payments.filter(p => p.buyerId === user.id);

  const handleOpenReviewModal = (payment: Payment) => {
    setPaymentToReview(payment);
    setReviewModalOpen(true);
  };
  
  const handleReviewSubmit = (rating: number, comment: string) => {
    if (paymentToReview) {
      onAddReview({
        paymentId: paymentToReview.id,
        sellerId: paymentToReview.sellerId,
        rating,
        comment,
      });
      setReviewModalOpen(false);
      setPaymentToReview(null);
    }
  };

  const ProfileTabContent: React.FC = () => {
    const [showServiceForm, setShowServiceForm] = useState(false);

    const handleServiceFormSubmit = (serviceData: Omit<Service, 'id' | 'sellerId'>) => {
      onCreateService(serviceData);
      setShowServiceForm(false);
    };

    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold text-gray-700 mb-2">My Bio</h2>
          <p className="text-gray-600">{user.bio}</p>
        </div>

        {canOfferServices && (
          <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold text-gray-700 mb-4">My Services</h2>
              {showServiceForm ? (
                  <ServiceForm 
                      userSkills={completedSkills} 
                      onCancel={() => setShowServiceForm(false)}
                      onSubmit={handleServiceFormSubmit}
                  />
              ) : (
                  <div className="text-center">
                      <p className="text-gray-600 mb-4">You have skills! Offer your services to other users and start earning.</p>
                      <button 
                          onClick={() => setShowServiceForm(true)}
                          className="bg-secondary text-yellow-900 font-bold py-2 px-6 rounded-lg hover:bg-secondary-dark transition-colors"
                      >
                          Create a New Service
                      </button>
                  </div>
              )}
          </div>
        )}

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Completed Skills</h2>
          {completedSkills.length > 0 ? (
            <ul className="space-y-3">
              {completedSkills.map(skill => (
                <li key={skill.id} className="bg-gray-50 p-3 rounded-lg flex items-center">
                  <img className="w-10 h-10 rounded-lg object-cover" src={skill.thumbnailUrl} alt={skill.title} />
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-800">{skill.title}</h3>
                    <p className="text-sm text-gray-500">{skill.category}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500">You haven't completed any skills yet.</p>
          )}
        </div>
      </div>
    );
  };
  
  const PaymentSettingsTab: React.FC = () => {
    const [upiId, setUpiId] = useState(user.upiId || '');
    const [qrCodeImageUrl, setQrCodeImageUrl] = useState(user.qrCodeImageUrl || '');
    const [courierCode, setCourierCode] = useState(user.courierCode || '');
    const [accountName, setAccountName] = useState(user.accountName || '');

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateUser({ ...user, upiId, qrCodeImageUrl, courierCode, accountName });
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">Payment Settings</h2>
            <p className="text-sm text-gray-500 mb-6">Add your UPI ID and QR code to receive payments from buyers. The Courier Code is a secret PIN you'll use to confirm payments securely.</p>
            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label htmlFor="upiId" className="block text-sm font-semibold text-gray-700 mb-1">UPI ID</label>
                    <input type="text" id="upiId" value={upiId} onChange={e => setUpiId(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-primary" placeholder="yourname@okbank" required />
                </div>
                 <div>
                    <label htmlFor="accountName" className="block text-sm font-semibold text-gray-700 mb-1">Account Holder Name</label>
                    <input type="text" id="accountName" value={accountName} onChange={e => setAccountName(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-primary" placeholder="Full Name" required />
                </div>
                <div>
                    <label htmlFor="qr-upload" className="block text-sm font-semibold text-gray-700 mb-1">Upload QR Code</label>
                    <input id="qr-upload" type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setQrCodeImageUrl)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark cursor-pointer"/>
                    {qrCodeImageUrl && <img src={qrCodeImageUrl} alt="QR Code Preview" className="mt-2 w-32 h-32 rounded-lg border"/>}
                </div>
                <div>
                    <label htmlFor="courierCode" className="block text-sm font-semibold text-gray-700 mb-1">Courier Code (4-Digit PIN)</label>
                    <input type="password" id="courierCode" value={courierCode} onChange={e => setCourierCode(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-primary" placeholder="e.g., 1234" maxLength={4} required/>
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors">Save Payment Info</button>
            </form>
        </div>
    );
  };

  const TransactionsTab: React.FC = () => (
    <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">My Earnings</h2>
            {myEarnings.length > 0 ? (
                <div className="space-y-4">
                    {myEarnings.map(p => (
                        <div key={p.id} className="bg-gray-50 p-4 rounded-lg border">
                           <div className="flex justify-between items-center">
                               <div>
                                    <p className="font-semibold">Sale to user {p.buyerId.slice(-4)}</p>
                                    <p className="text-sm text-gray-500">{p.date}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-green-600 text-lg">+{formatCurrency(p.amount, currentCurrency, exchangeRates)}</p>
                                    <p className={`text-xs font-semibold px-2 py-0.5 rounded-full inline-block mt-1 ${p.status === PaymentStatus.Completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.status}</p>
                                </div>
                           </div>
                        </div>
                    ))}
                </div>
            ) : <p className="text-gray-500 text-center py-4">You have not received any payments yet.</p>}
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">My Payments</h2>
            {myPayments.length > 0 ? (
                <div className="space-y-4">
                    {myPayments.map(p => {
                        const existingReview = reviews.find(r => r.paymentId === p.id && r.reviewerId === user.id);
                        return (
                         <div key={p.id} className="bg-gray-50 p-4 rounded-lg border">
                           <div className="flex justify-between items-start">
                               <div>
                                    <p className="font-semibold">Payment to user {p.sellerId.slice(-4)}</p>
                                    <p className="text-sm text-gray-500">{p.date}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600 text-lg">-{formatCurrency(p.amount, currentCurrency, exchangeRates)}</p>
                                    <p className={`text-xs font-semibold px-2 py-0.5 rounded-full inline-block mt-1 ${p.status === PaymentStatus.Completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.status}</p>
                                </div>
                            </div>
                            {p.status === PaymentStatus.Completed && (
                                <div className="mt-3 pt-3 border-t">
                                    {existingReview ? (
                                        <div>
                                            <p className="text-sm font-semibold text-gray-600 mb-1">Your Rating:</p>
                                            <StarRating rating={existingReview.rating} />
                                        </div>
                                    ) : (
                                        <button onClick={() => handleOpenReviewModal(p)} className="text-sm font-semibold text-primary hover:underline">
                                            Leave a Review
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )})}
                </div>
            ) : <p className="text-gray-500 text-center py-4">You have not made any payments yet.</p>}
        </div>
    </div>
  );

  const TabButton: React.FC<{ tab: ProfileTab; label: string; icon: React.ReactNode }> = ({ tab, label, icon }) => (
    <button onClick={() => setActiveTab(tab)} className={`flex-1 flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors ${activeTab === tab ? 'text-primary border-primary' : 'text-gray-500 border-transparent hover:text-primary hover:bg-blue-50'}`}>
        {icon} {label}
    </button>
  );

  return (
    <div className="py-8">
      <div className="flex flex-col items-center">
        <img className="w-32 h-32 rounded-full shadow-lg border-4 border-white" src={user.avatarUrl} alt={user.name} />
        <h1 className="text-3xl font-bold text-gray-800 mt-4">{user.name}</h1>
        <p className="text-gray-500">{user.email}</p>
      </div>

      <div className="mt-6">
          <div className="flex bg-white rounded-t-xl shadow-sm">
            <TabButton tab="profile" label="Profile" icon={<UserCircleIcon className="w-5 h-5"/>}/>
            {canOfferServices && <TabButton tab="paymentSettings" label="Payment Settings" icon={<PaymentIcon className="w-5 h-5"/>}/>}
            <TabButton tab="transactions" label="Transaction History" icon={<ReceiptIcon className="w-5 h-5"/>}/>
          </div>
          <div className="py-6">
              {activeTab === 'profile' && <ProfileTabContent />}
              {activeTab === 'paymentSettings' && <PaymentSettingsTab />}
              {activeTab === 'transactions' && <TransactionsTab />}
          </div>
      </div>
      
      <div className="mt-8">
        <button
          onClick={onLogout}
          className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Logout
        </button>
      </div>

      {isReviewModalOpen && paymentToReview && (
        <ReviewModal
            isOpen={isReviewModalOpen}
            onClose={() => setReviewModalOpen(false)}
            onSubmit={handleReviewSubmit}
        />
      )}
    </div>
  );
};

export default ProfilePage;