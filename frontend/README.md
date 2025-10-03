# WhatsApp Voice Assistant Frontend

A Next.js-based voice-enabled AI assistant for managing WhatsApp conversations through speech and text interactions.

## Chat Hisory
https://chatgpt.com/share/68582237-75cc-8012-9974-6ae8831fcd10

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- UV package manager for Python environments
- WhatsApp MCP server setup
- ElevenLabs API key

### Installation

```bash
# Install dependencies
npm install

# Development server
npm run dev
```

Visit `http://localhost:3000` to access the application.

### MCP Servers Setup

The app requires two MCP servers to be running:

```bash
# Terminal 1: ElevenLabs MCP server
uvx elevenlabs-mcp

# Terminal 2: WhatsApp MCP server
git clone https://github.com/lharries/whatsapp-mcp.git
cd whatsapp-mcp/whatsapp-bridge && go run main.go

# Terminal 3: WhatsApp MCP server Python component
cd whatsapp-mcp/whatsapp-mcp-server && uv run main.py
```

### Environment Variables

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_openai_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
WHATSAPP_MCP_SERVER_PATH=/path/to/whatsapp-mcp-server
WHATSAPP_MCP_COMMAND=uv
ELEVENLABS_MCP_COMMAND=uvx
```

## 🎤 Known Issues

- **Voice Recording**: Speech-to-text currently uses a placeholder implementation and needs proper ElevenLabs/OpenAI Whisper integration
- **MCP Dependencies**: Requires external WhatsApp and ElevenLabs MCP servers to be running

## 🛠️ Development

```bash
npm run dev        # Development server with Turbopack
npm run build      # Production build
npm run lint       # Code linting
npm run setup:mcp  # Display MCP setup instructions
npm run test:mcp   # Test MCP server connections
```
