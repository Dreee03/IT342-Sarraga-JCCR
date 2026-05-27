import React, {useState, useEffect} from 'react';
import NavBar from '../../components/NavBar';
import OwnerPanel from './OwnerPanel';

function buildGrid(days = 35, bookings = []){
  const byDay = {};
  bookings.forEach(b => {
    try{
      const d = new Date(b.startDate);
      const day = d.getDate();
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(b);
    }catch(e){}
  });
  const arr = [];
  for(let i=1;i<=days;i++) arr.push({ day: i, bookings: byDay[i] || [] });
  return arr;
}

export default function OwnerCalendar({ userEmail }){
  const [grid, setGrid] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(()=>{
    let cancelled = false;
    async function load(){
      if (!userEmail) {
        setGrid(buildGrid(35, []));
        return;
      }
      try{
        const resp = await fetch(`/api/rental/bookings?ownerEmail=${encodeURIComponent(userEmail)}`);
        const data = await resp.json().catch(()=>[]);
        if (!cancelled) setGrid(buildGrid(35, Array.isArray(data)?data:[]));
      }catch(e){ if (!cancelled) setGrid(buildGrid(35, [])); }
    }
    load();
    return ()=>{ cancelled = true; };
  },[userEmail]);

  return (
    <div className="min-h-screen bg-jccr-bg text-jccr-text">
      <NavBar role={'CAR_OWNER'} userEmail={userEmail} />
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2 bg-jccr-surface border border-jccr-border rounded-xl p-4">
          <div className="grid grid-cols-7 gap-2">
            {grid.map((cell, idx)=> (
              <button key={idx} onClick={()=> setSelected(cell)} className="h-20 flex items-start p-2 rounded-md border border-transparent hover:border-jccr-border">
                <div className="text-sm font-semibold mr-auto">{cell.day}</div>
                {cell.bookings && cell.bookings.length>0 && <div className="w-2 h-2 rounded-full bg-jccr-accent mt-1" />}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-jccr-surface border border-jccr-border rounded-xl p-4">
          <OwnerPanel date={selected} />
        </section>
      </main>
    </div>
  )
}
