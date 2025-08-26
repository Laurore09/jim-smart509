import React, { useState } from 'react';
import axios from 'axios';
export default function Login(){
  const [email,setEmail] = useState(''); const [password,setPassword]=useState('');
  const submit = async ()=> {
    try{
      const res = await axios.post((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      window.location.href = '/';
    }catch(err){ alert('Erreur login'); }
  };
  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Connexion</h2>
      <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
      <input type="password" className="w-full border p-2 rounded mt-2" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)}/>
      <button onClick={submit} className="mt-3 px-4 py-2 bg-[color:var(--blue-dark)] text-white rounded">Se connecter</button>
    </div>
  );
}
