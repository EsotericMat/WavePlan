'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Edit3, Save, X, Plus, Trash2, Layers, Check, Clock } from 'lucide-react'
import ChannelRow from '../../../components/ChannelRow'
import ConfirmationModal from '../../../components/ConfirmationModal'
import ChannelTemplateModal from '../../../components/ChannelTemplateModal'
import { useProjectStore } from '../../../lib/store'
import { WorkflowState } from '../../../lib/store'
import { ChannelTemplate } from '../../../lib/channelTemplates'

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string
  
  const {
    projects,
    currentProject,
    channels,
    isLoading,
    isInitialized,
    setCurrentProject,
    setChannels,
    updateProject,
    updateChannelWorkflow,
    addChannel,
    deleteProject,
    deleteChannel,
    initializeMockData
  } = useProjectStore()

  const [isEditingProject, setIsEditingProject] = useState(false)
  const [editedProject, setEditedProject] = useState<any>(null)
  const [showAddChannel, setShowAddChannel] = useState(false)
  const [newChannelName, setNewChannelName] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [channelToDelete, setChannelToDelete] = useState<string | null>(null)
  const [showChannelDeleteModal, setShowChannelDeleteModal] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const [lastSaved, setLastSaved] = useState<Date>(new Date())

  // Initialize data only once on first load  
  useEffect(() => {
    if (!isInitialized) {
      console.log('Project Detail: Initializing mock data for the first time')
      initializeMockData()
    }
  }, [isInitialized, initializeMockData])

  useEffect(() => {
    if (projectId && projects.length > 0) {
      const project = projects.find(p => p.id === projectId)
      if (project) {
        setCurrentProject(project)
        setEditedProject(project)
        
        // Initialize demo channels for projects 1, 2, 3 if they don't already exist
        const existingChannels = channels.filter(c => c.projectId === projectId)
        
        if (['1', '2', '3'].includes(projectId) && existingChannels.length === 0) {
          // Add mock channels for demo projects only if they don't exist
          const mockChannels = [
            {
              id: `${projectId}_1`,
              projectId,
              name: 'Kick Drum',
              instrumentType: 'Kick',
              isCustom: false,
              workflowState: 'Mix Ready' as WorkflowState,
              orderIndex: 1,
              notes: 'Punchy 808-style kick with slight compression',
              createdAt: '2024-02-01T09:15:00Z',
              updatedAt: '2024-02-08T16:45:00Z'
            },
            {
              id: `${projectId}_2`,
              projectId,
              name: 'Snare',
              instrumentType: 'Snare',
              isCustom: false,
              workflowState: 'Edited' as WorkflowState,
              orderIndex: 2,
              notes: 'Natural room sound, needs slight EQ boost at 2kHz',
              createdAt: '2024-02-01T09:16:00Z',
              updatedAt: '2024-02-09T11:20:00Z'
            },
            {
              id: `${projectId}_3`,
              projectId,
              name: 'Electric Guitar - Main Riff',
              instrumentType: 'Electric Guitar',
              isCustom: false,
              workflowState: 'Recorded' as WorkflowState,
              orderIndex: 3,
              notes: 'Marshall stack recording, double-tracked for chorus',
              createdAt: '2024-02-01T09:17:00Z',
              updatedAt: '2024-02-07T13:30:00Z'
            },
            {
              id: `${projectId}_4`,
              projectId,
              name: 'Lead Vocal',
              instrumentType: 'Lead Vocal',
              isCustom: false,
              workflowState: 'Writing' as WorkflowState,
              orderIndex: 4,
              notes: 'Verse 1 & 2 completed, working on bridge melody',
              createdAt: '2024-02-01T09:18:00Z',
              updatedAt: '2024-02-10T10:15:00Z'
            },
            {
              id: `${projectId}_5`,
              projectId,
              name: 'Bass Guitar',
              instrumentType: 'Bass',
              isCustom: false,
              workflowState: 'Idea' as WorkflowState,
              orderIndex: 5,
              notes: 'Considering slap bass technique for verse sections',
              createdAt: '2024-02-01T09:19:00Z',
              updatedAt: '2024-02-05T14:00:00Z'
            }
          ]
          
          // Add channels to global store instead of local state
          mockChannels.forEach(channel => addChannel(channel))
        }
      }
    }
  }, [projectId, projects, channels, setCurrentProject, addChannel])

  const autoSave = async () => {
    setSaveStatus('saving')
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // In a real app, make API call to save project progress
      // await fetch(`/api/projects/${projectId}`, { 
      //   method: 'PUT',
      //   body: JSON.stringify({ channels, ...currentProject })
      // })
      
      setSaveStatus('saved')
      setLastSaved(new Date())
      console.log('Project auto-saved successfully')
    } catch (error) {
      console.error('Auto-save failed:', error)
      setSaveStatus('unsaved')
    }
  }

  const handleStateChange = (channelId: string, newState: WorkflowState) => {
    updateChannelWorkflow(channelId, newState)
    setSaveStatus('unsaved')
    
    // Auto-save after 2 seconds of inactivity
    setTimeout(() => {
      if (saveStatus !== 'saving') {
        autoSave()
      }
    }, 2000)
  }

  const handleSaveProject = () => {
    if (editedProject && currentProject) {
      updateProject(currentProject.id, editedProject)
      setIsEditingProject(false)
      setSaveStatus('unsaved')
      autoSave()
    }
  }

  const handleManualSave = () => {
    autoSave()
  }

  const handleAddChannel = () => {
    if (newChannelName.trim() && currentProject) {
      const newChannel = {
        id: `channel_${Date.now()}`,
        projectId: currentProject.id,
        name: newChannelName.trim(),
        instrumentType: '',
        isCustom: true,
        workflowState: 'Idea' as WorkflowState,
        orderIndex: currentProjectChannels.length + 1,
        notes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      addChannel(newChannel)
      setNewChannelName('')
      setShowAddChannel(false)
      setSaveStatus('unsaved')
      setTimeout(() => autoSave(), 1000)
    }
  }

  const handleDeleteProject = async () => {
    try {
      console.log(`Project Detail: Attempting to delete project ${projectId}`)
      
      // Delete from store
      deleteProject(projectId)
      
      // In a real app, make API call to delete project
      // await fetch(`/api/projects/${projectId}`, { method: 'DELETE' })
      
      setShowDeleteModal(false)
      router.push('/') // Navigate back to dashboard
      
      console.log(`Project Detail: Project ${projectId} deleted successfully`)
    } catch (error) {
      console.error('Error deleting project:', error)
    }
  }

  const handleChannelDelete = (channelId: string) => {
    setChannelToDelete(channelId)
    setShowChannelDeleteModal(true)
  }

  const handleConfirmChannelDelete = () => {
    if (channelToDelete) {
      deleteChannel(channelToDelete)
      console.log(`Channel ${channelToDelete} deleted`)
      setChannelToDelete(null)
      setShowChannelDeleteModal(false)
      setSaveStatus('unsaved')
      setTimeout(() => autoSave(), 1000)
    }
  }

  const handleChannelEdit = (channelId: string) => {
    console.log(`Edit channel ${channelId} - feature coming soon`)
  }

  const handleTemplateSelect = (template: ChannelTemplate) => {
    if (currentProject) {
      const newChannels = template.channels.map((channelTemplate, index) => ({
        id: `channel_${Date.now()}_${index}`,
        projectId: currentProject.id,
        name: channelTemplate.name,
        instrumentType: channelTemplate.instrumentType,
        isCustom: channelTemplate.isCustom,
        workflowState: 'Idea' as WorkflowState,
        orderIndex: currentProjectChannels.length + index + 1,
        notes: channelTemplate.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }))

      newChannels.forEach(channel => addChannel(channel))
      console.log(`Added ${newChannels.length} channels from template: ${template.name}`)
      setSaveStatus('unsaved')
      setTimeout(() => autoSave(), 1000)
    }
  }

  // Filter channels for current project
  const currentProjectChannels = channels.filter(c => c.projectId === projectId)
  const totalChannels = currentProjectChannels.length
  const completedChannels = currentProjectChannels.filter(c => c.workflowState === 'Mix Ready').length
  const progressPercentage = totalChannels > 0 ? Math.round((completedChannels / totalChannels) * 100) : 0

  if (isLoading || !currentProject) {
    return (
      <div className="container mx-auto px-6 py-8 flex items-center justify-center min-h-screen">
        <div className="text-white text-xl">Loading project...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">Project Details</h1>
      </div>

      {/* Project Header */}
      <div className="studio-card mb-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            {isEditingProject ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editedProject.trackTitle}
                  onChange={(e) => setEditedProject({...editedProject, trackTitle: e.target.value})}
                  className="text-2xl font-bold bg-gray-700 text-white px-3 py-2 rounded w-full"
                  placeholder="Track Title"
                />
                <input
                  type="text"
                  value={editedProject.artistName}
                  onChange={(e) => setEditedProject({...editedProject, artistName: e.target.value})}
                  className="text-lg bg-gray-700 text-gray-300 px-3 py-2 rounded w-full"
                  placeholder="Artist Name"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="number"
                    value={editedProject.bpm || ''}
                    onChange={(e) => setEditedProject({...editedProject, bpm: parseInt(e.target.value) || null})}
                    className="bg-gray-700 text-white px-3 py-2 rounded"
                    placeholder="BPM"
                  />
                  <input
                    type="text"
                    value={editedProject.keyScale || ''}
                    onChange={(e) => setEditedProject({...editedProject, keyScale: e.target.value})}
                    className="bg-gray-700 text-white px-3 py-2 rounded"
                    placeholder="Key/Scale"
                  />
                  <select
                    value={editedProject.status}
                    onChange={(e) => setEditedProject({...editedProject, status: e.target.value})}
                    className="bg-gray-700 text-white px-3 py-2 rounded"
                  >
                    <option value="Pre-Production">Pre-Production</option>
                    <option value="Recording">Recording</option>
                    <option value="Mixing">Mixing</option>
                    <option value="Mastering">Mastering</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{currentProject.trackTitle}</h2>
                <p className="text-gray-400 text-lg mb-4">{currentProject.artistName}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                  {currentProject.bpm && <span>{currentProject.bpm} BPM</span>}
                  {currentProject.keyScale && <span>• {currentProject.keyScale}</span>}
                  <span className={`px-3 py-1 rounded text-sm font-medium ${
                    currentProject.status === 'Recording' ? 'bg-red-600 text-white' :
                    currentProject.status === 'Mixing' ? 'bg-yellow-600 text-white' :
                    currentProject.status === 'Mastering' ? 'bg-blue-600 text-white' :
                    currentProject.status === 'Done' ? 'bg-green-600 text-white' :
                    'bg-gray-600 text-gray-200'
                  }`}>
                    {currentProject.status}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {/* Save Status Indicator */}
            <div className="flex items-center gap-2 text-sm">
              {saveStatus === 'saved' && (
                <div className="flex items-center gap-1 text-green-400">
                  <Check className="w-4 h-4" />
                  <span>Saved {lastSaved.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              )}
              {saveStatus === 'saving' && (
                <div className="flex items-center gap-1 text-blue-400">
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </div>
              )}
              {saveStatus === 'unsaved' && (
                <div className="flex items-center gap-1 text-orange-400">
                  <Clock className="w-4 h-4" />
                  <span>Unsaved changes</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Manual Save Button */}
              {!isEditingProject && saveStatus !== 'saved' && (
                <button
                  onClick={handleManualSave}
                  disabled={saveStatus === 'saving'}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  Save Progress
                </button>
              )}

              {isEditingProject ? (
                <>
                  <button
                    onClick={handleSaveProject}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditingProject(false)
                      setEditedProject(currentProject)
                    }}
                    className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditingProject(true)}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="border-t border-gray-700 pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">
              Project Progress ({completedChannels}/{totalChannels} channels complete)
            </span>
            <span className="text-sm font-medium text-white">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-300 ${
                progressPercentage === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-purple-600 to-blue-600'
              }`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Channels Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-white">Channel Tracking</h3>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTemplateModal(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Layers className="w-4 h-4" />
              Add Template
            </button>
            <button
              onClick={() => setShowAddChannel(true)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Channel
            </button>
          </div>
        </div>

        {/* Add Channel Form */}
        {showAddChannel && (
          <div className="studio-card">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newChannelName}
                onChange={(e) => setNewChannelName(e.target.value)}
                placeholder="Channel name (e.g., Synth Lead, Backing Vocals)"
                className="flex-1 bg-gray-700 text-white px-3 py-2 rounded"
                onKeyPress={(e) => e.key === 'Enter' && handleAddChannel()}
              />
              <button
                onClick={handleAddChannel}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddChannel(false)
                  setNewChannelName('')
                }}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Channels List */}
        <div className="space-y-4">
          {currentProjectChannels.map((channel) => (
            <ChannelRow
              key={channel.id}
              id={channel.id}
              name={channel.name}
              instrumentType={channel.instrumentType}
              workflowState={channel.workflowState}
              notes={channel.notes}
              onStateChange={handleStateChange}
              onDelete={handleChannelDelete}
              onEdit={handleChannelEdit}
            />
          ))}
        </div>

        {currentProjectChannels.length === 0 && (
          <div className="studio-card text-center py-12">
            <div className="text-gray-400 mb-4">No channels yet</div>
            <button
              onClick={() => setShowAddChannel(true)}
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Add your first channel to get started
            </button>
          </div>
        )}
      </div>

      {/* Delete Project Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        title="Delete Project"
        message={`Are you sure you want to delete "${currentProject?.trackTitle}"? This action cannot be undone and will permanently remove the project and all its channels.`}
        confirmText="Delete Project"
        cancelText="Cancel"
        onConfirm={handleDeleteProject}
        onCancel={() => setShowDeleteModal(false)}
        variant="danger"
      />

      {/* Delete Channel Confirmation Modal */}
      <ConfirmationModal
        isOpen={showChannelDeleteModal}
        title="Delete Channel"
        message={`Are you sure you want to delete this channel? This action cannot be undone.`}
        confirmText="Delete Channel"
        cancelText="Cancel"
        onConfirm={handleConfirmChannelDelete}
        onCancel={() => {
          setShowChannelDeleteModal(false)
          setChannelToDelete(null)
        }}
        variant="danger"
      />

      {/* Channel Template Modal */}
      <ChannelTemplateModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        onSelectTemplate={handleTemplateSelect}
      />
    </div>
  )
}