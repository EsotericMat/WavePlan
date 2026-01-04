import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
export type WorkflowState = 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready'
export type ProjectStatus = 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done'

export interface Project {
  id: string
  userId: string
  trackTitle: string
  artistName: string
  bpm?: number
  keyScale?: string
  genreTags: string[]
  status: ProjectStatus
  targetDeadline?: string
  spotifyUrl?: string
  youtubeUrl?: string
  soundcloudUrl?: string
  createdAt: string
  updatedAt: string
}

export interface Channel {
  id: string
  projectId: string
  name: string
  instrumentType?: string
  isCustom: boolean
  workflowState: WorkflowState
  orderIndex: number
  notes?: string
  createdAt: string
  updatedAt: string
}

interface ProjectStore {
  // State
  projects: Project[]
  currentProject: Project | null
  channels: Channel[]
  isLoading: boolean
  error: string | null
  isInitialized: boolean

  // Actions
  setProjects: (projects: Project[]) => void
  setCurrentProject: (project: Project | null) => void
  setChannels: (channels: Channel[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  
  // Project actions
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  
  // Channel actions
  addChannel: (channel: Channel) => void
  updateChannel: (id: string, updates: Partial<Channel>) => void
  updateChannelWorkflow: (id: string, workflowState: WorkflowState) => void
  deleteChannel: (id: string) => void
  reorderChannels: (channelIds: string[]) => void
  
  // Utility actions
  initializeMockData: () => void
  clearStore: () => void
  getProjectProgress: (projectId: string) => {
    totalChannels: number
    completedChannels: number
    progressPercentage: number
  }
}

export const useProjectStore = create<ProjectStore>()(
  devtools(
    (set, get) => ({
      // Initial state
      projects: [],
      currentProject: null,
      channels: [],
      isLoading: false,
      error: null,
      isInitialized: false,

      // Basic setters
      setProjects: (projects) => set({ projects }),
      setCurrentProject: (currentProject) => set({ currentProject }),
      setChannels: (channels) => set({ channels }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      // Project actions
      addProject: (project) => set(state => ({
        projects: [...state.projects, project]
      })),

      updateProject: (id, updates) => set(state => ({
        projects: state.projects.map(p => 
          p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
        ),
        currentProject: state.currentProject?.id === id 
          ? { ...state.currentProject, ...updates, updatedAt: new Date().toISOString() }
          : state.currentProject
      })),

      deleteProject: (id) => set(state => {
        console.log(`Deleting project with ID: ${id}`)
        const filteredProjects = state.projects.filter(p => p.id !== id)
        console.log(`Projects before: ${state.projects.length}, after: ${filteredProjects.length}`)
        
        return {
          projects: filteredProjects,
          currentProject: state.currentProject?.id === id ? null : state.currentProject,
          channels: state.currentProject?.id === id ? [] : state.channels
        }
      }),

      // Channel actions
      addChannel: (channel) => set(state => ({
        channels: [...state.channels, channel]
      })),

      updateChannel: (id, updates) => set(state => ({
        channels: state.channels.map(c => 
          c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
        )
      })),

      updateChannelWorkflow: (id, workflowState) => set(state => ({
        channels: state.channels.map(c => 
          c.id === id ? { ...c, workflowState, updatedAt: new Date().toISOString() } : c
        )
      })),

      deleteChannel: (id) => set(state => ({
        channels: state.channels.filter(c => c.id !== id)
      })),

      reorderChannels: (channelIds) => set(state => {
        const channelMap = new Map(state.channels.map(c => [c.id, c]))
        const reorderedChannels = channelIds.map((id, index) => ({
          ...channelMap.get(id)!,
          orderIndex: index,
          updatedAt: new Date().toISOString()
        }))
        
        return { channels: reorderedChannels }
      }),

      // Utility actions
      initializeMockData: () => set({
        projects: [
          {
            id: "1",
            userId: "user_123",
            trackTitle: "Electric Nights",
            artistName: "The Voltage Band",
            bpm: 128,
            keyScale: "A Minor",
            genreTags: ["Pop Rock", "Alternative", "Indie"],
            status: "Recording",
            targetDeadline: "2024-03-15",
            spotifyUrl: "",
            youtubeUrl: "",
            soundcloudUrl: "",
            createdAt: "2024-02-01T09:00:00Z",
            updatedAt: "2024-02-10T14:30:00Z"
          },
          {
            id: "2",
            userId: "user_123",
            trackTitle: "Midnight Drive",
            artistName: "Neon Synthetics",
            bpm: 110,
            keyScale: "E Major",
            genreTags: ["Synthwave", "Electronic"],
            status: "Mixing",
            targetDeadline: "2024-02-28",
            spotifyUrl: "https://spotify.com",
            youtubeUrl: "",
            soundcloudUrl: "",
            createdAt: "2024-01-15T14:20:00Z",
            updatedAt: "2024-02-09T16:20:00Z"
          },
          {
            id: "3",
            userId: "user_123",
            trackTitle: "Breaking Point",
            artistName: "Steel Horizon",
            bpm: 140,
            keyScale: "D Minor",
            genreTags: ["Metal", "Rock"],
            status: "Done",
            targetDeadline: "2024-01-30",
            spotifyUrl: "https://spotify.com",
            youtubeUrl: "https://youtube.com",
            soundcloudUrl: "https://soundcloud.com",
            createdAt: "2024-01-01T10:00:00Z",
            updatedAt: "2024-02-01T12:00:00Z"
          }
        ],
        isInitialized: true
      }),

      clearStore: () => set({
        projects: [],
        currentProject: null,
        channels: [],
        isLoading: false,
        error: null,
        isInitialized: false
      }),

      getProjectProgress: (projectId) => {
        const state = get()
        const projectChannels = state.channels.filter(c => c.projectId === projectId)
        const totalChannels = projectChannels.length
        const completedChannels = projectChannels.filter(c => c.workflowState === 'Mix Ready').length
        const progressPercentage = totalChannels > 0 ? Math.round((completedChannels / totalChannels) * 100) : 0
        
        return {
          totalChannels,
          completedChannels,
          progressPercentage
        }
      }
    }),
    {
      name: 'waveplan-store'
    }
  )
)

// User store for authentication
interface UserStore {
  user: any | null
  isAuthenticated: boolean
  isLoading: boolean
  
  setUser: (user: any | null) => void
  setAuthenticated: (authenticated: boolean) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

export const useUserStore = create<UserStore>()(
  devtools(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null, isAuthenticated: false })
    }),
    {
      name: 'waveplan-user-store'
    }
  )
)