# ElevenLabs Integration Setup

This React app includes a comprehensive demo of ElevenLabs text-to-speech capabilities.

## Features Included

### 1. **Text-to-Speech Conversion**
- Convert any text to natural-sounding speech
- Real-time audio generation

### 2. **Multiple Voice Selection**
- 9+ premade voices (Rachel, Domi, Bella, Antoni, Elli, Josh, Arnold, Adam, Sam)
- Easy voice switching with visual feedback

### 3. **Advanced Voice Settings**
- **Stability** (0-1): Controls consistency vs variation in speech
- **Similarity Boost** (0-1): Enhances voice similarity to the original
- **Style** (0-1): Adds expressive variation to the voice

### 4. **Audio Playback & Download**
- Instant audio playback after generation
- Download generated speech as MP3 files
- Built-in audio player controls

### 5. **Sample Text Presets**
- Quick-load sample texts for testing
- Easy text input and editing

## Setup Instructions

### Step 1: Get Your ElevenLabs API Key

1. Visit [elevenlabs.io](https://elevenlabs.io)
2. Sign up for a free account
3. Navigate to your Profile Settings
4. Copy your API key

### Step 2: Set Up the API Key in the App

1. Navigate to the Voice Demo page (`/voice-demo`)
2. Click the "🔐 Set API Key" button
3. Paste your ElevenLabs API key
4. The key will be stored in your browser's localStorage

### Step 3: Start Using the Demo

1. Enter or select sample text
2. Choose a voice from the available options
3. Adjust voice settings (optional)
4. Click "Generate Speech"
5. Listen to the generated audio
6. Download the audio file if needed

## API Usage

The app uses the ElevenLabs REST API:
- Endpoint: `https://api.elevenlabs.io/v1/text-to-speech/{voice_id}`
- Model: `eleven_monolingual_v1`
- Output format: MP3 (audio/mpeg)

## Free Tier Limits

ElevenLabs free tier includes:
- 10,000 characters per month
- Access to all premade voices
- High-quality audio generation

## Voice Customization Parameters

- **Stability (0-1)**: Lower values make speech more variable/emotional. Higher values make it more consistent/stable.
- **Similarity Boost (0-1)**: Enhances the resemblance to the original voice. Higher values = more similar.
- **Style (0-1)**: Adds expressive elements. 0 = neutral, 1 = highly expressive.
- **Speaker Boost**: Enabled by default to enhance clarity.

## Troubleshooting

### "Please set your ElevenLabs API key first"
- Make sure you've set your API key using the "Set API Key" button
- Check that your API key is valid at elevenlabs.io

### "Failed to generate speech"
- Verify your API key is correct
- Check if you've exceeded your monthly character limit
- Ensure you have a stable internet connection

### No audio playback
- Check your browser's audio settings
- Ensure your device volume is turned up
- Try a different browser if issues persist

## Navigation

Access the Voice Demo from:
- The navigation bar (🎙️ Voice Demo)
- Direct URL: `/voice-demo`

## Security Note

The API key is stored in localStorage for convenience. For production use, consider implementing a backend proxy to secure your API key.

## Additional Resources

- [ElevenLabs Documentation](https://elevenlabs.io/docs)
- [ElevenLabs API Reference](https://elevenlabs.io/docs/api-reference)
- [Voice Library](https://elevenlabs.io/voice-library)
