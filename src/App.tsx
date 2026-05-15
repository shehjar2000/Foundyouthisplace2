import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, Search, Compass, Bookmark, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DESTINATIONS, CATEGORIES } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md h-20 border-b border-outline-variant/30 px-margin-mobile md:px-margin-desktop flex items-center justify-between">
      <button className="text-primary hover:opacity-70 transition-opacity">
        <Menu size={24} />
      </button>
      <Link to="/" className="font-serif text-2xl italic text-primary">
        Found You This Place
      </Link>
      <button className="text-primary hover:opacity-70 transition-opacity">
        <Search size={24} />
      </button>
    </header>
  );
}

function BottomNav() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface border-t border-outline-variant/30 h-20 px-6 flex items-center justify-around shadow-[0_-4px_24px_rgba(147,69,42,0.05)] rounded-t-2xl">
      <Link to="/" className={cn("flex flex-col items-center gap-1 transition-colors", isActive('/') ? "text-primary" : "text-outline")}>
        <Compass size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Discover</span>
      </Link>
      <Link to="/saved" className={cn("flex flex-col items-center gap-1 transition-colors", isActive('/saved') ? "text-primary" : "text-outline")}>
        <Bookmark size={24} strokeWidth={isActive('/saved') ? 2.5 : 2} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Saved</span>
      </Link>
      <Link to="/profile" className={cn("flex flex-col items-center gap-1 transition-colors", isActive('/profile') ? "text-primary" : "text-outline")}>
        <User size={24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
      </Link>
    </nav>
  );
}

// --- screens ---

