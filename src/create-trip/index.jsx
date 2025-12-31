
// import React, { useEffect, useState } from "react"
// import GooglePlacesAutocomplete from "react-google-places-autocomplete"
// import { Input } from "@/components/ui/input"
// import { AI_PROMPT, SelectBudgetOptions, SelectTravelList } from "@/constants/options"
// import { Button } from "@/components/ui/button"
// import { toast } from "sonner"
// import { chatSession } from "@/service/AIModal"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import { useGoogleLogin } from "@react-oauth/google"
// import axios from "axios"
// import { doc, setDoc } from "firebase/firestore"; 
// import { db } from "@/service/firebaseConfig"
// import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import { useNavigate } from "react-router-dom"
// import PaymentDialog from "@/components/PaymentDialog" // --- NEW IMPORT ---

// function CreateTrip() {
//   const [place, setPlace] = useState();
//   const [formData, setFromData] = useState([]);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openPaymentDialog, setOpenPaymentDialog] = useState(false); // --- NEW STATE ---
//   const [loading, setLoading] = useState(false);
  
//   const navigate = useNavigate();
//   const Gandu = "750881943329-g7l3uorbajpe4lam6lu89l4afuspbe3l.apps.googleusercontent.com";

//   const handleInputChange = (name, value) => {
//     setFromData({
//       ...formData,
//       [name]: value
//     })
//   }

//   useEffect(() => { 
//     console.log(formData)
//   }, [formData])

//   const login = useGoogleLogin({
//     onSuccess: (codeResp) => GetUserProfile(codeResp),
//     onError: (error) => console.log(error)
//   })
  
//   // --- MODIFIED: Ab ye function sirf validate karega aur Payment kholega ---
//   const OnGenerateTrip = async () => {
//     const user = localStorage.getItem('user')
//     if (!user) {
//       setOpenDialog(true)
//       return;
//     }
//     if (formData?.totalDays > 5 || !formData?.location || !formData?.budget || !formData?.traveler) {
//       toast("Please fill all details!")
//       return;
//     }
    
//     // Agar sab sahi hai, to Payment Popup kholo
//     setOpenPaymentDialog(true); 
//   } 

//   // --- NEW FUNCTION: Ye tab chalega jab Payment Success hogi ---
//   const FinalizeTripGeneration = async () => {
//     setOpenPaymentDialog(false); // Close Payment Popup
//     setLoading(true);
    
//     const FINAL_PROMPT = AI_PROMPT
//       .replace('{location}', formData?.location)
//       .replace('{totalDays}', formData?.totalDays)
//       .replace('{traveler}', formData?.traveler)
//       .replace('{budget}', formData?.budget)

//     try {
//       const result = await chatSession.sendMessage(FINAL_PROMPT);
//       // console.log("--",result?.response?.text());
//       setLoading(false);
//       SaveAiTrip(result?.response?.text());
//     } catch (error) {
//       console.log("AI Error:", error);
//       setLoading(false);
//       toast("Error generating trip. Please try again.");
//     }
//   }

//   const SaveAiTrip = async (TripData) => {
//     setLoading(true);
//     const user = JSON.parse(localStorage.getItem("user"));
//     const docId = Date.now().toString();
//     await setDoc(doc(db, "AiTrips", docId), {
//       userSelection: formData,
//       tripData: JSON.parse(TripData),
//       userEmail: user?.email,
//       id: docId
//     });
//     setLoading(false);
//     navigate('/view-trip/' + docId);
//   }

//   const GetUserProfile = (tokenInfo) => {
//     axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
//       headers: {
//         Authorization: `Bearer ${tokenInfo?.access_token}`,
//         Accept: 'Application/json'
//       }
//     }).then((resp) => {
//       console.log(resp);
//       localStorage.setItem('user', JSON.stringify(resp.data));
//       setOpenDialog(false);
//       OnGenerateTrip();
//     })
//   }

//   return (
//     <div className="px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72">
//       <div>
//         <h2 className="font-bold text-3xl ">Tell us your travel preferences 🌍✈️🌴</h2>
//         <p className="mt-3 text-gray-600 text-xl">Just provide some basic information,and our trip planner will generate a customized itinerary based on your preferences.</p>
//       </div>

