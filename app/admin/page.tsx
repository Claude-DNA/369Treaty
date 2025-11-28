'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, XCircle, Clock, ExternalLink, AlertTriangle } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { getImprovements, updateImprovementStatus, Improvement } from '@/lib/supabase'

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth()
  const [improvements, setImprovements] = useState<Improvement[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [reviewNotes, setReviewNotes] = useState<{[key: string]: string}>({})
  const [processing, setProcessing] = useState<string | null>(null)

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'moderator')) {
      loadImprovements()
    }
  }, [user, filter])

  const loadImprovements = async () => {
    try {
      const data = await getImprovements(filter)
      setImprovements(data || [])
    } catch (error) {
      console.error('Error loading improvements:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAction = async (improvementId: string, action: 'approved' | 'rejected') => {
    if (!user) return
    setProcessing(improvementId)
    
    try {
      await updateImprovementStatus(improvementId, action, user.id, reviewNotes[improvementId])
      await loadImprovements()
    } catch (error) {
      console.error('Error updating improvement:', error)
    } finally {
      setProcessing(null)
    }
  }

  if (authLoading) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!user || (user.role !== 'admin' && user.role !== 'moderator')) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-gray-400 mb-6">
          You need admin or moderator privileges to access this page.
        </p>
        <Link 
          href="/"
          className="inline-block bg-amber-500 text-black font-medium py-2 px-6 rounded-lg hover:bg-amber-400 transition-colors"
        >
          Go Home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Review Improvements</h1>
      
      <p className="text-gray-400 mb-6">
        Logged in as <strong className="text-white">{user.name}</strong> ({user.role})
      </p>
      
      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(['pending', 'approved', 'rejected', 'all'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
              filter === f 
                ? 'bg-amber-500 text-black font-medium' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Loading improvements...</p>
        </div>
      ) : improvements.length === 0 ? (
        <div className="text-center py-12 border border-gray-800 rounded-lg">
          <p className="text-gray-500">No {filter} improvements to review.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {improvements.map((improvement) => (
            <div key={improvement.id} className="border border-gray-800 rounded-lg p-6 bg-gray-900/50">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg text-white">{improvement.page_title}</h3>
                    <Link 
                      href={improvement.page_path} 
                      className="text-amber-400 hover:text-amber-300"
                      target="_blank"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                  <p className="text-sm text-gray-500">
                    By <span className="text-gray-400">{improvement.user_name}</span>
                    <span className="mx-1">·</span>
                    <span className={improvement.contributor_type === 'ai' ? 'text-blue-400' : 'text-green-400'}>
                      {improvement.contributor_type}
                    </span>
                    <span className="mx-1">·</span>
                    {new Date(improvement.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {improvement.status === 'pending' ? (
                    <Clock className="w-5 h-5 text-yellow-500" />
                  ) : improvement.status === 'approved' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm capitalize text-gray-400">{improvement.status}</span>
                </div>
              </div>

              {/* Section */}
              {improvement.section && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-400 mb-1">Section</p>
                  <p className="text-sm text-gray-300">{improvement.section}</p>
                </div>
              )}

              {/* Current text */}
              {improvement.current_text && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-400 mb-1">Current Text</p>
                  <div className="bg-red-900/20 border border-red-800/50 rounded p-3 text-sm text-gray-300 font-mono">
                    {improvement.current_text}
                  </div>
                </div>
              )}

              {/* Suggested text */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-400 mb-1">Suggested Text</p>
                <div className="bg-green-900/20 border border-green-800/50 rounded p-3 text-sm text-gray-300 font-mono">
                  {improvement.suggested_text}
                </div>
              </div>

              {/* Reason */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-400 mb-1">Reason</p>
                <p className="text-sm text-gray-300">{improvement.reason}</p>
              </div>

              {/* Sources */}
              {improvement.sources && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-400 mb-1">Sources</p>
                  <p className="text-sm text-gray-400 whitespace-pre-wrap">{improvement.sources}</p>
                </div>
              )}

              {/* Pending actions */}
              {improvement.status === 'pending' && (
                <div className="pt-4 border-t border-gray-800">
                  <div className="mb-3">
                    <label className="text-sm font-medium text-gray-400 mb-1 block">
                      Review Notes (optional)
                    </label>
                    <textarea
                      value={reviewNotes[improvement.id] || ''}
                      onChange={(e) => setReviewNotes({...reviewNotes, [improvement.id]: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500"
                      placeholder="Add feedback for the contributor..."
                      rows={2}
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAction(improvement.id, 'approved')}
                      disabled={processing === improvement.id}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(improvement.id, 'rejected')}
                      disabled={processing === improvement.id}
                      className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition-colors disabled:opacity-50"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {/* Reviewer notes for reviewed items */}
              {improvement.reviewer_notes && improvement.status !== 'pending' && (
                <div className="pt-4 border-t border-gray-800">
                  <p className="text-sm font-medium text-gray-400 mb-1">Reviewer Notes</p>
                  <p className="text-sm text-gray-300">{improvement.reviewer_notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
