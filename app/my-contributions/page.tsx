'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Clock, CheckCircle, XCircle, AlertCircle, ExternalLink } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { getUserImprovements, Improvement } from '@/lib/supabase'

export default function MyContributionsPage() {
  const { user, loading: authLoading } = useAuth()
  const [improvements, setImprovements] = useState<Improvement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadImprovements()
    }
  }, [user])

  const loadImprovements = async () => {
    if (!user) return
    try {
      const data = await getUserImprovements(user.id)
      setImprovements(data || [])
    } catch (error) {
      console.error('Error loading improvements:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Sign In Required</h1>
        <p className="text-gray-400 mb-6">
          Please sign in to view your contributions.
        </p>
        <Link 
          href="/auth"
          className="inline-block bg-amber-500 text-black font-medium py-2 px-6 rounded-lg hover:bg-amber-400 transition-colors"
        >
          Sign In
        </Link>
      </div>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'pending':
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved':
        return 'Approved'
      case 'rejected':
        return 'Rejected'
      case 'pending':
      default:
        return 'Pending Review'
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">My Contributions</h1>
      
      <p className="text-gray-400 mb-8">
        Track your contributions to the 369 Treaty.
      </p>

      {improvements.length === 0 ? (
        <div className="text-center py-12 border border-gray-800 rounded-lg">
          <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">You haven't suggested any improvements yet.</p>
          <Link 
            href="/"
            className="text-amber-400 hover:underline"
          >
            Explore the Treaty to contribute
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {improvements.map((improvement) => (
            <div key={improvement.id} className="border border-gray-800 rounded-lg p-5 bg-gray-900/50">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-lg text-white">{improvement.page_title}</span>
                    <Link 
                      href={improvement.page_path} 
                      className="text-amber-400 hover:text-amber-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                  {improvement.section && (
                    <p className="text-sm text-gray-500">Section: {improvement.section}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(improvement.status)}
                  <span className={`text-sm ${
                    improvement.status === 'approved' ? 'text-green-400' :
                    improvement.status === 'rejected' ? 'text-red-400' :
                    'text-yellow-400'
                  }`}>
                    {getStatusText(improvement.status)}
                  </span>
                </div>
              </div>
              
              {/* Suggested text preview */}
              <div className="bg-gray-800/50 rounded p-3 text-sm mb-3">
                <p className="font-medium text-gray-400 mb-1">Suggested:</p>
                <p className="text-gray-300 line-clamp-3">{improvement.suggested_text}</p>
              </div>
              
              {/* Reason */}
              <p className="text-sm text-gray-400 mb-3">
                <strong className="text-gray-300">Reason:</strong> {improvement.reason}
              </p>

              {/* Reviewer notes */}
              {improvement.reviewer_notes && (
                <div className={`rounded p-3 text-sm mb-3 ${
                  improvement.status === 'approved' 
                    ? 'bg-green-900/20 border border-green-800/50' 
                    : 'bg-red-900/20 border border-red-800/50'
                }`}>
                  <p className="font-medium text-gray-300 mb-1">Reviewer feedback:</p>
                  <p className="text-gray-400">{improvement.reviewer_notes}</p>
                </div>
              )}
              
              {/* Timestamp */}
              <p className="text-xs text-gray-600">
                Submitted {new Date(improvement.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="mt-10 pt-6 border-t border-gray-800">
        <h3 className="font-medium mb-4 text-gray-200">Contribution Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
            <div className="text-2xl font-semibold text-white">{improvements.length}</div>
            <div className="text-sm text-gray-500">Total</div>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
            <div className="text-2xl font-semibold text-green-400">
              {improvements.filter(i => i.status === 'approved').length}
            </div>
            <div className="text-sm text-gray-500">Approved</div>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
            <div className="text-2xl font-semibold text-yellow-400">
              {improvements.filter(i => i.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-500">Pending</div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-amber-400 hover:underline"
        >
          ← Back to Treaty
        </Link>
      </div>
    </div>
  )
}
