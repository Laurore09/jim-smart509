import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function Admin(){
  const [products,setProducts]=useState([]); const [repairs,setRepairs]=useState([]);
  useEffect(()=>{ axios.get((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/products').then(r=>setProducts(r.data)).catch(()=>{}); axios.get((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/repairs').then(r=>setRepairs(r.data)).catch(()=>{}); },[]);
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
      <section className="mt-4">
        <h3 className="font-semibold">Produits</h3>
        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(p=> <div key={p.id} className="p-3 border rounded">{p.title} — {p.price} {p.currency}</div>)}
        </div>
      </section>
      <section className="mt-6">
        <h3 className="font-semibold">Tickets Réparation</h3>
        <div className="mt-2">
          {repairs.map(r=> <div key={r.id} className="p-3 border rounded mb-2">{r.id} — {r.status} — {r.description}</div>)}
        </div>
      </section>
    </div>
  );
}
