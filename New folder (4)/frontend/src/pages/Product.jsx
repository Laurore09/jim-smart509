import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
export default function Product(){
  const { id } = useParams();
  const [p,setP] = useState(null);
  useEffect(()=>{ axios.get((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/products/' + id).then(r=>setP(r.data)).catch(()=>{}); },[id]);
  if(!p) return <div className="p-6">Produit introuvable</div>;
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">{p.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <img src={p.images?.[0] || '/logo.jpg'} className="w-full h-96 object-contain bg-gray-100 rounded"/>
        </div>
        <div>
          <div className="text-xl text-[color:var(--blue-dark)] font-semibold">{p.price} {p.currency}</div>
          <p className="mt-3">{p.short_description}</p>
          <h4 className="mt-4 font-semibold">Spécifications</h4>
          <ul className="text-sm mt-2">
            {p.specs && Object.entries(p.specs).map(([k,v])=> <li key={k}>{k}: {v}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
