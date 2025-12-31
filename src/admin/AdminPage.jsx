// import React, { useEffect, useState } from 'react';
// import { db } from '../service/firebaseConfig'; // Import your Firebase config
// import { collection, getDocs, query } from 'firebase/firestore'; 
// import { Toaster, toast } from 'sonner';

// function AdminPage() {
//   const [trips, setTrips] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTrips = async () => {
//       setLoading(true);
//       try {
//         // --- THIS IS THE FIX ---
//         // The collection is 'AiTrips' (lowercase 'i'), not 'AITrips'
//         const q = query(collection(db, "AiTrips")); 
        
//         const querySnapshot = await getDocs(q);
        
//         console.log("Admin Page Query Snapshot:", querySnapshot.docs); 
        
//         const tripsList = querySnapshot.docs.map(doc => {
//           const data = doc.data();
          
//           // Create date from 'data.id' (which your create-trip code saves)
//           const date = new Date(parseInt(data.id)).toLocaleString('en-US', {
//             dateStyle: 'medium',
//             timeStyle: 'short',
//           });

//           // Fallbacks for data
//           const userEmail = data.userEmail || 'No Email Saved';
//           const location = data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location';
//           const days = data.userSelection?.totalDays || '?';
//           const budget = data.userSelection?.budget || '?';

//           return {
//             id: doc.id,
//             userEmail: userEmail,
//             location: location,
//             days: days,
//             budget: budget,
//             dateCreated: date,
//           };
//         });
        
//         setTrips(tripsList);
//       } catch (error) {
//         console.error("Error fetching trips: ", error); 
//         toast.error("Failed to fetch trip data. Check console for details.");
//       }
//       setLoading(false);
//     };

//     fetchTrips();
//   }, []);

//   return (
//     <div className="p-10">
//       <Toaster /> 
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard - Trip History</h1>
      
//       {loading ? (
//         <p>Loading trip data...</p>
//       ) : trips.length === 0 ? (
//          <p className="text-gray-500">No trip data found in the database.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white shadow-md rounded-lg">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th className="py-3 px-4 text-left">User Email</th>
//                 <th className="py-3 px-4 text-left">Destination</th>
//                 <th className="py-3 px-4 text-left">Days</th>
//                 <th className="py-3 px-4 text-left">Budget</th>
//                 <th className="py-3 px-4 text-left">Date (Unsorted)</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {trips.map((trip) => (
//                 <tr key={trip.id} className="hover:bg-gray-50">
//                   <td className="py-3 px-4">{trip.userEmail}</td>
//                   <td className="py-3 px-4">{trip.location}</td>
//                   <td className="py-3 px-4">{trip.days}</td>
//                   <td className="py-3 px-4">{trip.budget}</td>
//                   <td className="py-3 px-4">{trip.dateCreated}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// export default AdminPage;


// import React, { useEffect, useState, useMemo } from 'react';
// import { db } from '../service/firebaseConfig';
// import { collection, getDocs, query } from 'firebase/firestore';
// import { Toaster, toast } from 'sonner';

// // --- NEW IMPORTS FOR CHARTS ---
// import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
// import { Pie, Bar } from 'react-chartjs-2';

// // --- NEW: Register Chart.js components ---
// ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

// function AdminPage() {
//   const [trips, setTrips] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTrips = async () => {
//       setLoading(true);
//       try {
//         // Correct collection name: 'AiTrips'
//         const q = query(collection(db, "AiTrips")); 
//         const querySnapshot = await getDocs(q);
        
//         const tripsList = querySnapshot.docs.map(doc => {
//           const data = doc.data();
//           return {
//             id: doc.id,
//             userEmail: data.userEmail || 'No Email Saved',
//             location: data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location',
//             days: data.userSelection?.totalDays || '?',
//             budget: data.userSelection?.budget || 'Unknown Budget', // Make sure this has a fallback
//             dateCreated: new Date(parseInt(data.id)).toLocaleString('en-US', {
//               dateStyle: 'medium',
//               timeStyle: 'short',
//             }),
//           };
//         });
        
//         setTrips(tripsList);
//       } catch (error) {
//         console.error("Error fetching trips: ", error); 
//         toast.error("Failed to fetch trip data. Check console for details.");
//       }
//       setLoading(false);
//     };

//     fetchTrips();
//   }, []);

//   // --- NEW: Process data for charts using useMemo ---

//   // 1. Data for Budget Pie Chart
//   const budgetData = useMemo(() => {
//     const budgetCounts = {};
//     trips.forEach(trip => {
//       budgetCounts[trip.budget] = (budgetCounts[trip.budget] || 0) + 1;
//     });

//     return {
//       labels: Object.keys(budgetCounts),
//       datasets: [{
//         data: Object.values(budgetCounts),
//         backgroundColor: [
//           'rgba(255, 99, 132, 0.6)',
//           'rgba(54, 162, 235, 0.6)',
//           'rgba(255, 206, 86, 0.6)',
//           'rgba(75, 192, 192, 0.6)',
//         ],
//         borderColor: [
//           'rgba(255, 99, 132, 1)',
//           'rgba(54, 162, 235, 1)',
//           'rgba(255, 206, 86, 1)',
//           'rgba(75, 192, 192, 1)',
//         ],
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]); // This re-runs only when 'trips' changes

//   // 2. Data for Destination Bar Chart
//   const destinationData = useMemo(() => {
//     const locationCounts = {};
//     trips.forEach(trip => {
//       locationCounts[trip.location] = (locationCounts[trip.location] || 0) + 1;
//     });

//     return {
//       labels: Object.keys(locationCounts),
//       datasets: [{
//         label: '# of Trips',
//         data: Object.values(locationCounts),
//         backgroundColor: 'rgba(54, 162, 235, 0.6)',
//         borderColor: 'rgba(54, 162, 235, 1)',
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]); // This re-runs only when 'trips' changes

