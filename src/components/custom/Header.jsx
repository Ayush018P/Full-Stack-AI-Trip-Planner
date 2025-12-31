

// import React, { useEffect, useState } from 'react';
// import { Button } from '../ui/button';
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"
// import { googleLogout, useGoogleLogin } from '@react-oauth/google';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import axios from 'axios';
// import { Link } from 'react-router-dom';

// // --- 1. YAHAN NAYA LOGO IMPORT KAREIN ---
// import Logo from './Logo.jsx';

// function Header() {
//   const user = JSON.parse(localStorage.getItem('user'));
//   const [openDialog, setOpenDialog] = useState(false);

//   // Admin check logic
//   const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
//   const isAdmin = user && user.email === adminEmail;

//   useEffect(() => {
//     console.log(user)
//   }, [])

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

//       if (resp.data.email === adminEmail) {
//         window.location.href = '/admin';
//       } else {
//         window.location.reload();
//       }
//     })
//   }
  
//   const handleLogout = () => {
//     googleLogout();
//     localStorage.clear();
//     window.location.href = '/'; 
//   }

//   return (
//     <div className='p-3 shadow-sm flex justify-between items-center px-4'>
//       <Link to="/">
//         {/* --- 2. IMG TAG KO LOGO COMPONENT SE BADAL DEIN --- */}
//         <Logo />
//       </Link>
      
//       <div >
//         {user ?
//           <div className='flex items-center gap-4'>
            
//             {isAdmin && (
//               <Link to="/admin">
//                 <Button className="rounded-full bg-red-600 text-white hover:bg-red-700">
//                   Admin Dashboard
//                 </Button>
//               </Link>
//             )}

//             <Link to="/create-trip">
//               <Button variant="outline" className="rounded-full">Create Trip</Button>
//             </Link>
//             <Link to="/my-trips">
//               <Button variant="outline" className="rounded-full">My Trips</Button>
//             </Link>

//             {!isAdmin && (
//               <Link to="/chat">
//                 <Button className="rounded-full bg-blue-500 text-white hover:bg-blue-600 hover:text-white">
//                   Chat with Trippy
//                 </Button>
//               </Link>
//             )}

//             <Popover>
//               <PopoverTrigger>
//                 <img src={user?.picture} className='rounded-full w-[38px] h-[38px]' alt="User"/>
//               </PopoverTrigger>
//               <PopoverContent>
//                 <h2 className="cursor-pointer" onClick={handleLogout}>Logout</h2>
//               </PopoverContent>
//             </Popover>

//           </div>
//           : <Button onClick={() => setOpenDialog(true)}>Sign In</Button>
//         }
//       </div>

//       <Dialog open={openDialog}>
//         <DialogContent>
//           {/* ...baki ka dialog code... */}
//         </DialogContent>
//       </Dialog>

//     </div>
//   )
// }

// export default Header

//---------------------final code below---------------------
// import React, { useEffect } from 'react'; // <-- useState ko hata diya
// import { Button } from '../ui/button';
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"
// import { googleLogout, useGoogleLogin } from '@react-oauth/google';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import axios from 'axios';
// import { Link } from 'react-router-dom';
// import Logo from './Logo.jsx';
// import { useAuth } from '../../context/AuthContext.jsx'; // <-- 1. NAYA HOOK IMPORT KAREIN

// function Header() {
//   const user = JSON.parse(localStorage.getItem('user'));
  
//   // --- 2. LOCAL STATE KO CONTEXT SE REPLACE KAREIN ---
//   const { openDialog, setOpenDialog } = useAuth(); // Yahaan local state (useState) nahi hai

//   // Admin check logic
//   const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
//   const isAdmin = user && user.email === adminEmail;

//   useEffect(() => {
//     console.log(user)
//   }, [])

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
//       setOpenDialog(false); // Context ki state ko update karega

//       if (resp.data.email === adminEmail) {
//         window.location.href = '/admin';
//       } else {
//         window.location.reload();
//       }
//     })
//   }
  
//   const handleLogout = () => {
//     googleLogout();
//     localStorage.clear();
//     window.location.href = '/'; 
//   }

