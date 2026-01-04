import React, { useState } from 'react'
import { Calendar, Clock, Music, Play, ExternalLink, Trash2, Edit3, Target, TrendingUp } from 'lucide-react'
import { format } from 'date-fns'
import ConfirmationModal from './ConfirmationModal'

export type ProjectStatus = 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'

interface ProjectCardProps {
  id: string
  trackTitle: string
  artistName: string
  bpm?: number
  keyScale?: string
  genreTags: string[]
  status: ProjectStatus
  targetDeadline?: string
  totalChannels: number
  completedChannels: number
  progressPercentage: number
  updatedAt: string
  spotifyUrl?: string
  youtubeUrl?: string
  soundcloudUrl?: string
  onClick: (projectId: string) => void
  onEdit?: (projectId: string) => void
  onDelete?: (projectId: string) => void
}

const getStatusColor = (status: ProjectStatus) => {
  switch (status) {
    case 'Pre-Production':
      return 'bg-gray-600 text-gray-200'
    case 'Recording':
      return 'bg-red-600 text-white'
    case 'Mixing':
      return 'bg-yellow-600 text-white'
    case 'Mastering':
      return 'bg-blue-600 text-white'
    case 'Done':
      return 'bg-green-600 text-white'
    default:
      return 'bg-gray-600 text-gray-200'
  }
}

const getProgressColor = (percentage: number, status: ProjectStatus) => {
  // Only green if project status is actually "Done"
  if (status === 'Done') return 'bg-green-500'
  if (percentage >= 75) return 'bg-blue-500'
  if (percentage >= 50) return 'bg-yellow-500'
  if (percentage >= 25) return 'bg-orange-500'
  return 'bg-red-500'
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  trackTitle,
  artistName,
  bpm,
  keyScale,
  genreTags,
  status,
  targetDeadline,
  totalChannels,
  completedChannels,
  progressPercentage,
  updatedAt,
  spotifyUrl,
  youtubeUrl,
  soundcloudUrl,
  onClick,
  onEdit,
  onDelete
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const handleCardClick = () => {
    console.log('ProjectCard: Card clicked, navigating to project')
    onClick(id)
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    if (onEdit) {
      onEdit(id)
    }
  }

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    console.log('ProjectCard: Delete button clicked, showing modal')
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = () => {
    console.log('ProjectCard: Delete confirmed, calling onDelete')
    setShowDeleteModal(false)
    if (onDelete) {
      onDelete(id)
    }
  }

  const handleDeleteCancel = () => {
    setShowDeleteModal(false)
  }

  const hasExternalLinks = spotifyUrl || youtubeUrl || soundcloudUrl
  const isOverdue = targetDeadline && new Date(targetDeadline) < new Date() && status !== 'Done'

  return (
    <div 
      className="studio-card group cursor-pointer hover:border-purple-500 transition-all duration-200 transform hover:scale-[1.02]"
      onClick={handleCardClick}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
            {trackTitle}
          </h3>
          <p className="text-gray-400 text-sm mb-2">
            {artistName}
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          <button 
            className="p-1.5 hover:bg-gray-700 rounded transition-colors"
            onClick={handleEdit}
            title="Edit Project"
          >
            <Edit3 className="w-4 h-4 text-gray-400 hover:text-blue-400" />
          </button>
          <button 
            className="p-1.5 hover:bg-gray-700 rounded transition-colors"
            onClick={handleDeleteClick}
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-400" />
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap items-center gap-2 mb-3 text-xs text-gray-400">
        {bpm && (
          <div className="flex items-center gap-1">
            <Music className="w-3 h-3" />
            <span>{bpm} BPM</span>
          </div>
        )}
        {keyScale && (
          <span className="px-2 py-1 bg-gray-700 rounded">{keyScale}</span>
        )}
        <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>

      {/* Genre Tags */}
      {genreTags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {genreTags.slice(0, 3).map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-purple-600 bg-opacity-20 text-purple-300 text-xs rounded"
            >
              {tag}
            </span>
          ))}
          {genreTags.length > 3 && (
            <span className="px-2 py-1 bg-gray-700 text-gray-400 text-xs rounded">
              +{genreTags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Progress */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">
            Progress ({completedChannels}/{totalChannels} channels)
          </span>
          <span className="text-sm font-medium text-white">
            {progressPercentage}%
          </span>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(progressPercentage, status)}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Project Statistics */}
      <div className="mb-3 grid grid-cols-3 gap-2 text-xs">
        <div className="bg-gray-700 bg-opacity-50 rounded px-2 py-1.5 text-center border border-gray-600">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Target className="w-3 h-3 text-blue-400" />
            <span className="text-gray-400">Channels</span>
          </div>
          <div className="text-white font-medium">{totalChannels}</div>
        </div>
        <div className="bg-gray-700 bg-opacity-50 rounded px-2 py-1.5 text-center border border-gray-600">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-green-400" />
            <span className="text-gray-400">Complete</span>
          </div>
          <div className="text-white font-medium">{completedChannels}</div>
        </div>
        <div className="bg-gray-700 bg-opacity-50 rounded px-2 py-1.5 text-center border border-gray-600">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-3 h-3 text-orange-400" />
            <span className="text-gray-400">In Progress</span>
          </div>
          <div className="text-white font-medium">{totalChannels - completedChannels}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-3 border-t border-gray-700">
        <div className="flex items-center text-xs text-gray-400">
          <Clock className="w-3 h-3 mr-1" />
          <span>Updated {format(new Date(updatedAt), 'MMM dd')}</span>
        </div>

        <div className="flex items-center gap-1">
          {/* External Links */}
          {hasExternalLinks && (
            <div className="flex items-center gap-1">
              {spotifyUrl && (
                <a
                  href={spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:bg-gray-700 rounded text-green-500"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:bg-gray-700 rounded text-red-500"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Play className="w-3 h-3" />
                </a>
              )}
              {soundcloudUrl && (
                <a
                  href={soundcloudUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 hover:bg-gray-700 rounded text-orange-500"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          {/* Deadline Warning */}
          {targetDeadline && (
            <div className={`flex items-center text-xs ${
              isOverdue ? 'text-red-400' : 'text-gray-400'
            }`}>
              <Calendar className="w-3 h-3 mr-1" />
              <span>{format(new Date(targetDeadline), 'MMM dd')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        title="Delete Project"
        message={`Are you sure you want to delete "${trackTitle}"? This action cannot be undone and will permanently remove the project and all its channels.`}
        confirmText="Delete Project"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        variant="danger"
      />
    </div>
  )
}

export default ProjectCard