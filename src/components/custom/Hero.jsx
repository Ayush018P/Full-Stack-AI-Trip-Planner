// import React from 'react';
// import { Button } from '../ui/button';
// import { Link } from 'react-router-dom';

// function Hero() {
//   return (
//     <div className="flex flex-col items-center mx-57 gap-9">
//       <h1
//       className="font-extrabold text-[50px] text-center mt-16">
//         <span className='text-[#f56551]'>Discover Your Next Adventure with AI:</span> <br></br> Personalized Itineraries at Your Fingertips</h1>
//         <p className='text-xl text-gray-500 text-center'>Your personal trip planner and travel curator,creating custom itineraries tailored to your interests and budget.</p>
//         <Link to={'/create-trip'}>
//           <Button>Get Started, It's Free.</Button>
//         </Link>
//         <img src='/landing.png' className='-mt-30 width-[120px] height-[120px]'/>
//     </div>
//   )
// }

// export default Hero
// ---------------------------------------------------------------------------------------
// import React, { useCallback } from 'react';
// import { Button } from '../ui/button';
// import { Link } from 'react-router-dom';
// import Particles from "react-tsparticles";
// import { loadSlim } from "tsparticles-slim";
// import { useAuth } from '../../context/AuthContext.jsx'; // <-- 1. NAYA HOOK IMPORT KAREIN

// function Hero() {
//   // --- 2. USER AUR LOGIN DIALOG STATE KO GET KAREIN ---
//   const { setOpenDialog } = useAuth();
//   const user = JSON.parse(localStorage.getItem('user'));

//   // Particle engine ko load karne ke liye
//   const particlesInit = useCallback(async engine => {
//     console.log(engine);
//     await loadSlim(engine);
//   }, []);

//   const particlesOptions = {
//     // ... aapka poora particlesOptions object (jaisa tha waisa hi) ...
//     background: { color: { value: "#ffffff" } },
//     fpsLimit: 60,
//     interactivity: {
//       events: { onClick: { enable: true, mode: "push" }, onHover: { enable: true, mode: "repulse" }, resize: true },
//       modes: { push: { quantity: 4 }, repulse: { distance: 150, duration: 0.4 } },
//     },
//     particles: {
//       color: { value: "#4f46e5" },
//       links: { color: "#a8a29e", distance: 150, enable: true, opacity: 0.5, width: 1 },
//       collisions: { enable: true },
//       move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 2, straight: false },
//       number: { density: { enable: true, area: 800 }, value: 80 },
//       opacity: { value: 0.5 },
//       shape: { type: "circle" },
//       size: { value: { min: 1, max: 5 } },
//     },
//     detectRetina: true,
//   };

//   const handleRecommendClick = () => {
//     // Agar user login nahi hai, toh context se dialog kholein
//     setOpenDialog(true);
//   };

//   return (
//     <div className="relative">
//       <Particles
//         id="tsparticles"
//         init={particlesInit}
//         options={particlesOptions}
//         className="absolute inset-0 z-0"
//       />

//       <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] text-center p-5">
//         <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
//           Welcome to Your AI Trip Planner
//         </h1>
//         <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl">
//           Let our intelligent AI plan your perfect vacation. Just tell us where you want to go, your budget, and your style, and we'll handle the rest.
//         </p>
        
//         {/* --- 3. YEH HAI NAYA LOGIC WALA BUTTON --- */}
//         {user ? (
//           // Agar logged in hai, toh seedha create-trip par jaayein
//           <Link to="/create-trip">
//             <Button className="mt-10 text-lg px-8 py-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white">
//               Recommend a Place
//             </Button>
//           </Link>
//         ) : (
//           // Agar logged in nahi hai, toh login dialog kholein
//           <Button 
//             className="mt-10 text-lg px-8 py-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
//             onClick={handleRecommendClick}
//           >
//             Recommend a Place
//           </Button>
//         )}

//       </div>
//     </div>
//   );
// }

// export default Hero;
// ---------------------------------------------
import React from 'react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

// --- YEH RAHA FIX: SABHI IMAGES KE LIYE NAYE, RELIABLE URLs ---
const famousPlaces = [
  {
    name: 'Dubai',
    image: 'https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=600', // Dubai ki naya image
  },
  {
    name: 'Paris',
    image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=600', // Paris ki naya image
  },
  {
    name: 'Goa',
    image: 'https://images.pexels.com/photos/1024903/pexels-photo-1024903.jpeg?auto=compress&cs=tinysrgb&w=600', // Goa ki naya image
  },
  {
    name: 'Switzerland',
    image: 'https://images.pexels.com/photos/1612781/pexels-photo-1612781.jpeg?auto=compress&cs=tinysrgb&w=600', // Switzerland ki naya image
  }
];
// --- ---

function Hero() {
  const { setOpenDialog } = useAuth();
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate(); 

  const handleRecommendClick = () => {
    if (user) {
      navigate('/create-trip');
    } else {
      setOpenDialog(true);
    }
  };

  return (
    <div className="py-20 px-10 bg-white">
      
      {/* 1. Welcome Text Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Welcome to Your AI Trip Planner
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
          Let our intelligent AI plan your perfect vacation. Just tell us where you want to go, your budget, and your style, and we'll handle the rest.
        </p>
        
        {/* 2. Main Button */}
        <Button 
          className="mt-10 text-lg px-8 py-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
          onClick={handleRecommendClick}
        >
          Start Planning Now
        </Button>
      </div>

      {/* 3. "FAMOUS PLACES" SECTION */}
      <div className="mt-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          ...or start with these Famous Places
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          
          {famousPlaces.map((place) => (
            <div 
              key={place.name}
              className="rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
              onClick={handleRecommendClick}
            >
              <img src={place.image} alt={place.name} className="w-full h-48 object-cover"/>
              <div className="p-4 bg-gray-50">
                <h3 className="text-xl font-semibold text-center">{place.name}</h3>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Hero;