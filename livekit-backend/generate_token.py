import os
from dotenv import load_dotenv
from livekit import api

load_dotenv(".env.local")

# We use the livekit API module to generate a token for the user "frontend_user"
# to join the voice room "my-voice-room".
token = api.AccessToken() \
    .with_identity("frontend_user") \
    .with_name("Visitor") \
    .with_grants(api.VideoGrants(
        room_join=True,
        room="my-voice-room",
    ))

print("\n--- FRONTEND REACT TOKEN ---")
print(token.to_jwt())
print("----------------------------\n")
