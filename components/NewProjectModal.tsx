import React, { useState } from 'react'
import { X, Music } from 'lucide-react'
import { ProjectStatus } from '../lib/store'

interface NewProjectModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (projectData: {
    trackTitle: string
    artistName: string
    bpm?: number
    keyScale?: string
    genreTags: string[]
    status: ProjectStatus
    targetDeadline?: string
  }) => void
}

const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    trackTitle: '',
    artistName: '',
    bpm: '',
    keyScale: '',
    genreTags: '',
    status: 'Pre-Production' as ProjectStatus,
    targetDeadline: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    const newErrors: Record<string, string> = {}
    
    if (!formData.trackTitle.trim()) {
      newErrors.trackTitle = 'Track title is required'
    }
    
    if (!formData.artistName.trim()) {
      newErrors.artistName = 'Artist name is required'
    }

    if (formData.bpm && (isNaN(Number(formData.bpm)) || Number(formData.bpm) <= 0 || Number(formData.bpm) > 300)) {
      newErrors.bpm = 'BPM must be a number between 1 and 300'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // Process genre tags
      const tags = formData.genreTags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)

      onSubmit({
        trackTitle: formData.trackTitle.trim(),
        artistName: formData.artistName.trim(),
        bpm: formData.bpm ? Number(formData.bpm) : undefined,
        keyScale: formData.keyScale.trim() || undefined,
        genreTags: tags,
        status: formData.status,
        targetDeadline: formData.targetDeadline || undefined
      })

      // Reset form
      setFormData({
        trackTitle: '',
        artistName: '',
        bpm: '',
        keyScale: '',
        genreTags: '',
        status: 'Pre-Production' as ProjectStatus,
        targetDeadline: ''
      })
      setErrors({})
      onClose()
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full border border-gray-700 shadow-studio-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Music className="w-6 h-6 text-purple-500" />
            <h3 className="text-xl font-semibold text-white">New Project</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Track Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Track Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.trackTitle}
              onChange={(e) => setFormData({ ...formData, trackTitle: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter track title"
            />
            {errors.trackTitle && <p className="text-red-400 text-xs mt-1">{errors.trackTitle}</p>}
          </div>

          {/* Artist Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Artist Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.artistName}
              onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter artist name"
            />
            {errors.artistName && <p className="text-red-400 text-xs mt-1">{errors.artistName}</p>}
          </div>

          {/* BPM and Key Scale */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">BPM</label>
              <input
                type="number"
                value={formData.bpm}
                onChange={(e) => setFormData({ ...formData, bpm: e.target.value })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="120"
                min="1"
                max="300"
              />
              {errors.bpm && <p className="text-red-400 text-xs mt-1">{errors.bpm}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Key/Scale</label>
              <input
                type="text"
                value={formData.keyScale}
                onChange={(e) => setFormData({ ...formData, keyScale: e.target.value })}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="C Major"
              />
            </div>
          </div>

          {/* Genre Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Genres</label>
            <input
              type="text"
              value={formData.genreTags}
              onChange={(e) => setFormData({ ...formData, genreTags: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Rock, Pop, Electronic (comma separated)"
            />
            <p className="text-gray-400 text-xs mt-1">Separate multiple genres with commas</p>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="Pre-Production">Pre-Production</option>
              <option value="Recording">Recording</option>
              <option value="Mixing">Mixing</option>
              <option value="Mastering">Mastering</option>
              <option value="Done">Done</option>
            </select>
          </div>

          {/* Target Deadline */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Target Deadline</label>
            <input
              type="date"
              value={formData.targetDeadline}
              onChange={(e) => setFormData({ ...formData, targetDeadline: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NewProjectModal