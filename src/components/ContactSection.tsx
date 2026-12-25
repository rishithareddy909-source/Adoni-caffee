import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { ContactInfo, MAP_IMAGE, Reservation } from '../data/cafeData';
import { CafeImage } from './CafeImage';

interface ContactSectionProps {
  contactInfo: ContactInfo;
  latestReservation: Reservation | null;
  onUpdateContact: (next: ContactInfo) => void;
  onReserveTable: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
}

export function ContactSection({
  contactInfo,
  latestReservation,
  onUpdateContact,
  onReserveTable,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const sanitizedPhone = contactInfo.phone.replace(/\D/g, '') || '919876543210';
  const whatsappUrl = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(
    'Hello Adoni Brew Café, I would like to inquire about a table or order.'
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date || !time) return;
    onReserveTable({
      name: name.trim(),
      date,
      time,
      guests,
    });
    setJustSubmitted(true);
    setName('');
    setDate('');
    setTime('');
    setGuests('2');
  };

  return (
    <section className="bg-surface py-20 md:py-28" id="contact">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-8 reveal">
          <div className="space-y-3">
            <p className="font-label-sm text-secondary uppercase tracking-widest">Visit Us</p>
            <h2 className="font-headline-lg text-primary-container">Find Us in Adoni</h2>
            <p className="font-body-md text-on-surface-variant">Adoni, Andhra Pradesh, India</p>
          </div>

          <div className="rounded-xl overflow-hidden ambient-shadow bg-surface-container">
            <CafeImage
              src={MAP_IMAGE.src}
              alt={MAP_IMAGE.alt}
              fallbackLabel="Adoni, Andhra Pradesh"
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-secondary">
                <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span className="font-label-sm uppercase tracking-wider">Phone &amp; Email</span>
              </div>
              <input
                type="tel"
                aria-label="Café phone number"
                value={contactInfo.phone}
                onChange={(e) =>
                  onUpdateContact({ ...contactInfo, phone: e.target.value })
                }
                className="w-full bg-transparent font-body-sm text-primary-container rounded px-1 py-0.5 focus:bg-surface focus:outline-none focus:ring-1 focus:ring-secondary tabular-nums"
              />
              <input
                type="email"
                aria-label="Café email address"
                value={contactInfo.email}
                onChange={(e) =>
                  onUpdateContact({ ...contactInfo, email: e.target.value })
                }
                className="w-full bg-transparent font-body-sm text-on-surface-variant rounded px-1 py-0.5 focus:bg-surface focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            <div className="bg-surface-container-low p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-secondary">
                <Clock className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span className="font-label-sm uppercase tracking-wider">Opening Hours</span>
              </div>
              <p className="font-body-sm text-primary-container px-1 tabular-nums">
                Mon – Sun: 8:00 AM – 10:30 PM
              </p>
              <p className="font-body-sm text-on-surface-variant px-1">Open all days</p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary font-label-lg px-6 py-3.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 ambient-shadow whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="lg:col-span-6 reveal">
          <div className="bg-surface-container-low p-8 md:p-10 rounded-xl ambient-shadow space-y-6">
            <div className="space-y-2">
              <p className="font-label-sm text-secondary uppercase tracking-widest">
                Reservations
              </p>
              <h3 className="font-headline-md text-primary-container">Reserve a Table</h3>
              <p className="font-body-sm text-on-surface-variant">
                Planning a quiet coffee date or a small gathering? Book your table in advance.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="res-name"
                  className="block font-label-sm text-primary-container mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-sm text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block font-label-sm text-primary-container mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block font-label-sm text-primary-container mb-1.5"
                  >
                    Time
                  </label>
                  <input
                    id="res-time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-guests"
                  className="block font-label-sm text-primary-container mb-1.5"
                >
                  Number of Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 font-body-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6+">6+ Guests</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-secondary text-on-secondary font-label-lg py-3.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 ambient-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Confirm Reservation
              </button>
            </form>

            {latestReservation && (
              <div
                role="status"
                aria-live="polite"
                className="bg-surface p-5 rounded-lg border border-outline-variant flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="font-title-md text-primary-container">
                    {justSubmitted ? 'Table Reserved' : 'Most Recent Reservation'}
                  </p>
                  <p className="font-body-sm text-on-surface-variant tabular-nums">
                    Thank you, {latestReservation.name}. Your table for {latestReservation.guests}{' '}
                    {latestReservation.guests === '1' ? 'guest' : 'guests'} on{' '}
                    {latestReservation.date} at {latestReservation.time} is confirmed.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
