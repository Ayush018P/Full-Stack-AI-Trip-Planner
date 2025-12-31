// // import { db } from '@/service/firebaseConfig';
// // import React, { useEffect, useState } from 'react'
// // import { useNavigation } from 'react-router-dom';
// // import { collection, query, where, getDocs } from "firebase/firestore";
// // import UserTripCard from './components/UserTripCard';

// // function MyTrips() {
// //     const navigation=useNavigation();
// //     const [userTrips,setUserTrips] = useState([]);
// //     useEffect(() =>{
// //         GetUserTrips();
// //     },[])
// //     const GetUserTrips=async()=>{
// //         const user=JSON.parse(localStorage.getItem('user'));
// //         if(!user){
// //             navigation('/');
// //             return ;
// //         }
// //         setUserTrips([]); // Fetch işlemi başlamadan önce boş bir dizi olarak ayarla
// //         const q=query(collection(db,'AiTrips'),where('userEmail','==',user?.email))
// //         const querySnapshot = await getDocs(q);
// //         querySnapshot.forEach((doc) => {
// //         console.log(doc.id, " => ", doc.data());
// //         setUserTrips(prev=>[...prev,doc.data()])
// //     });
// //     }
   
// //   return (
// //     <div className='px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72"'>
// //       <h2 className='font-bold text-3xl mb-10'>My Trips</h2>
// //       <div className='grid grid-cols-2 md:grid-cols-3 gap-5 my-3'>
// //         {userTrips?.length>0 ? userTrips.map((trip,index)=>(
// //             <UserTripCard trip={trip} key={index} />
// //         ))
// //         : [1,2,3,4,5,6].map((item,index)=>(
// //             <div key={index} className='h-[200px] w-full bg-slate-200 animate-pulse rounded-xl'>
// //             </div>
// //         ))
// //         }
// //       </div>
// //     </div>
// //   )
// // }

// // export default MyTrips

// import { db } from '@/service/firebaseConfig';
// import React, { useEffect, useState } from 'react'
// import { useNavigation } from 'react-router-dom';
// import { collection, query, where, getDocs } from "firebase/firestore";
// import UserTripCard from './components/UserTripCard';

// function MyTrips() {
//     const navigation=useNavigation();
//     const [userTrips,setUserTrips] = useState([]);
    
//     // --- YAHAN LOADING STATE ADD KAREIN ---
//     const [loading, setLoading] = useState(true);

//     useEffect(() =>{
//         GetUserTrips();
//     },[])
    
//     const GetUserTrips=async()=>{
//         const user=JSON.parse(localStorage.getItem('user'));
//         if(!user){
//             navigation('/');
//             return ;
//         }

//         // --- YEH HAI FIX ---
//         // 1. Loading ko true set karein
//         setLoading(true);
//         setUserTrips([]); // List ko khaali karein
        
//         const q=query(collection(db,'AiTrips'),where('userEmail','==',user?.email))
//         const querySnapshot = await getDocs(q);
        
//         // 2. Pehle ek temporary array (tempList) banayein
//         const tempList = [];
//         querySnapshot.forEach((doc) => {
//           console.log(doc.id, " => ", doc.data());
//           tempList.push(doc.data()); // Data ko tempList mein push karein
//         });

//         // 3. State ko sirf EK BAAR update karein
//         setUserTrips(tempList);
        
//         // 4. Loading ko false set karein
//         setLoading(false);
//         // --- FIX END ---
//     }
    
//   return (
//     <div className='px-5 mt-12 sm:px-10 md:px-32 lg:px-56 xl:px-72"'>
//       <h2 className='font-bold text-3xl mb-10'>My Trips</h2>
      
//       {/* Ab hum 'loading' state ka use karenge */}
//       <div className='grid grid-cols-2 md:grid-cols-3 gap-5 my-3'>
//         {loading ? 
//           // Agar loading ho rahi hai, toh skeletons dikhayein
//           [1,2,3,4,5,6].map((item,index)=>(
//             <div key={index} className='h-[200px] w-full bg-slate-200 animate-pulse rounded-xl'>
//             </div>
//           ))
//         : 
//           // Jab loading poori ho jaaye, tab trips dikhayein
//           userTrips.map((trip,index)=>(
//             <UserTripCard trip={trip} key={index} />
//           ))
//         }

//         {/* Agar loading nahi ho rahi aur trips bhi nahi hain, toh message dikhayein */}
//         {!loading && userTrips.length === 0 && (
//           <p className="col-span-full text-center text-gray-500">You have not created any trips yet.</p>
//         )}
//       </div>
//     </div>
//   )
// }

// export default MyTrips

import { db } from '@/service/firebaseConfig';
import { collection, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { useNavigation } from 'react-router-dom';
import UserTripCardItem from './components/UserTripCard';
import { toast } from 'sonner';
import { FaTrash } from 'react-icons/fa'; // Trash icon import kiya

function MyTrips() {

  const navigation=useNavigation();
  const [userTrips,setUserTrips]=useState([]);

  useEffect(()=>{
    GetUserTrips();
  },[])

  /**
   * Used to Get All User Trips
   */
  const GetUserTrips=async()=>{
    const user=JSON.parse(localStorage.getItem('user'));
    
    if(!user)
    {
        navigation('/');
        return;
    }
    
    setUserTrips([]);
    const q=query(collection(db,'AiTrips'),where('userEmail','==',user?.email));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data());
      // Doc ID bhi saath mein store karo delete karne ke liye
      setUserTrips(prev=>[...prev,{...doc.data(), id: doc.id}]) 
    });
  }

  // --- NEW: DELETE TRIP FUNCTION ---
  const handleDeleteTrip = async (tripId) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this trip? This cannot be undone.");
      
      if (confirmDelete) {
          try {
              // Firestore se document delete karo
              await deleteDoc(doc(db, "AiTrips", tripId));
              
              // UI se bhi trip hatao (Filter logic)
              setUserTrips(prevTrips => prevTrips.filter(trip => trip.id !== tripId));
              
              toast.success("Trip deleted successfully!");
          } catch (error) {
              console.error("Error deleting trip:", error);
              toast.error("Failed to delete trip.");
          }
      }
  }
  // --- END DELETE FUNCTION ---

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>My Trips</h2>

      <div className='grid grid-cols-2 mt-10 md:grid-cols-3 gap-5'>
        {userTrips?.length>0?userTrips.map((trip,index)=>(
          <div key={index} className="relative group"> {/* Relative positioning for delete button */}
            
            {/* Trip Card Component */}
            <UserTripCardItem trip={trip} />
            
            {/* --- DELETE BUTTON (Overlay) --- */}
            <button 
                onClick={(e) => {
                    e.preventDefault(); // Link click rokne ke liye
                    handleDeleteTrip(trip.id);
                }}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-md hover:bg-red-600 transition-all opacity-0 group-hover:opacity-100"
                title="Delete Trip"
            >
                <FaTrash size={14} />
            </button>
             {/* ----------------------------- */}

          </div>
        ))
        :[1,2,3,4,5,6].map((item,index)=>(
          <div key={index} className='h-[220px] w-full bg-slate-200 animate-pulse rounded-xl'>
          </div>
        ))
        }
      </div>
    </div>
  )
}

export default MyTrips