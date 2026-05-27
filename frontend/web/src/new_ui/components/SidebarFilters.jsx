import React from 'react';

export default function SidebarFilters({ locations = [], onFilterChange = () => {} }) {
  return (
    <aside className="w-full md:w-1/4 pr-6 sticky top-20">
      <div className="bg-jccr-surface border border-jccr-border rounded-xl p-4 space-y-4">
        <h3 className="text-sm font-semibold">Filters</h3>

        <div>
          <label className="text-xs text-jccr-muted">Location</label>
          <select className="w-full mt-2 p-2 bg-transparent border border-jccr-border rounded-md text-sm" onChange={(e)=> onFilterChange({ location: e.target.value })}>
            <option value="">All Locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs text-jccr-muted">Tariff Plan</label>
          <input type="range" min="0" max="10000" className="w-full mt-2" onChange={(e)=> onFilterChange({ tariff: e.target.value })} />
          <div className="text-xs text-jccr-muted mt-1">Up to PHP {Math.round(Math.random()*10000)}</div>
        </div>

        <div>
          <label className="text-xs text-jccr-muted">Vehicle Type</label>
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Sedan</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> SUV</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Luxury</label>
          </div>
        </div>
      </div>
    </aside>
  );
}
