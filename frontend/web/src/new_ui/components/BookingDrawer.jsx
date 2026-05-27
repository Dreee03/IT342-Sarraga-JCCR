import React from 'react';

export default function BookingDrawer({ open=false, vehicle, onClose=()=>{}, onSubmit=()=>{} }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1" onClick={onClose} />
      <div className="w-full md:w-96 bg-jccr-surface border-l border-jccr-border p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Reserve</h3>
          <button onClick={onClose} className="text-jccr-muted">Close</button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="text-sm">{vehicle?.title}</div>
          <label className="text-xs text-jccr-muted">Pickup Date</label>
          <input type="date" className="w-full p-2 bg-transparent border border-jccr-border rounded-md" />
          <label className="text-xs text-jccr-muted">Return Date</label>
          <input type="date" className="w-full p-2 bg-transparent border border-jccr-border rounded-md" />

          <button onClick={onSubmit} className="w-full py-2 rounded-md bg-jccr-accent text-black">Confirm Reservation</button>
        </div>
      </div>
    </div>
  )
}
