
import React from 'react';
import { User, Service, Payment, PaymentStatus } from '../../types';

interface AdminDashboardProps {
  users: User[];
  services: Service[];
  payments: Payment[];
}

const StatCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 uppercase">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
    </div>
);


const AdminDashboard: React.FC<AdminDashboardProps> = ({ users, services, payments }) => {
    const totalEarnings = payments
        .filter(p => p.status === PaymentStatus.Completed)
        .reduce((sum, p) => sum + p.amount, 0);

    const pendingPaymentsCount = payments.filter(p => p.status === PaymentStatus.Pending).length;

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Users" value={users.length} description="Number of registered users." />
                <StatCard title="Listed Services" value={services.length} description="Services offered by users." />
                <StatCard title="Total Revenue" value={`$${totalEarnings.toFixed(2)}`} description="Completed transactions." />
                <StatCard title="Pending Payments" value={pendingPaymentsCount} description="Transactions awaiting approval." />
            </div>
        </div>
    );
};

export default AdminDashboard;
