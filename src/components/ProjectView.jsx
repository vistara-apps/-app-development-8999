import React, { useState } from 'react'
import { ArrowLeft, Play, Download, Settings, Plus } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { SortableList } from './SortableList'
import { AnimationPreview } from './AnimationPreview'
import { ExportSettings } from './ExportSettings'

export const ProjectView = ({ project, onBack }) => {
  const { drawings, updateProject } = useUser()
  const [showExport, setShowExport] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const projectDrawings = drawings.filter(drawing =>
    project.drawingOrder.includes(drawing.drawingId)
  )

  const availableDrawings = drawings.filter(drawing =>
    !project.drawingOrder.includes(drawing.drawingId)
  )

  const handleReorder = (newOrder) => {
    updateProject(project.projectId, {
      drawingOrder: newOrder
    })
  }

  const handleAddDrawing = (drawingId) => {
    const newOrder = [...project.drawingOrder, drawingId]
    updateProject(project.projectId, {
      drawingOrder: newOrder
    })
  }

  const handleRemoveDrawing = (drawingId) => {
    const newOrder = project.drawingOrder.filter(id => id !== drawingId)
    updateProject(project.projectId, {
      drawingOrder: newOrder
    })
  }

  const handleSettingsChange = (settings) => {
    updateProject(project.projectId, {
      animationSettings: { ...project.animationSettings, ...settings }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-white">{project.projectName}</h2>
            <p className="text-white/70">
              {projectDrawings.length} drawings • {project.animationSettings.template} animation
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={projectDrawings.length === 0}
            className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            <span>{isPlaying ? 'Stop' : 'Preview'}</span>
          </button>
          <button
            onClick={() => setShowExport(true)}
            disabled={projectDrawings.length === 0}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Project Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Animation Timeline</h3>
              <AnimationSettings 
                settings={project.animationSettings}
                onChange={handleSettingsChange}
              />
            </div>
            
            {projectDrawings.length > 0 ? (
              <SortableList
                items={projectDrawings}
                onReorder={handleReorder}
                onRemove={handleRemoveDrawing}
                variant="projectItems"
              />
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p>No drawings in this project yet.</p>
                <p className="text-sm">Add drawings from your library below.</p>
              </div>
            )}
          </div>

          {/* Available Drawings */}
          {availableDrawings.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Add from Library</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {availableDrawings.map(drawing => (
                  <div
                    key={drawing.drawingId}
                    className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary"
                    onClick={() => handleAddDrawing(drawing.drawingId)}
                  >
                    <img
                      src={drawing.preview}
                      alt={drawing.fileName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Plus className="w-6 h-6 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <AnimationPreview
            drawings={projectDrawings}
            settings={project.animationSettings}
            isPlaying={isPlaying}
            onPlayStateChange={setIsPlaying}
          />

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Project Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Created</span>
                <span>{new Date(project.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Drawings</span>
                <span>{projectDrawings.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Template</span>
                <span className="capitalize">{project.animationSettings.template}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span>{(projectDrawings.length * (1 / project.animationSettings.speed)).toFixed(1)}s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showExport && (
        <ExportSettings
          project={project}
          drawings={projectDrawings}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  )
}

const AnimationSettings = ({ settings, onChange }) => {
  const [showSettings, setShowSettings] = useState(false)

  const templates = [
    { id: 'slideIn', name: 'Slide In', description: 'Drawings slide in from the side' },
    { id: 'fadeIn', name: 'Fade In', description: 'Smooth fade transition' },
    { id: 'bounce', name: 'Bounce', description: 'Bouncy entrance effect' },
    { id: 'zoom', name: 'Zoom', description: 'Scale up entrance' },
    { id: 'flip', name: 'Flip', description: 'Flip card effect' },
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Settings className="w-5 h-5" />
      </button>

      {showSettings && (
        <div className="absolute right-0 top-8 w-72 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-10">
          <h4 className="font-semibold mb-4">Animation Settings</h4>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Template
              </label>
              <select
                value={settings.template}
                onChange={(e) => onChange({ template: e.target.value })}
                className="w-full input-field"
              >
                {templates.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Speed: {settings.speed}x
              </label>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.1"
                value={settings.speed}
                onChange={(e) => onChange({ speed: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={settings.loop}
                  onChange={(e) => onChange({ loop: e.target.checked })}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm font-medium text-gray-700">Loop animation</span>
              </label>
            </div>
          </div>

          <button
            onClick={() => setShowSettings(false)}
            className="w-full mt-4 btn-primary text-sm"
          >
            Apply Settings
          </button>
        </div>
      )}
    </div>
  )
}