//       <div className="mt-20 flex flex-col gap-10 ">
//         <div className="mb-5">
//           <label className="text-xl mb-3 font-medium">What is destination of choice?</label>
//           <GooglePlacesAutocomplete
//             apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
//             selectProps={{
//               place,
//               onChange: (v) => { setPlace(v); handleInputChange('location', v.label) }
//             }}
//           />
//         </div>

//         <div className="mb-5">
//           <label className="text-xl font-medium">How many days are you planning your trip?</label>
//           <Input placeholder={'ex.3'} type='number' min="1"
//             onChange={(v) => handleInputChange('totalDays', v.target.value)} />
//         </div>

//         <div>
//           <label className="text-xl my-3 font-medium">What is Your Budget?</label>
//           <p>The budget is exclusively allocated for activities and dining purposes. </p>
//           <div className="grid grid-cols-3 gap-5 mt-5 mb-5">
//             {SelectBudgetOptions.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('budget', item.title)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                 ${formData?.budget == item.title && 'shadow-lg border-cyan-500'}
//                 `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="font-bold text-lg">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>

//           <label className="text-xl font-medium my-3"> Who do you plan on traveling with on your next adventure?</label>
//           <div className="grid grid-cols-3 gap-5 mt-5">
//             {SelectTravelList.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('traveler', item.people)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                   ${formData?.traveler == item.people && 'shadow-lg border-cyan-500'}
//                   `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="text-lg font-bold">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="my-10 flex justify-end ">
//         <Button onClick={OnGenerateTrip} disabled={loading} >
//           {loading ?
//             <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
//             : 'Generate Trip'}
//         </Button>
//       </div>

//       {/* Google Login Dialog */}
//       <Dialog open={openDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogDescription>
//               <img src="/logo.svg" />
//               <h2 className="font-bold text-lg mt-6">Sign In with Google</h2>
//               <p>Sign In to the App with Google authentication securely</p>
//               <Button
//                 onClick={login} className="w-full mt-5 flex gap-4 items-center">
//                 <FcGoogle className="h-7 w-7" />
//                 Sign In With Google
//               </Button>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>

//       {/* --- NEW: Payment Dialog Component --- */}
//       <PaymentDialog 
//         open={openPaymentDialog} 
//         onPaymentSuccess={FinalizeTripGeneration} // Success hone par AI chalega
//         onCancel={() => setOpenPaymentDialog(false)} // Cancel par band hoga
//       />

//     </div>
//   )
// }

// export default CreateTrip
// import React, { useEffect, useState } from "react"
// import GooglePlacesAutocomplete from "react-google-places-autocomplete"
// import { Input } from "@/components/ui/input"
// import { AI_PROMPT, SelectBudgetOptions, SelectTravelList } from "@/constants/options"
// import { Button } from "@/components/ui/button"
// import { toast } from "sonner"
// import { chatSession } from "@/service/AIModal"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import { useGoogleLogin } from "@react-oauth/google"
// import axios from "axios"
// import { doc, setDoc } from "firebase/firestore";
// import { db } from "@/service/firebaseConfig"
// import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import { useNavigate } from "react-router-dom"
// import PaymentDialog from "@/components/PaymentDialog" // --- NEW IMPORT ---

// function CreateTrip() {
//   const [place, setPlace] = useState();
//   const [formData, setFromData] = useState([]);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();
//   const Gandu = "750881943329-g7l3uorbajpe4lam6lu89l4afuspbe3l.apps.googleusercontent.com"; // OAuth Client ID (Your code)

//   const handleInputChange = (name, value) => {
//     setFromData({
//       ...formData,
//       [name]: value
//     })
//   }

//   // --- NEW: Payment History Save Function ---
//   const SavePaymentEntry = async (tripData, tripDocId) => {
//     const user = JSON.parse(localStorage.getItem("user"));

//     // Check ki user data theek se load ho raha hai ya nahi
//     if (!user || !user.email) {
//         console.error("Payment Save Failed: User email not found in localStorage.");
//         toast("Error: Login data missing. Please try signing in again.");
//         return;
//     }

//     const paymentId = Date.now().toString() + '_PAY'; // Unique ID for payment

//     await setDoc(doc(db, "AiPayments", paymentId), {
//       userEmail: user.email, // FINAL CORRECT EMAIL
//       paymentId: paymentId,
//       tripId: tripDocId, // Link to the Trip
//       amount: 199, 
//       currency: 'INR',
//       paymentDate: new Date().toISOString(),
//       tripName: `${tripData?.location} trip for ${tripData?.totalDays} days`,
//       status: 'Completed (Dummy VPA)', 
//     });
//     console.log("Payment entry saved successfully to AiPayments collection.");
//   }