//   // --- Chart options ---
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//   };
  
//   // --- Main return ---
//   return (
//     <div className="p-10 bg-gray-50 min-h-screen">
//       <Toaster /> 
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
//       {loading ? (
//         <p>Loading trip data...</p>
//       ) : trips.length === 0 ? (
//          <p className="text-gray-500">No trip data found in the database.</p>
//       ) : (
//         <>
//           {/* --- NEW: CHARTS SECTION --- */}
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             {/* Pie Chart Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Trip Budgets</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Pie data={budgetData} options={chartOptions} />
//               </div>
//             </div>
            
//             {/* Bar Chart Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Top Destinations</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Bar data={destinationData} options={chartOptions} />
//               </div>
//             </div>
//           </div>
          
//           {/* --- EXISTING TABLE --- */}
//           <h2 className="text-2xl font-bold mb-4">All Trip Data</h2>
//           <div className="overflow-x-auto bg-white rounded-lg shadow-md">
//             <table className="min-w-full">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="py-3 px-4 text-left">User Email</th>
//                   <th className="py-3 px-4 text-left">Destination</th>
//                   <th className="py-3 px-4 text-left">Days</th>
//                   <th className="py-3 px-4 text-left">Budget</th>
//                   <th className="py-3 px-4 text-left">Date (Unsorted)</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {trips.map((trip) => (
//                   <tr key={trip.id} className="hover:bg-gray-50">
//                     <td className="py-3 px-4">{trip.userEmail}</td>
//                     <td className="py-3 px-4">{trip.location}</td>
//                     <td className="py-3 px-4">{trip.days}</td>
//                     <td className="py-3 px-4">{trip.budget}</td>
//                     <td className="py-3 px-4">{trip.dateCreated}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default AdminPage;

// ------------------------------------------
// import React, { useEffect, useState, useMemo } from 'react';
// import { db } from '../service/firebaseConfig';
// import { collection, getDocs, query } from 'firebase/firestore';
// import { Toaster, toast } from 'sonner';

// // --- Imports for Charts ---
// import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
// import { Pie, Bar } from 'react-chartjs-2';

// // --- Imports for KPI Icons ---
// import { FaUsers, FaMapMarkedAlt, FaRegClock } from 'react-icons/fa';

// // --- Register Chart.js components ---
// ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

// function AdminPage() {
//   const [trips, setTrips] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTrips = async () => {
//       setLoading(true);
//       try {
//         const q = query(collection(db, "AiTrips")); 
//         const querySnapshot = await getDocs(q);
        
//         const tripsList = querySnapshot.docs.map(doc => {
//           const data = doc.data();
//           return {
//             id: doc.id,
//             userEmail: data.userEmail || 'No Email Saved',
//             location: data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location',
//             days: data.userSelection?.totalDays || '0', // Default to '0' for calculation
//             budget: data.userSelection?.budget || 'Unknown Budget',
//             dateCreated: new Date(parseInt(data.id)).toLocaleString('en-US', {
//               dateStyle: 'medium',
//               timeStyle: 'short',
//             }),
//           };
//         });
        
//         setTrips(tripsList);
//       } catch (error) {
//         console.error("Error fetching trips: ", error); 
//         toast.error("Failed to fetch trip data. Check console for details.");
//       }
//       setLoading(false);
//     };

//     fetchTrips();
//   }, []);

//   // --- Process data for KPI Cards ---
//   const kpiData = useMemo(() => {
//     const totalTrips = trips.length;
//     const totalUsers = new Set(trips.map(trip => trip.userEmail)).size;
    
//     const totalDays = trips.reduce((acc, trip) => {
//       // Convert 'days' (which is a string) to a number for calculation
//       return acc + (parseFloat(trip.days) || 0);
//     }, 0);
    
//     // Calculate average, handle division by zero
//     const averageDays = totalTrips > 0 ? (totalDays / totalTrips).toFixed(1) : 0;

//     return { totalTrips, totalUsers, averageDays };
//   }, [trips]);

//   // --- Process data for Budget Pie Chart ---
//   const budgetData = useMemo(() => {
//     const budgetCounts = {};
//     trips.forEach(trip => {
//       budgetCounts[trip.budget] = (budgetCounts[trip.budget] || 0) + 1;
//     });

//     return {
//       labels: Object.keys(budgetCounts),
//       datasets: [{
//         data: Object.values(budgetCounts),
//         backgroundColor: [
//           'rgba(255, 99, 132, 0.6)',
//           'rgba(54, 162, 235, 0.6)',
//           'rgba(255, 206, 86, 0.6)',
//           'rgba(75, 192, 192, 0.6)',
//         ],
//         borderColor: [
//           'rgba(255, 99, 132, 1)',
//           'rgba(54, 162, 235, 1)',
//           'rgba(255, 206, 86, 1)',
//           'rgba(75, 192, 192, 1)',
//         ],
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // --- Data for Destination Bar Chart ---
//   const destinationData = useMemo(() => {
//     const locationCounts = {};
//     trips.forEach(trip => {
//       locationCounts[trip.location] = (locationCounts[trip.location] || 0) + 1;
//     });

//     return {
//       labels: Object.keys(locationCounts),
//       datasets: [{
//         label: '# of Trips',
//         data: Object.values(locationCounts),
//         backgroundColor: 'rgba(54, 162, 235, 0.6)',
//         borderColor: 'rgba(54, 162, 235, 1)',
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // --- Chart options ---
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//   };
  
//   // --- Main return ---
//   return (
//     <div className="p-10 bg-gray-50 min-h-screen">
//       <Toaster /> 
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
//       {loading ? (
//         <p>Loading trip data...</p>
//       ) : trips.length === 0 ? (
//          <p className="text-gray-500">No trip data found in the database.</p>
//       ) : (
//         <>
//           {/* --- KPI CARDS SECTION --- */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
//             {/* Total Trips Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Trips</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalTrips}</div>
//               </div>
//               <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
//                 <FaMapMarkedAlt size={24} />
//               </div>
//             </div>

