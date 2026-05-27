import React, {useState, useEffect} from 'react';

export default function OwnerPanel({ date }){
  const [notes, setNotes] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [renter, setRenter] = useState('');

  useEffect(()=>{
    if(!date) return;
    // populate panel from the first booking on this date (if any)
    const b = (date.bookings && date.bookings[0]) || null;
    setNotes(b ? (b.note || '') : '');
    setRenter(b ? (b.renterEmail || b.renter || '') : '');
  },[date]);

  if(!date) return <div className="text-jccr-muted">Select a date to view operations & notes</div>

  return (
    <div>
      <h4 className="font-semibold">Operations & Notes — {date.day}</h4>
      <div className="mt-4 space-y-3">
        <label className="text-xs text-jccr-muted">Vehicle</label>
        <select value={vehicle} onChange={e=>setVehicle(e.target.value)} className="w-full p-2 bg-transparent border border-jccr-border rounded-md">
          <option value="">Select vehicle</option>
          <option>Ben's Fleet - BMW M3</option>
        </select>

        <label className="text-xs text-jccr-muted">Renter email</label>
        <input value={renter} onChange={e=>setRenter(e.target.value)} className="w-full p-2 bg-transparent border border-jccr-border rounded-md" />

        <label className="text-xs text-jccr-muted">Internal Host Operational Notes</label>
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} className="w-full p-2 bg-transparent border border-jccr-border rounded-md h-32" />

        <div className="flex justify-end">
          <button className="px-3 py-2 rounded-md border border-jccr-border text-sm">Save</button>
        </div>
      </div>
    </div>
  )
}
