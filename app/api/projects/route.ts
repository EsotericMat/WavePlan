import { NextRequest, NextResponse } from 'next/server'

// Mock data for development - replace with real Supabase calls when database is configured
const mockProjects = [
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
    totalChannels: 5,
    completedChannels: 1,
    progressPercentage: 20,
    createdAt: "2024-02-01T09:00:00Z",
    updatedAt: "2024-02-10T14:30:00Z"
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    // Return mock data for now
    return NextResponse.json({ 
      success: true, 
      data: mockProjects 
    })

  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Mock response - replace with real Supabase call
    const newProject = {
      id: `project_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({ 
      success: true, 
      data: newProject 
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}