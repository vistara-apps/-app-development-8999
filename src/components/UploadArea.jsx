import React, { useState, useCallback } from 'react'
import { Upload, X, Tag, Image } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export const UploadArea = ({ onClose }) => {
  const { addDrawing } = useUser()
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    const imageFiles = droppedFiles.filter(file => 
      file.type.startsWith('image/')
    )
    
    processFiles(imageFiles)
  }, [])

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files)
    processFiles(selectedFiles)
  }

  const processFiles = (fileList) => {
    const processedFiles = fileList.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      tags: [],
      fileName: file.name,
    }))
    setFiles(prev => [...prev, ...processedFiles])
  }

  const updateFileTags = (index, tags) => {
    setFiles(prev =>
      prev.map((file, i) =>
        i === index ? { ...file, tags } : file
      )
    )
  }

  const removeFile = (index) => {
    setFiles(prev => {
      const newFiles = prev.filter((_, i) => i !== index)
      URL.revokeObjectURL(prev[index].preview)
      return newFiles
    })
  }

  const handleUpload = async () => {
    setUploading(true)
    
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      files.forEach(file => {
        addDrawing(file)
      })
      
      onClose()
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-card max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Upload Drawings</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive
                ? 'border-primary bg-primary/5'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">
              Drop your drawings here
            </h4>
            <p className="text-gray-600 mb-4">
              or click to select files (PNG, JPG, GIF)
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="btn-primary cursor-pointer inline-block"
            >
              Choose Files
            </label>
          </div>

          {/* File Preview */}
          {files.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Files to Upload</h4>
              <div className="space-y-3">
                {files.map((file, index) => (
                  <FilePreview
                    key={index}
                    file={file}
                    onUpdateTags={(tags) => updateFileTags(index, tags)}
                    onRemove={() => removeFile(index)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {files.length > 0 && (
          <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : `Upload ${files.length} file${files.length > 1 ? 's' : ''}`}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const FilePreview = ({ file, onUpdateTags, onRemove }) => {
  const [tags, setTags] = useState(file.tags.join(', '))

  const handleTagsChange = (value) => {
    setTags(value)
    const tagArray = value.split(',').map(tag => tag.trim()).filter(Boolean)
    onUpdateTags(tagArray)
  }

  return (
    <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
      <img
        src={file.preview}
        alt={file.fileName}
        className="w-16 h-16 object-cover rounded-lg"
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-center space-x-2">
          <Image className="w-4 h-4 text-gray-400" />
          <span className="font-medium text-gray-900">{file.fileName}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Tag className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={tags}
            onChange={(e) => handleTagsChange(e.target.value)}
            placeholder="Enter tags (comma separated)"
            className="flex-1 text-sm border-0 outline-none bg-transparent text-gray-600"
          />
        </div>
      </div>
      <button
        onClick={onRemove}
        className="text-red-400 hover:text-red-600 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  )
}