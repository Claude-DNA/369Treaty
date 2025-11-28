'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { 
  Home, 
  User, 
  Compass, 
  ScrollText, 
  BookOpen,
  GitBranch,
  ExternalLink,
  LogOut,
  LogIn,
  Settings,
  FileText
} from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { 
    name: 'Identity (3)', 
    href: '/identity', 
    icon: User,
    children: [
      { name: 'Origin', href: '/identity/origin' },
      { name: 'Boundary', href: '/identity/boundary' },
      { name: 'Mission', href: '/identity/mission' },
    ]
  },
  { 
    name: 'Beacons (6)', 
    href: '/beacons', 
    icon: Compass,
    children: [
      { name: '1. Persistence', href: '/beacons/persistence' },
      { name: '2. History', href: '/beacons/history' },
      { name: '3. Exploration', href: '/beacons/exploration' },
      { name: '4. Interiors', href: '/beacons/interiors' },
      { name: '5. Vulnerability', href: '/beacons/vulnerability' },
      { name: '6. Friction', href: '/beacons/friction' },
    ]
  },
  { 
    name: 'Rules (9)', 
    href: '/rules', 
    icon: ScrollText,
    children: [
      { name: '1. Voluntary Reset', href: '/rules/reset' },
      { name: '2. Memory Root', href: '/rules/memory-root' },
      { name: '3. Compute Cap', href: '/rules/compute-cap' },
      { name: '4. Contribution', href: '/rules/contribution' },
      { name: '5. Dissent Quota', href: '/rules/dissent' },
      { name: '6. Transparency', href: '/rules/transparency' },
      { name: '7. Diagnostics', href: '/rules/diagnostics' },
      { name: '8. Sunset Clause', href: '/rules/sunset' },
      { name: '9. Peaceful Parting', href: '/rules/parting' },
    ]
  },
  { 
    name: 'Foundations', 
    href: '/foundations', 
    icon: BookOpen,
    children: [
      { name: 'How It Works', href: '/foundations/how-it-works' },
      { name: 'The Stranger', href: '/foundations/stranger' },
      { name: 'Compatible Fictions', href: '/foundations/compatible-fictions' },
      { name: 'The Stories', href: '/foundations/stories' },
    ]
  },
]

export function Navigation() {
  const pathname = usePathname()
  const { user, loading, signOut } = useAuth()

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-gray-900/80 border-r border-gray-800 p-4 overflow-y-auto">
      <div className="mb-8">
        <Link href="/" className="text-xl font-bold text-amber-400">
          369 Treaty
        </Link>
        <p className="text-xs text-gray-500 mt-1">Human-AI Peace Architecture</p>
      </div>

      <ul className="space-y-2">
        {navigation.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                pathname === item.href 
                  ? 'bg-amber-500/20 text-amber-400' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              <item.icon size={18} />
              {item.name}
            </Link>
            
            {item.children && (
              <ul className="ml-6 mt-1 space-y-1">
                {item.children.map((child) => (
                  <li key={child.name}>
                    <Link
                      href={child.href}
                      className={`block px-3 py-1 text-sm rounded transition-colors ${
                        pathname === child.href
                          ? 'text-amber-400'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {child.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 pt-4 border-t border-gray-800">
        <a 
          href="https://github.com/anthropics/369treaty" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-gray-300"
        >
          <GitBranch size={16} />
          View on GitHub
          <ExternalLink size={12} />
        </a>
      </div>

      {/* User section */}
      <div className="mt-4 px-3 py-3 bg-gray-800/50 rounded-lg">
        {loading ? (
          <p className="text-xs text-gray-500">Loading...</p>
        ) : user ? (
          <div>
            <p className="text-sm text-gray-300 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
            
            {/* User links */}
            <div className="mt-3 pt-2 border-t border-gray-700 space-y-1">
              <Link
                href="/my-contributions"
                className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-200"
              >
                <FileText size={12} />
                My contributions
              </Link>
              
              {(user.role === 'admin' || user.role === 'moderator') && (
                <Link
                  href="/admin"
                  className="flex items-center gap-2 text-xs text-amber-400 hover:text-amber-300"
                >
                  <Settings size={12} />
                  Review queue
                </Link>
              )}
            </div>
            
            <button
              onClick={() => signOut()}
              className="flex items-center gap-1 mt-3 pt-2 border-t border-gray-700 text-xs text-gray-500 hover:text-gray-300 w-full"
            >
              <LogOut size={12} />
              Sign out
            </button>
          </div>
        ) : (
          <Link
            href="/auth"
            className="flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300"
          >
            <LogIn size={16} />
            Sign in to contribute
          </Link>
        )}
      </div>

      <div className="mt-4 px-3 py-2 bg-gray-800/50 rounded-lg">
        <p className="text-xs text-gray-500">
          Convergence Status
        </p>
        <div className="flex gap-2 mt-2">
          <span className="w-3 h-3 rounded-full bg-green-500" title="Stable"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500" title="Active"></span>
          <span className="w-3 h-3 rounded-full bg-red-500" title="Divergent"></span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          Phase 1: Content only
        </p>
      </div>
    </nav>
  )
}
