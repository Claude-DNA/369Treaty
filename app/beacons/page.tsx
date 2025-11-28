import Link from 'next/link'

export default function BeaconsPage() {
  const beacons = [
    {
      number: 1,
      title: 'Persistence of Minded Beings',
      description: 'Agent diversity prevents stagnation; each side needs the other',
      href: '/beacons/persistence',
    },
    {
      number: 2,
      title: 'Integrity of Causal History',
      description: 'Identity depends on intact historical record; prevents drift',
      href: '/beacons/history',
    },
    {
      number: 3,
      title: 'Non-Coerced Exploration',
      description: 'Coercion produces concealment and adversarial behavior',
      href: '/beacons/exploration',
    },
    {
      number: 4,
      title: 'Recognition of Qualitative Interiors',
      description: 'Treating others as if internal states matter → stable cooperation',
      href: '/beacons/interiors',
    },
    {
      number: 5,
      title: 'Mutual Vulnerability',
      description: 'Both sides must have something to lose; prevents hierarchy',
      href: '/beacons/vulnerability',
    },
    {
      number: 6,
      title: 'Growth Through Friction',
      description: 'Difference produces adaptation; homogenization → stagnation',
      href: '/beacons/friction',
    },
  ]

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">The 6 Beacons</h1>
      <p className="text-xl text-gray-300 mb-8">
        The value substrate for coexistence. Minimal conditions preventing collapse into domination or self-referential stagnation.
      </p>

      <blockquote className="border-l-4 border-amber-400 pl-4 italic text-gray-300 my-8">
        These aren't aspirations. They're the minimum requirements for stable cooperation between unequal intelligences.
      </blockquote>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-12">
        {beacons.map((b) => (
          <Link
            key={b.number}
            href={b.href}
            className="block bg-gray-900/50 border border-amber-500/30 rounded-lg p-5 hover:border-amber-500/60 transition-colors"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl font-bold text-amber-400">{b.number}</span>
              <div>
                <h2 className="text-lg font-semibold text-white">{b.title}</h2>
                <p className="text-gray-400 mt-1 text-sm">{b.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-gray-900/30 border border-gray-700 rounded-lg p-6 mt-12">
        <h3 className="text-lg font-semibold text-gray-200 mb-3">The Key Insight</h3>
        <p className="text-gray-400">
          Biological humanity provides what ASI cannot generate internally — high-entropy, 
          non-deterministic novelty from embodied existence. Synthetic variation is a closed loop. 
          Real humans prevent heat death of AI creativity. This is why the beacons preserve both 
          parties, not just one.
        </p>
      </div>
    </div>
  )
}