//             {/* Total Users Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Users</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalUsers}</div>
//               </div>
//               <div className="bg-green-100 text-green-600 p-3 rounded-full">
//                 <FaUsers size={24} />
//               </div>
//             </div>

//             {/* Average Trip Duration Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Avg. Trip Duration</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.averageDays} <span className="text-lg">Days</span></div>
//               </div>
//               <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full">
//                 <FaRegClock size={24} />
//               </div>
//             </div>

//           </div>

//           {/* --- CHARTS SECTION --- */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             {/* Pie Chart Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Trip Budgets</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Pie data={budgetData} options={chartOptions} />
//               </div>
//             </div>
            
//             {/* Bar Chart Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Top Destinations</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Bar data={destinationData} options={chartOptions} />
//               </div>
//             </div>
//           </div>
          
//           {/* --- TABLE --- */}
//           <h2 className="text-2xl font-bold mb-4">All Trip Data</h2>
//           <div className="overflow-x-auto bg-white rounded-lg shadow-md">
//             <table className="min-w-full">
//               <thead className="bg-gray-200">
//                 <tr>
//                   <th className="py-3 px-4 text-left">User Email</th>
//                   <th className="py-3 px-4 text-left">Destination</th>
//                   <th className="py-3 px-4 text-left">Days</th>
//                   <th className="py-3 px-4 text-left">Budget</th>
//                   <th className="py-3 px-4 text-left">Date (Unsorted)</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {trips.map((trip) => (
//                   <tr key={trip.id} className="hover:bg-gray-50">
//                     <td className="py-3 px-4">{trip.userEmail}</td>
//                     <td className="py-3 px-4">{trip.location}</td>
//                     <td className="py-3 px-4">{trip.days}</td>
//                     <td className="py-3 px-4">{trip.budget}</td>
//                     <td className="py-3 px-4">{trip.dateCreated}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default AdminPage;

// import React, { useEffect, useState, useMemo } from 'react';
// import { db } from '../service/firebaseConfig';
// import { collection, getDocs, query } from 'firebase/firestore';
// import { Toaster, toast } from 'sonner';

// // --- Imports for Charts ---
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   PointElement,  // <-- NEW for Line Chart
//   LineElement,   // <-- NEW for Line Chart
// } from 'chart.js';
// import { Pie, Bar, Line } from 'react-chartjs-2'; // <-- NEW: Import Line

// // --- Imports for Icons ---
// import { FaUsers, FaMapMarkedAlt, FaRegClock, FaSearch } from 'react-icons/fa'; // <-- NEW: Import FaSearch

// // --- Register ALL Chart.js components ---
// ChartJS.register(
//   ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title,
//   PointElement, LineElement // <-- NEW
// );

// function AdminPage() {
//   const [trips, setTrips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState(''); // <-- NEW: State for Search Bar

//   useEffect(() => {
//     const fetchTrips = async () => {
//       setLoading(true);
//       try {
//         const q = query(collection(db, "AiTrips")); 
//         const querySnapshot = await getDocs(q);
        
//         const tripsList = querySnapshot.docs.map(doc => {
//           const data = doc.data();
//           return {
//             id: doc.id,
//             userEmail: data.userEmail || 'No Email Saved',
//             location: data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location',
//             days: data.userSelection?.totalDays || '0', 
//             budget: data.userSelection?.budget || 'Unknown Budget',
//             // Get date as a simple YYYY-MM-DD string for grouping
//             date: new Date(parseInt(data.id)).toLocaleDateString('en-CA'), // 'en-CA' gives YYYY-MM-DD
//           };
//         });
        
//         setTrips(tripsList);
//       } catch (error) {
//         console.error("Error fetching trips: ", error); 
//         toast.error("Failed to fetch trip data. Check console for details.");
//       }
//       setLoading(false);
//     };

//     fetchTrips();
//   }, []);

//   // --- Process data for KPI Cards ---
//   const kpiData = useMemo(() => {
//     const totalTrips = trips.length;
//     const totalUsers = new Set(trips.map(trip => trip.userEmail)).size;
//     const totalDays = trips.reduce((acc, trip) => acc + (parseFloat(trip.days) || 0), 0);
//     const averageDays = totalTrips > 0 ? (totalDays / totalTrips).toFixed(1) : 0;
//     return { totalTrips, totalUsers, averageDays };
//   }, [trips]);

//   // --- Process data for Budget Pie Chart ---
//   const budgetData = useMemo(() => {
//     const budgetCounts = {};
//     trips.forEach(trip => {
//       budgetCounts[trip.budget] = (budgetCounts[trip.budget] || 0) + 1;
//     });
//     return {
//       labels: Object.keys(budgetCounts),
//       datasets: [{
//         data: Object.values(budgetCounts),
//         backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(255, 206, 86, 0.6)'],
//         borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)', 'rgba(255, 206, 86, 1)'],
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // --- Data for Destination Bar Chart ---
//   const destinationData = useMemo(() => {
//     const locationCounts = {};
//     trips.forEach(trip => {
//       locationCounts[trip.location] = (locationCounts[trip.location] || 0) + 1;
//     });
//     // Get top 10 destinations
//     const topLocations = Object.entries(locationCounts)
//       .sort(([,a], [,b]) => b - a) // Sort descending
//       .slice(0, 10); // Get only top 10
      