//   // --- MODIFIED: Trip Data Save Function (Accepts docId) ---
//   const SaveAiTrip = async (TripData, docId) => { 
//     setLoading(true);
//     const user = JSON.parse(localStorage.getItem("user"));

//     await setDoc(doc(db, "AiTrips", docId), { 
//       userSelection: formData,
//       tripData: JSON.parse(TripData),
//       userEmail: user?.email,
//       id: docId
//     });
//     setLoading(false);
//     navigate('/view-trip/' + docId);
//   }

//   // --- NEW CORE LOGIC: Runs after payment success ---
//   const FinalizeTripGeneration = async () => {
//     setOpenPaymentDialog(false); // 1. Close Payment Popup
//     setLoading(true);

//     const tripDocId = Date.now().toString(); // 2. Generate unique Trip ID

//     // 3. Save Payment Entry FIRST (MANDATORY)
//     try {
//         await SavePaymentEntry(formData, tripDocId);
//     } catch (saveError) {
//         console.error("Error saving payment entry:", saveError);
//         toast("Error recording payment. Stopping trip generation.");
//         setLoading(false);
//         return; 
//     }

//     // 4. AI Prompt and Generation
//     const FINAL_PROMPT = AI_PROMPT
//       .replace('{location}', formData?.location)
//       .replace('{totalDays}', formData?.totalDays)
//       .replace('{traveler}', formData?.traveler)
//       .replace('{budget}', formData?.budget)

//     try {
//       const result = await chatSession.sendMessage(FINAL_PROMPT);
      
//       // 5. Save Trip Data using the pre-generated ID
//       await SaveAiTrip(result?.response?.text(), tripDocId); 
      
//     } catch (error) {
//       console.error("AI Generation Error:", error);
//       setLoading(false);
//       toast("Error generating trip. Please try again.");
//     }
//   }


//   // --- MODIFIED: OnGenerateTrip ab sirf validation karega aur Payment kholega ---
//   const OnGenerateTrip = async () => {
//     const user = localStorage.getItem('user')
//     if (!user) {
//       setOpenDialog(true) // Open Login if not logged in
//       return;
//     }
//     if (formData?.totalDays > 5 || !formData?.location || !formData?.budget || !formData?.traveler) {
//       toast("Please fill all details!")
//       return;
//     }

//     // Agar sab sahi hai, to Payment Popup kholo
//     setOpenPaymentDialog(true);
//   } 


//   useEffect(() => { 
//     console.log(formData)
//   }, [formData])

//   const login = useGoogleLogin({
//     onSuccess: (codeResp) => GetUserProfile(codeResp),
//     onError: (error) => console.log(error)
//   })

//   const GetUserProfile = (tokenInfo) => {
//     axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
//       headers: {
//         Authorization: `Bearer ${tokenInfo?.access_token}`,
//         Accept: 'Application/json'
//       }
//     }).then((resp) => {
//       console.log(resp);
//       localStorage.setItem('user', JSON.stringify(resp.data));
//       setOpenDialog(false);
//       OnGenerateTrip(); // Re-run OnGenerateTrip, which now opens the Payment Dialog
//     })
//   }
 
//   return (
//     <div className="px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72">
//       <div>
//         <h2 className="font-bold text-3xl ">Tell us your travel preferences 🌍✈️🌴</h2>
//         <p className="mt-3 text-gray-600 text-xl">Just provide some basic information,and our trip planner will generate a customized itinerary based on your preferences.</p>
//       </div>

//       <div className="mt-20 flex flex-col gap-10 ">
//         <div className="mb-5">
//           <label className="text-xl mb-3 font-medium">What is destination of choice?</label>
//           <GooglePlacesAutocomplete
//             apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
//             selectProps={{
//               place,
//               onChange: (v) => { setPlace(v); handleInputChange('location', v.label) }
//             }}
//           />
//         </div>

//         <div className="mb-5">
//           <label className="text-xl font-medium">How many days are you planning your trip?</label>
//           <Input placeholder={'ex.3'} type='number' min="1"
//             onChange={(v) => handleInputChange('totalDays', v.target.value)} />
//         </div>

