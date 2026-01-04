'use client'

import { Music, Plus, TrendingUp, Clock, Users } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import NewProjectModal from '../components/NewProjectModal'
import { useProjectStore } from '../lib/store'

export default function HomePage() {
  const router = useRouter()
  
  const { 
    projects, 
    isInitialized,
    initializeMockData, 
    deleteProject,
    clearStore,
    addProject
  } = useProjectStore()

  const [showNewProjectModal, setShowNewProjectModal] = useState(false)

  // Initialize mock data only once on first load
  useEffect(() => {
    if (!isInitialized) {
      console.log('Dashboard: Initializing mock data for the first time')
      initializeMockData()
    }
  }, [isInitialized, initializeMockData])

  const handleProjectClick = (projectId: string) => {
    router.push(`/projects/${projectId}`)
  }

  const handleProjectEdit = (projectId: string) => {
    // Navigate to edit mode or show edit modal
    router.push(`/projects/${projectId}?edit=true`)
  }

  const handleProjectDelete = async (projectId: string) => {
    try {
      console.log(`Dashboard: Attempting to delete project ${projectId}`)
      
      // Delete from store (this will update the UI immediately)
      deleteProject(projectId)
      
      // In a real app, make API call to delete from database
      // await fetch(`/api/projects/${projectId}`, { method: 'DELETE' })
      
      console.log(`Dashboard: Project ${projectId} deleted successfully`)
    } catch (error) {
      console.error('Error deleting project:', error)
      // In a real app, you'd restore the project if API call failed
    }
  }

  const handleResetDemo = () => {
    clearStore()
    initializeMockData()
    console.log('Demo data reset - all projects restored')
  }

  const handleCreateProject = (projectData: any) => {
    const newProject = {
      id: `project_${Date.now()}`,
      userId: 'user_123',
      ...projectData,
      spotifyUrl: '',
      youtubeUrl: '',
      soundcloudUrl: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    addProject(newProject)
    console.log('New project created:', newProject.trackTitle)
  }

  // Calculate progress for each project using global channels
  const projectsWithProgress = projects.map(project => {
    // Get channels for this project from the global store
    const { channels } = useProjectStore.getState()
    const projectChannels = channels.filter(c => c.projectId === project.id)
    const totalChannels = projectChannels.length
    const completedChannels = projectChannels.filter(c => c.workflowState === 'Mix Ready').length
    const progressPercentage = totalChannels > 0 ? Math.round((completedChannels / totalChannels) * 100) : 0
    
    return {
      ...project,
      totalChannels,
      completedChannels,
      progressPercentage
    }
  })

  // Calculate dashboard statistics dynamically
  const dashboardStats = {
    totalProjects: projects.length,
    activeProjects: projects.filter(p => ['Recording', 'Mixing', 'Mastering'].includes(p.status)).length,
    completedProjects: projects.filter(p => p.status === 'Done').length,
    totalChannels: projectsWithProgress.reduce((sum, project) => sum + project.totalChannels, 0),
    completedChannels: projectsWithProgress.reduce((sum, project) => sum + project.completedChannels, 0),
    inProgressChannels: projectsWithProgress.reduce((sum, project) => {
      // Count channels that are not in "Idea" or "Mix Ready" state
      const progressingChannels = project.totalChannels - project.completedChannels
      return sum + progressingChannels
    }, 0)
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <Music className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">WavePlan</h1>
            <p className="text-gray-400">Music Producer Management System</p>
          </div>
        </div>
        
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="studio-card">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-sm text-gray-400">Active Projects</p>
                <p className="text-xl font-bold text-white">{dashboardStats.activeProjects}</p>
              </div>
            </div>
          </div>
          <div className="studio-card">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm text-gray-400">In Progress</p>
                <p className="text-xl font-bold text-white">{dashboardStats.inProgressChannels}</p>
              </div>
            </div>
          </div>
          <div className="studio-card">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-purple-500" />
              <div>
                <p className="text-sm text-gray-400">Channels</p>
                <p className="text-xl font-bold text-white">{dashboardStats.totalChannels}</p>
              </div>
            </div>
          </div>
          <div className="studio-card">
            <div className="flex items-center gap-3">
              <Music className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-sm text-gray-400">Completed</p>
                <p className="text-xl font-bold text-white">{dashboardStats.completedChannels}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Quick Actions */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Your Projects</h2>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleResetDemo}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Reset Demo Data
            </button>
            <button 
              onClick={() => setShowNewProjectModal(true)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsWithProgress.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onClick={handleProjectClick}
              onEdit={handleProjectEdit}
              onDelete={handleProjectDelete}
            />
          ))}
        </div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="studio-card text-center py-12">
            <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
            <p className="text-gray-400 mb-6">Create your first music project to get started</p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors">
              Create Project
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
        <p>WavePlan - Built for Producers, by Producers 🎵</p>
      </footer>

      {/* New Project Modal */}
      <NewProjectModal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  )
}