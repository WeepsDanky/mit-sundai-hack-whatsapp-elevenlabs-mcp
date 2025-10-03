'use client';

import { useChat } from 'ai/react';
import { useState } from 'react';
import Recorder from '@/components/Recorder';
import { Send, Bot, User, AlertCircle } from 'lucide-react';

export default function ChatPage() {
  const [error, setError] = useState<string>('');
  const { messages, input, handleInputChange, handleSubmit, append, isLoading } = useChat({
    api: '/api/ai',
    onError: (error) => {
      console.error('Chat error:', error);
      setError('Failed to get response. Please try again.');
    },
  });

  const handleTranscript = (transcript: string) => {
    setError('');
    append({
      role: 'user',
      content: transcript,
    });
  };

  const handleRecorderError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const clearError = () => setError('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            WhatsApp Voice Assistant
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Speak to analyze your WhatsApp messages, send replies, and manage your conversations using AI.
            You can also type your questions below.
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700 flex-1">{error}</p>
            <button
              onClick={clearError}
              className="text-red-500 hover:text-red-700 font-medium"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Instructions */}
        <div className="mb-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Getting Started</h3>
          <div className="text-blue-800 space-y-2">
            <p><strong>Text Input:</strong> Type your questions in the text box below</p>
            <p><strong>Example Queries:</strong></p>
                         <ul className="list-disc list-inside ml-4 space-y-1 text-sm">
               <li>&quot;Show me my unread WhatsApp messages&quot;</li>
               <li>&quot;Summarize my conversations from today&quot;</li>
               <li>&quot;Find messages from John about the meeting&quot;</li>
               <li>&quot;Send a message to Sarah saying I&apos;ll be late&quot;</li>
             </ul>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">Conversation</h2>
          </div>
          
          <div className="h-96 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium mb-2">Ready to help!</p>
                                 <p className="text-sm">
                   Try asking: &quot;What are my unread messages?&quot; or &quot;Summarize my chats from today&quot;
                 </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                      message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div className={`
                      flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                      ${message.role === 'user' 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-200 text-gray-600'
                      }
                    `}>
                      {message.role === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    
                    <div className={`
                      max-w-xs sm:max-w-md lg:max-w-lg px-4 py-2 rounded-lg
                      ${message.role === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-900'
                      }
                    `}>
                      <div className="whitespace-pre-wrap break-words">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>


        {/* Text Input */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Type Your Message</h2>
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask about your WhatsApp messages..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </form>
        </div>

        {/* Voice Recorder */}
        <div className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Voice Input
          </h2>
          <Recorder 
            onTranscript={handleTranscript} 
            onError={handleRecorderError}
        />
        </div>
      </div>
    </div>
  );
}
