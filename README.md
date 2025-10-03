# NANDA AI Agent Sunday Hack

A hackathon project that integrates WhatsApp messaging and ElevenLabs AI voice capabilities directly into VS Code through Model Context Protocol (MCP) servers.

## Table of Contents
- [Part One: VS Code / GitHub Copilot / MCP](#part-one-vs-code--github-copilot--mcp)
- [Part Two: WhatsApp MCP Server](#part-two-whatsapp-mcp-server)
- [Part Three: ElevenLabs MCP Server](#part-three-elevenlabs-mcp-server)

## Part One: VS Code / GitHub Copilot / MCP

### Prerequisites
- **Visual Studio Code** with GitHub Copilot extension
- **Go**: Download and install from [https://go.dev/doc/install](https://go.dev/doc/install)
- **uv**: Python package manager - [Installation Guide](https://docs.astral.sh/uv/getting-started/installation/)
- **ElevenLabs API Key**: Sign up for free at [https://elevenlabs.io/app/home](https://elevenlabs.io/app/home)

### Project Setup

1. **Clone the main project repository**:
   ```bash
   git clone https://github.com/charles-cai/mit-nanda-ai-agent-sundai-hack
   cd mit-nanda-ai-agent-sundai-hack
   ```

2. **Clone the WhatsApp MCP dependency**:
   ```bash
   git clone https://github.com/lharries/whatsapp-mcp
   ```

### MCP Configuration

1. **Find your uv path**:
   ```bash
   which uv
   # Example output: /Users/charles/.local/bin/uv
   ```

2. **Get the WhatsApp MCP server path**:
   ```bash
   cd whatsapp-mcp
   pwd
   # Example output: /Users/charles/_Projects/_github/lharries/whatsapp-mcp
   ```

3. **Configure VS Code MCP**:
   - Copy `mcp.json.example` from `.vscode/` folder
   - Rename it to `mcp.json`
   - Update the paths in your `mcp.json`:

   ```json
   {
     "mcpServers": {
       "whatsapp": {
         "command": "/Users/your-username/.local/bin/uv", // Your uv path
         "args": [
           "--directory",
           "/full/path/to/whatsapp-mcp/whatsapp-mcp-server", // Your pwd output + "/whatsapp-mcp-server"
           "run",
           "main.py"
         ]
       }, 
       "ElevenLabs": {
         "command": "uvx",
         "args": ["elevenlabs-mcp"],
         "env": {
           "ELEVENLABS_API_KEY": "sk_your_api_key_here"
         }
       }
     }
   }
   ```

### VS Code Tool Configuration

1. **Disable built-in tools**: Click the Agent Toolbox icon in VS Code
2. **Enable only required tools**: Leave only WhatsApp and ElevenLabs tools enabled
3. **Restart VS Code** to load the MCP configuration

For more details on MCP server configuration, see the [official VS Code documentation](https://code.visualstudio.com/docs/copilot/chat/mcp-servers).

## Part Two: WhatsApp MCP Server

### Setup WhatsApp Bridge

1. **Navigate to WhatsApp bridge directory**:
   ```bash
   cd whatsapp-bridge
   ```

2. **Run the WhatsApp bridge**:
   ```bash
   go run main.go
   ```

3. **Connect your WhatsApp**:
   - A QR code will appear in your terminal
   - Open WhatsApp on your phone
   - Go to Settings > Linked Devices
   - Scan the QR code

### Important Notes
- **Run WhatsApp bridge first** before using MCP tools
- **Don't manually run** `uv whatsapp mcp main.py` - it's handled automatically by the MCP configuration
- The bridge maintains the connection between your WhatsApp account and the MCP server

### Available WhatsApp Functions
Once configured, you can use these capabilities through GitHub Copilot in VS Code:
- Send messages to contacts and groups
- List and search chats
- Retrieve message history
- Download media files
- Send audio messages and files

## Part Three: ElevenLabs MCP Server

### Setup ElevenLabs Integration

1. **Get your API key**:
   - Visit [https://elevenlabs.io/app/home](https://elevenlabs.io/app/home)
   - Sign up for a free account
   - Navigate to your profile settings
   - Copy your API key (starts with `sk_`)

2. **Configure the API key**:
   - Replace `"sk_your_api_key_here"` in your `mcp.json` with your actual API key
   - The ElevenLabs MCP server will be installed automatically via `uvx`

### Available ElevenLabs Functions
Once configured, you can use these AI voice capabilities:
- **Text-to-Speech**: Convert text to natural-sounding speech
- **Voice Cloning**: Create custom voices from audio samples
- **Speech-to-Speech**: Transform audio from one voice to another
- **Text-to-Voice**: Generate voice previews from descriptions
- **Conversational AI Agents**: Create AI agents with custom voices
- **Sound Effects**: Generate sound effects from text descriptions
- **Audio Isolation**: Extract and clean audio from files

### Cost Considerations
⚠️ **Important**: ElevenLabs API calls may incur costs. The free tier includes:
- 10,000 characters per month for text-to-speech
- 3 custom voices
- Basic voice quality

Monitor your usage through the ElevenLabs dashboard to avoid unexpected charges.

## Getting Started

1. **Complete all prerequisites** from Part One
2. **Set up WhatsApp bridge** from Part Two
3. **Configure ElevenLabs API** from Part Three
4. **Restart VS Code** to load MCP servers
5. **Test the integration** by asking GitHub Copilot to send a WhatsApp message or generate speech

## Troubleshooting

- **MCP servers not loading**: Check your paths in `mcp.json` are correct
- **WhatsApp connection issues**: Ensure the bridge is running and QR code is scanned
- **ElevenLabs errors**: Verify your API key is valid and has sufficient credits
- **Permission errors**: Ensure all required tools are enabled in VS Code Agent Toolbox

## Contributing

All team members have been added as collaborators. To contribute:
1. `git pull` to get latest changes
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Links
- [Main Repository](https://github.com/charles-cai/mit-nanda-ai-agent-sundai-hack)
- [WhatsApp MCP Repository](https://github.com/lharries/whatsapp-mcp)
- [VS Code MCP Documentation](https://code.visualstudio.com/docs/copilot/chat/mcp-servers)
- [ElevenLabs API Documentation](https://elevenlabs.io/docs)


## Tech Platforms
```mermaid
graph TD;
    A[Visual Studio Code] -->|Platform| B[WhatsApp MCP Server]
    A -->|Platform| C[ElevenLabs MCP Server]
    B -->|Technology| D[WhatsApp Bridge]
    C -->|API| E[ElevenLabs API]
    F[Go] -->|Technology| D
    G[uv Tool] -->|Technology| B
    G -->|Technology| C
```
