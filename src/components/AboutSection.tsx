import { ABOUT_IMAGE } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function AboutSection() {
  return (
    <section className="bg-surface-container-low py-20 md:py-28" id="about">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1 reveal">
          <div className="rounded-xl overflow-hidden ambient-shadow bg-surface-container">
            <CafeImage
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              fallbackLabel="Our Café Interior"
              className="w-full h-[360px] md:h-[480px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6 reveal">
          <p className="font-label-sm text-secondary uppercase tracking-widest">Our Story</p>
          <h2 className="font-headline-lg text-primary-container">More Than Just Coffee.</h2>
          <p className="font-body-md text-on-surface-variant">
            Nestled in the heart of Adoni, Andhra Pradesh, Adoni Brew Café was created as a
            tranquil sanctuary where unhurried conversations meet thoughtfully crafted coffee. Every
            cup is brewed from carefully selected beans, paired with freshly baked treats and savory
            bites.
          </p>
          <p className="font-body-md text-on-surface-variant">
            Whether you are stopping by for a quiet morning espresso, catching up with friends over
            cold coffee, or lingering with a warm chocolate brownie, our space is designed to make
            you feel effortlessly at home.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="bg-surface p-5 rounded-xl ambient-shadow">
              <p className="font-headline-sm text-primary-container tabular-nums">100%</p>
              <p className="font-body-sm text-on-surface-variant">Freshly Roasted Arabica</p>
            </div>
            <div className="bg-surface p-5 rounded-xl ambient-shadow">
              <p className="font-headline-sm text-primary-container">Daily</p>
              <p className="font-body-sm text-on-surface-variant">
                Handcrafted Pastries &amp; Snacks
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
