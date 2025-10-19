import React, { useState } from 'react';
import { useAuth } from '../context/authContext';

export default function Register({ onSwitch }: { onSwitch: () => void }) {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = register(email, password);
    setMsg(ok ? 'Registro correcto. Has iniciado sesión.' : 'El usuario ya existe.');
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <form className="card" style={{width:360}} onSubmit={submit}>
        <h2 style={{margin:0}}>Registro</h2>
        <div style={{marginTop:12}}>
          <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div style={{marginTop:8}}>
          <input type="password" className="input" placeholder="Contraseña" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        {msg && <div style={{color:'#064e3b',marginTop:8}}>{msg}</div>}
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button type="submit" className="btn primary">Crear cuenta</button>
          <button type="button" className="btn" onClick={onSwitch}>Iniciar sesión</button>
        </div>
      </form>
    </div>
  );
}
