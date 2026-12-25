import { SPECIALITY_IMAGES } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function SpecialitySection() {
  return (
    <section className="bg-surface-container-low py-20 md:py-28" id="speciality">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 reveal">
          <p className="font-label-sm text-secondary uppercase tracking-widest">Signature Craft</p>
          <h2 className="font-headline-lg text-primary-container">Every Cup Tells a Story.</h2>
          <p className="font-body-md text-on-surface-variant">
            From slow-dripped single-origin pours to velvety espresso classics, our baristas honor
            every stage of the roast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-xl overflow-hidden ambient-shadow bg-surface-container reveal">
            <CafeImage
              src={SPECIALITY_IMAGES.espressoExtract.src}
              alt={SPECIALITY_IMAGES.espressoExtract.alt}
              fallbackLabel="Espresso Extraction"
              className="w-full h-[360px] lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 reveal">
            <div className="rounded-xl overflow-hidden ambient-shadow bg-surface-container flex-1">
              <CafeImage
                src={SPECIALITY_IMAGES.pourOver.src}
                alt={SPECIALITY_IMAGES.pourOver.alt}
                fallbackLabel="Specialty Pour-Over"
                className="w-full h-56 md:h-64 object-cover"
              />
            </div>
            <div className="bg-surface p-8 rounded-xl ambient-shadow space-y-3">
              <h3 className="font-headline-sm text-primary-container">Signature Adoni Roast</h3>
              <p className="font-body-sm text-on-surface-variant">
                Medium-dark roasted with notes of toasted hazelnut, dark cocoa, and warm
                caramel—balanced for both black coffee purists and milk-based classics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
