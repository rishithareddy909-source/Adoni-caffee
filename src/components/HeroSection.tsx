import { HERO_IMAGE } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function HeroSection() {
  return (
    <section className="bg-surface pt-12 pb-20 md:py-24" id="home">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="font-label-sm text-secondary uppercase tracking-widest">
            Adoni, Andhra Pradesh
          </p>
          <h1 className="font-display-lg text-primary-container">
            Coffee Made with Love.
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-xl">
            Slow down, sip something beautiful and enjoy every moment at Adoni Brew Café.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#menu"
              className="inline-flex items-center justify-center bg-secondary text-on-secondary font-label-lg px-7 py-3.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 ambient-shadow whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Explore Menu
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center border border-outline-variant text-primary-container font-label-lg px-7 py-3.5 rounded-lg hover:bg-surface-container transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Discover Our Café
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-xl overflow-hidden ambient-shadow bg-surface-container">
            <CafeImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              loading="eager"
              fallbackLabel="Artisanal Latte"
              className="w-full h-[380px] md:h-[520px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
