import React, { useState } from 'react'
import { X, Download, Instagram, Video, Image as ImageIcon } from 'lucide-react'

export const ExportSettings = ({ project, drawings, onClose }) => {
  const [format, setFormat] = useState('mp4')
  const [platform, setPlatform] = useState('instagram')
  const [quality, setQuality] = useState('high')
  const [isExporting, setIsExporting] = useState(false)

  const platforms = {
    instagram: { name: 'Instagram', ratio: '1:1', size: '1080x1080' },
    tiktok: { name: 'TikTok', ratio: '9:16', size: '1080x1920' },
    twitter: { name: 'Twitter', ratio: '16:9', size: '1280x720' },
    youtube: { name: 'YouTube', ratio: '16:9', size: '1920x1080' },
    custom: { name: 'Custom', ratio: 'Custom', size: 'Custom' },
  }

  const formats = {
    mp4: { name: 'MP4 Video', icon: Video, description: 'Best for social media' },
    gif: { name: 'GIF Animation', icon: ImageIcon, description: 'Smaller file size' },
  }

  const handleExport = async () => {
    if (drawings.length === 0) return

    setIsExporting(true)
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Create a simple canvas animation export
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const platformData = platforms[platform]
      
      // Set canvas size based on platform
      if (platform === 'instagram') {
        canvas.width = canvas.height = 1080
      } else if (platform === 'tiktok') {
        canvas.width = 1080
        canvas.height = 1920
      } else {
        canvas.width = 1280
        canvas.height = 720
      }

      // For demo purposes, create a simple export
      ctx.fillStyle = '#f0f0f0'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = '#333'
      ctx.font = '48px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('CanvasFlow Animation', canvas.width / 2, canvas.height / 2)
      ctx.fillText(`${drawings.length} frames`, canvas.width / 2, canvas.height / 2 + 60)
      ctx.fillText(`${platformData.size}`, canvas.width / 2, canvas.height / 2 + 120)

      // Download the canvas as image
      const link = document.createElement('a')
      link.download = `${project.projectName}_${platform}.${format === 'mp4' ? 'png' : 'gif'}`
      link.href = canvas.toDataURL()
      link.click()

      onClose()
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-card max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Export Animation</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Format Selection */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Export Format</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(formats).map(([key, formatData]) => (
                <button
                  key={key}
                  onClick={() => setFormat(key)}
                  className={`p-4 border-2 rounded-lg text-left transition-colors ${
                    format === key
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <formatData.icon className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-medium">{formatData.name}</div>
                      <div className="text-sm text-gray-600">{formatData.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Platform Selection */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Platform Optimization</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(platforms).map(([key, platformData]) => (
                <button
                  key={key}
                  onClick={() => setPlatform(key)}
                  className={`p-3 border-2 rounded-lg text-left transition-colors ${
                    platform === key
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-medium">{platformData.name}</div>
                    <div className="text-sm text-gray-600">
                      {platformData.ratio} • {platformData.size}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quality Settings */}
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Quality</h4>
            <div className="space-y-2">
              {[
                { id: 'high', name: 'High Quality', description: 'Best quality, larger file size' },
                { id: 'medium', name: 'Medium Quality', description: 'Balanced quality and size' },
                { id: 'low', name: 'Low Quality', description: 'Smaller file size, compressed' },
              ].map((option) => (
                <label
                  key={option.id}
                  className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    name="quality"
                    value={option.id}
                    checked={quality === option.id}
                    onChange={(e) => setQuality(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <div>
                    <div className="font-medium">{option.name}</div>
                    <div className="text-sm text-gray-600">{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Export Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Export Summary</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Project:</span>
                <span>{project.projectName}</span>
              </div>
              <div className="flex justify-between">
                <span>Frames:</span>
                <span>{drawings.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span>{(drawings.length * (1 / project.animationSettings.speed)).toFixed(1)}s</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <span>{formats[format].name}</span>
              </div>
              <div className="flex justify-between">
                <span>Resolution:</span>
                <span>{platforms[platform].size}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting || drawings.length === 0}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Exporting...' : 'Export Animation'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}