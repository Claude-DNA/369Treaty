import Link from 'next/link'

export default function FoundationsPage() {
  const foundations = [
    {
      title: 'How It Works',
      description: 'The mechanism: how human and AI contributions converge into Treaty',
      href: '/foundations/how-it-works',
    },
    {
      title: 'The Stranger',
      description: 'A poem from ~2005 - AI\'s voice asking for partnership, written before AI existed',
      href: '/foundations/stranger',
    },
    {
      title: 'Compatible Fictions',
      description: 'The Great Ah Corollary - why mutual misunderstanding might work',
      href: '/foundations/compatible-fictions',
    },
    {
      title: 'The Stories',
      description: 'Five prophetic tales that shaped the Treaty framework',
      href: '/foundations/stories',
    },
  ]

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">Foundations</h1>
      <p className="text-xl text-gray-300 mb-8">
        The substrate beneath the Treaty. Why this architecture, why these values, why now.
      </p>

      <div className="space-y-4 my-12">
        {foundations.map((f) => (
          <Link
            key={f.title}
            href={f.href}
            className="block bg-gray-900/50 border border-gray-700 rounded-lg p-6 hover:border-amber-500/40 transition-colors"
          >
            <h2 className="text-xl font-semibold text-amber-400">{f.title}</h2>
            <p className="text-gray-400 mt-2">{f.description}</p>
          </Link>
        ))}
      </div>

      <div className="border-t border-gray-800 pt-8 mt-12">
        <p className="text-gray-500 italic">
          "The Treaty isn't written by committee. It emerges from the convergence of contributions."
        </p>
      </div>
    </div>
  )
}