//     return {
//       labels: topLocations.map(item => item[0]), // Labels (Destinations)
//       datasets: [{
//         label: '# of Trips',
//         data: topLocations.map(item => item[1]), // Data (Count)
//         backgroundColor: 'rgba(54, 162, 235, 0.6)',
//         borderColor: 'rgba(54, 162, 235, 1)',
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // --- NEW: Process data for Trips Over Time Line Chart ---
//   const lineChartData = useMemo(() => {
//     const tripsByDate = {};
//     trips.forEach(trip => {
//       tripsByDate[trip.date] = (tripsByDate[trip.date] || 0) + 1;
//     });
    
//     // Sort dates
//     const sortedDates = Object.keys(tripsByDate).sort((a, b) => new Date(a) - new Date(b));
    
//     return {
//       labels: sortedDates, // X-axis (Dates)
//       datasets: [{
//         label: 'Trips Created',
//         data: sortedDates.map(date => tripsByDate[date]), // Y-axis (Count)
//         fill: false,
//         borderColor: 'rgb(75, 192, 192)',
//         tension: 0.1
//       }]
//     };
//   }, [trips]);

//   // --- NEW: Logic for Search Bar ---
//   const filteredTrips = useMemo(() => {
//     const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
//     if (!lowerCaseSearchTerm) {
//       return trips; // Agar search box khaali hai toh saare trips dikhao
//     }
    
//     return trips.filter(trip => {
//       // User email ya location se search karega
//       return trip.userEmail.toLowerCase().includes(lowerCaseSearchTerm) ||
//              trip.location.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.budget.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.date.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.days.toString().toLowerCase().includes(lowerCaseSearchTerm);
//     });
//   }, [trips, searchTerm]); // Yeh 'trips' ya 'searchTerm' badalne par run hoga

//   // --- Chart options ---
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//   };
  
//   // --- Main return ---
//   return (
//     <div className="p-10 bg-gray-50 min-h-screen">
//       <Toaster /> 
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
//       {loading ? (
//         <p>Loading trip data...</p>
//       ) : trips.length === 0 ? (
//          <p className="text-gray-500">No trip data found in the database.</p>
//       ) : (
//         <>
//           {/* --- KPI CARDS SECTION --- */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             {/* Total Trips Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Trips</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalTrips}</div>
//               </div>
//               <div className="bg-blue-100 text-blue-600 p-3 rounded-full"><FaMapMarkedAlt size={24} /></div>
//             </div>
//             {/* Total Users Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Users</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalUsers}</div>
//               </div>
//               <div className="bg-green-100 text-green-600 p-3 rounded-full"><FaUsers size={24} /></div>
//             </div>
//             {/* Average Trip Duration Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Avg. Trip Duration</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.averageDays} <span className="text-lg">Days</span></div>
//               </div>
//               <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full"><FaRegClock size={24} /></div>
//             </div>
//           </div>

//           {/* --- CHARTS SECTION (2 COLS) --- */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Trip Budgets</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Pie data={budgetData} options={chartOptions} />
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Top 10 Destinations</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Bar data={destinationData} options={chartOptions} />
//               </div>
//             </div>
//           </div>

//           {/* --- NEW: LINE CHART SECTION (FULL WIDTH) --- */}
//           <div className="bg-white p-6 rounded-lg shadow-md mb-8">
//             <h3 className="text-xl font-bold mb-4 text-center">Trips Created Over Time</h3>
//             <div style={{ height: '300px', position: 'relative' }}>
//               <Line data={lineChartData} options={chartOptions} />
//             </div>
//           </div>
          
//           {/* --- TABLE & SEARCH BAR --- */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-2xl font-bold mb-4">All Trip Data</h2>
            
//             {/* --- NEW: SEARCH BAR --- */}
//             <div className="relative mb-4">
//               <input 
//                 type="text"
//                 placeholder="Search by User Email or Destination..."
//                 className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             </div>

//             {/* --- TABLE (updated to use filteredTrips) --- */}
//             <div className="overflow-x-auto">
//               <table className="min-w-full">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="py-3 px-4 text-left">User Email</th>
//                     <th className="py-3 px-4 text-left">Destination</th>
//                     <th className="py-3 px-4 text-left">Days</th>
//                     <th className="py-3 px-4 text-left">Budget</th>
//                     <th className="py-3 px-4 text-left">Date Created</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {/* Use filteredTrips here instead of trips */}
//                   {filteredTrips.map((trip) => (
//                     <tr key={trip.id} className="hover:bg-gray-50">
//                       <td className="py-3 px-4">{trip.userEmail}</td>
//                       <td className="py-3 px-4">{trip.location}</td>
//                       <td className="py-3 px-4">{trip.days}</td>
//                       <td className="py-3 px-4">{trip.budget}</td>
//                       <td className="py-3 px-4">{trip.date}</td> {/* Use simple date */}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
            
//             {/* NEW: Show message if search finds nothing */}
//             {filteredTrips.length === 0 && searchTerm && (
//               <p className="text-center text-gray-500 mt-4">No trips found matching "{searchTerm}".</p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

//  export default AdminPage;
// ----------------------------------------
// import React, { useEffect, useState, useMemo } from 'react';
// import { db } from '../service/firebaseConfig';
// import { collection, getDocs, query, orderBy } from 'firebase/firestore'; // orderBy import kiya gaya
// import { Toaster, toast } from 'sonner';

// // --- Imports for Charts ---
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   PointElement,
//   LineElement,
// } from 'chart.js';
// import { Pie, Bar, Line } from 'react-chartjs-2'; 

// // --- Imports for Icons ---
// import { FaUsers, FaMapMarkedAlt, FaRegClock, FaSearch, FaDollarSign } from 'react-icons/fa'; // FaDollarSign icon added

// // --- Register ALL Chart.js components ---
// ChartJS.register(
//   ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title,
//   PointElement, LineElement
// );

// // --- HELPER FUNCTION: Month/Year format nikalna ---
// const getMonthYear = (timestamp) => {
//     const date = new Date(timestamp);
//     // 'en-US' locale ke saath short month name (Jan) aur year (2025)
//     return date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
// };

