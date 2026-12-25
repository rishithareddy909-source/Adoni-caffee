import { Coffee, HeartHandshake, Sparkles } from 'lucide-react';

const PROMISES = [
  {
    id: 'ambience',
    title: 'Cozy Ambience',
    description:
      'Warm natural textures, soft acoustic playlists, and sunlit seating designed for unhurried mornings and relaxed evenings.',
    Icon: Sparkles,
  },
  {
    id: 'fresh-coffee',
    title: 'Fresh Coffee',
    description:
      'Every espresso shot and cold brew is prepared fresh to order using carefully sourced beans for clean, aromatic flavor.',
    Icon: Coffee,
  },
  {
    id: 'service',
    title: 'Friendly Service',
    description:
      'Attentive, warm hospitality from baristas who care about your cup just as much as your comfort.',
    Icon: HeartHandshake,
  },
];

export function ExperienceSection() {
  return (
    <section className="bg-surface-container-low py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-14 reveal">
          <p className="font-label-sm text-secondary uppercase tracking-widest">
            The Adoni Brew Promise
          </p>
          <h2 className="font-headline-lg text-primary-container">Crafted for Calm</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROMISES.map(({ id, title, description, Icon }) => (
            <div key={id} className="bg-surface p-8 rounded-xl ambient-shadow space-y-4 reveal">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline-sm text-primary-container">{title}</h3>
              <p className="font-body-sm text-on-surface-variant">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
