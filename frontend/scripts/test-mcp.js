import { experimental_createMCPClient } from 'ai';
import { Experimental_StdioMCPTransport } from 'ai/mcp-stdio';

async function testMCPServers() {
  console.log('🔧 Testing MCP Server Connections...\n');

  // Test WhatsApp MCP Server
  console.log('📱 Testing WhatsApp MCP Server...');
  try {
    const waTransport = new Experimental_StdioMCPTransport({
      command: 'C:/Users/marks/AppData/Local/Microsoft/WinGet/Packages/astral-sh.uv_Microsoft.Winget.Source_8wekyb3d8bbwe/uv',
      args: [
        '--directory',
        'C:/Users/marks/Documents/GitHub/whatsapp-mcp/whatsapp-mcp-server',
        'run',
        'main.py'
      ]
    });

    const waClient = experimental_createMCPClient({ transport: waTransport });
    const waTools = await waClient.tools();
    
    console.log('✅ WhatsApp MCP Connected!');
    console.log('Available WhatsApp tools:', Object.keys(waTools));
    
    await waClient.close();
  } catch (error) {
    console.log('❌ WhatsApp MCP Failed:', error.message);
  }

  console.log('\n🎤 Testing ElevenLabs MCP Server...');
  try {
    const elTransport = new Experimental_StdioMCPTransport({
      command: 'uvx',
      args: ['elevenlabs-mcp'],
      env: {
        'ELEVENLABS_API_KEY': process.env.ELEVENLABS_API_KEY || 'sk_a96c2002eca900c324d41938f25f1c0e51e22656ae1f4b2f'
      }
    });

    const elClient = experimental_createMCPClient({ transport: elTransport });
    const elTools = await elClient.tools();
    
    console.log('✅ ElevenLabs MCP Connected!');
    console.log('Available ElevenLabs tools:', Object.keys(elTools));
    
    await elClient.close();
  } catch (error) {
    console.log('❌ ElevenLabs MCP Failed:', error.message);
  }

  console.log('\n✨ MCP Test Complete!');
}

// Run the test
testMCPServers().catch(console.error); 