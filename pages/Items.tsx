
import React, { useState } from 'react';
import { CATEGORIES, BAKERY_ITEMS } from '../constants';

const Items: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredItems = activeCategory 
    ? BAKERY_ITEMS.filter(item => item.category === activeCategory)
    : BAKERY_ITEMS;

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-bakery-chocolate mb-4">Our Bakery Collection</h1>
          <p className="text-gray-500 max-w-2xl mx-auto font-light italic">
            "Everything we bake, we bake with love. Explore our wide variety of artisan creations."
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all ${
              activeCategory === null 
              ? 'bg-bakery-brown text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-bakery-cream border border-bakery-soft'
            }`}
          >
            All Items
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all ${
                activeCategory === cat.id 
                ? 'bg-bakery-brown text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-bakery-cream border border-bakery-soft'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic Items Grid */}
        {activeCategory === null ? (
          /* Show Categories First if nothing selected (as requested) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 animate-fade-in">
            {CATEGORIES.map(cat => (
              <div 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-3xl font-serif text-white mb-2">{cat.name}</h3>
                  <p className="text-white/80 font-light text-sm mb-4 line-clamp-2">{cat.description}</p>
                  <span className="inline-flex items-center text-white font-bold group-hover:translate-x-2 transition-transform">
                    View Selection <span className="ml-2">→</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Show Filtered Items */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-bakery-soft hover:shadow-xl transition-all group">
                <div className="aspect-square overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-bakery-brown">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{item.category}</div>
                  <h3 className="text-xl font-serif font-bold text-bakery-chocolate mb-2">{item.name}</h3>
                  <p className="text-gray-500 text-sm font-light mb-4 leading-relaxed">{item.description}</p>
                  <button className="w-full py-3 rounded-xl border border-bakery-brown text-bakery-brown font-semibold hover:bg-bakery-brown hover:text-white transition-all">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Items;
