'use client';

import { useState, useRef, useCallback } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface RecorderProps {
  onTranscript: (transcript: string) => void;
  onError?: (error: string) => void;
}

export default function Recorder({ onTranscript, onError }: RecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
        } 
      });

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm;codecs=opus' });
        
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
        
        await transcribeAudio(blob);
      };

      mediaRecorder.start(100); // Collect data every 100ms
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      onError?.('Failed to start recording. Please check microphone permissions.');
    }
  }, [onError]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const transcribeAudio = async (blob: Blob) => {
    setIsTranscribing(true);
    
    try {
      const formData = new FormData();
      formData.append('audio', blob, 'recording.webm');

      const response = await fetch('/api/stt', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Transcription failed: ${errorText}`);
      }

      const result = await response.json();
      
      if (result.text && result.text.trim()) {
        onTranscript(result.text.trim());
      } else {
        onError?.('No speech detected. Please try again.');
      }
    } catch (error) {
      console.error('Transcription error:', error);
      onError?.('Transcription failed. Please try again.');
    } finally {
      setIsTranscribing(false);
    }
  };

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={toggleRecording}
        disabled={isTranscribing}
        className={`
          relative flex items-center justify-center w-16 h-16 rounded-full 
          transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-offset-2
          ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 focus:ring-red-300 animate-pulse'
              : 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-300'
          }
          ${isTranscribing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        aria-label={isRecording ? 'Stop recording' : 'Start recording'}
      >
        {isTranscribing ? (
          <Loader2 className="w-6 h-6 text-white animate-spin" />
        ) : isRecording ? (
          <MicOff className="w-6 h-6 text-white" />
        ) : (
          <Mic className="w-6 h-6 text-white" />
        )}
        
        {isRecording && (
          <div className="absolute inset-0 rounded-full border-2 border-red-300 animate-ping" />
        )}
      </button>

      <div className="text-center">
        {isTranscribing ? (
          <p className="text-sm text-gray-600">Transcribing...</p>
        ) : isRecording ? (
          <p className="text-sm text-red-600 font-medium">Recording... Click to stop</p>
        ) : (
          <p className="text-sm text-gray-600">Click to start recording</p>
        )}
      </div>
    </div>
  );
} 