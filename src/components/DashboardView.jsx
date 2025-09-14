import React, { useState } from 'react'
import { Plus, Upload, FolderPlus, Play } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { UploadArea } from './UploadArea'
import { ProjectCard } from './ProjectCard'
import { QuickStats } from './QuickStats'
import { SubscriptionPrompt } from './SubscriptionPrompt'

export const DashboardView = ({ onProjectSelect }) => {
  const { projects, drawings, createProject, user } = useUser()
  const [showUpload, setShowUpload] = useState(false)
  const [showNewProject, setShowNewProject] = useState(false)

  const handleCreateProject = (name) => {
    const project = createProject({ name })
    setShowNewProject(false)
    onProjectSelect(project)
  }

  const canCreateMoreProjects = () => {
    if (user.subscriptionTier === 'free') return projects.length < 3
    return true
  }

  const canUploadMore = () => {
    if (user.subscriptionTier === 'free') return drawings.length < 10
    return true
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white">
          Turn your drawings into <span className="text-accent">shareable animations</span>
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Upload your artwork, organize with tags, and create stunning animations for social media
        </p>
      </div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => setShowUpload(true)}
          disabled={!canUploadMore()}
          className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="w-5 h-5" />
          <span>Upload Drawings</span>
        </button>
        <button
          onClick={() => setShowNewProject(true)}
          disabled={!canCreateMoreProjects()}
          className="btn-secondary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FolderPlus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Subscription Limits */}
      {(!canUploadMore() || !canCreateMoreProjects()) && (
        <SubscriptionPrompt 
          message={
            !canUploadMore() 
              ? "You've reached the limit of 10 drawings on the free plan" 
              : "You've reached the limit of 3 projects on the free plan"
          }
        />
      )}

      {/* Recent Projects */}
      {projects.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white">Recent Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map(project => (
              <ProjectCard
                key={project.projectId}
                project={project}
                onClick={() => onProjectSelect(project)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Getting Started */}
      {projects.length === 0 && drawings.length === 0 && (
        <div className="card max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Welcome to CanvasFlow!</h3>
            <p className="text-gray-600">
              Start by uploading your first drawings or create a new animation project
            </p>
          </div>
        </div>
      )}

      {/* Modals */}
      {showUpload && (
        <UploadArea onClose={() => setShowUpload(false)} />
      )}

      {showNewProject && (
        <NewProjectModal
          onClose={() => setShowNewProject(false)}
          onCreate={handleCreateProject}
        />
      )}
    </div>
  )
}

const NewProjectModal = ({ onClose, onCreate }) => {
  const [projectName, setProjectName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (projectName.trim()) {
      onCreate(projectName.trim())
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="card max-w-md w-full space-y-6">
        <h3 className="text-xl font-semibold">Create New Project</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="input-field"
              placeholder="My Animation Project"
              autoFocus
            />
          </div>
          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={!projectName.trim()}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Project
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}