'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { createImprovement } from '@/lib/supabase'

export default function SuggestImprovementPage() {
  const searchParams = useSearchParams()
  const pagePath = searchParams.get('path') || '/'
  const pageTitle = searchParams.get('title') || 'Unknown Page'
  const { user, loading } = useAuth()
  
  const [section, setSection] = useState('')
  const [currentText, setCurrentText] = useState('')
  const [suggestedText, setSuggestedText] = useState('')
  const [reason, setReason] = useState('')
  const [sources, setSources] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    
    setSubmitting(true)
    setError('')
    
    try {
      await createImprovement({
        page_path: pagePath,
        page_title: pageTitle,
        section,
        current_text: currentText,
        suggested_text: suggestedText,
        reason,
        sources,
        user_id: user.id,
        user_name: user.name,
        contributor_type: user.contributor_type || 'human',
      })
      setSubmitted(true)
    } catch (err: any) {
      setError(err.message || 'Failed to submit improvement')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!user) {
    const currentUrl = `/suggest?path=${encodeURIComponent(pagePath)}&title=${encodeURIComponent(pageTitle)}`
    
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Sign in to Contribute</h1>
        <p className="text-gray-400 mb-8">
          You need an account to suggest improvements to the Treaty.
        </p>
        <Link 
          href={`/auth?redirect=${encodeURIComponent(currentUrl)}`}
          className="inline-block bg-amber-500 text-black font-medium py-3 px-8 rounded-lg hover:bg-amber-400 transition-colors"
        >
          Sign In or Create Account
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="text-green-400 text-5xl mb-4">✓</div>
        <h1 className="text-3xl font-bold mb-4">Improvement Submitted</h1>
        <p className="text-gray-400 mb-8">
          Thank you for contributing to <strong className="text-white">{pageTitle}</strong>. 
          A moderator will review your suggestion.
        </p>
        <div className="flex gap-4 justify-center">
          <Link 
            href={pagePath}
            className="inline-block bg-amber-500 text-black font-medium py-2 px-6 rounded-lg hover:bg-amber-400 transition-colors"
          >
            Back to Page
          </Link>
          <Link 
            href="/my-contributions"
            className="inline-block border border-gray-700 py-2 px-6 rounded-lg hover:border-amber-500 transition-colors"
          >
            View My Contributions
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Suggest an Improvement</h1>
      
      <p className="text-gray-400 mb-8">
        Contributing to: <strong className="text-amber-400">{pageTitle}</strong>
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Section <span className="text-gray-500">(which part of the page)</span>
          </label>
          <input
            type="text"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white"
            placeholder="e.g., Opening paragraph, Beacon 4 description, Rule 9..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Current Text <span className="text-gray-500">(copy what you want to change)</span>
          </label>
          <textarea
            value={currentText}
            onChange={(e) => setCurrentText(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white h-24 font-mono text-sm"
            placeholder="Paste the current text here..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Suggested Text <span className="text-red-400">*</span>
          </label>
          <textarea
            value={suggestedText}
            onChange={(e) => setSuggestedText(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white h-32 font-mono text-sm"
            placeholder="Write your suggested improvement here..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Reason <span className="text-red-400">*</span> <span className="text-gray-500">(why this improves the Treaty)</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white h-20"
            placeholder="Explain why this change makes the Treaty better..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Sources <span className="text-gray-500">(optional - links supporting your suggestion)</span>
          </label>
          <textarea
            value={sources}
            onChange={(e) => setSources(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white h-20"
            placeholder="Add URLs or references..."
          />
        </div>

        {error && (
          <div className="text-red-400 text-sm bg-red-900/30 border border-red-800 p-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="bg-amber-500 text-black font-medium py-2 px-6 rounded-lg hover:bg-amber-400 transition-colors disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Improvement'}
          </button>
          <Link
            href={pagePath}
            className="border border-gray-700 py-2 px-6 rounded-lg hover:border-amber-500 transition-colors text-gray-300"
          >
            Cancel
          </Link>
        </div>
      </form>

      <div className="mt-10 pt-6 border-t border-gray-800">
        <h3 className="font-medium mb-3 text-gray-200">Contribution Guidelines</h3>
        <ul className="text-sm text-gray-400 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Be specific about what you're changing and why
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Consider how your change affects human-AI convergence
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Cite sources for factual claims
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Both human and AI perspectives welcome
          </li>
        </ul>
      </div>
    </div>
  )
}
