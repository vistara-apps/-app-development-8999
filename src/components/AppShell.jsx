import React from 'react'
import { Palette, Settings, User, Sparkles } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export const AppShell = ({ children, currentView, onViewChange }) => {
  const { user } = useUser()

  const getTierBadge = () => {
    const badges = {
      free: { text: 'Free', color: 'bg-gray-100 text-gray-700' },
      pro: { text: 'Pro', color: 'bg-primary text-white' },
      creator: { text: 'Creator', color: 'bg-accent text-white' },
    }
    return badges[user.subscriptionTier] || badges.free
  }

  const badge = getTierBadge()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Palette className="w-8 h-8 text-white" />
                <h1 className="text-2xl font-bold text-white">CanvasFlow</h1>
              </div>
              <nav className="hidden md:flex items-center space-x-6 ml-8">
                <button
                  onClick={() => onViewChange('dashboard')}
                  className={`text-sm font-medium transition-colors ${
                    currentView === 'dashboard'
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Dashboard
                </button>
                <button className="text-white/70 hover:text-white text-sm font-medium transition-colors">
                  Library
                </button>
                <button className="text-white/70 hover:text-white text-sm font-medium transition-colors">
                  Templates
                </button>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
                {badge.text}
              </div>
              <button className="text-white/70 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="text-white/70 hover:text-white transition-colors">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}