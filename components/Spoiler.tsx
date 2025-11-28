'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface SpoilerProps {
  title: string
  children: React.ReactNode
  variant?: 'story' | 'example' | 'note'
}

export default function Spoiler({ title, children, variant = 'example' }: SpoilerProps) {
  const [isOpen, setIsOpen] = useState(false)

  const variantStyles = {
    story: {
      border: 'border-amber-500/30',
      bg: 'bg-amber-900/10',
      hoverBg: 'hover:bg-amber-900/20',
      icon: 'text-amber-400',
      title: 'text-amber-400',
    },
    example: {
      border: 'border-blue-500/30',
      bg: 'bg-blue-900/10',
      hoverBg: 'hover:bg-blue-900/20',
      icon: 'text-blue-400',
      title: 'text-blue-400',
    },
    note: {
      border: 'border-gray-500/30',
      bg: 'bg-gray-900/20',
      hoverBg: 'hover:bg-gray-900/30',
      icon: 'text-gray-400',
      title: 'text-gray-400',
    },
  }

  const styles = variantStyles[variant]

  return (
    <div className={`my-4 rounded-lg border ${styles.border} ${styles.bg} overflow-hidden`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 flex items-center gap-2 text-left ${styles.hoverBg} transition-colors`}
      >
        {isOpen ? (
          <ChevronDown size={18} className={styles.icon} />
        ) : (
          <ChevronRight size={18} className={styles.icon} />
        )}
        <span className={`font-medium ${styles.title}`}>{title}</span>
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-800/50">
          <div className="prose prose-sm prose-invert max-w-none">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}
