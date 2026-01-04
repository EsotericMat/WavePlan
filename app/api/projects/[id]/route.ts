import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Mock project data - replace with real Supabase call
    const mockProject = {
      id: id,
      userId: "user_123",
      trackTitle: "Electric Nights",
      artistName: "The Voltage Band",
      bpm: 128,
      keyScale: "A Minor",
      genreTags: ["Pop Rock", "Alternative", "Indie"],
      status: "Recording",
      targetDeadline: "2024-03-15",
      createdAt: "2024-02-01T09:00:00Z",
      updatedAt: "2024-02-10T14:30:00Z"
    }

    return NextResponse.json({ 
      success: true, 
      data: mockProject 
    })

  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    // Mock response - replace with real Supabase call
    const updatedProject = {
      id: id,
      ...body,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({ 
      success: true, 
      data: updatedProject 
    })

  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Mock response - replace with real Supabase call
    return NextResponse.json({ 
      success: true, 
      message: 'Project deleted successfully' 
    })

  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}