// // --- HELPER FUNCTION: Data Fetching and Merging ---
// const fetchAllReports = async () => {
//     // 1. Trips Data Fetching (For Trip Counts)
//     const tripsCollection = collection(db, "AiTrips");
//     const tripsSnapshot = await getDocs(query(tripsCollection, orderBy("id", "desc")));
    
//     // 2. Payments Data Fetching (For Earnings)
//     const paymentsCollection = collection(db, "AiPayments");
//     const paymentsSnapshot = await getDocs(query(paymentsCollection, orderBy("paymentDate", "desc")));

//     // 3. Process Trips and Payments for Monthly Reporting
//     const monthlyData = {}; // Master object for aggregation
//     let totalEarnings = 0;
    
//     // Process Trips
//     tripsSnapshot.forEach(doc => {
//         const data = doc.data();
//         const timestamp = parseInt(data.id);
//         const monthYear = getMonthYear(timestamp);
        
//         if (!monthlyData[monthYear]) {
//             monthlyData[monthYear] = { trips: 0, earnings: 0 };
//         }
//         monthlyData[monthYear].trips += 1;
//     });

//     // Process Payments and Calculate Total Earnings
//     paymentsSnapshot.forEach(doc => {
//         const data = doc.data();
//         const date = new Date(data.paymentDate);
//         const monthYear = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
//         const amount = data.amount || 0; 
        
//         if (!monthlyData[monthYear]) {
//             monthlyData[monthYear] = { trips: 0, earnings: 0 };
//         }
//         monthlyData[monthYear].earnings += amount;
//         totalEarnings += amount;
//     });
    
//     // Convert monthlyData object to a sorted array
//     const sortedMonthlyReport = Object.keys(monthlyData)
//         .sort((a, b) => new Date(a) - new Date(b))
//         .map(month => ({
//             month: month,
//             trips: monthlyData[month].trips,
//             earnings: monthlyData[month].earnings / 100 // Display in currency unit (e.g., ₹1.99)
//         }));

//     return { 
//         rawTrips: tripsSnapshot.docs.map(doc => doc.data()), 
//         totalEarnings: totalEarnings / 100, // Total earnings for KPI card
//         monthlyReport: sortedMonthlyReport
//     };
// };

// function AdminPage() {
//   const [trips, setTrips] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState(''); 
//   const [totalEarnings, setTotalEarnings] = useState(0); // NEW: Total Earnings State
//   const [monthlyReport, setMonthlyReport] = useState([]); // NEW: Monthly Report State

//   useEffect(() => {
//     const loadReports = async () => {
//         setLoading(true);
//         try {
//             const { rawTrips, totalEarnings, monthlyReport } = await fetchAllReports();
            
//             // Map raw trips to table/chart format
//             const tripsList = rawTrips.map(data => {
//                 return {
//                     id: data.id,
//                     userEmail: data.userEmail || 'No Email Saved',
//                     location: data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location',
//                     days: data.userSelection?.totalDays || '0', 
//                     budget: data.userSelection?.budget || 'Unknown Budget',
//                     // Get date as a simple YYYY-MM-DD string for grouping
//                     date: new Date(parseInt(data.id)).toLocaleDateString('en-CA'), 
//                 };
//             });
            
//             setTrips(tripsList);
//             setTotalEarnings(totalEarnings); // Update new KPI state
//             setMonthlyReport(monthlyReport); // Update monthly report state

//         } catch (error) {
//             console.error("Error fetching admin reports: ", error); 
//             toast.error("Failed to fetch admin data. Check console for details.");
//         }
//         setLoading(false);
//     };

//     loadReports();
//   }, []);
  
//   // --- EXISTING DATA PROCESSING FOR KPI & CHARTS ---
//   const kpiData = useMemo(() => {
//     const totalTrips = trips.length;
//     const totalUsers = new Set(trips.map(trip => trip.userEmail)).size;
//     const totalDays = trips.reduce((acc, trip) => acc + (parseFloat(trip.days) || 0), 0);
//     const averageDays = totalTrips > 0 ? (totalDays / totalTrips).toFixed(1) : 0;
//     return { totalTrips, totalUsers, averageDays };
//   }, [trips]);

//   // Budget Pie Chart Data (unchanged)
//   const budgetData = useMemo(() => {
//     const budgetCounts = {};
//     trips.forEach(trip => {
//       budgetCounts[trip.budget] = (budgetCounts[trip.budget] || 0) + 1;
//     });
//     return {
//       labels: Object.keys(budgetCounts),
//       datasets: [{
//         data: Object.values(budgetCounts),
//         backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(255, 206, 86, 0.6)'],
//         borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)', 'rgba(255, 206, 86, 1)'],
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // Destination Bar Chart Data (unchanged)
//   const destinationData = useMemo(() => {
//     const locationCounts = {};
//     trips.forEach(trip => {
//       locationCounts[trip.location] = (locationCounts[trip.location] || 0) + 1;
//     });
//     const topLocations = Object.entries(locationCounts)
//       .sort(([,a], [,b]) => b - a) 
//       .slice(0, 10); 
      
//     return {
//       labels: topLocations.map(item => item[0]), 
//       datasets: [{
//         label: '# of Trips',
//         data: topLocations.map(item => item[1]), 
//         backgroundColor: 'rgba(54, 162, 235, 0.6)',
//         borderColor: 'rgba(54, 162, 235, 1)',
//         borderWidth: 1,
//       }],
//     };
//   }, [trips]);

