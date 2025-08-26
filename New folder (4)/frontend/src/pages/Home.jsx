import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function Home(){
  const [products,setProducts] = useState([]);
  useEffect(()=>{ axios.get((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <header className="header p-4 flex items-center gap-4">
        <img src="/logo.jpg" alt="logo" className="w-16 h-16 object-contain bg-white/10 p-1 rounded"/>
        <div>
          <h1 className="text-2xl font-bold">JIM-SMART509</h1>
          <p>Téléphones • Laptops • Tablettes • Réparations</p>
        </div>
      </header>
      <main className="p-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Produits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(p=>(
            <div key={p.id} className="bg-white p-4 rounded shadow">
              <img src={p.images?.[0] || '/logo.jpg'} className="w-full h-48 object-contain"/>
              <h3 className="font-semibold mt-2">{p.title}</h3>
              <div className="text-[color:var(--blue-dark)] font-semibold">{p.price} {p.currency}</div>
              <a className="mt-2 inline-block px-3 py-2 bg-[color:var(--blue-light)] text-white rounded" href={`/product/${p.id}`}>Voir</a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
