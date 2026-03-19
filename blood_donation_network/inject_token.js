import fs from 'fs';
import { AccessToken } from 'livekit-server-sdk';
import dotenv from 'dotenv';
import path from 'path';

// Fix __dirname for ES modules
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../livekit-backend/.env.local') });

async function injectToken() {
  try {
    const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
      identity: `frontend_user_${Math.floor(Math.random() * 1000)}`,
      name: "Visitor",
    });
    at.addGrant({ roomJoin: true, room: "my-voice-room" });
    
    const token = await at.toJwt();
    console.log("Generated new token...");

    const filePath = path.join(__dirname, 'src', 'components', 'VoiceAssistant.jsx');
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(/const dummyToken = ".*?";/, `const dummyToken = "${token}";`);
    fs.writeFileSync(filePath, content);
    console.log("Token successfully injected into VoiceAssistant.jsx");
  } catch(e) {
    console.error("Error creating token:", e);
  }
}

injectToken();
