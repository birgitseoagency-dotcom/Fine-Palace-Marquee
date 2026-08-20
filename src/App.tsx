/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MapPin, Calendar } from 'lucide-react';

export default function App() {
  const venueImages = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1464366535699-2782782b6831?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <div className="min-h-screen bg-cream-50 text-neutral-800">
      <header className="py-6 px-6 bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold text-neutral-900 tracking-tight">Fine Palace Marquee</h1>
          <a href="tel:03006694104" className="flex items-center gap-2 bg-neutral-900 text-white px-5 py-2.5 rounded-full hover:bg-neutral-800 transition">
            <Phone size={18} />
            <span>0300 6694104</span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative h-[60vh] flex items-center justify-center text-center px-6">
          <div className="absolute inset-0 bg-neutral-900/40"></div>
          <img src={venueImages[0]} alt="Venue Hero" className="absolute inset-0 w-full h-full object-cover" />
          <div className="relative z-10 text-white">
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">Celebrate Your Special Moments</h2>
            <p className="text-xl md:text-2xl font-light">An elegant setting for unforgettable memories</p>
          </div>
        </section>

        <section className="py-20 px-6 max-w-7xl mx-auto">
          <h3 className="text-4xl font-serif font-bold text-center mb-16">Our Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {venueImages.map((img, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img src={img} alt={`Gallery ${i+1}`} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-4xl font-serif font-bold mb-10">Visit Us</h3>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center text-lg text-neutral-700">
              <div className="flex items-center gap-3">
                <MapPin className="text-neutral-900" />
                <p>F45V+C7R, Bhaiwala Rd, Mana Wala, Faisalabad, Pakistan</p>
              </div>
            </div>
            <div className="mt-12">
              <a href="tel:03006694104" className="inline-flex items-center gap-3 bg-neutral-900 text-white px-8 py-4 rounded-full text-lg hover:bg-neutral-800 transition">
                <Calendar size={20} />
                Book Your Event Now
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 text-center text-neutral-500 border-t border-neutral-200">
        <p>&copy; {new Date().getFullYear()} Fine Palace Marquee. All rights reserved.</p>
      </footer>
    </div>
  );
}
