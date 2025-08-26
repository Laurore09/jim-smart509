import React, { useState } from 'react';
import axios from 'axios';
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [phone,setPhone]=useState('');
  const submit = async ()=> {
    try{
      await axios.post((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/auth/register', { name, email, phone, password });
      alert('Compte créé, connecte-toi');
      window.location.href = '/login';
    }catch(err){ alert('Erreur inscription'); }
  };
  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Créer un compte</h2>
      <input className="w-full border p-2 rounded" placeholder="Nom" value={name} onChange={e=>setName(e.target.value)}/>
      <input className="w-full border p-2 rounded mt-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
      <input className="w-full border p-2 rounded mt-2" placeholder="Téléphone" value={phone} onChange={e=>setPhone(e.target.value)}/>
      <input type="password" className="w-full border p-2 rounded mt-2" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)}/>
      <button onClick={submit} className="mt-3 px-4 py-2 bg-[color:var(--blue-light)] text-white rounded">S'inscrire</button>
    </div>
  );
}
