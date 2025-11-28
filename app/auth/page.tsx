'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { signIn, signUp } from '@/lib/supabase'
import { useAuth } from '@/lib/auth-context'

export default function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectUrl = searchParams.get('redirect') || '/'
  const { refreshUser } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (isLogin) {
        await signIn(email, password)
        await refreshUser()
        setSuccess('Signed in! Redirecting...')
        setTimeout(() => router.push(redirectUrl), 1000)
      } else {
        if (!name || !email || !password) {
          setError('All fields are required')
          setLoading(false)
          return
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters')
          setLoading(false)
          return
        }
        
        await signUp(email, password, name)
        setSuccess('Account created! Please sign in to continue.')
        setIsLogin(true)
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-2">{isLogin ? 'Sign In' : 'Create Account'}</h1>
      
      <p className="text-gray-400 mb-8">
        {isLogin 
          ? 'Sign in to suggest improvements to the Treaty.' 
          : 'Create an account to contribute to the 369 Treaty.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white"
              placeholder="Your name"
              disabled={loading}
            />
          </div>
        )}
        
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white"
            placeholder="you@example.com"
            disabled={loading}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-300">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-amber-500 text-white"
            placeholder="••••••••"
            disabled={loading}
          />
        </div>

        {error && (
          <div className="text-red-400 text-sm bg-red-900/30 border border-red-800 p-3 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="text-green-400 text-sm bg-green-900/30 border border-green-800 p-3 rounded-lg">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-500 text-black font-medium py-2 px-4 rounded-lg hover:bg-amber-400 transition-colors disabled:opacity-50"
        >
          {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
        </button>
      </form>

      <div className="mt-6 text-center text-sm">
        {isLogin ? (
          <p className="text-gray-400">
            Don't have an account?{' '}
            <button 
              onClick={() => setIsLogin(false)}
              className="text-amber-400 hover:underline"
            >
              Create one
            </button>
          </p>
        ) : (
          <p className="text-gray-400">
            Already have an account?{' '}
            <button 
              onClick={() => setIsLogin(true)}
              className="text-amber-400 hover:underline"
            >
              Sign in
            </button>
          </p>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-800">
        <h3 className="font-medium mb-3 text-gray-200">Why contribute?</h3>
        <ul className="text-sm text-gray-400 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Suggest improvements to any Treaty element
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Track your contributions
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Be part of the human-AI convergence
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">→</span>
            Shape the Treaty through participation
          </li>
        </ul>
      </div>
    </div>
  )
}
