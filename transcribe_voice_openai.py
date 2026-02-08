#!/usr/bin/env python3
"""
Voice transcription using OpenAI Whisper API
Usage: python transcribe_voice_openai.py <audio_file>
"""

import openai
import sys
import os

# API key must be provided via environment variable
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    print("Error: OPENAI_API_KEY environment variable not set")
    sys.exit(1)

def transcribe_audio(audio_path):
    """Transcribe audio file using OpenAI Whisper API"""
    client = openai.OpenAI(api_key=OPENAI_API_KEY)
    
    with open(audio_path, "rb") as audio_file:
        transcript = client.audio.transcriptions.create(
            model="whisper-1",
            file=audio_file
        )
    
    return transcript.text

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python transcribe_voice_openai.py <audio_file>")
        sys.exit(1)
    
    audio_file = sys.argv[1]
    
    if not os.path.exists(audio_file):
        print(f"Error: File {audio_file} not found")
        sys.exit(1)
    
    try:
        text = transcribe_audio(audio_file)
        print(text)
    except Exception as e:
        print(f"Transcription error: {e}")
        sys.exit(1)
