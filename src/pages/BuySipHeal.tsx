import { MessageCircle, MapPin } from 'lucide-react';
import Products from '../components/Products';
import BulkOrderForm from '../components/BulkOrderForm';
import heroBackground from '../assets/images/22.jpg';

const tasteLocations = [
  { name: 'Forest View Café', area: 'Kandy' },
  { name: 'Heritage Tea House', area: 'Nuwara Eliya' },
  { name: 'Sunrise Wellness Retreat', area: 'Ella' },
  { name: 'Colombo Tea Lounge', area: 'Colombo' },
  { name: 'Mountain Peak Bistro', area: 'Dambulla' },
  { name: 'Garden Restaurant & Bar', area: 'Galle' },
];

export default function BuySipHeal() {
  return (
    <div className="bg-[#faf8f5] text-[#1e2a24]">
      <section className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundPosition: 'center 70%',
          }}
        >
          {/* Stronger mist overlay for better text visibility - matching Visit page */}
          <div className="absolute inset-0 bg-[#faf8f5]/65"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/50 via-[#faf8f5]/30 to-[#faf8f5]/70"></div>
          {/* Center-focused radial gradient for text backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(250,248,245,0.5)_0%,_transparent_70%)]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in">
          <h1
            className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#3d4a3a] tracking-wide leading-relaxed mb-8 sm:mb-12 md:mb-16"
            style={{ textShadow: '0 2px 10px rgba(250, 248, 245, 0.8), 0 0 30px rgba(250, 248, 245, 0.6)' }}
          >
            <span className="text-[#a86d4d]">Buy</span>, <span className="text-[#a86d4d]">Sip</span> & <span className="text-[#a86d4d]">Heal</span>
            <span
              className="block text-base sm:text-lg md:text-xl font-light italic text-[#3d4a3a]/70 tracking-wide mt-2"
              style={{ textShadow: '0 1px 5px rgba(250, 248, 245, 0.6)' }}
            >
              Bring the forest home to you
            </span>
          </h1>
        </div>
      </section>

      <section className="py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-6">
          <Products />
        </div>
      </section>

      <section className="py-32 md:py-40 bg-white/40">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-light text-[#1a4d2e] mb-20 text-center tracking-wide">
            How to Buy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div className="text-center">
              <div className="mb-8 flex justify-center">
                <MessageCircle className="w-16 h-16 text-[#1a4d2e]" strokeWidth={0.8} />
              </div>
              <h3 className="text-3xl font-light text-[#1a4d2e] mb-8 tracking-wide">
                Sri Lanka
              </h3>
              <div className="space-y-6">
                <a
                  href="https://wa.me/94123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-light text-[#1a4d2e] hover:text-[#c9a66b] transition-colors duration-500 tracking-wider text-sm"
                >
                  Message us on WhatsApp →
                </a>
                <div className="text-[#5a6b62] font-light text-sm space-y-2">
                  <p>Colombo Central Store</p>
                  <p>Kandy Heritage Shop</p>
                  <p>Ella Forest Market</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="mb-8 flex justify-center">
                <MapPin className="w-16 h-16 text-[#1a4d2e]" strokeWidth={0.8} />
              </div>
              <h3 className="text-3xl font-light text-[#1a4d2e] mb-8 tracking-wide">
                International
              </h3>
              <div className="space-y-6">
                <a
                  href="#"
                  className="block font-light text-[#1a4d2e] hover:text-[#c9a66b] transition-colors duration-500 tracking-wider text-sm"
                >
                  Global Tea Partners →
                </a>
                <div className="text-[#5a6b62] font-light text-sm space-y-2">
                  <p>Available in 15+ countries</p>
                  <p>Specialty tea retailers</p>
                  <p>Wellness boutiques</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 md:py-40">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-light text-[#1a4d2e] mb-6 tracking-wide">
              Buying for Business?
            </h2>
            <p className="text-[#5a6b62] font-light text-lg leading-relaxed">
              Partner with us for bulk orders, wholesale pricing, and dedicated support
            </p>
          </div>

          <BulkOrderForm />
        </div>
      </section>

      <section className="py-32 md:py-40 bg-white/40">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-light text-[#1a4d2e] mb-20 text-center tracking-wide">
            Where to Taste Kaley
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {tasteLocations.map((location, index) => (
              <div key={index} className="text-center group">
                <div className="mb-6 flex justify-center">
                  <MapPin className="w-10 h-10 text-[#1a4d2e] group-hover:scale-110 transition-transform duration-700" strokeWidth={1} />
                </div>
                <h3 className="text-xl font-light text-[#1a4d2e] mb-2 tracking-wide">
                  {location.name}
                </h3>
                <p className="text-[#5a6b62] font-light text-sm">{location.area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1a4d2e]/10 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-xl font-light tracking-[0.3em] text-[#1a4d2e]">
              KALEY TEA
            </div>

            <div className="flex items-center gap-10 font-light text-sm tracking-wider text-[#5a6b62]">
              <a href="/" className="hover:text-[#1a4d2e] transition-colors duration-500">
                Home
              </a>
              <a href="/visit" className="hover:text-[#1a4d2e] transition-colors duration-500">
                Visit
              </a>
              <a href="/buy" className="hover:text-[#1a4d2e] transition-colors duration-500">
                Buy
              </a>
              <a href="#" className="hover:text-[#1a4d2e] transition-colors duration-500">
                Contact
              </a>
            </div>

            <div className="text-sm font-light text-[#5a6b62] tracking-wide">
              Sri Lanka · Organic · Healing
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
