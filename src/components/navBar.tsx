import React from 'react';
import { useAuth } from '../context/authContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="container header" role="banner">
      <div className="brand">
        <div className="logo">R</div>
        <div>
          <div style={{fontWeight:700}}>Recetas RCBR</div>
          <div style={{fontSize:12,color:'#6b7280'}}>Administra tus recetas</div>
        </div>
      </div>
      <div className="actions">
        {user && <div style={{color:'#374151', fontSize:14}}>{user.email}</div>}
        <button className="btn" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>Inicio</button>
        {user && <button className="btn" onClick={logout}>Salir</button>}
      </div>
    </header>
  );
}
