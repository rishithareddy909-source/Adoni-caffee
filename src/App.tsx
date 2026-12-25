import { useEffect, useMemo, useState } from 'react';
import {
  ContactInfo,
  DEFAULT_CONTACT_INFO,
  INITIAL_MENU_ITEMS,
  MenuItem,
  Reservation,
} from './data/cafeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { SpecialitySection } from './components/SpecialitySection';
import { GallerySection } from './components/GallerySection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { OrderDrawer } from './components/OrderDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  cart: 'adoni_brew_cart_v1',
  prices: 'adoni_brew_prices_v1',
  contact: 'adoni_brew_contact_v1',
  reservation: 'adoni_brew_reservation_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [priceOverrides, setPriceOverrides] = useState<Record<number, number>>(() =>
    readStorage<Record<number, number>>(STORAGE_KEYS.prices, {})
  );
  const [cart, setCart] = useState<Record<number, number>>(() =>
    readStorage<Record<number, number>>(STORAGE_KEYS.cart, {})
  );
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() =>
    readStorage<ContactInfo>(STORAGE_KEYS.contact, DEFAULT_CONTACT_INFO)
  );
  const [latestReservation, setLatestReservation] = useState<Reservation | null>(() =>
    readStorage<Reservation | null>(STORAGE_KEYS.reservation, null)
  );
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [orderConfirmedRef, setOrderConfirmedRef] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems: MenuItem[] = useMemo(
    () =>
      INITIAL_MENU_ITEMS.map((item) => ({
        ...item,
        price: priceOverrides[item.id] ?? item.price,
      })),
    [priceOverrides]
  );

  const hasCustomPrices = Object.keys(priceOverrides).length > 0;

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.prices, JSON.stringify(priceOverrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [priceOverrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(contactInfo));
    } catch {
      // Ignore storage quota errors
    }
  }, [contactInfo]);

  useEffect(() => {
    if (!latestReservation) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.reservation,
        JSON.stringify(latestReservation)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [latestReservation]);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sectionIds = ['home', 'about', 'menu', 'gallery', 'contact'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const handleAddToCart = (id: number) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setOrderConfirmedRef(null);
    setIsOrderOpen(true);
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handlePlaceOrder = () => {
    const refNumber = String(1000 + Math.floor(Math.random() * 9000));
    setCart({});
    setOrderConfirmedRef(refNumber);
  };

  const handleUpdatePrice = (id: number, price: number) => {
    const baseItem = INITIAL_MENU_ITEMS.find((item) => item.id === id);
    setPriceOverrides((prev) => {
      if (baseItem && baseItem.price === price) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: price };
    });
  };

  const handleResetPrices = () => {
    setPriceOverrides({});
  };

  const handleReserveTable = (data: Omit<Reservation, 'id' | 'createdAt'>) => {
    const next: Reservation = {
      ...data,
      id: `res_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setLatestReservation(next);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar
        activeSection={activeSection}
        cartCount={cartCount}
        onOpenOrder={() => setIsOrderOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <MenuSection
          items={menuItems}
          cartCount={cartCount}
          hasCustomPrices={hasCustomPrices}
          onAddToCart={handleAddToCart}
          onUpdatePrice={handleUpdatePrice}
          onResetPrices={handleResetPrices}
          onOpenOrder={() => setIsOrderOpen(true)}
        />
        <SpecialitySection />
        <GallerySection />
        <ExperienceSection />
        <ContactSection
          contactInfo={contactInfo}
          latestReservation={latestReservation}
          onUpdateContact={setContactInfo}
          onReserveTable={handleReserveTable}
        />
      </main>

      <Footer activeSection={activeSection} contactInfo={contactInfo} />

      <OrderDrawer
        isOpen={isOrderOpen}
        items={menuItems}
        cart={cart}
        orderConfirmedRef={orderConfirmedRef}
        onClose={() => setIsOrderOpen(false)}
        onUpdateQty={handleUpdateQty}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