//   return (
//     <div className='p-3 shadow-sm flex justify-between items-center px-4'>
//       <Link to="/">
//         <Logo />
//       </Link>
      
//       <div >
//         {user ?
//           (
//             // ...Aapka poora logged-in header logic (jaisa tha waisa hi)
//             <div className='flex items-center gap-4'>
//               {isAdmin && (
//                 <Link to="/admin">
//                   <Button className="rounded-full bg-red-600 text-white hover:bg-red-700">
//                     Admin Dashboard
//                   </Button>
//                 </Link>
//               )}
//               <Link to="/create-trip">
//                 <Button variant="outline" className="rounded-full">Create Trip</Button>
//               </Link>
//               <Link to="/my-trips">
//                 <Button variant="outline" className="rounded-full">My Trips</Button>
//               </Link>
//               {!isAdmin && (
//                 <Link to="/chat">
//                   <Button className="rounded-full bg-blue-500 text-white hover:bg-blue-600 hover:text-white">
//                     Chat with Trippy
//                   </Button>
//                 </Link>
//               )}
//               <Popover>
//                 <PopoverTrigger>
//                   <img src={user?.picture} className='rounded-full w-[38px] h-[38px]' alt="User"/>
//                 </PopoverTrigger>
//                 <PopoverContent>
//                   <h2 className="cursor-pointer" onClick={handleLogout}>Logout</h2>
//                 </PopoverContent>
//               </Popover>
//             </div>
//           )
//           // --- 3. "Sign In" BUTTON AB CONTEXT SE DIALOG KHOLEGA ---
//           : <Button onClick={() => setOpenDialog(true)}>Sign In</Button>
//         }
//       </div>

//       {/* Dialog ab context ki 'openDialog' state se control hoga */}
//       <Dialog open={openDialog} onOpenChange={setOpenDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogDescription>
//               <img src="/logo.svg" alt="Logo" />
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

//     </div>
//   )
// }

// export default Header

// import React, { useEffect } from 'react';
// import { Button } from '../ui/button';
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"
// import { googleLogout, useGoogleLogin } from '@react-oauth/google';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
// } from "@/components/ui/dialog"
// import { FcGoogle } from "react-icons/fc";
// import axios from 'axios';
// import { Link } from 'react-router-dom';
// import Logo from './Logo.jsx';
// import { useAuth } from '../../context/AuthContext.jsx';

// function Header() {
//   const user = JSON.parse(localStorage.getItem('user'));
  
//   const { openDialog, setOpenDialog } = useAuth();

//   const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
//   const isAdmin = user && user.email === adminEmail;

//   useEffect(() => {
//     console.log(user)
//   }, [])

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

//       if (resp.data.email === adminEmail) {
//         window.location.href = '/admin';
//       } else {
//         window.location.reload();
//       }
//     })
//   }
  
//   const handleLogout = () => {
//     googleLogout();
//     localStorage.clear();
//     window.location.href = '/'; 
//   }

//   return (
//     <div className='p-3 shadow-sm flex justify-between items-center px-4'>
//       <Link to="/">
//         <Logo /> {/* Main header logo */}
//       </Link>
      
//       <div >
//         {user ?
//           (
//             <div className='flex items-center gap-4'>
//               {isAdmin && (
//                 <Link to="/admin">
//                   <Button className="rounded-full bg-red-600 text-white hover:bg-red-700">
//                     Admin Dashboard
//                   </Button>
//                 </Link>
//               )}
//               <Link to="/payment-history">
//                 <Button variant="ghost" className="hidden md:flex gap-2">
//               <FaHistory className="w-5 h-5"/>
//                  History
//               </Button>
//               </Link>
//               <Link to="/create-trip">
//                 <Button variant="outline" className="rounded-full">Create Trip</Button>
//               </Link>
//               <Link to="/my-trips">
//                 <Button variant="outline" className="rounded-full">My Trips</Button>
//               </Link>
//               {!isAdmin && (
//                 <Link to="/chat">
//                   <Button className="rounded-full bg-blue-500 text-white hover:bg-blue-600 hover:text-white">
//                     Chat with Trippy
//                   </Button>
//                 </Link>
//               )}
//               <Popover>
//                 <PopoverTrigger>
//                   <img src={user?.picture} className='rounded-full w-[38px] h-[38px]' alt="User"/>
//                 </PopoverTrigger>
//                 <PopoverContent>
//                   <h2 className="cursor-pointer" onClick={handleLogout}>Logout</h2>
//                 </PopoverContent>
//               </Popover>
//             </div>
//           )
//           : <Button onClick={() => setOpenDialog(true)}>Sign In</Button>
//         }
//       </div>

