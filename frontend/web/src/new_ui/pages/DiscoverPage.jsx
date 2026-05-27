import React from 'react';
import NavBar from '../components/NavBar';
import SidebarFilters from '../components/SidebarFilters';

export default function DashboardPage({ userRole='CUSTOMER', userEmail }){
  return (
    <div className="min-h-screen text-jccr-text bg-jccr-bg">
      <NavBar role={userRole} userEmail={userEmail} />

      <main className="max-w-7xl mx-auto p-6">
        <section className="mb-6 w-full">
          <div className="w-full flex flex-col md:flex-row gap-3 border border-jccr-border rounded-xl bg-jccr-surface p-3 md:p-4">
            <input
              type="text"
              placeholder="Upload your vehicles to start searching..."
              className="w-full flex-1 rounded-md border border-jccr-border bg-jccr-bg px-4 py-3 text-sm text-jccr-text placeholder:text-jccr-muted outline-none focus:border-jccr-accent"
              disabled
            />
            <button
              type="button"
              className="shrink-0 rounded-md border border-jccr-accent bg-jccr-accent px-5 py-3 text-sm font-semibold text-black transition hover:bg-transparent hover:text-jccr-accent opacity-60 cursor-not-allowed"
              disabled
            >
              Search
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6">
          <div className="bg-jccr-surface border border-jccr-border rounded-xl p-8">
            <h1 className="text-4xl font-extrabold leading-tight">Drive something worth remembering.</h1>
            <p className="text-jccr-muted mt-3">No default vehicles are loaded. Upload your fleet and configure everything your way.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <SidebarFilters locations={[]} onFilterChange={()=>{}} />

            <div className="md:col-span-3 border border-dashed border-jccr-border rounded-xl bg-jccr-surface/70 p-8 text-center">
              <p className="text-lg font-semibold text-jccr-text">Your vehicle list is empty.</p>
              <p className="mt-2 text-sm text-jccr-muted">Upload your own cars, brands, photos, pricing, and locations to populate this section.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
