
import React from 'react';
import { Payment, PaymentStatus, User } from '../../types';

interface PaymentManagementProps {
  payments: Payment[];
  users: User[];
  onUpdatePayment: (paymentId: string, status: PaymentStatus) => void;
}

const PaymentManagement: React.FC<PaymentManagementProps> = ({ payments, users, onUpdatePayment }) => {
  const getUserName = (userId: string) => users.find(u => u.id === userId)?.name || 'Unknown User';

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Management</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left font-semibold text-gray-600 p-3">Date</th>
              <th className="text-left font-semibold text-gray-600 p-3">Seller</th>
              <th className="text-left font-semibold text-gray-600 p-3">Buyer</th>
              <th className="text-left font-semibold text-gray-600 p-3">Amount</th>
              <th className="text-left font-semibold text-gray-600 p-3">Status</th>
              <th className="text-left font-semibold text-gray-600 p-3">Proof</th>
              <th className="text-left font-semibold text-gray-600 p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map(payment => (
              <tr key={payment.id}>
                <td className="p-3 whitespace-nowrap">{payment.date}</td>
                <td className="p-3">{getUserName(payment.sellerId)}</td>
                <td className="p-3">{getUserName(payment.buyerId)}</td>
                <td className="p-3 font-semibold">${payment.amount.toFixed(2)}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    payment.status === PaymentStatus.Completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {payment.status}
                  </span>
                </td>
                <td className="p-3">
                  {payment.paymentProofUrl ? (
                    <a href={payment.paymentProofUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">
                      View Proof
                    </a>
                  ) : (
                    <span className="text-gray-400">None</span>
                  )}
                </td>
                <td className="p-3">
                  {payment.status === PaymentStatus.Pending && (
                    <button
                      onClick={() => onUpdatePayment(payment.id, PaymentStatus.Completed)}
                      className="bg-green-500 text-white px-3 py-1 text-xs font-bold rounded hover:bg-green-600 transition-colors"
                    >
                      Mark as Completed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentManagement;