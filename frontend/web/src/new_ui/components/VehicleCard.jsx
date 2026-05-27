import React from 'react';

export default function VehicleCard({ vehicle = {}, onReserve = ()=>{} }){
  return (
    <article className="bg-jccr-surface border border-jccr-border rounded-xl overflow-hidden group cursor-pointer" onClick={()=> onReserve(vehicle)}>
      <div className="relative w-full" style={{paddingTop: '56.25%'}}>
        <img src={vehicle.image || '/logo512.png'} alt={vehicle.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute left-3 bottom-3 bg-black bg-opacity-60 text-xs text-white px-2 py-1 rounded-full">{vehicle.host || "Host"}</div>
      </div>

      <div className="p-4 space-y-2">
        <h4 className="text-sm font-semibold truncate">{vehicle.title || 'Vehicle Title'}</h4>
        <div className="flex items-center justify-between text-xs text-jccr-muted">
          <div className="flex items-center gap-2"><svg className="w-3 h-3 text-jccr-muted"/><span>{vehicle.location || 'Location'}</span></div>
          <div className="font-bold">{vehicle.price ? `PHP ${vehicle.price}/day` : 'PHP --'}</div>
        </div>

        <div className="flex gap-2 mt-2">
          {(vehicle.specs || ['4 seats','AUTOMATIC']).map((s,i)=>(<span key={i} className="text-xs text-jccr-muted">{s}</span>))}
        </div>

        <div className="mt-4">
          <button className="w-full py-2 rounded-md border border-jccr-border text-sm hover:bg-jccr-accent hover:border-jccr-accent hover:text-black transition">Reserve</button>
        </div>
      </div>
    </article>
  )
}
