// WavePlan TypeScript Types and Interfaces

export type WorkflowState = 'Idea' | 'Writing' | 'Recorded' | 'Edited' | 'Mix Ready';

export type ProjectStatus = 'Pre-Production' | 'Recording' | 'Mixing' | 'Mastering' | 'Done';

export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  userId: string;
  trackTitle: string;
  artistName: string;
  bpm?: number;
  keyScale?: string;
  genreTags: string[];
  targetDeadline?: string;
  status: ProjectStatus;
  spotifyUrl?: string;
  youtubeUrl?: string;
  soundcloudUrl?: string;
  createdAt: string;
  updatedAt: string;
  channels?: Channel[];
}

export interface Channel {
  id: string;
  projectId: string;
  name: string;
  instrumentType?: string;
  isCustom: boolean;
  workflowState: WorkflowState;
  orderIndex: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StandardInstrument {
  id: number;
  category: string;
  name: string;
  displayOrder: number;
}

export interface ProjectProgress {
  id: string;
  trackTitle: string;
  artistName: string;
  status: ProjectStatus;
  totalChannels: number;
  completedChannels: number;
  progressPercentage: number;
}

// Component Props Interfaces
export interface ChannelRowProps {
  id: string;
  name: string;
  instrumentType?: string;
  workflowState: WorkflowState;
  notes?: string;
  onStateChange: (channelId: string, newState: WorkflowState) => void;
}

export interface ProjectCardProps {
  project: Project;
  progress: ProjectProgress;
  onClick: (projectId: string) => void;
}

export interface ProjectDetailProps {
  project: Project;
  channels: Channel[];
  onUpdateProject: (project: Partial<Project>) => void;
  onUpdateChannel: (channelId: string, updates: Partial<Channel>) => void;
  onCreateChannel: (channel: Omit<Channel, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onDeleteChannel: (channelId: string) => void;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface CreateProjectPayload {
  trackTitle: string;
  artistName: string;
  bpm?: number;
  keyScale?: string;
  genreTags: string[];
  targetDeadline?: string;
}

export interface CreateChannelPayload {
  projectId: string;
  name: string;
  instrumentType?: string;
  isCustom: boolean;
  orderIndex?: number;
}

// Form Types
export interface ProjectFormData {
  trackTitle: string;
  artistName: string;
  bpm: string;
  keyScale: string;
  genreTags: string[];
  targetDeadline: string;
  status: ProjectStatus;
  spotifyUrl: string;
  youtubeUrl: string;
  soundcloudUrl: string;
}

export interface ChannelFormData {
  name: string;
  instrumentType: string;
  isCustom: boolean;
  notes: string;
}

// Dashboard Types
export interface DashboardData {
  projects: ProjectProgress[];
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalChannels: number;
  completedChannels: number;
  overallProgress: number;
}

// Filter and Sort Options
export interface ProjectFilters {
  status?: ProjectStatus[];
  genres?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
}

export type ProjectSortOption = 'title' | 'artist' | 'created' | 'deadline' | 'progress';
export type SortDirection = 'asc' | 'desc';

export interface ProjectSort {
  field: ProjectSortOption;
  direction: SortDirection;
}