//         <div>
//           <label className="text-xl my-3 font-medium">What is Your Budget?</label>
//           <p>The budget is exclusively allocated for activities and dining purposes. </p>
//           <div className="grid grid-cols-3 gap-5 mt-5 mb-5">
//             {SelectBudgetOptions.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('budget', item.title)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                 ${formData?.budget == item.title && 'shadow-lg border-cyan-500'}
//                 `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="font-bold text-lg">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>

//           <label className="text-xl font-medium my-3"> Who do you plan on traveling with on your next adventure?</label>
//           <div className="grid grid-cols-3 gap-5 mt-5">
//             {SelectTravelList.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('traveler', item.people)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                   ${formData?.traveler == item.people && 'shadow-lg border-cyan-500'}
//                   `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="text-lg font-bold">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="my-10 flex justify-end ">
//         <Button onClick={OnGenerateTrip} disabled={loading} >
//           {loading ?
//             <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
//             : 'Generate Trip'}
//         </Button>
//       </div>

//       {/* Google Login Dialog */}
//       <Dialog open={openDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogDescription>
//               <img src="/logo.svg" />
//               <h2 className="font-bold text-lg mt-6">Sign In with Google</h2>
//               <p>Sign In to the App with Google authentication securely</p>
//               <Button
//                 onClick={login} className="w-full mt-5 flex gap-4 items-center">
//                 <FcGoogle className="h-7 w-7" />
//                 Sign In With Google
//               </Button>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>

//       {/* --- NEW: Payment Dialog Component --- */}
//       <PaymentDialog 
//         open={openPaymentDialog} 
//         onPaymentSuccess={FinalizeTripGeneration} // Success hone par AI aur Save logic chalega
//         onCancel={() => setOpenPaymentDialog(false)} // Cancel par band hoga
//       />

//     </div>
//   )
// }

// export default CreateTrip


// import React, { useEffect, useState } from "react"
// import GooglePlacesAutocomplete from "react-google-places-autocomplete"
// import { Input } from "@/components/ui/input"
// import { AI_PROMPT, SelectBudgetOptions, SelectTravelList } from "@/constants/options"
// import { Button } from "@/components/ui/button"
// import { toast } from "sonner"
// import { chatSession } from "@/service/AIModal"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import { useGoogleLogin } from "@react-oauth/google"
// import axios from "axios"
// // Firestore imports update kiye
// import { doc, setDoc, collection, query, where, orderBy, getDocs, limit } from "firebase/firestore";
// import { db } from "@/service/firebaseConfig"
// import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import { useNavigate } from "react-router-dom"
// import PaymentDialog from "@/components/PaymentDialog"

// function CreateTrip() {
//   const [place, setPlace] = useState();
//   const [formData, setFromData] = useState([]);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();
//   const Gandu = "750881943329-g7l3uorbajpe4lam6lu89l4afuspbe3l.apps.googleusercontent.com"; // OAuth Client ID

//   const handleInputChange = (name, value) => {
//     setFromData({
//       ...formData,
//       [name]: value
//     })
//   }
  
//   // --- NAYA FUNCTION: SUBSCRIPTION CHECK (1 YEAR) ---
//   const checkUserSubscription = async (userEmail) => {
//     if (!userEmail) return { hasActiveSubscription: false };

//     const paymentsRef = collection(db, "AiPayments");
    
//     // Sabse recent (latest) payment dhoondo
//     const q = query(
//         paymentsRef,
//         where("userEmail", "==", userEmail),
//         orderBy("paymentDate", "desc"),
//         limit(1) 
//     );

//     try {
//       const querySnapshot = await getDocs(q);

//       if (querySnapshot.empty) {
//           return { hasActiveSubscription: false }; // Kabhi payment nahi ki
//       }

//       const latestPayment = querySnapshot.docs[0].data();
//       const paymentDateStr = latestPayment.paymentDate; 
//       const paymentDate = new Date(paymentDateStr);

//       // Expiry Date calculate karo (Payment Date + 1 Year)
//       const expiryDate = new Date(paymentDate);
//       expiryDate.setFullYear(paymentDate.getFullYear() + 1); 

//       // Check: Kya aaj ki date expiry date se pehle hai?
//       const currentDate = new Date();
//       const isActive = currentDate < expiryDate;
      
