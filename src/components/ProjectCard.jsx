import React from 'react'
import { Play, Calendar, Image } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export const ProjectCard = ({ project, onClick }) => {
  const { drawings } = useUser()
  
  const projectDrawings = drawings.filter(drawing => 
    project.drawingOrder.includes(drawing.drawingId)
  )

  const previewImage = projectDrawings[0]?.preview

  return (
    <div
      onClick={onClick}
      className="card hover:shadow-lg transition-shadow cursor-pointer group"
    >
      <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden relative">
        {previewImage ? (
          <img
            src={previewImage}
            alt={project.projectName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Image className="w-12 h-12 text-gray-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
            <Play className="w-6 h-6 text-gray-900 ml-1" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
          {project.projectName}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Image className="w-4 h-4" />
            <span>{projectDrawings.length} drawings</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
            {project.animationSettings.template}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onClick()
            }}
            className="text-primary hover:text-primary/80 text-sm font-medium"
          >
            Edit Project →
          </button>
        </div>
      </div>
    </div>
  )
}