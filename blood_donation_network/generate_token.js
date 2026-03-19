import { AccessToken } from 'livekit-server-sdk';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../livekit-backend/.env.local') });

const createToken = async () => {
  const roomName = 'my-voice-room';
  const participantName = 'Visitor';

  const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: `frontend_user_${Math.floor(Math.random() * 1000)}`,
    name: participantName,
  });
  
  at.addGrant({ roomJoin: true, room: roomName });

  return await at.toJwt();
};

createToken().then(token => {
    console.log("\n--- FRONTEND REACT TOKEN ---");
    console.log(token);
    console.log("----------------------------\n");
});