//       return { 
//           hasActiveSubscription: isActive,
//           expiryDate: expiryDate.toLocaleDateString(),
//       };
//     } catch (e) {
//         console.error("Subscription check failed:", e);
//         // Agar Firebase rules ya index ki wajah se fail ho toh
//         return { hasActiveSubscription: false }; 
//     }
//   };
//   // --- END SUBSCRIPTION CHECK FUNCTION ---


//   // --- NEW: Payment History Save Function ---
//   const SavePaymentEntry = async (tripData, tripDocId) => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user || !user.email) {
//         console.error("Payment Save Failed: User email not found in localStorage.");
//         toast("Error: Login data missing. Please try signing in again.");
//         return;
//     }
//     const paymentId = Date.now().toString() + '_PAY'; 
//     await setDoc(doc(db, "AiPayments", paymentId), {
//       userEmail: user.email, 
//       paymentId: paymentId,
//       tripId: tripDocId,
//       amount: 199, 
//       currency: 'INR',
//       paymentDate: new Date().toISOString(), // CRITICAL: ISO date format used for indexing
//       tripName: `${tripData?.location} trip for ${tripData?.totalDays} days`,
//       status: 'Completed (Dummy VPA)', 
//     });
//     console.log("Payment entry saved successfully to AiPayments collection.");
//   }


//   // --- MODIFIED: Trip Data Save Function (Accepts docId) ---
//   const SaveAiTrip = async (TripData, docId) => { 
//     setLoading(true);
//     const user = JSON.parse(localStorage.getItem("user"));

//     await setDoc(doc(db, "AiTrips", docId), { 
//       userSelection: formData,
//       tripData: JSON.parse(TripData),
//       userEmail: user?.email,
//       id: docId
//     });
//     setLoading(false);
//     navigate('/view-trip/' + docId);
//   }

//   // --- NEW CORE LOGIC: Runs after payment success ---
//   const FinalizeTripGeneration = async () => {
//     setOpenPaymentDialog(false); // 1. Close Payment Popup
//     setLoading(true);

//     const tripDocId = Date.now().toString(); // 2. Generate unique Trip ID

//     // 3. Save Payment Entry FIRST (MANDATORY)
//     try {
//         await SavePaymentEntry(formData, tripDocId);
//     } catch (saveError) {
//         console.error("Error recording payment:", saveError);
//         toast("Error recording payment. Stopping trip generation.");
//         setLoading(false);
//         return; 
//     }

//     // 4. AI Prompt and Generation
//     const FINAL_PROMPT = AI_PROMPT
//       .replace('{location}', formData?.location)
//       .replace('{totalDays}', formData?.totalDays)
//       .replace('{traveler}', formData?.traveler)
//       .replace('{budget}', formData?.budget)

//     try {
//       const result = await chatSession.sendMessage(FINAL_PROMPT);
      
//       // 5. Save Trip Data using the pre-generated ID
//       await SaveAiTrip(result?.response?.text(), tripDocId); 
      
//     } catch (error) {
//       console.error("AI Generation Error:", error);
//       setLoading(false);
//       toast("Error generating trip. Please try again.");
//     }
//   }


//   // --- MODIFIED: OnGenerateTrip ab Payment se pehle Subscription check karega ---
//   const OnGenerateTrip = async () => {
//     const user = JSON.parse(localStorage.getItem('user'));
    
//     if (!user || !user.email) {
//       setOpenDialog(true); // Open Login if not logged in
//       return;
//     }
//     if (formData?.totalDays > 5 || !formData?.location || !formData?.budget || !formData?.traveler) {
//       toast("Please fill all details!");
//       return;
//     }
    
//     setLoading(true); // Subscription check karte samay loading on karo

//     // --- SUBSCRIPTION CHECK YAHAN HOTA HAI ---
//     const subStatus = await checkUserSubscription(user.email);
//     setLoading(false); // Check hone ke baad loading off karo

//     if (subStatus.hasActiveSubscription) {
//         // Agar Active hai, toh payment skip karke seedha trip generate karo
//         toast.success(`Active subscription valid till ${subStatus.expiryDate}. Generating trip...`);
//         FinalizeTripGeneration(); // Direct call to the AI logic
//         return;
//     }

//     // Agar subscription nahi hai, toh Payment Popup kholo
//     setOpenPaymentDialog(true);
//   } 


//   useEffect(() => { 
//     console.log(formData)
//   }, [formData])

//   const login = useGoogleLogin({
//     onSuccess: (codeResp) => GetUserProfile(codeResp),
//     onError: (error) => console.log(error)
//   })