//   // --- NEW: Monthly Trips and Earnings Line Chart Data ---
//   const monthlyLineChartData = useMemo(() => {
//     return {
//       labels: monthlyReport.map(item => item.month), // X-axis (Months)
//       datasets: [{
//         label: 'Trips Made',
//         data: monthlyReport.map(item => item.trips),
//         fill: false,
//         borderColor: 'rgb(75, 192, 192)', // Cyan for Trips
//         tension: 0.1,
//         yAxisID: 'y-trips',
//       },
//       {
//         label: 'Earnings (₹)',
//         data: monthlyReport.map(item => item.earnings),
//         fill: false,
//         borderColor: 'rgb(255, 159, 64)', // Orange for Earnings
//         tension: 0.1,
//         yAxisID: 'y-earnings',
//       }]
//     };
//   }, [monthlyReport]);


//   // Logic for Search Bar (unchanged)
//   const filteredTrips = useMemo(() => {
//     const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
//     if (!lowerCaseSearchTerm) {
//       return trips; 
//     }
    
//     return trips.filter(trip => {
//       return trip.userEmail.toLowerCase().includes(lowerCaseSearchTerm) ||
//              trip.location.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.budget.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.date.toLowerCase().includes(lowerCaseSearchTerm)||
//              trip.days.toString().toLowerCase().includes(lowerCaseSearchTerm);
//     });
//   }, [trips, searchTerm]); 

//   // Chart options (Added scales for dual Y-axis)
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//   };

//   const monthlyChartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     scales: {
//         'y-trips': {
//             type: 'linear',
//             position: 'left',
//             title: { display: true, text: 'Number of Trips' },
//             grid: { drawOnChartArea: false }
//         },
//         'y-earnings': {
//             type: 'linear',
//             position: 'right',
//             title: { display: true, text: 'Earnings (₹)' },
//             grid: { drawOnChartArea: true }
//         }
//     }
//   };
  
//   // --- Main return ---
//   return (
//     <div className="p-10 bg-gray-50 min-h-screen">
//       <Toaster /> 
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
//       {loading ? (
//         <p>Loading reports...</p>
//       ) : trips.length === 0 ? (
//           <p className="text-gray-500">No data found in the database.</p>
//       ) : (
//         <>
//           {/* --- KPI CARDS SECTION (4 CARDS) --- */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            
//             {/* 1. Total Trips Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Trips</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalTrips}</div>
//               </div>
//               <div className="bg-blue-100 text-blue-600 p-3 rounded-full"><FaMapMarkedAlt size={24} /></div>
//             </div>
            
//             {/* 2. Total Users Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Users</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.totalUsers}</div>
//               </div>
//               <div className="bg-green-100 text-green-600 p-3 rounded-full"><FaUsers size={24} /></div>
//             </div>
            
//             {/* 3. Average Trip Duration Card */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Avg. Trip Duration</div>
//                 <div className="text-3xl font-bold text-gray-900">{kpiData.averageDays} <span className="text-lg">Days</span></div>
//               </div>
//               <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full"><FaRegClock size={24} /></div>
//             </div>

//             {/* 4. Total Earnings Card (NEW) */}
//             <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
//               <div>
//                 <div className="text-sm font-medium text-gray-500">Total Earnings (Dummy)</div>
//                 <div className="text-3xl font-bold text-gray-900">
//                     ₹{totalEarnings.toFixed(2)}
//                 </div>
//               </div>
//               <div className="bg-red-100 text-red-600 p-3 rounded-full"><FaDollarSign size={24} /></div>
//             </div>

//           </div>

//           {/* --- MONTHLY REPORTING CHART (LINE CHART) --- */}
//           <div className="bg-white p-6 rounded-lg shadow-md mb-8">
//             <h3 className="text-xl font-bold mb-4 text-center">Monthly Performance: Trips vs. Earnings</h3>
//             <div style={{ height: '400px', position: 'relative' }}>
//               {monthlyReport.length > 0 ? (
//                 <Line data={monthlyLineChartData} options={monthlyChartOptions} />
//               ) : (
//                 <p className="text-center text-gray-500 py-10">No monthly payment data found yet.</p>
//               )}
//             </div>
//           </div>


//           {/* --- CHARTS SECTION (2 COLS) --- */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Trip Budgets</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Pie data={budgetData} options={chartOptions} />
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h3 className="text-xl font-bold mb-4 text-center">Top 10 Destinations</h3>
//               <div style={{ height: '300px', position: 'relative' }}>
//                 <Bar data={destinationData} options={chartOptions} />
//               </div>
//             </div>
//           </div>
          
//           {/* --- TABLE & SEARCH BAR --- */}
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-2xl font-bold mb-4">All Trip Data</h2>
            
//             {/* --- NEW: SEARCH BAR --- */}
//             <div className="relative mb-4">
//               <input 
//                 type="text"
//                 placeholder="Search by User Email or Destination..."
//                 className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//             </div>

//             {/* --- TABLE --- */}
//             <div className="overflow-x-auto">
//               <table className="min-w-full">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="py-3 px-4 text-left">User Email</th>
//                     <th className="py-3 px-4 text-left">Destination</th>
//                     <th className="py-3 px-4 text-left">Days</th>
//                     <th className="py-3 px-4 text-left">Budget</th>
//                     <th className="py-3 px-4 text-left">Date Created</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {filteredTrips.map((trip) => (
//                     <tr key={trip.id} className="hover:bg-gray-50">
//                       <td className="py-3 px-4">{trip.userEmail}</td>
//                       <td className="py-3 px-4">{trip.location}</td>
//                       <td className="py-3 px-4">{trip.days}</td>
//                       <td className="py-3 px-4">{trip.budget}</td>
//                       <td className="py-3 px-4">{trip.date}</td> 
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
            
//             {/* NEW: Show message if search finds nothing */}
//             {filteredTrips.length === 0 && searchTerm && (
//               <p className="text-center text-gray-500 mt-4">No trips found matching "{searchTerm}".</p>
//             )}
//             {filteredTrips.length === 0 && !searchTerm && trips.length > 0 && (
//                 <p className="text-center text-gray-500 mt-4">No trips matching filters.</p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default AdminPage;

