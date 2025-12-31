// import React, { useEffect, useState } from 'react';
// import { db } from "@/service/firebaseConfig"; // Firebase config file
// import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
// import { FaCheckCircle, FaSpinner } from 'react-icons/fa';

// function PaymentHistory() {
//     const [payments, setPayments] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const user = JSON.parse(localStorage.getItem('user'));
//     const userEmail = user?.email;

//     useEffect(() => {
//         if (!userEmail) {
//             setLoading(false);
//             return;
//         }

//         const fetchPaymentHistory = async () => {
//             setLoading(true);
//             try {
//                 // 'AiPayments' collection se current user ki entries fetch karna
//                 const q = query(
//                     collection(db, "AiPayments"), 
//                     where("userEmail", "==", userEmail),
//                     orderBy("paymentDate", "desc") // Latest payment pehle dikhega
//                 );
                
//                 const querySnapshot = await getDocs(q);
//                 const paymentList = [];
//                 querySnapshot.forEach((doc) => {
//                     paymentList.push(doc.data());
//                 });
                
//                 setPayments(paymentList);
//             } catch (error) {
//                 console.error("Error fetching payment history: ", error);
//                 // Optionally show a toast error here
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchPaymentHistory();
//     }, [userEmail]);

//     if (loading) {
//         return <div className="text-center py-20"><FaSpinner className="h-8 w-8 animate-spin mx-auto text-cyan-600" /> <p className='mt-3'>Loading Payment History...</p></div>;
//     }

//     if (payments.length === 0) {
//         return <div className="text-center py-20 text-gray-500"><p>No payment history found for your account.</p></div>;
//     }

//     return (
//         <div className="p-5 md:p-10">
//             <h2 className="text-3xl font-bold mb-8">Your Payment History</h2>
//             <div className="space-y-4">
//                 {payments.map((payment) => (
//                     <div key={payment.paymentId} className="border rounded-lg p-4 shadow-md flex justify-between items-center">
//                         <div>
//                             <p className="font-semibold text-lg">{payment.tripName}</p>
//                             <p className="text-sm text-gray-500">
//                                 Paid on: {new Date(payment.paymentDate).toLocaleDateString()}
//                             </p>
//                             <p className='text-xs text-gray-400 mt-1'>
//                                 Transaction ID: {payment.paymentId}
//                             </p>
//                             {/* Link to trip: navigate('/view-trip/' + payment.tripId) */}
//                             <a href={`/view-trip/${payment.tripId}`} className='text-cyan-600 text-sm hover:underline mt-2 inline-block'>
//                                 View Trip Details &rarr;
//                             </a>
//                         </div>
//                         <div className="text-right">
//                             <p className="text-2xl font-extrabold text-green-600">{payment.currency} {payment.amount}</p>
//                             <div className="flex items-center text-sm text-green-600 mt-1">
//                                 <FaCheckCircle className="mr-1 h-3 w-3" /> {payment.status}
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default PaymentHistory;

// import React, { useEffect, useState } from 'react';
// import { db } from "@/service/firebaseConfig"; // Firebase config file
// import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
// import { FaCheckCircle, FaSpinner } from 'react-icons/fa';

// function PaymentHistory() {
//     const [payments, setPayments] = useState([]);
//     const [loading, setLoading] = useState(true);
    
//     // User data local storage se nikaalna
//     const user = JSON.parse(localStorage.getItem('user'));
//     const userEmail = user?.email;

//     useEffect(() => {
//         // --- LOGIC YAHAN START HOTA HAI ---
//         if (!userEmail) {
//             // Agar user logged in nahi hai (email nahi mila)
//             setLoading(false);
//             console.log("Error: User is NOT logged in or Email is missing for history fetching.");
//             return;
//         }

//         const fetchPaymentHistory = async () => {
//             setLoading(true);
//             console.log("Fetching History for Email:", userEmail); // Diagnostic log

//             try {
//                 // 'AiPayments' collection mein userEmail se filter karna
//                 const q = query(
//                     collection(db, "AiPayments"), 
//                     where("userEmail", "==", userEmail),
//                     orderBy("paymentDate", "desc") 
//                 );
                
//                 const querySnapshot = await getDocs(q);
//                 const paymentList = [];
//                 querySnapshot.forEach((doc) => {
//                     // Check currency and amount for display formatting
//                     const data = doc.data();
//                     // Date object ko string mein rakhte hain to LocalString use kar sakte hain
//                     paymentList.push(data);
//                 });
                
//                 setPayments(paymentList);
//             } catch (error) {
//                 console.error("Error fetching payment history: ", error);
//                 // Production mein toast error dikhana accha hai
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchPaymentHistory();
//     }, [userEmail]); // userEmail change hone par useEffect dobara run hoga

//     // --- JSX Return Logic ---

//     if (loading) {
//         return <div className="text-center py-20"><FaSpinner className="h-8 w-8 animate-spin mx-auto text-cyan-600" /> <p className='mt-3'>Loading Payment History...</p></div>;
//     }

//     if (payments.length === 0) {
//         // Ye tab dikhega jab database mein entry nahi hai ya user logged in nahi hai
//         return <div className="text-center py-20 text-gray-500"><p>No payment history found for your account. Please complete a trip generation.</p></div>;
//     }

