
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif text-bakery-chocolate mb-4">Contact Us</h1>
          <p className="text-gray-500 max-w-2xl mx-auto font-light">
            We'd love to hear from you. Whether you have a question about our ingredients, or want to place a custom order, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div className="space-y-12">
            <div className="bg-bakery-cream/30 rounded-3xl p-10 border border-bakery-soft">
              <h3 className="text-2xl font-serif font-bold text-bakery-chocolate mb-8">Get In Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-bakery-brown shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-bakery-chocolate mb-1">Our Bakery Store</h4>
                    <p className="text-gray-500 font-light">123 Bakery Lane, Pastry City, PC 45678, USA</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-bakery-brown shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-bakery-chocolate mb-1">Phone Number</h4>
                    <p className="text-gray-500 font-light">+1 (555) 123-4567</p>
                    <p className="text-gray-500 font-light">+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-bakery-brown shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-bakery-chocolate mb-1">Email Address</h4>
                    <p className="text-gray-500 font-light">hello@bcabakerywala.com</p>
                    <p className="text-gray-500 font-light">support@bcabakerywala.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-gray-200">
               <img 
                src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=1000" 
                alt="Map placeholder" 
                className="w-full h-full object-cover grayscale opacity-80"
               />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-xl font-bold text-bakery-brown">
                   Our Sweet Spot
                 </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-2">
            <h3 className="text-3xl font-serif text-bakery-chocolate mb-10">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">First Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-bakery-brown focus:ring-2 focus:ring-bakery-cream outline-none transition-all font-light"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Last Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-bakery-brown focus:ring-2 focus:ring-bakery-cream outline-none transition-all font-light"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-bakery-brown focus:ring-2 focus:ring-bakery-cream outline-none transition-all font-light"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Subject</label>
                <select className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-bakery-brown focus:ring-2 focus:ring-bakery-cream outline-none transition-all font-light appearance-none">
                  <option>General Inquiry</option>
                  <option>Custom Cake Order</option>
                  <option>Catering Request</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Message</label>
                <textarea 
                  required 
                  rows={6}
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-bakery-brown focus:ring-2 focus:ring-bakery-cream outline-none transition-all font-light resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-bakery-brown text-white py-5 rounded-xl font-bold text-lg hover:bg-bakery-chocolate transition-all transform hover:-translate-y-1 shadow-lg disabled:opacity-50"
                disabled={submitted}
              >
                {submitted ? 'Message Sent Successfully!' : 'Send Message'}
              </button>
              
              {submitted && (
                <div className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl text-center animate-fade-in">
                  Thank you! We will get back to you within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
