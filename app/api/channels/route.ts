import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Mock response - replace with real Supabase call
    const newChannel = {
      id: `channel_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({ 
      success: true, 
      data: newChannel 
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating channel:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get('projectId')

    if (!projectId) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 })
    }

    // Mock channels data - replace with real Supabase call
    const mockChannels = [
      {
        id: "1",
        projectId: projectId,
        name: "Kick Drum",
        instrumentType: "Kick",
        isCustom: false,
        workflowState: "Mix Ready",
        orderIndex: 1,
        notes: "Punchy 808-style kick"
      }
    ]

    return NextResponse.json({ 
      success: true, 
      data: mockChannels 
    })

  } catch (error) {
    console.error('Error fetching channels:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}