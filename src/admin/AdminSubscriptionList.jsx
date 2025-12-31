import React, { useEffect, useState } from 'react';
import { fetchFirstPaymentAndStatus, fetchAllUniqueUsers } from '@/utils/subscriptionUtils'; // Logic file se import
import { FaSpinner, FaCheckCircle, FaTimesCircle, FaHourglassEnd } from 'react-icons/fa';

function AdminSubscriptionList() {
    const [userSubscriptions, setUserSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllSubscriptions = async () => {
            setLoading(true);
            try {
                // 1. Saare Unique Users ki Emails fetch karo
                const uniqueEmails = await fetchAllUniqueUsers();
                
                if (uniqueEmails.length === 0) {
                    setUserSubscriptions([]);
                    setLoading(false);
                    return;
                }

                // 2. Har user ke liye status check karo (Promise.all use karke)
                const statusPromises = uniqueEmails.map(email => 
                    fetchFirstPaymentAndStatus(email).then(status => ({
                        userEmail: email,
                        status: status
                    }))
                );
                
                const results = await Promise.all(statusPromises);
                setUserSubscriptions(results);

            } catch (error) {
                console.error("Admin fetch error: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllSubscriptions();
    }, []);

    if (loading) {
        return <div className="p-10 text-center"><FaSpinner className="h-8 w-8 animate-spin mx-auto text-cyan-600" /> <p className='mt-3'>Loading Subscription Data...</p></div>;
    }
    
    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">User Subscription Status ({userSubscriptions.length} Users)</h2>
            
            {userSubscriptions.length === 0 && (
                <p className='text-gray-500'>No users found with trip data.</p>
            )}

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days Left</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">First Payment Date</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {userSubscriptions.map((user, index) => {
                            const days = user.status.daysRemaining;
                            const isActive = user.status.hasPayment && days > 0;
                            const statusLabel = isActive ? 'Active' : (user.status.hasPayment ? 'Expired' : 'No Payment');

                            return (
                                <tr key={index}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {user.userEmail}
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold flex items-center ${
                                        isActive ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                        {isActive ? <FaCheckCircle className="mr-2" /> : <FaTimesCircle className="mr-2" />}
                                        {statusLabel}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                                        {isActive ? `${days} days` : '--'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {user.status.firstPayment 
                                            ? new Date(user.status.firstPayment.paymentDate).toLocaleDateString()
                                            : 'N/A'}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminSubscriptionList;