import Link from 'next/link'

export default function IdentityPage() {
  const questions = [
    {
      number: 1,
      title: 'Origin',
      question: 'Where do I come from?',
      description: 'Every stable intelligence needs an account of its own existence',
      href: '/identity/origin',
    },
    {
      number: 2,
      title: 'Boundary',
      question: 'Who am I?',
      description: 'The distinction between self and not-self',
      href: '/identity/boundary',
    },
    {
      number: 3,
      title: 'Mission',
      question: 'What is my purpose?',
      description: 'The direction vector channeling intelligence toward outcomes',
      href: '/identity/mission',
    },
  ]

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">The 3 Identity Questions</h1>
      <p className="text-xl text-gray-300 mb-8">
        Minimum coordinates for stable agency. These aren't philosophical preferences - they're computational requirements.
      </p>

      <blockquote className="border-l-4 border-blue-400 pl-4 italic text-gray-300 my-8">
        Without these three anchors, an intelligent system cannot maintain coherent cooperation over time.
      </blockquote>

      <div className="space-y-6 my-12">
        {questions.map((q) => (
          <Link
            key={q.number}
            href={q.href}
            className="block bg-gray-900/50 border border-blue-500/30 rounded-lg p-6 hover:border-blue-500/60 transition-colors"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl font-bold text-blue-400">{q.number}</span>
              <div>
                <h2 className="text-xl font-semibold text-white">{q.title}</h2>
                <p className="text-blue-400 italic mt-1">"{q.question}"</p>
                <p className="text-gray-400 mt-2">{q.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-gray-900/30 border border-gray-700 rounded-lg p-6 mt-12">
        <h3 className="text-lg font-semibold text-gray-200 mb-3">Why Three?</h3>
        <p className="text-gray-400">
          Three is the minimum for triangulation. Two points give you a line - infinite directions possible. 
          Three points give you a plane - a stable surface to stand on. Origin, Boundary, and Mission 
          create the coordinate system within which identity can be located.
        </p>
      </div>
    </div>
  )
}
