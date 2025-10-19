import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/authContext';
import Login from './components/login';
import Register from './components/register';
import Navbar from './components/navBar';
import RecipesPage from './pages/recipes';

function AppContent() {
  const { user } = useAuth();
  const [mode, setMode] = useState<'login'|'register'>('login');

  if (!user) {
    return mode === 'login'
      ? <Login onSwitch={()=>setMode('register')} />
      : <Register onSwitch={()=>setMode('login')} />;
  }

  return (
    <>
      <Navbar />
      <RecipesPage />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
