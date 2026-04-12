import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Call the Flask backend
    const flaskResponse = await fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    })

    if (!flaskResponse.ok) {
      throw new Error(`Flask server responded with status: ${flaskResponse.status}`)
    }

    const data = await flaskResponse.json()
    
    return NextResponse.json({ reply: data.reply })
  } catch (error) {
    console.error('Chatbot API error:', error)
    
    // Fallback response if Flask server is not available
    return NextResponse.json({
      reply: "I'm having trouble connecting to my backend right now. Please try again later or contact support if the issue persists."
    })
  }
}

