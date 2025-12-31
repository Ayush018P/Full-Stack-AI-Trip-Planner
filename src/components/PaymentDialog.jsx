// import React, { useState } from 'react';
// import { FaCreditCard, FaSpinner, FaCheckCircle } from 'react-icons/fa';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"

// const PaymentDialog = ({ open, onPaymentSuccess, onCancel }) => {
//   const [loading, setLoading] = useState(false);
//   const [step, setStep] = useState('details'); // details | processing | success

//   const handlePay = () => {
//     setStep('processing');
//     setLoading(true);

//     // 3 second ki fake loading
//     setTimeout(() => {
//       setLoading(false);
//       setStep('success');
      
//       // 1.5 second baad success function call hoga
//       setTimeout(() => {
//         onPaymentSuccess();
//         // Reset state for next time
//         setTimeout(() => setStep('details'), 500); 
//       }, 1500);
//     }, 3000);
//   };

//   return (
//     <Dialog open={open} onOpenChange={onCancel}>
//       <DialogContent className="sm:max-w-[425px]">
//         <DialogHeader>
//           <DialogTitle className="text-center text-2xl">Upgrade Plan</DialogTitle>
//           <DialogDescription className="text-center">
//             Unlock AI Trip Generation for just ₹199
//           </DialogDescription>
//         </DialogHeader>

//         {step === 'details' && (
//           <div className="flex flex-col gap-4 mt-4">
//             <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-center gap-3">
//               <div className="bg-blue-500 p-2 rounded-full text-white">
//                 <FaCreditCard />
//               </div>
//               <div>
//                 <h3 className="font-bold text-gray-800">Premium Itinerary</h3>
//                 <p className="text-xs text-gray-500">Includes Hotels, Flights & Daily Plan</p>
//               </div>
//             </div>

//             <div className="space-y-3">
//               <input type="text" placeholder="Card Number (Any dummy number)" className="w-full border p-2 rounded-md focus:ring-2 focus:ring-black outline-none" />
//               <div className="flex gap-2">
//                 <input type="text" placeholder="MM/YY" className="w-1/2 border p-2 rounded-md outline-none" />
//                 <input type="text" placeholder="CVC" className="w-1/2 border p-2 rounded-md outline-none" />
//               </div>
//             </div>

//             <Button onClick={handlePay} className="w-full mt-2 bg-black text-white hover:bg-gray-800">
//               Pay ₹199 Securely
//             </Button>
//             <p className="text-[10px] text-center text-gray-400">🔒 Encrypted by FakePay Secure Gateway</p>
//           </div>
//         )}

//         {step === 'processing' && (
//           <div className="flex flex-col items-center justify-center py-10">
//             <FaSpinner className="animate-spin text-4xl text-blue-600 mb-4" />
//             <h3 className="font-semibold text-lg">Processing Payment...</h3>
//             <p className="text-sm text-gray-500">Please do not close this window.</p>
//           </div>
//         )}

//         {step === 'success' && (
//           <div className="flex flex-col items-center justify-center py-8">
//             <FaCheckCircle className="text-5xl text-green-500 mb-4" />
//             <h3 className="font-bold text-xl text-green-700">Payment Successful!</h3>
//             <p className="text-sm text-gray-500">Generating your dream trip...</p>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default PaymentDialog;

import React, { useState } from 'react';
import { FaMoneyBillWave, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

// --- NEW VALIDATION LOGIC ---
// Tumhari di hui list ke hisaab se valid UPI handlers define kiye gaye hain.
const validUpiHandlers = [
    'okaxis', 'okicici', 'oksbi', 'okhdfcbank', 'ybl', 'ibl', 
    'axl', 'paytm', 'ptm', 'upi', 'sbi', 'hdfcbank'
];

// RegEx jo check karega ki input mein @ hai aur uske baad koi valid handler hai.
// ^[a-zA-Z0-9.\-]+@ -- Starts with alphanumeric characters followed by @
// (${...})$ -- Aur end valid handler se ho.
const handlerRegex = new RegExp(`^[a-zA-Z0-9.-]+@(${validUpiHandlers.join('|')})$`, 'i');
// ----------------------------


const PaymentDialog = ({ open, onPaymentSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('details');
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState('');

  const handlePay = () => {
    // 1. Khali Field Check
    if (!upiId) {
      setError("Please enter your UPI ID.");
      return;
    }
    
    // 2. UPI Handler Validation Check
    if (!handlerRegex.test(upiId)) {
      setError("Invalid UPI ID or handler. Please enter a recognized VPA (e.g., name@ybl).");
      return;
    }

    // Agar validation pass, toh aage badho
    setError('');
    setStep('processing');
    setLoading(true);

    // 3 second ki fake loading
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      
      setTimeout(() => {
        onPaymentSuccess();
        setTimeout(() => setStep('details'), 500); 
        setUpiId(''); // Cleanup
      }, 1500);
    }, 3000);
  };

  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Upgrade Plan</DialogTitle>
          <DialogDescription className="text-center">
            Unlock AI Trip Generation for just ₹199
          </DialogDescription>
        </DialogHeader>

        {step === 'details' && (
          <div className="flex flex-col gap-4 mt-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-100 flex items-center gap-3">
              <div className="bg-green-600 p-2 rounded-full text-white">
                <FaMoneyBillWave />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Instant UPI Payment</h3>
                <p className="text-xs text-gray-500">Pay using your VPA (Verified Payment Address)</p>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Enter UPI ID (VPA)</label>
              <input 
                type="text" 
                placeholder="Ex: harsh@okaxis" 
                value={upiId}
                onChange={(e) => {setUpiId(e.target.value); setError('');}}
                className={`w-full border p-2 rounded-md focus:ring-2 outline-none ${error ? 'border-red-500 focus:ring-red-500' : 'focus:ring-black'}`} 
              />
              {error && <p className="text-xs text-red-500">{error}</p>}
            </div>

            <Button onClick={handlePay} className="w-full mt-2 bg-black text-white hover:bg-gray-800" disabled={loading}>
              {loading ? 'Processing...' : 'Pay ₹199 Securely'}
            </Button>
            <p className="text-[10px] text-center text-gray-400">🔒 Secure Testing Environment</p>
          </div>
        )}

        {step === 'processing' && (
          <div className="flex flex-col items-center justify-center py-10">
            <FaSpinner className="animate-spin text-4xl text-blue-600 mb-4" />
            <h3 className="font-semibold text-lg">Processing Payment...</h3>
            <p className="text-sm text-gray-500">Please do not close this window.</p>
          </div>
        )}

        {step === 'success' && (
          <div className="flex flex-col items-center justify-center py-8">
            <FaCheckCircle className="text-5xl text-green-500 mb-4" />
            <h3 className="font-bold text-xl text-green-700">Payment Successful!</h3>
            <p className="text-sm text-gray-500">Generating your dream trip...</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;