function HomeScreen() {
  return (
    <div className="pt-24 pb-32 animate-in fade-in duration-700">
      <section className="px-margin-mobile md:px-margin-desktop mb-12">
        <div className="relative group overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[21/9]">
          <img 
            src={DESTINATIONS[0].heroImage} 
            alt={DESTINATIONS[0].name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8">
            <p className="text-white/80 uppercase text-[10px] font-bold tracking-[0.2em] mb-2">Featured Destination</p>
            <h2 className="text-white text-4xl md:text-6xl mb-6 max-w-2xl leading-[1.1]">Chasing the {DESTINATIONS[0].name} Light</h2>
            <Link 
              to={`/destination/${DESTINATIONS[0].id}`}
              className="bg-primary hover:bg-primary-light text-white px-8 py-4 w-fit rounded-sm text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Explore Now
            </Link>
          </div>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop mb-20">
        <div className="mb-12">
          <h3 className="text-primary text-3xl italic mb-4">Country Guides</h3>
          <p className="text-on-surface-variant max-w-sm">The definitive list of where to stay, eat, and wander.</p>
        </div>

        <div className="grid gap-12">
          {DESTINATIONS.slice(1).map(dest => (
            <Link key={dest.id} to={`/destination/${dest.id}`} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-xl mb-6">
                <img 
                  src={dest.heroImage} 
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-2xl mb-1">{dest.name}</h4>
              <p className="text-on-surface-variant text-sm mb-4">Refined escapes & coastal rituals</p>
              <span className="text-primary text-[10px] uppercase font-bold tracking-widest border-b border-primary pb-1">Read Guide</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface-container py-20 px-margin-mobile md:px-margin-desktop text-center">
        <h3 className="text-3xl italic mb-4">Daily Rituals</h3>
        <p className="text-on-surface-variant max-w-md mx-auto mb-12">Small moments of curation to elevate your morning.</p>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {CATEGORIES[0].spots.map(spot => (
            <div key={spot.id} className="text-left group cursor-pointer">
              <div className="aspect-square bg-surface-dim rounded-xl overflow-hidden mb-6">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVsCviyDHxeu1rdaganfFSTv19WxoACSrAWRv97Vsm1gBCfFMmfOcg3qTM3K5d2mUodXDY-tbipRmzTSEfyAft66cYiHT-h-J-9eKw6Je2GPIpzxI-5xAQLnnIsKOfdE3A66jbhrEiIAlogtFULHVqPc5YQ_WaLIxRdY5cUpRMolpd4-VLZEz2VfyfjAvisQXOUUBbQYiLFzaa4H6n11HfIl04RITTrYlO6emP3idl_Yj4U7czCrpegLMQQ_hLqyfQErdeFNuTC80" 
                  alt={spot.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-outline uppercase text-[10px] font-bold tracking-widest mb-2">Morning Ritual</p>
              <h4 className="text-xl mb-4">{spot.name}</h4>
              <Link to="/category/coffee-edit" className="text-primary text-[10px] uppercase font-bold tracking-widest border-b border-primary pb-1">See the spot</Link>
            </div>
          ))}
        </div>
      </section>
      
      <section className="py-32 px-margin-mobile text-center">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="max-w-xl mx-auto"
         >
           <span className="text-surface-container-highest text-8xl font-serif block mb-8 leading-[0]">"</span>
           <h2 className="text-3xl md:text-4xl italic leading-relaxed mb-8">
             "Travel is not about the miles covered, but the quiet moments discovered in a place that feels like it was <span className="text-primary">meant for you.</span>"
           </h2>
           <p className="text-outline uppercase text-[10px] font-bold tracking-[0.3em]">Editorial Selection No. 42</p>
         </motion.div>
      </section>
    </div>
  );
}

function DestinationScreen() {
  const { id } = useLocation().pathname.split('/').pop() || { id: '' };
  const dest = DESTINATIONS.find(d => d.id === id) || DESTINATIONS[0];

  return (
    <div className="pt-20 pb-32 animate-in slide-in-from-bottom-8 duration-700">
      <div className="relative aspect-[16/9] mb-12">
        <img src={dest.heroImage} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center p-8">
           <p className="text-white/80 uppercase text-[10px] font-bold tracking-[0.2em] mb-4">The Destination Guide</p>
           <h1 className="text-white text-5xl md:text-7xl leading-tight">{dest.name} Guide</h1>
        </div>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
        <h2 className="text-3xl italic mb-8">{dest.subtitle}</h2>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          {dest.description}
        </p>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop grid gap-20">
        {dest.spots.map(spot => (
          <Link key={spot.id} to={`/spot/${spot.id}`} className="group">
            <div className="aspect-[3/4] md:aspect-[16/9] overflow-hidden rounded-xl mb-6 relative">
              <img 
                src={spot.image} 
                alt={spot.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            </div>
            <p className="text-primary uppercase text-[10px] font-bold tracking-widest mb-2">{spot.location}</p>
            <h3 className="text-2xl mb-2">{spot.name}</h3>
            <p className="text-on-surface-variant italic mb-6">{spot.description}</p>
          </Link>
        ))}
      </div>
      
      <div className="mt- section-gap bg-surface-container py-32 px-margin-mobile text-center">
        <h3 className="text-3xl italic mb-12">Ready to discover more?</h3>
        <button className="bg-primary hover:bg-primary-light text-white px-12 py-4 rounded-sm text-xs font-bold uppercase tracking-[0.2em] transition-colors">
          Download Full Guide
        </button>
      </div>
    </div>
  );
}

function SpotScreen() {
  const { id } = useLocation().pathname.split('/').pop() || { id: '' };
  const spot = DESTINATIONS.flatMap(d => d.spots).find(s => s.id === id) || DESTINATIONS[0].spots[0];

  return (
    <div className="pt-20 pb-32 animate-in fade-in duration-700">
      <div className="relative aspect-[4/5] md:aspect-[21/9] mb-12">
        <img src={spot.image} alt={spot.name} className="w-full h-full object-cover" />
        <div className="absolute inset-x-8 top-8 flex justify-between z-10">
          <Link to={-1 as any} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <ArrowRight size={20} className="rotate-180" />
          </Link>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <Bookmark size={20} />
          </button>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
          <p className="text-white/80 uppercase text-[10px] font-bold tracking-[0.2em] mb-2">{spot.category}</p>
          <h1 className="text-white text-5xl md:text-7xl mb-6">{spot.name}</h1>
          <p className="text-white/90 text-lg max-w-2xl">{spot.description}</p>
        </div>
      </div>

      <div className="px-margin-mobile md:px-margin-desktop mb-20 flex gap-3 overflow-x-auto hide-scrollbar">
        {spot.tags.map(tag => (
          <span key={tag} className="px-4 py-2 bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-widest rounded-full flex-shrink-0 flex items-center gap-2">
            <Compass size={12} /> {tag}
          </span>
        ))}
      </div>

      <div className="px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 gap-20 mb-20">
        <div>
          <h2 className="text-3xl italic mb-8">The Experience</h2>
          <div className="text-on-surface-variant space-y-6 leading-relaxed">
            <p>
              Perched on the edge of the Mediterranean, {spot.name} is more than a destination; it's a sensory journey designed for those who appreciate the finer details. 
            </p>
            <p>
              Our architecture blends seamlessly with the natural coastal landscape, using locally sourced stone and sustainable timber.
            </p>
            <button className="flex items-center gap-4 bg-primary text-white px-8 py-4 rounded-sm text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">
              <Compass size={16} /> Map View
            </button>
          </div>
        </div>

        <div className="bg-surface-container rounded-2xl p-8 space-y-8 h-fit">
          <p className="text-outline uppercase text-[10px] font-bold tracking-widest border-b border-outline-variant pb-4">Details</p>
          <div className="grid grid-cols-2 gap-y-6 text-sm">
            <p className="text-outline uppercase text-[10px] font-bold tracking-widest">Location</p>
            <p className="text-on-surface font-medium text-right">{spot.location}</p>
            <p className="text-outline uppercase text-[10px] font-bold tracking-widest">Hours</p>
            <p className="text-on-surface font-medium text-right">{spot.hours}</p>
            <p className="text-outline uppercase text-[10px] font-bold tracking-widest">Price Level</p>
            <p className="text-on-surface font-medium text-right">{spot.priceLevel}</p>
          </div>
          <div className="aspect-video bg-surface-dim rounded-lg overflow-hidden group relative">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNgZ1MWtbhorYhhT_rdZeLsj_MbOjaNQg0-DlMulMgjYpeDDFXjMk_yDOKLru4BqyA2yGmiaK_YJuvJsgbEyO6j34z-5C-NXr0fsqBzUNiJmKHZm6PP_ZJYrXWly0bZUZZnyU_3sVpD79nz5zefWGa7wQwuvJUrAHysnp8nXvvOU1INLOkyzJZR0T5yGmpUdXPqiQIPPbjSg6XAQyybeIoQ9YCBMBwh15QBm5s44_mMgMiMElFxq8tHVl3WWy7tX8enGfKsKVD-eg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center text-primary animate-pulse">
                   <Compass size={20} />
                </div>
             </div>
          </div>
        </div>
      </div>

      <section className="px-margin-mobile md:px-margin-desktop mb-20 animate-in fade-in duration-1000 delay-300">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl italic mb-2">Moments</h2>
            <p className="text-on-surface-variant">Captured snapshots of the lifestyle.</p>
          </div>
          <button className="text-primary text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 border-b border-primary pb-1">
            View All <ArrowRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[240px] md:auto-rows-[400px]">
           {spot.gallery.map((img, i) => (
             <div key={i} className={cn("overflow-hidden rounded-xl", i === 0 ? "col-span-1 row-span-1" : i === 1 ? "col-span-1 row-span-1" : "col-span-1 row-span-1")}>
               <img src={img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
             </div>
           ))}
           {/* Placeholders for gallery */}
           <div className="overflow-hidden rounded-xl">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFe1_qCU7calXZbKx4l03RksX6XxStcqBOqnwSvdyNsUmdbiaSVLcvIQtSUkuAFR1_nDiqzTno5yFuI49qOOtKETbDEs4vFGeee1XXrL-4wd5dOxTBqc5BCK78pkSmxjlGzmEC6iIyoSP1gbnGSOL8sIzL3oTJpNtnOqwurhtuBsXmYu4xbFLOYXGivXgTL4Ewx7xtMqLpsq5iQB0XSqsASEazKfTVJdw1mlwINt2xOyVDNBYopZUpC1-bxwbrnrPVjw_FN7z1Bt8" className="w-full h-full object-cover" />
           </div>
           <div className="overflow-hidden rounded-xl">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEJv13MI8Q8SbBg5u0zLHTohYVm5Fp8dvig2aCnYEaBqXWtFKnbGqzXYTY30zLjJnB9wMgLSBqO317p8277oB-3S6zDVupfymLmKcXj0lmekhFLZEFZoS_V93-dWTSil1XPTMz-VK9Ulx373VXukKxq_afL5gYp1Qb_-iaXBGjoMuVEBGCn3QcmFE8xk_nd-0jxFheuovGWadndn8r5qTT7G_PA8hpLnbhmAFPKMCQrllFRBmhxzncHWqrxpleqsag3kJrZF1D65w" className="w-full h-full object-cover" />
           </div>
        </div>
      </section>
    </div>
  );
}

// --- Main App ---

export default function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/destination/:id" element={<DestinationScreen />} />
            <Route path="/spot/:id" element={<SpotScreen />} />
          </Routes>
        </AnimatePresence>
      </main>
      <BottomNav />
    </Router>
  );
}
