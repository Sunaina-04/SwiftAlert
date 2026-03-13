import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 1. Import local modules
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import DashboardSelector from './dashboard/DashboardSelector';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(''); 

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} setRole={setRole} />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Dashboard Route */}
       <Route path="/dashboard" element={isLoggedIn ? <DashboardSelector role={role} /> : <Navigate to="/login" />} />

        {/* Default redirect to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;