//     return (
//         <div className="p-5 md:p-10">
//             <h2 className="text-3xl font-bold mb-8">Your Payment History</h2>
//             <div className="space-y-4">
//                 {payments.map((payment) => (
//                     <div key={payment.paymentId} className="border rounded-lg p-4 shadow-md flex justify-between items-center">
//                         <div>
//                             <p className="font-semibold text-lg">{payment.tripName}</p>
//                             <p className="text-sm text-gray-500">
//                                 Paid on: {new Date(payment.paymentDate).toLocaleDateString()}
//                             </p>
//                             <p className='text-xs text-gray-400 mt-1'>
//                                 Transaction ID: {payment.paymentId}
//                             </p>
//                             {/* Link to trip: navigate('/view-trip/' + payment.tripId) */}
//                             <a href={`/view-trip/${payment.tripId}`} className='text-cyan-600 text-sm hover:underline mt-2 inline-block'>
//                                 View Trip Details &rarr;
//                             </a>
//                         </div>
//                         <div className="text-right">
//                             <p className="text-2xl font-extrabold text-green-600">
//                                 {payment.currency} {payment.amount}
//                             </p>
//                             <div className="flex items-center text-sm text-green-600 mt-1 justify-end">
//                                 <FaCheckCircle className="mr-1 h-3 w-3" /> {payment.status}
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default PaymentHistory;


import React, { useEffect, useState } from 'react';
import { db } from "@/service/firebaseConfig"; 
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { FaCheckCircle, FaSpinner, FaCalendarAlt } from 'react-icons/fa';

function PaymentHistory() {
    const [firstPayment, setFirstPayment] = useState(null); 
    const [daysRemaining, setDaysRemaining] = useState(null); 
    const [loading, setLoading] = useState(true);
    
    // User data local storage se nikalna
    const user = JSON.parse(localStorage.getItem('user'));
    const userEmail = user?.email; // Is email se data dhoonda jayega

    // --- NEW DIAGNOSTIC LOG YAHAN ADD HUA HAI ---
    console.log("History Check: User Email Retrieved:", userEmail); 
    // --------------------------------------------

    useEffect(() => {
        if (!userEmail) {
            setLoading(false);
            return;
        }

        const fetchPaymentHistory = async () => {
            setLoading(true);
            try {
                const q = query(
                    collection(db, "AiPayments"), 
                    where("userEmail", "==", userEmail),
                    orderBy("paymentDate", "asc"), 
                    limit(1) 
                );
                
                const querySnapshot = await getDocs(q);
                
                if (!querySnapshot.empty) {
                    const payment = querySnapshot.docs[0].data();
                    const paymentDate = new Date(payment.paymentDate);
                    
                    const expiryDate = new Date(paymentDate);
                    expiryDate.setFullYear(paymentDate.getFullYear() + 1);

                    const msRemaining = expiryDate.getTime() - new Date().getTime();
                    const remainingDays = Math.max(0, Math.ceil(msRemaining / (1000 * 60 * 60 * 24))); 
                    
                    setFirstPayment(payment);
                    setDaysRemaining(remainingDays);
                } else {
                    // Agar query empty hai toh hum yahan check kar sakte hain
                    console.log("No payments found for:", userEmail);
                }
                
            } catch (error) {
                console.error("Error fetching payment history: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentHistory();
    }, [userEmail]);

    // --- Main Display ---

    if (loading) {
        return <div className="text-center py-20"><FaSpinner className="h-8 w-8 animate-spin mx-auto text-cyan-600" /> <p className='mt-3'>Loading Subscription Status...</p></div>;
    }

    // Agar koi payment nahi mili
    if (!firstPayment) {
        return (
            <div className="text-center py-20 text-gray-500">
                <p className="font-bold">No previous subscription found.</p>
                <p>Please complete the 'Pay & Generate Trip' flow once to activate your subscription.</p>
            </div>
        );
    }

    // ... (Rest of the successful display logic) ...
    const isExpired = daysRemaining === 0;

    return (
        <div className="p-5 md:p-10">
            <h2 className="text-3xl font-bold mb-8">Your Subscription Status</h2>

            {/* Countdown Card (NEW) */}
            <div className={`p-6 rounded-xl shadow-2xl mb-8 text-white ${isExpired ? 'bg-red-600' : 'bg-green-600'}`}>
                <div className="flex items-center justify-between">
                    <FaCalendarAlt size={30} />
                    <h3 className="text-2xl font-extrabold">
                        {isExpired ? 'EXPIRED' : `${daysRemaining} Days Left`}
                    </h3>
                </div>
                <p className="mt-2 text-sm">
                    {isExpired 
                        ? 'Your 1-year access has ended.'
                        : `Your subscription is active for unlimited trip generation.`}
                </p>
            </div>

            {/* First Payment Record */}
            <h3 className="text-xl font-bold mb-4">First Payment Record</h3>
            <div className="border rounded-lg p-4 shadow-md bg-white">
                <div key={firstPayment.paymentId} className="flex justify-between items-start">
                    <div className="flex flex-col">
                        <p className="font-semibold text-lg">Initial One-Time Payment</p>
                        <p className="text-sm text-gray-500">
                            Paid on: {new Date(firstPayment.paymentDate).toLocaleDateString()}
                        </p>
                        <p className='text-xs text-gray-400 mt-1'>
                            Transaction ID: {firstPayment.paymentId}
                        </p>
                        <a href={`/view-trip/${firstPayment.tripId}`} className='text-cyan-600 text-sm hover:underline mt-2 inline-block'>
                            View First Trip &rarr;
                        </a>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-extrabold text-green-600">
                            {firstPayment.currency} {firstPayment.amount}
                        </p>
                        <div className="flex items-center text-sm text-green-600 mt-1 justify-end">
                            <FaCheckCircle className="mr-1 h-3 w-3" /> {firstPayment.status}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaymentHistory;