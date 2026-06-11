import { createContext, useContext, useState } from 'react';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [adminPassword, setAdminPassword] = useState(
    () => sessionStorage.getItem('adminPassword') || null
  );

  const login = (pwd) => {
    setAdminPassword(pwd);
    sessionStorage.setItem('adminPassword', pwd);
  };

  const logout = () => {
    setAdminPassword(null);
    sessionStorage.removeItem('adminPassword');
  };

  return (
    <AdminContext.Provider value={{ adminPassword, login, logout, isAdmin: !!adminPassword }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
