import { db } from "@/service/firebaseConfig"; 
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";

/**
 * Fetches the first payment and calculates the remaining subscription days (1 year).
 * @param {string} userEmail - User ki email ID
 * @returns {Promise<object>} - Status, daysRemaining, aur firstPayment details
 */
export const fetchFirstPaymentAndStatus = async (userEmail) => {
    if (!userEmail) return null;

    try {
        // Query: Pehla payment dhoondo (paymentDate: Ascending)
        const paymentsRef = collection(db, "AiPayments");
        const q = query(
            paymentsRef,
            where("userEmail", "==", userEmail),
            orderBy("paymentDate", "asc"), // Sabse purana payment uthao
            limit(1) 
        );
        
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            return { hasPayment: false, daysRemaining: 0, firstPayment: null };
        }

        const payment = querySnapshot.docs[0].data();
        const paymentDate = new Date(payment.paymentDate);

        // Expiry Date calculate karo (Payment Date + 1 Year)
        const expiryDate = new Date(paymentDate);
        expiryDate.setFullYear(paymentDate.getFullYear() + 1); 

        // Remaining Days calculate karo
        const msRemaining = expiryDate.getTime() - new Date().getTime();
        const remainingDays = Math.max(0, Math.ceil(msRemaining / (1000 * 60 * 60 * 24))); 
        
        return { 
            hasPayment: true, 
            daysRemaining: remainingDays,
            firstPayment: payment 
        };
        
    } catch (error) {
        console.error(`Error fetching subscription status for ${userEmail}: `, error);
        return { hasPayment: false, daysRemaining: -1, firstPayment: null }; // Error state
    }
};

/**
 * Admin panel ke liye sabhi unique users ko fetch karta hai.
 * Hum 'AiTrips' collection se unique emails nikal rahe hain.
 */
export const fetchAllUniqueUsers = async () => {
    const tripsRef = collection(db, "AiTrips");
    const tripsSnapshot = await getDocs(tripsRef);
    
    // Set ka use karke sirf unique emails nikalna
    const uniqueEmails = [...new Set(tripsSnapshot.docs.map(doc => doc.data().userEmail))];
    
    return uniqueEmails.filter(email => email); // Empty emails hatao
};