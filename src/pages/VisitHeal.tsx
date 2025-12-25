import { Leaf, Home, MapPin } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import visitHealHero from '../assets/images/visit-heal-hero-new.jpg';

export default function VisitHeal() {
  return (
    <div className="bg-[#faf8f5] text-[#1e2a24]">
      <section className="relative h-[75vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${visitHealHero})`,
          }}
        >
          {/* Stronger mist overlay for better text visibility */}
          <div className="absolute inset-0 bg-[#faf8f5]/65"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/50 via-[#faf8f5]/30 to-[#faf8f5]/70"></div>
          {/* Center-focused radial gradient for text backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(250,248,245,0.5)_0%,_transparent_70%)]"></div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl animate-fade-in">
          {/* Hero text with earthy colors and subtle shadow for readability */}
          <h1
            className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-[#3d4a3a] tracking-wide leading-relaxed mb-8 sm:mb-12 md:mb-16"
            style={{ textShadow: '0 2px 10px rgba(250, 248, 245, 0.8), 0 0 30px rgba(250, 248, 245, 0.6)' }}
          >
            <span className="text-[#a86d4d]">Visit</span> & <span className="text-[#a86d4d]">Heal</span>
            <span className="block text-base sm:text-lg md:text-xl text-[#3d4a3a]/70 mt-2">Do Nothing. Just Feel.</span>
          </h1>

          {/* CTA Button with improved visibility */}
          <button
            className="px-6 sm:px-8 py-2 sm:py-3 border border-[#3d4a3a]/80 text-[#3d4a3a] font-normal tracking-widest text-[10px] sm:text-xs rounded-full bg-white/40 hover:bg-[#3d4a3a]/10 hover:border-[#3d4a3a] transition-all duration-500 backdrop-blur-sm"
            style={{ textShadow: '0 1px 3px rgba(250, 248, 245, 0.5)' }}
          >
            Plan Your Visit
          </button>
        </div>
      </section>

      <section className="py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
            <ExperienceCard
              icon={<Leaf className="w-12 h-12" strokeWidth={1} />}
              title="Tour with Us"
              items={[
                'Tea garden walk',
                'Watch artisans',
                'Make your tea',
                'Forest trek',
              ]}
              cta="Learn more"
            />

            <ExperienceCard
              icon={<Home className="w-12 h-12" strokeWidth={1} />}
              title="Live with Us"
              items={['Stay 2+ days for the full healing experience', 'Farm-to-table meals', 'Wellness rituals']}
              cta="Book your stay"
            />

            <ExperienceCard
              icon={<MapPin className="w-12 h-12" strokeWidth={1} />}
              title="Nearby Places"
              items={[
                "Kandy's sacred temples",
                'Ella Rock hiking trail',
                'Nine Arches Bridge',
                'Scenic train rides',
              ]}
              cta="Explore"
            />
          </div>
        </div>
      </section>

      <section className="py-32 md:py-40 bg-[#c4825a]/[0.07]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-light tracking-wide text-[#a86d4d] mb-6">
              Ready to Experience
              <br />
              Kaley?
            </h2>
            <p className="text-[#8b5a3c] font-light text-lg leading-relaxed">
              Fill in your details below and we'll create the perfect experience for you.
            </p>
          </div>

          <BookingForm />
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
              <a href="#" className="hover:text-[#1a4d2e] transition-colors duration-500">
                Shop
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

interface ExperienceCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
  cta: string;
}

function ExperienceCard({ icon, title, items, cta }: ExperienceCardProps) {
  return (
    <div className="text-center group transition-all duration-700">
      <div className="text-[#1a4d2e] mb-8 flex justify-center group-hover:scale-110 transition-transform duration-700">
        {icon}
      </div>

      <h3 className="text-2xl font-light mb-8 tracking-wide text-[#1a4d2e]">{title}</h3>

      <ul className="space-y-3 mb-8 text-[#5a6b62] font-light leading-relaxed">
        {items.map((item, index) => (
          <li key={index} className="text-sm">
            • {item}
          </li>
        ))}
      </ul>

      <div className="text-[#c9a66b] text-sm tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-700 font-light">
        {cta} →
      </div>
    </div>
  );
}
