'use client'

import Link from 'next/link'
import { Edit, GitBranch, Clock } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

interface PageWrapperProps {
  children: React.ReactNode
  title: string
  description?: string
  githubPath: string
  lastUpdated?: string
  convergenceStatus?: 'stable' | 'active' | 'divergent'
}

export function PageWrapper({ 
  children, 
  title, 
  description,
  githubPath,
  lastUpdated,
  convergenceStatus = 'active'
}: PageWrapperProps) {
  const { user } = useAuth()
  
  const statusColors = {
    stable: 'bg-green-900/30 border-green-500 text-green-400',
    active: 'bg-yellow-900/30 border-yellow-500 text-yellow-400',
    divergent: 'bg-red-900/30 border-red-500 text-red-400',
  }

  const statusLabels = {
    stable: 'Stable - High convergence',
    active: 'Active discussion',
    divergent: 'Divergent - Needs dialogue',
  }

  // Extract page path from githubPath
  const pagePath = '/' + githubPath.replace('content/', '').replace('.mdx', '')

  return (
    <article className="max-w-4xl">
      <header className="mb-8 pb-6 border-b border-gray-800">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            {description && (
              <p className="text-gray-400 mt-2">{description}</p>
            )}
          </div>
          
          <div className={`px-3 py-1 rounded border text-sm ${statusColors[convergenceStatus]}`}>
            {statusLabels[convergenceStatus]}
          </div>
        </div>

        <div className="flex items-center gap-6 mt-4 text-sm text-gray-500">
          {lastUpdated && (
            <span className="flex items-center gap-1">
              <Clock size={14} />
              Updated: {lastUpdated}
            </span>
          )}
          <a 
            href={`https://github.com/anthropics/369treaty/blob/main/${githubPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-gray-300"
          >
            <GitBranch size={14} />
            View history
          </a>
        </div>
      </header>

      <div className="prose">
        {children}
      </div>

      <footer className="mt-12 pt-6 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <Link
            href={`/suggest?path=${encodeURIComponent(pagePath)}&title=${encodeURIComponent(title)}`}
            className="flex items-center gap-2 px-5 py-3 bg-amber-500/20 text-amber-400 rounded-lg hover:bg-amber-500/30 transition-colors font-medium"
          >
            <Edit size={18} />
            Suggest an Improvement
          </Link>

          <div className="text-sm text-gray-500">
            {user ? (
              <span>Signed in as <span className="text-gray-400">{user.name}</span></span>
            ) : (
              <span>
                <Link href={`/auth?redirect=${encodeURIComponent(pagePath)}`} className="text-amber-400 hover:underline">
                  Sign in
                </Link>
                {' '}to contribute
              </span>
            )}
          </div>
        </div>
      </footer>
    </article>
  )
}
