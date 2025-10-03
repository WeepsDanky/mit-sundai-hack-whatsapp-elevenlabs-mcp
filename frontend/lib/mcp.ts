import {
  experimental_createMCPClient,
} from 'ai';
import { Experimental_StdioMCPTransport } from 'ai/mcp-stdio';

// Cache for MCP clients to avoid recreating them
const clientCache = new Map<string, ReturnType<typeof experimental_createMCPClient>>();

export async function getMCPClient(command: string, args: string[], env?: Record<string, string>) {
  const cacheKey = `${command}:${args.join(':')}`;
  
  if (clientCache.has(cacheKey)) {
    return clientCache.get(cacheKey)!;
  }

  try {
    const transport = new Experimental_StdioMCPTransport({ 
      command, 
      args,
      env: env
    });
    
    const client = experimental_createMCPClient({ transport });
    clientCache.set(cacheKey, client);
    
    return client;
  } catch (error) {
    console.error(`Failed to create MCP client for ${command} ${args.join(' ')}:`, error);
    throw new Error(`MCP server connection failed: ${command}`);
  }
}

// Specific client getters for different services
export async function getWhatsAppClient() {
  const command = process.env.UV_EXECUTABLE_PATH || process.env.WHATSAPP_MCP_COMMAND || 'uv';
  const serverPath = process.env.WHATSAPP_MCP_SERVER_PATH;
  const argsString = process.env.WHATSAPP_MCP_ARGS || '--directory,run,main.py';
  
  if (!serverPath) {
    throw new Error('WHATSAPP_MCP_SERVER_PATH environment variable is required');
  }
  
  const args = argsString.split(',').map(arg => arg.trim());
  
  // If using UV_EXECUTABLE_PATH, include the directory argument
  if (process.env.UV_EXECUTABLE_PATH) {
    return getMCPClient(command, ['--directory', serverPath, 'run', 'main.py']);
  }
  
  // Otherwise use the configurable args format
  const finalArgs = args.map(arg => arg === '--directory' ? serverPath : arg);
  return getMCPClient(command, finalArgs);
}

export async function getElevenLabsClient() {
  const command = process.env.ELEVENLABS_MCP_COMMAND || 'uvx';
  const argsString = process.env.ELEVENLABS_MCP_ARGS || 'elevenlabs-mcp';
  const args = argsString.split(',').map(arg => arg.trim());
  
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error('ELEVENLABS_API_KEY environment variable is required');
  }
  
  return getMCPClient(command, args, {
    'ELEVENLABS_API_KEY': apiKey
  });
}

export async function getCoingeckoApiRemoteClient() {
  const command = process.env.COINGECKO_COMMAND || 'npx';
  const argsString = process.env.COINGECKO_REMOTE_ARGS || 'mcp-remote,https://mcp.api.coingecko.com/sse';
  const args = argsString.split(',').map(arg => arg.trim());

  return getMCPClient(command, args);
}

// Helper to get tools from all services
export async function getAllTools() {
  try {
    const [waClient, elClient, cgClient] = await Promise.all([
      getWhatsAppClient(),
      getElevenLabsClient(),
      getCoingeckoApiRemoteClient()
    ]);

    const [waTools, elTools, cgTools] = await Promise.all([
      waClient.tools(),
      elClient.tools(),
      cgClient.tools()
    ]);

    return { ...waTools, ...elTools, ...cgTools };
  } catch (error) {
    console.error('Failed to get MCP tools:', error);
    throw error;
  }
}