//       <Dialog open={openDialog} onOpenChange={setOpenDialog}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogDescription>
//               {/* --- YAHAN FIX HUA HAI --- */}
//               <div className="flex justify-center mb-4">
//                  <Logo /> {/* Login dialog ke andar naya Logo */}
//               </div>
             
//               <h2 className="font-bold text-lg mt-6 text-center">Sign In with Google</h2>
//               <p className="text-center">Sign In to the App with Google authentication securely</p>
//               <Button
//                 onClick={login} className="w-full mt-5 flex gap-4 items-center justify-center">
//                 <FcGoogle className="h-7 w-7" />
//                 Sign In With Google
//               </Button>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>

//     </div>
//   )
// }

// export default Header


import React, { useEffect } from 'react';
import { Button } from '../ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog"
import { FcGoogle } from "react-icons/fc";
import { FaHistory } from 'react-icons/fa'; // --- YEH LINE ADD KI GAYI HAI ---
import axios from 'axios';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function Header() {
  const user = JSON.parse(localStorage.getItem('user'));

  const { openDialog, setOpenDialog } = useAuth();

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
  const isAdmin = user && user.email === adminEmail;

  useEffect(() => {
    console.log(user)
  }, [])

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

      if (resp.data.email === adminEmail) {
        window.location.href = '/admin';
      } else {
        window.location.reload();
      }
    })
  }

  const handleLogout = () => {
    googleLogout();
    localStorage.clear();
    window.location.href = '/';
  }

  return (
    <div className='p-3 shadow-sm flex justify-between items-center px-4'>
      <Link to="/">
        <Logo /> {/* Main header logo */}
      </Link>

      <div >
        {user ?
          (
            <div className='flex items-center gap-4'>
              {isAdmin && (
                <Link to="/admin">
                  <Button className="rounded-full bg-red-600 text-white hover:bg-red-700">
                    Admin Dashboard
                  </Button>
                </Link>
              )}
              <Link to="/payment-history">
                <Button variant="ghost" className="hidden md:flex gap-2">
                  <FaHistory className="w-5 h-5" /> {/* Ab FaHistory defined hai */}
                  History
                </Button>
              </Link>
              <Link to="/create-trip">
                <Button variant="outline" className="rounded-full">Create Trip</Button>
              </Link>
              <Link to="/my-trips">
                <Button variant="outline" className="rounded-full">My Trips</Button>
              </Link>
              {!isAdmin && (
                <Link to="/chat">
                  <Button className="rounded-full bg-blue-500 text-white hover:bg-blue-600 hover:text-white">
                    Chat with Trippy
                  </Button>
                </Link>
              )}
              <Popover>
                <PopoverTrigger>
                  <img src={user?.picture} className='rounded-full w-[38px] h-[38px]' alt="User" />
                </PopoverTrigger>
                <PopoverContent>
                  <h2 className="cursor-pointer" onClick={handleLogout}>Logout</h2>
                </PopoverContent>
              </Popover>
            </div>
          )
          : <Button onClick={() => setOpenDialog(true)}>Sign In</Button>
        }
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              {/* --- YAHAN FIX HUA HAI --- */}
              <div className="flex justify-center mb-4">
                <Logo /> {/* Login dialog ke andar naya Logo */}
              </div>

              <h2 className="font-bold text-lg mt-6 text-center">Sign In with Google</h2>
              <p className="text-center">Sign In to the App with Google authentication securely</p>
              <Button
                onClick={login} className="w-full mt-5 flex gap-4 items-center justify-center">
                <FcGoogle className="h-7 w-7" />
                Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

    </div>
  )
}

export default Header