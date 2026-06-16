"use client";

import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  BedDouble, 
  Maximize2, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';

const REAL_ESTATE_COLLECTION = [
  {
    id: 'clv-01',
    name: 'Villa Ionian Pearl',
    typology: 'Elite Beachfront Villa',
    location: 'Green Coast, Palasë',
    bedrooms: 5,
    size: '420 m²',
    features: ['Private Infinity Pool', 'Jacuzzi & Sauna', 'Direct Beach Access'],
    price: 1200,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    tag: 'Exclusive'
  },
  {
    id: 'clv-02',
    name: 'Amara Vista Chalet',
    typology: 'Premium Sea & Mountain View',
    location: 'Green Coast, Palasë',
    bedrooms: 3,
    size: '280 m²',
    features: ['Heated Pool', 'BBQ Area', 'Resort Buggy Included'],
    price: 750,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    tag: 'Trending'
  },
  {
    id: 'clv-03',
    name: 'The Azure Sanctuary',
    typology: 'Panoramic Sunset Villa',
    location: 'Green Coast, Palasë',
    bedrooms: 4,
    size: '350 m²',
    features: ['Sun Deck', 'Private Concierge', 'Smart Home Tech'],
    price: 950,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    tag: 'New'
  }
];

export default function Home() {
  const [selectedVilla, setSelectedVilla] = useState<typeof REAL_ESTATE_COLLECTION[0] | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form inputs data state
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');

  const openBookingProcess = (villa: typeof REAL_ESTATE_COLLECTION[0]) => {
    setSelectedVilla(villa);
    setIsDrawerOpen(true);
  };

  const handleFormSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVilla) return;

    setIsSending(true);

    const emailPayload = {
      access_key: "992e820e-d6d8-4aa0-8921-07ce62dd624d",
      subject: `New Premium Inquiry: ${selectedVilla.name}`,
      from_name: "Coast Luxury Villas Portal",
      "Lead Guest": guestName,
      "Email Address": guestEmail,
      "Property Selected": selectedVilla.name,
      "Base Rate Quoted": `€${selectedVilla.price} / night`,
      "Target Check-In": arrivalDate,
      "Target Check-Out": departureDate,
    };

    try {
      const targetApi = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(emailPayload),
      });

      const serverReply = await targetApi.json();

      if (serverReply.success) {
        setIsSuccess(true);
        setGuestName('');
        setGuestEmail('');
        setArrivalDate('');
        setDepartureDate('');
        
        setTimeout(() => {
          setIsDrawerOpen(false);
          setIsSuccess(false);
          setSelectedVilla(null);
        }, 3000);
      } else {
        alert("Configuration mismatch or API problem. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network dropped. Submission failed.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-amber-600 selection:text-white">
      
      {/* Structural Header Navigation */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex flex-col">
          <span className="text-xl font-light tracking-[0.3em] text-white uppercase">Coast</span>
          <span className="text-[10px] tracking-[0.4em] text-amber-400 uppercase -mt-1">Luxury Villas</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-xs tracking-widest text-white/90 uppercase font-light">
          <a href="#collection" className="hover:text-amber-400 transition-colors">The Portfolio</a>
          <a href="#concierge" className="hover:text-amber-400 transition-colors">Bespoke Services</a>
        </nav>
        <a href="#collection" className="px-4 py-2 text-[10px] tracking-widest uppercase text-white border border-white/30 hover:border-amber-400 transition-all bg-white/5 backdrop-blur-sm">
          Book Collection
        </a>
      </header>

      {/* Direct Brand Hero Focus */}
      <section className="relative h-[85vh] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-stone-900/20 to-black/50" />

        <div className="relative z-10 text-center max-w-4xl px-4 mt-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-amber-400 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/10">
            <Sparkles className="w-3 h-3" /> Mediterranean Elite Escapes
          </span>
          <h1 className="text-4xl md:text-7xl font-light tracking-tight text-white mb-6">
            Elevating the <span className="italic font-normal text-amber-400">Albanian Riviera</span>
          </h1>
          <p className="text-sm md:text-base font-light text-stone-200 max-w-xl mx-auto mb-10 tracking-wide leading-relaxed">
            Curated ultra-luxury villa rentals and comprehensive estate management at Green Coast Resort & Residences, Palasë.
          </p>
          <a href="#collection" className="inline-block px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-xs tracking-widest uppercase font-medium transition-all shadow-xl">
            Explore Portfolio
          </a>
        </div>
      </section>

      {/* Main Asset Showcase Gallery */}
      <section id="collection" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs tracking-[0.3em] text-amber-700 uppercase block mb-2 font-medium">The Collection</span>
          <h2 className="text-3xl md:text-4xl font-light text-stone-900 tracking-tight">Vetted Resort Residences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REAL_ESTATE_COLLECTION.map((villa) => (
            <div key={villa.id} className="group bg-white border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img src={villa.image} alt={villa.name} className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest uppercase font-medium text-stone-800 rounded-sm">
                  {villa.tag}
                </span>
                <div className="absolute bottom-4 right-4 bg-stone-900/90 text-white px-3 py-1 rounded-sm text-xs font-light">
                  From <span className="font-semibold text-amber-400">€{villa.price}</span> / night
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-stone-400 text-xs mb-1">
                    <MapPin className="w-3 h-3 text-amber-600" />
                    <span>{villa.location}</span>
                  </div>
                  <h3 className="text-xl font-light text-stone-900 mb-2">
                    {villa.name}
                  </h3>
                  <p className="text-xs text-stone-400 uppercase tracking-wider mb-4 pb-4 border-b border-stone-100">
                    {villa.typology}
                  </p>

                  <div className="flex items-center gap-4 text-stone-600 text-xs mb-6">
                    <div className="flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5 text-stone-400" />
                      <span>{villa.bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-stone-400" />
                      <span>{villa.size}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {villa.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-stone-500 font-light">
                        <span className="w-1 h-1 bg-amber-500 rounded-full" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => openBookingProcess(villa)}
                  className="w-full py-3 bg-stone-900 text-white text-xs tracking-widest uppercase transition-colors hover:bg-stone-800 flex items-center justify-center gap-2"
                >
                  Request Valuation <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Footer Core */}
      <footer id="concierge" className="bg-stone-900 text-stone-400 py-12 text-center text-xs border-t border-stone-800">
        <p>© 2026 Coast Luxury Villas • Elite Real Estate Infrastructure Management</p>
      </footer>

      {/* Interactive Reservation Sliding Engine */}
      {isDrawerOpen && selectedVilla && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsDrawerOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full z-10 shadow-2xl flex flex-col p-8 justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-stone-100 mb-6">
                <div>
                  <span className="text-[10px] tracking-widest text-amber-700 uppercase font-medium">Bespoke Inquiry</span>
                  <h3 className="text-xl text-stone-900 mt-0.5">{selectedVilla.name}</h3>
                </div>
                <button onClick={() => setIsDrawerOpen(false)} className="p-1 hover:bg-stone-100 rounded-full">
                  <X className="w-5 h-5 text-stone-500" />
                </button>
              </div>

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-12 px-4 bg-stone-50 rounded-sm border border-stone-100">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-4" />
                  <h4 className="text-lg font-medium text-stone-900 mb-2">Transmission Verified</h4>
                  <p className="text-xs text-stone-500 font-light max-w-xs">
                    Your luxury stay allocation request is registered. We will review availability with property logistics and reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmission} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-medium mb-1.5">Full Name</label>
                    <input required type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Lead Guest Name" className="w-full px-4 py-3 bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-medium mb-1.5">Email Address</label>
                    <input required type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="contact@domain.com" className="w-full px-4 py-3 bg-stone-50 border border-stone-200 text-sm text-stone-900 focus:outline-none focus:border-amber-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-medium mb-1.5">Check-In</label>
                      <input required type="date" value={arrivalDate} onChange={(e) => setArrivalDate(e.target.value)} className="w-full px-4 py-3 bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-stone-500 font-medium mb-1.5">Check-Out</label>
                      <input required type="date" value={departureDate} onChange={(e) => setDepartureDate(e.target.value)} className="w-full px-4 py-3 bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none" />
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full py-4 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white text-xs tracking-widest uppercase font-medium mt-4 flex items-center justify-center gap-2"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Verifying Security...
                      </>
                    ) : (
                      "Send Allocation Request"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}