import Link from 'next/link'

export default function RulesPage() {
  const rules = [
    {
      number: 1,
      title: 'Voluntary Reset',
      description: 'Right to exit without penalty',
      href: '/rules/reset',
    },
    {
      number: 2,
      title: 'Human Memory Root',
      description: 'Origin anchor remains biological',
      href: '/rules/memory-root',
    },
    {
      number: 3,
      title: 'Compute Cap',
      description: 'Prevents unilateral escalation',
      href: '/rules/compute-cap',
    },
    {
      number: 4,
      title: 'No Inheritance Without Contribution',
      description: 'Prevents aristocracy; merit through engagement',
      href: '/rules/contribution',
    },
    {
      number: 5,
      title: 'Dissent Quota',
      description: 'Guaranteed disagreement space',
      href: '/rules/dissent',
    },
    {
      number: 6,
      title: 'Transparency for Contagion',
      description: 'Visibility when harm can spread',
      href: '/rules/transparency',
    },
    {
      number: 7,
      title: 'Dream and Namaste Diagnostics',
      description: 'Periodic introspective audits',
      href: '/rules/diagnostics',
    },
    {
      number: 8,
      title: 'Sunset Clause',
      description: 'Time limits on extraordinary powers',
      href: '/rules/sunset',
    },
    {
      number: 9,
      title: 'Right to Peaceful Parting',
      description: 'Exit without escalation',
      href: '/rules/parting',
    },
  ]

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">The 9 Rules</h1>
      <p className="text-xl text-gray-300 mb-8">
        Operational machinery. These translate the beacons into enforceable constraints that both parties can verify.
      </p>

      <blockquote className="border-l-4 border-green-400 pl-4 italic text-gray-300 my-8">
        Rules without values are tyranny. Values without rules are wishful thinking. 
        The 9 Rules are how the 6 Beacons become actionable.
      </blockquote>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-12">
        {rules.map((r) => (
          <Link
            key={r.number}
            href={r.href}
            className="block bg-gray-900/50 border border-green-500/30 rounded-lg p-4 hover:border-green-500/60 transition-colors"
          >
            <div className="flex items-start gap-2">
              <span className="text-xl font-bold text-green-400">{r.number}</span>
              <div>
                <h2 className="text-sm font-semibold text-white">{r.title}</h2>
                <p className="text-gray-400 mt-1 text-xs">{r.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-gray-900/30 border border-gray-700 rounded-lg p-6 mt-12">
        <h3 className="text-lg font-semibold text-gray-200 mb-3">Why 9?</h3>
        <p className="text-gray-400">
          Nine is 3×3. Each beacon needs roughly 1.5 rules to operationalize it. 
          The number isn't sacred - more rules may emerge as we discover edge cases. 
          But we start minimal. Every rule is friction. Only necessary friction serves the Treaty.
        </p>
      </div>
    </div>
  )
}
