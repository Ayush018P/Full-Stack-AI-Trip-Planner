// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Header from './components/custom/Header.jsx';
// import { Toaster } from './components/ui/sonner.jsx';

// function Layout() {
//   return (
//     <div>
//       <Header />
//       <Toaster />
//       <main>
//         {/* Aapke baaki saare pages yahaan render honge */}
//         <Outlet />
//       </main>
//     </div>
//   );
// }

// export default Layout;

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/custom/Header.jsx';
import { Toaster } from './components/ui/sonner.jsx';
import { AuthProvider } from './context/AuthContext.jsx'; // <-- 1. IMPORT KAREIN

function Layout() {
  return (
    // --- 2. POORE APP KO WRAP KAREIN ---
    <AuthProvider>
      <div>
        <Header />
        <Toaster />
        <main>
          <Outlet />
        </main>
      </div>
    </AuthProvider>
  );
}

export default Layout;