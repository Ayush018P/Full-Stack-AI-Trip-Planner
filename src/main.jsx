
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import CreateTrip from './create-trip/index.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ViewTrip from './view-trip/[tripId]/index.jsx'
import MyTrips from './my-trips/index.jsx'
import PaymentHistory from './components/PaymentHistory.jsx'
import AdminPage from './admin/AdminPage.jsx'
import AdminProtectedRoute from './admin/AdminProtectedRoute.jsx'
import ChatPage from './chat/index.jsx'

// --- 1. NAYE LAYOUT KO IMPORT KAREIN ---
import Layout from './Layout.jsx'

const router = createBrowserRouter([
  {
    // --- 2. LAYOUT KO PARENT ELEMENT BANAYEIN ---
    element: <Layout />,
    // 'children' routes ab Layout ke andar render honge
    children: [
      {
        path: '/',
        element: <App />,
      },
      {
        path: '/create-trip',
        element: <CreateTrip />,
      },
      {
        path: '/view-trip/:tripId',
        element: <ViewTrip />,
      },
      {
        path: '/my-trips',
        element: <MyTrips />,
      },
      {
        path: '/payment-history',
        element: <PaymentHistory />, // Is component mein history dikhegi
      },
      {
        path: '/admin',
        element: (
          <AdminProtectedRoute>
            <AdminPage />
          </AdminProtectedRoute>
        ),
      },
      {
        path: '/chat',
        element: <ChatPage />,
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
      {/* --- 3. YAHAN SIRF ROUTERPROVIDER HONA CHAHIYE --- */}
      <RouterProvider router={router} />
    </GoogleOAuthProvider>
  </React.StrictMode>,
)