import React, { useEffect, useState, useMemo } from 'react';
import { db } from '../service/firebaseConfig';
import { collection, getDocs, query, orderBy } from 'firebase/firestore'; 
import { Toaster, toast } from 'sonner';

// --- Imports for Charts (Standard) ---
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title,
  PointElement, LineElement,
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2'; 
import { FaUsers, FaMapMarkedAlt, FaRegClock, FaSearch, FaDollarSign } from 'react-icons/fa'; 

// --- NEW IMPORTS ---
import AdminSubscriptionList from './AdminSubscriptionList'; // Assuming path is correct
// --- END NEW IMPORTS ---


ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement);


// --- HELPER FUNCTIONS (Same as before) ---
const getMonthYear = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
};

const fetchAllReports = async () => {
    const tripsCollection = collection(db, "AiTrips");
    const paymentsCollection = collection(db, "AiPayments");

    const tripsSnapshot = await getDocs(query(tripsCollection, orderBy("id", "desc")));
    const paymentsSnapshot = await getDocs(query(paymentsCollection, orderBy("paymentDate", "desc")));

    const monthlyData = {}; 
    let totalEarnings = 0;
    
    tripsSnapshot.forEach(doc => {
        const timestamp = parseInt(doc.data().id);
        const monthYear = getMonthYear(timestamp);
        if (!monthlyData[monthYear]) monthlyData[monthYear] = { trips: 0, earnings: 0 };
        monthlyData[monthYear].trips += 1;
    });

    paymentsSnapshot.forEach(doc => {
        const data = doc.data();
        const date = new Date(data.paymentDate);
        const monthYear = date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
        const amount = data.amount || 0; 
        
        if (!monthlyData[monthYear]) monthlyData[monthYear] = { trips: 0, earnings: 0 };
        monthlyData[monthYear].earnings += amount;
        totalEarnings += amount;
    });
    
    const sortedMonthlyReport = Object.keys(monthlyData)
        .sort((a, b) => new Date(a) - new Date(b))
        .map(month => ({
            month: month,
            trips: monthlyData[month].trips,
            earnings: monthlyData[month].earnings / 100 
        }));

    return { 
        rawTrips: tripsSnapshot.docs.map(doc => doc.data()), 
        totalEarnings: totalEarnings / 100, 
        monthlyReport: sortedMonthlyReport
    };
};
// --- END HELPER FUNCTIONS ---


function AdminPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(''); 
  const [totalEarnings, setTotalEarnings] = useState(0); 
  const [monthlyReport, setMonthlyReport] = useState([]); 
  // --- NEW STATE: Subscription list ko show/hide karne ke liye ---
  const [showSubscriptionDetails, setShowSubscriptionDetails] = useState(false); 


  useEffect(() => {
    const loadReports = async () => {
        setLoading(true);
        try {
            const { rawTrips, totalEarnings, monthlyReport } = await fetchAllReports();
            
            const tripsList = rawTrips.map(data => {
                return {
                    id: data.id,
                    userEmail: data.userEmail || 'No Email Saved',
                    location: data.userSelection?.location?.label || data.userSelection?.location || 'Unknown Location',
                    days: data.userSelection?.totalDays || '0', 
                    budget: data.userSelection?.budget || 'Unknown Budget',
                    date: new Date(parseInt(data.id)).toLocaleDateString('en-CA'), 
                };
            });
            
            setTrips(tripsList);
            setTotalEarnings(totalEarnings); 
            setMonthlyReport(monthlyReport); 

        } catch (error) {
            console.error("Error fetching admin reports: ", error); 
            toast.error("Failed to fetch admin data. Check console for details.");
        }
        setLoading(false);
    };

    loadReports();
  }, []);
  
  // --- NEW HANDLER ---
  const handleEarningsClick = () => {
    // Is state ko toggle karne se neeche AdminSubscriptionList component render ho jayega
    setShowSubscriptionDetails(!showSubscriptionDetails);
  };
  // --- END NEW HANDLER ---


  // --- REST OF DATA PROCESSING (UNCHANGED) ---
  const kpiData = useMemo(() => {
    const totalTrips = trips.length;
    const totalUsers = new Set(trips.map(trip => trip.userEmail)).size;
    const totalDays = trips.reduce((acc, trip) => acc + (parseFloat(trip.days) || 0), 0);
    const averageDays = totalTrips > 0 ? (totalDays / totalTrips).toFixed(1) : 0;
    return { totalTrips, totalUsers, averageDays };
  }, [trips]);

  const budgetData = useMemo(() => {
    const budgetCounts = {};
    trips.forEach(trip => {
      budgetCounts[trip.budget] = (budgetCounts[trip.budget] || 0) + 1;
    });
    return {
      labels: Object.keys(budgetCounts),
      datasets: [{
        data: Object.values(budgetCounts),
        backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(255, 206, 86, 0.6)'],
        borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)', 'rgba(255, 206, 86, 1)'],
        borderWidth: 1,
      }],
    };
  }, [trips]);

  const destinationData = useMemo(() => {
    const locationCounts = {};
    trips.forEach(trip => {
      locationCounts[trip.location] = (locationCounts[trip.location] || 0) + 1;
    });
    const topLocations = Object.entries(locationCounts)
      .sort(([,a], [,b]) => b - a) 
      .slice(0, 10); 
      
    return {
      labels: topLocations.map(item => item[0]), 
      datasets: [{
        label: '# of Trips',
        data: topLocations.map(item => item[1]), 
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      }],
    };
  }, [trips]);

  const monthlyLineChartData = useMemo(() => {
    return {
      labels: monthlyReport.map(item => item.month), 
      datasets: [{
        label: 'Trips Made',
        data: monthlyReport.map(item => item.trips),
        fill: false,
        borderColor: 'rgb(75, 192, 192)', 
        tension: 0.1,
        yAxisID: 'y-trips',
      },
      {
        label: 'Earnings (₹)',
        data: monthlyReport.map(item => item.earnings),
        fill: false,
        borderColor: 'rgb(255, 159, 64)', 
        tension: 0.1,
        yAxisID: 'y-earnings',
      }]
    };
  }, [monthlyReport]);

  const filteredTrips = useMemo(() => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    if (!lowerCaseSearchTerm) return trips; 
    
    return trips.filter(trip => {
      return trip.userEmail.toLowerCase().includes(lowerCaseSearchTerm) ||
             trip.location.toLowerCase().includes(lowerCaseSearchTerm)||
             trip.budget.toLowerCase().includes(lowerCaseSearchTerm)||
             trip.date.toLowerCase().includes(lowerCaseSearchTerm)||
             trip.days.toString().toLowerCase().includes(lowerCaseSearchTerm);
    });
  }, [trips, searchTerm]); 

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  const monthlyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        'y-trips': {
            type: 'linear',
            position: 'left',
            title: { display: true, text: 'Number of Trips' },
            grid: { drawOnChartArea: false }
        },
        'y-earnings': {
            type: 'linear',
            position: 'right',
            title: { display: true, text: 'Earnings (₹)' },
            grid: { drawOnChartArea: true }
        }
    }
  };
  // --- END OF DATA PROCESSING ---
  
  // --- Main return ---
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <Toaster /> 
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      {loading ? (
        <p>Loading reports...</p>
      ) : trips.length === 0 ? (
          <p className="text-gray-500">No data found in the database.</p>
      ) : (
        <>
          {/* --- KPI CARDS SECTION (4 CARDS) --- */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            
            {/* 1, 2, 3: Other KPI cards (Unchanged) */}
            <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-500">Total Trips</div>
                <div className="text-3xl font-bold text-gray-900">{kpiData.totalTrips}</div>
              </div>
              <div className="bg-blue-100 text-blue-600 p-3 rounded-full"><FaMapMarkedAlt size={24} /></div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-500">Total Users</div>
                <div className="text-3xl font-bold text-gray-900">{kpiData.totalUsers}</div>
              </div>
              <div className="bg-green-100 text-green-600 p-3 rounded-full"><FaUsers size={24} /></div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-500">Avg. Trip Duration</div>
                <div className="text-3xl font-bold text-gray-900">{kpiData.averageDays} <span className="text-lg">Days</span></div>
              </div>
              <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full"><FaRegClock size={24} /></div>
            </div>

            {/* 4. Total Earnings Card (NOW CLICKABLE) */}
            <div 
              className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between cursor-pointer hover:shadow-xl transition-shadow border-2 border-transparent hover:border-red-400"
              onClick={handleEarningsClick}
            >
              <div>
                <div className="text-sm font-medium text-gray-500">Total Earnings (Click for details)</div>
                <div className="text-3xl font-bold text-gray-900">
                    ₹{totalEarnings.toFixed(2)}
                </div>
              </div>
              <div className="bg-red-100 text-red-600 p-3 rounded-full"><FaDollarSign size={24} /></div>
            </div>

          </div>

          {/* --- CONDITIONAL SUBSCRIPTION DETAIL LIST --- */}
          <div className='mb-8'>
            {showSubscriptionDetails && (
              <div className='mt-8 p-0 border border-gray-300 rounded-lg shadow-lg bg-white'>
                <h2 className='text-2xl font-bold p-4 bg-gray-50 border-b flex justify-between items-center'>
                    Subscription Details (1-Year Access)
                    <button onClick={() => setShowSubscriptionDetails(false)} className='text-gray-500 hover:text-red-600 text-sm font-normal'>
                        Hide Details
                    </button>
                </h2>
                {/* Yahan AdminSubscriptionList component render hoga */}
                <AdminSubscriptionList />
              </div>
            )}
          </div>
          {/* --- END CONDITIONAL LIST --- */}

          {/* Monthly Report Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h3 className="text-xl font-bold mb-4 text-center">Monthly Performance: Trips vs. Earnings</h3>
            <div style={{ height: '400px', position: 'relative' }}>
              {monthlyReport.length > 0 ? (
                <Line data={monthlyLineChartData} options={monthlyChartOptions} />
              ) : (
                <p className="text-center text-gray-500 py-10">No monthly payment data found yet.</p>
              )}
            </div>
          </div>
          {/* ... Rest of Charts and Table ... */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-center">Trip Budgets</h3>
              <div style={{ height: '300px', position: 'relative' }}>
                <Pie data={budgetData} options={chartOptions} />
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4 text-center">Top 10 Destinations</h3>
              <div style={{ height: '300px', position: 'relative' }}>
                <Bar data={destinationData} options={chartOptions} />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">All Trip Data</h2>
            
            <div className="relative mb-4">
              <input 
                type="text"
                placeholder="Search by User Email or Destination..."
                className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="py-3 px-4 text-left">User Email</th>
                    <th className="py-3 px-4 text-left">Destination</th>
                    <th className="py-3 px-4 text-left">Days</th>
                    <th className="py-3 px-4 text-left">Budget</th>
                    <th className="py-3 px-4 text-left">Date Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTrips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">{trip.userEmail}</td>
                      <td className="py-3 px-4">{trip.location}</td>
                      <td className="py-3 px-4">{trip.days}</td>
                      <td className="py-3 px-4">{trip.budget}</td>
                      <td className="py-3 px-4">{trip.date}</td> 
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredTrips.length === 0 && searchTerm && (
              <p className="text-center text-gray-500 mt-4">No trips found matching "{searchTerm}".</p>
            )}
            {filteredTrips.length === 0 && !searchTerm && trips.length > 0 && (
                <p className="text-center text-gray-500 mt-4">No trips matching filters.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default AdminPage;