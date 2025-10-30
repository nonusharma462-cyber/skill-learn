
import React, { useState } from 'react';
import { User, Service, Payment, PaymentStatus, Currency, ExchangeRates } from '../types';
import { XIcon, QrCodeIcon, CopyIcon, CreditCardIcon } from '../components/icons/Icons';
import { formatCurrency } from '../utils/currency';

interface PurchaseModalProps {
    isOpen: boolean;
    onClose: () => void;
    seller: User;
    service: Service;
    currentUser: User;
    onCreatePayment: (paymentData: Omit<Payment, 'id' | 'currency'>) => void;
    currentCurrency: Currency;
    exchangeRates: ExchangeRates;
}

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

const PurchaseModal: React.FC<PurchaseModalProps> = ({ isOpen, onClose, seller, service, currentUser, onCreatePayment, currentCurrency, exchangeRates }) => {
    const [paymentProofUrl, setPaymentProofUrl] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!service.price) return;
        onCreatePayment({
            buyerId: currentUser.id,
            sellerId: seller.id,
            serviceId: service.id,
            amount: service.price,
            date: new Date().toISOString().split('T')[0],
            status: PaymentStatus.Pending,
            paymentProofUrl: paymentProofUrl || undefined,
        });
        onClose();
    };
    
    const convertedAmount = (service.price || 0) * exchangeRates[currentCurrency];
    const upiLink = `upi://pay?pa=${seller.upiId}&pn=${seller.accountName?.replace(' ', '%20')}&am=${convertedAmount.toFixed(2)}&cu=${currentCurrency}`;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-gray-800">Complete Your Purchase</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-1 rounded-full hover:bg-gray-100"><XIcon /></button>
                </div>
                <div className="p-6 overflow-y-auto space-y-4">
                    <div>
                        <p className="text-sm text-gray-500">You are purchasing:</p>
                        <h3 className="text-lg font-bold text-primary">{service.title}</h3>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg text-center">
                        <p className="text-gray-600">Total Amount</p>
                        <p className="text-4xl font-extrabold text-gray-800">{formatCurrency(service.price || 0, currentCurrency, exchangeRates)}</p>
                    </div>
                    
                    <div className="text-center space-y-2">
                        <h4 className="font-semibold text-gray-700 mb-2">Payment Options</h4>
                        
                        {seller.upiId && (
                            <div className="border p-4 rounded-lg">
                                <h5 className="font-semibold text-left">Pay using UPI</h5>
                                {seller.qrCodeImageUrl && <img src={seller.qrCodeImageUrl} alt="UPI QR Code" className="w-40 h-40 mx-auto rounded-lg border shadow-sm my-2" />}
                                <div className="mt-2 text-sm bg-gray-100 p-2 rounded-lg inline-flex items-center gap-2">
                                    <span className="font-mono">{seller.upiId}</span>
                                    <button onClick={() => navigator.clipboard.writeText(seller.upiId || '')} className="p-1 hover:bg-gray-200 rounded-full"><CopyIcon className="w-4 h-4" /></button>
                                </div>
                                <a href={upiLink} className="mt-2 inline-flex items-center justify-center gap-2 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                                    <QrCodeIcon /> Pay Now with UPI App
                                </a>
                            </div>
                        )}

                        <div className="border p-4 rounded-lg">
                            <h5 className="font-semibold text-left">Pay with Card</h5>
                            <button onClick={() => alert('Credit card payment is not yet implemented.')} className="mt-2 inline-flex items-center justify-center gap-2 w-full bg-gray-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-900 transition-colors">
                                <CreditCardIcon /> Pay with Credit
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="pt-4 border-t">
                         <div>
                            <label htmlFor="payment-proof-upload" className="block text-sm font-semibold text-gray-700 mb-1">Upload Payment Proof (Screenshot)</label>
                            <p className="text-xs text-gray-500 mb-2">After paying, upload a screenshot of your receipt. This will be sent to the seller for verification.</p>
                            <input id="payment-proof-upload" type="file" accept="image/*" onChange={(e) => handleFileUpload(e, setPaymentProofUrl)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark cursor-pointer" required/>
                            {paymentProofUrl && <img src={paymentProofUrl} alt="Payment proof preview" className="mt-2 w-full h-auto max-h-40 object-contain rounded-lg border"/>}
                        </div>
                         <button type="submit" className="w-full mt-4 bg-secondary text-yellow-900 font-bold py-3 rounded-lg hover:bg-secondary-dark transition-colors">
                            I've Paid, Submit for Verification
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PurchaseModal;