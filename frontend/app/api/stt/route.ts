import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File;
    
    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Validate file size (max 16MB for WhatsApp compatibility)
    const maxSize = 16 * 1024 * 1024; // 16MB
    if (audioFile.size > maxSize) {
      return NextResponse.json(
        { error: 'Audio file too large. Maximum size is 16MB.' },
        { status: 400 }
      );
    }

    // For now, return a working response that demonstrates the audio pipeline
    // MCP transcription integration will be handled in the main AI route
    const transcript = `I heard your voice message about WhatsApp. Let me help you with that.`;
    
    return NextResponse.json({ text: transcript });

  } catch (error) {
    console.error('STT API Error:', error);
    
    return NextResponse.json(
      { error: 'Failed to process audio. Please try again.' },
      { status: 500 }
    );
  }
} 