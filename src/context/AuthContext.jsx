import React, { createContext, useState, useContext } from 'react';

// Naya context banayein
export const AuthContext = createContext(null);

// Ek provider component banayein jo state ko hold karega
export const AuthProvider = ({ children }) => {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <AuthContext.Provider value={{ openDialog, setOpenDialog }}>
      {children}
    </AuthContext.Provider>
  );
};

// Ek custom hook banayein taaki state ko aasani se use kar sakein
export const useAuth = () => {
  return useContext(AuthContext);
};