//   const GetUserProfile = (tokenInfo) => {
//     axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
//       headers: {
//         Authorization: `Bearer ${tokenInfo?.access_token}`,
//         Accept: 'Application/json'
//       }
//     }).then((resp) => {
//       console.log(resp);
//       localStorage.setItem('user', JSON.stringify(resp.data));
//       setOpenDialog(false);
//       OnGenerateTrip(); // Re-run OnGenerateTrip
//     })
//   }
 
//   return (
//     <div className="px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72">
//       <div>
//         <h2 className="font-bold text-3xl ">Tell us your travel preferences 🌍✈️🌴</h2>
//         <p className="mt-3 text-gray-600 text-xl">Just provide some basic information,and our trip planner will generate a customized itinerary based on your preferences.</p>
//       </div>

//       <div className="mt-20 flex flex-col gap-10 ">
//         <div className="mb-5">
//           <label className="text-xl mb-3 font-medium">What is destination of choice?</label>
//           <GooglePlacesAutocomplete
//             apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
//             selectProps={{
//               place,
//               onChange: (v) => { setPlace(v); handleInputChange('location', v.label) }
//             }}
//           />
//         </div>

//         <div className="mb-5">
//           <label className="text-xl font-medium">How many days are you planning your trip?</label>
//           <Input placeholder={'ex.3'} type='number' min="1"
//             onChange={(v) => handleInputChange('totalDays', v.target.value)} />
//         </div>

//         <div>
//           <label className="text-xl my-3 font-medium">What is Your Budget?</label>
//           <p>The budget is exclusively allocated for activities and dining purposes. </p>
//           <div className="grid grid-cols-3 gap-5 mt-5 mb-5">
//             {SelectBudgetOptions.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('budget', item.title)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                 ${formData?.budget == item.title && 'shadow-lg border-cyan-500'}
//                 `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="font-bold text-lg">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>

//           <label className="text-xl font-medium my-3"> Who do you plan on traveling with on your next adventure?</label>
//           <div className="grid grid-cols-3 gap-5 mt-5">
//             {SelectTravelList.map((item, index) => (
//               <div key={index}
//                 onClick={() => handleInputChange('traveler', item.people)}
//                 className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
//                   ${formData?.traveler == item.people && 'shadow-lg border-cyan-500'}
//                   `}>
//                 <h2 className="text-3xl">{item.icon}</h2>
//                 <h2 className="text-lg font-bold">{item.title}</h2>
//                 <h2 className="text-sm text-gray-500">{item.desc}</h2>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="my-10 flex justify-end ">
//         <Button onClick={OnGenerateTrip} disabled={loading} >
//           {loading ?
//             <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
//             : 'Generate Trip'}
//         </Button>
//       </div>

//       {/* Google Login Dialog */}
//       <Dialog open={openDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogDescription>
//               <img src="/logo.svg" />
//               <h2 className="font-bold text-lg mt-6">Sign In with Google</h2>
//               <p>Sign In to the App with Google authentication securely</p>
//               <Button
//                 onClick={login} className="w-full mt-5 flex gap-4 items-center">
//                 <FcGoogle className="h-7 w-7" />
//                 Sign In With Google
//               </Button>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>

//       {/* --- NEW: Payment Dialog Component --- */}
//       <PaymentDialog 
//         open={openPaymentDialog} 
//         onPaymentSuccess={FinalizeTripGeneration} // Success hone par AI aur Save logic chalega
//         onCancel={() => setOpenPaymentDialog(false)} // Cancel par band hoga
//       />

//     </div>
//   )
// }

// export default CreateTrip


import React, { useEffect, useState } from "react"
import GooglePlacesAutocomplete from "react-google-places-autocomplete"
import { Input } from "@/components/ui/input"
import { AI_PROMPT, SelectBudgetOptions, SelectTravelList } from "@/constants/options"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { chatSession } from "@/service/AIModal"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog"
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google"
import axios from "axios"
// Firestore imports update kiye
import { doc, setDoc, collection, query, where, orderBy, getDocs, limit } from "firebase/firestore";
import { db } from "@/service/firebaseConfig"
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from "react-router-dom"
import PaymentDialog from "@/components/PaymentDialog"

