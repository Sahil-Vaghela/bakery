
import React from 'react';
import { Page } from '../types';
import { CATEGORIES } from '../constants';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Bakery Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-bakery-cream rounded-2xl p-8 shadow-xl hidden md:block">
                <div className="text-bakery-brown font-serif text-5xl font-bold mb-2">15+</div>
                <div className="text-gray-600 text-sm font-semibold uppercase tracking-wider">Years of Passion</div>
              </div>
            </div>
            
            <div>
              <span className="text-bakery-brown font-bold uppercase tracking-widest text-sm mb-4 block">Est. 2009</span>
              <h1 className="text-5xl md:text-6xl font-serif text-bakery-chocolate mb-8">BCA Bakery Wala</h1>
              <p className="text-xl text-gray-600 leading-relaxed font-light mb-8 italic">
                "Our journey began with a simple bowl of flour and a heart full of dreams."
              </p>
              <div className="space-y-6 text-gray-500 leading-relaxed font-light">
                <p>
                  At BCA Bakery Wala, we believe that the best ingredients make the best memories. That's why we source our butter from local creameries, our chocolate from sustainable cocoa farms, and our flour from the finest stone mills.
                </p>
                <p>
                  Every cake is layered by hand, every donut is dipped with care, and every puff is baked until it reaches the perfect golden flake. We aren't just baking bread; we're crafting experiences.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="p-6 bg-bakery-cream/30 rounded-2xl border border-bakery-soft">
                  <h4 className="font-serif font-bold text-bakery-chocolate mb-2">Organic Only</h4>
                  <p className="text-sm text-gray-500">Only the purest organic ingredients touch our ovens.</p>
                </div>
                <div className="p-6 bg-bakery-cream/30 rounded-2xl border border-bakery-soft">
                  <h4 className="font-serif font-bold text-bakery-chocolate mb-2">Baked Fresh</h4>
                  <p className="text-sm text-gray-500">We bake in small batches throughout the day.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section (Requirement: show all categories, clicking one navigates to items) */}
      <section className="py-24 bg-bakery-brown text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Explore Our Craft</h2>
            <p className="text-white/70 max-w-2xl mx-auto font-light">
              Each category represents a different facet of our culinary expertise. Click to see what we have in store.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => onNavigate(Page.Items)}
                className="group flex flex-col items-center bg-white/5 rounded-3xl p-6 hover:bg-white/10 transition-all border border-white/10"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mb-6 group-hover:scale-110 transition-transform">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2">{cat.name}</h3>
                <span className="text-xs text-white/50 uppercase tracking-widest font-bold">Discover</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-20 h-20 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-8 text-bakery-brown">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-2xl font-serif text-bakery-chocolate mb-4">Freshness First</h3>
              <p className="text-gray-500 font-light leading-relaxed">Baked around the clock to ensure you always get the warmest, freshest experience possible.</p>
            </div>
            <div>
              <div className="w-20 h-20 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-8 text-bakery-brown">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <h3 className="text-2xl font-serif text-bakery-chocolate mb-4">Quality Control</h3>
              <p className="text-gray-500 font-light leading-relaxed">Rigorous standards for every recipe. If it's not perfect, it doesn't leave our kitchen.</p>
            </div>
            <div>
              <div className="w-20 h-20 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-8 text-bakery-brown">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
              </div>
              <h3 className="text-2xl font-serif text-bakery-chocolate mb-4">Baked with Love</h3>
              <p className="text-gray-500 font-light leading-relaxed">Our secret ingredient has always been the passion and dedication of our master bakers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
