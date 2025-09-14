import React from 'react'
import { Image, FolderOpen, Sparkles, Clock } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export const QuickStats = () => {
  const { drawings, projects, user } = useUser()

  const stats = [
    {
      icon: Image,
      label: 'Drawings',
      value: drawings.length,
      limit: user.subscriptionTier === 'free' ? 10 : '∞',
    },
    {
      icon: FolderOpen,
      label: 'Projects',
      value: projects.length,
      limit: user.subscriptionTier === 'free' ? 3 : '∞',
    },
    {
      icon: Sparkles,
      label: 'Animations',
      value: projects.filter(p => p.drawingOrder.length > 0).length,
      limit: user.subscriptionTier === 'free' ? 5 : '∞',
    },
    {
      icon: Clock,
      label: 'This Month',
      value: projects.filter(p => {
        const created = new Date(p.createdAt)
        const now = new Date()
        return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
      }).length,
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="card text-center space-y-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <stat.icon className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {stat.value}
              {stat.limit && (
                <span className="text-sm text-gray-400 ml-1">
                  / {stat.limit}
                </span>
              )}
            </div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}