function CreateTrip() {
  const [place, setPlace] = useState();
  const [formData, setFromData] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const Gandu = "750881943329-g7l3uorbajpe4lam6lu89l4afuspbe3l.apps.googleusercontent.com"; // OAuth Client ID

  const handleInputChange = (name, value) => {
    setFromData({
      ...formData,
      [name]: value
    })
  }
  
  // --- NAYA FUNCTION: SUBSCRIPTION CHECK (1 YEAR) ---
  const checkUserSubscription = async (userEmail) => {
    if (!userEmail) return { hasActiveSubscription: false };

    const paymentsRef = collection(db, "AiPayments");
    
    // Sabse recent (latest) payment dhoondo
    const q = query(
        paymentsRef,
        where("userEmail", "==", userEmail),
        orderBy("paymentDate", "desc"),
        limit(1) 
    );

    try {
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
          return { hasActiveSubscription: false }; // Kabhi payment nahi ki
      }

      const latestPayment = querySnapshot.docs[0].data();
      const paymentDateStr = latestPayment.paymentDate; 
      const paymentDate = new Date(paymentDateStr);

      // Expiry Date calculate karo (Payment Date + 1 Year)
      const expiryDate = new Date(paymentDate);
      expiryDate.setFullYear(paymentDate.getFullYear() + 1); 

      // Check: Kya aaj ki date expiry date se pehle hai?
      const currentDate = new Date();
      const isActive = currentDate < expiryDate;
      
      return { 
          hasActiveSubscription: isActive,
          expiryDate: expiryDate.toLocaleDateString(),
      };
    } catch (e) {
        console.error("Subscription check failed:", e);
        return { hasActiveSubscription: false }; 
    }
  };
  // --- END SUBSCRIPTION CHECK FUNCTION ---


  // --- NEW: Payment History Save Function (FIXED AMOUNT) ---
  const SavePaymentEntry = async (tripData, tripDocId) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.email) {
        console.error("Payment Save Failed: User email not found in localStorage.");
        toast("Error: Login data missing. Please try signing in again.");
        return;
    }
    const paymentId = Date.now().toString() + '_PAY'; 
    // FINAL FIX: ₹199.00 ko 19900 paise mein save karo
    const finalAmountInPaise = 199 * 100; 

    await setDoc(doc(db, "AiPayments", paymentId), {
      userEmail: user.email, 
      paymentId: paymentId,
      tripId: tripDocId,
      amount: finalAmountInPaise, // 19900 paise save honge (₹199.00)
      currency: 'INR',
      paymentDate: new Date().toISOString(),
      tripName: `${tripData?.location} trip for ${tripData?.totalDays} days`,
      status: 'Completed (Dummy VPA)', 
    });
    console.log("Payment entry saved successfully to AiPayments collection. Amount:", finalAmountInPaise);
  }


  // --- MODIFIED: Trip Data Save Function (Accepts docId) ---
  const SaveAiTrip = async (TripData, docId) => { 
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));

    await setDoc(doc(db, "AiTrips", docId), { 
      userSelection: formData,
      tripData: JSON.parse(TripData),
      userEmail: user?.email,
      id: docId
    });
    setLoading(false);
    navigate('/view-trip/' + docId);
  }

  // --- NEW CORE LOGIC: Runs after payment success ---
  const FinalizeTripGeneration = async () => {
    setOpenPaymentDialog(false); // 1. Close Payment Popup
    setLoading(true);

    const tripDocId = Date.now().toString(); // 2. Generate unique Trip ID

    // 3. Save Payment Entry FIRST (MANDATORY)
    try {
        await SavePaymentEntry(formData, tripDocId);
    } catch (saveError) {
        console.error("Error recording payment:", saveError);
        toast("Error recording payment. Stopping trip generation.");
        setLoading(false);
        return; 
    }

    // 4. AI Prompt and Generation
    const FINAL_PROMPT = AI_PROMPT
      .replace('{location}', formData?.location)
      .replace('{totalDays}', formData?.totalDays)
      .replace('{traveler}', formData?.traveler)
      .replace('{budget}', formData?.budget)

    try {
      const result = await chatSession.sendMessage(FINAL_PROMPT);
      
      // 5. Save Trip Data using the pre-generated ID
      await SaveAiTrip(result?.response?.text(), tripDocId); 
      
    } catch (error) {
      console.error("AI Generation Error:", error);
      setLoading(false);
      toast("Error generating trip. Please try again.");
    }
  }


  // --- MODIFIED: OnGenerateTrip ab Payment se pehle Subscription check karega ---
  const OnGenerateTrip = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user || !user.email) {
      setOpenDialog(true); // Open Login if not logged in
      return;
    }
    if (formData?.totalDays > 15 || !formData?.location || !formData?.budget || !formData?.traveler) {
      toast("Please fill all details!");
      return;
    }
    
    setLoading(true); // Subscription check karte samay loading on karo

    // --- SUBSCRIPTION CHECK YAHAN HOTA HAI ---
    const subStatus = await checkUserSubscription(user.email);
    setLoading(false); // Check hone ke baad loading off karo

    if (subStatus.hasActiveSubscription) {
        // Agar Active hai, toh payment skip karke seedha trip generate karo
        toast.success(`Active subscription valid till ${subStatus.expiryDate}. Generating trip...`);
        FinalizeTripGeneration(); // Direct call to the AI logic
        return;
    }

    // Agar subscription nahi hai, toh Payment Popup kholo
    setOpenPaymentDialog(true);
  } 

  useEffect(() => { 
    console.log(formData)
  }, [formData])

  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error)
  })

  const GetUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'Application/json'
      }
    }).then((resp) => {
      console.log(resp);
      localStorage.setItem('user', JSON.stringify(resp.data));
      setOpenDialog(false);
      OnGenerateTrip(); // Re-run OnGenerateTrip
    })
  }
 
  return (
    <div className="px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72">
      <div>
        <h2 className="font-bold text-3xl ">Tell us your travel preferences 🌍✈️🌴</h2>
        <p className="mt-3 text-gray-600 text-xl">Just provide some basic information,and our trip planner will generate a customized itinerary based on your preferences.</p>
      </div>

      <div className="mt-20 flex flex-col gap-10 ">
        <div className="mb-5">
          <label className="text-xl mb-3 font-medium">What is destination of choice?</label>
          <GooglePlacesAutocomplete
            apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
            selectProps={{
              place,
              onChange: (v) => { setPlace(v); handleInputChange('location', v.label) }
            }}
          />
        </div>

        <div className="mb-5">
          <label className="text-xl font-medium">How many days are you planning your trip?</label>
          <Input placeholder={'ex.3'} type='number' min="1"
            onChange={(v) => handleInputChange('totalDays', v.target.value)} />
        </div>

        <div>
          <label className="text-xl my-3 font-medium">What is Your Budget?</label>
          <p>The budget is exclusively allocated for activities and dining purposes. </p>
          <div className="grid grid-cols-3 gap-5 mt-5 mb-5">
            {SelectBudgetOptions.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
                ${formData?.budget == item.title && 'shadow-lg border-cyan-500'}
                `}>
                <h2 className="text-3xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <h2 className="text-sm text-gray-500">{item.desc}</h2>
              </div>
            ))}
          </div>

          <label className="text-xl font-medium my-3"> Who do you plan on traveling with on your next adventure?</label>
          <div className="grid grid-cols-3 gap-5 mt-5">
            {SelectTravelList.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('traveler', item.people)}
                className={`cursor-pointer p-4 border rounded-lg hover:shadow-lg
                  ${formData?.traveler == item.people && 'shadow-lg border-cyan-500'}
                  `}>
                <h2 className="text-3xl">{item.icon}</h2>
                <h2 className="text-lg font-bold">{item.title}</h2>
                <h2 className="text-sm text-gray-500">{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="my-10 flex justify-end ">
        <Button onClick={OnGenerateTrip} disabled={loading} >
          {loading ?
            <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
            : 'Generate Trip'}
        </Button>
      </div>

      {/* Google Login Dialog */}
      <Dialog open={openDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <img src="/logo.svg" />
              <h2 className="font-bold text-lg mt-6">Sign In with Google</h2>
              <p>Sign In to the App with Google authentication securely</p>
              <Button
                onClick={login} className="w-full mt-5 flex gap-4 items-center">
                <FcGoogle className="h-7 w-7" />
                Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* --- NEW: Payment Dialog Component --- */}
      <PaymentDialog 
        open={openPaymentDialog} 
        onPaymentSuccess={FinalizeTripGeneration} // Success hone par AI aur Save logic chalega
        onCancel={() => setOpenPaymentDialog(false)} // Cancel par band hoga
      />

    </div>
  )
}

export default CreateTrip