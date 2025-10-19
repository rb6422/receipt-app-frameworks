import React, { useState } from 'react';
import { useAuth } from '../context/authContext';

export default function Login({ onSwitch }: { onSwitch: () => void }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(email, password)) {
      setErr('Credenciales inválidas. Si no tiene una cuenta, regístrese.');
    }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <form className="card" style={{width:360}} onSubmit={submit}>
        <h1 style={{margin:0}}>Recetas RCBR</h1>
        <h2 style={{margin:0}}>Iniciar sesión</h2>
        <div style={{marginTop:12}}>
          <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div style={{marginTop:8}}>
          <input type="password" className="input" placeholder="Contraseña" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        {err && <div style={{color:'#ef4444',marginTop:8}}>{err}</div>}
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button type="submit" className="btn primary">Entrar</button>
          <button type="button" className="btn" onClick={onSwitch}>Registrarse</button>
        </div>
      </form>
    </div>
  );
}
