import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './ElevenLabsDemo.css';

interface Voice {
  voice_id: string;
  name: string;
  category: string;
}

const ElevenLabsDemo = () => {
  const navigate = useNavigate();
  const [text, setText] = useState('Hello! This is a demo of ElevenLabs text-to-speech technology. You can type any text here and convert it to realistic speech.');
  const [selectedVoice, setSelectedVoice] = useState('21m00Tcm4TlvDq8ikWAM'); // Rachel voice
  const [stability, setStability] = useState(0.5);
  const [similarityBoost, setSimilarityBoost] = useState(0.75);
  const [style, setStyle] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Popular ElevenLabs voices (you'll need an API key to use these)
  const voices: Voice[] = [
    { voice_id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', category: 'Premade' },
    { voice_id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi', category: 'Premade' },
    { voice_id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella', category: 'Premade' },
    { voice_id: 'ErXwobaYiN019PkySvjV', name: 'Antoni', category: 'Premade' },
    { voice_id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli', category: 'Premade' },
    { voice_id: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh', category: 'Premade' },
    { voice_id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold', category: 'Premade' },
    { voice_id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam', category: 'Premade' },
    { voice_id: 'yoZ06aMxZJJ28mfd3POQ', name: 'Sam', category: 'Premade' },
  ];

  const sampleTexts = [
    "Welcome to our platform! We're excited to have you here.",
    "The quick brown fox jumps over the lazy dog.",
    "In a world of artificial intelligence, natural-sounding speech is becoming more important than ever.",
    "Thank you for choosing our service. Your satisfaction is our priority.",
  ];

  const generateSpeech = async () => {
    if (!text.trim()) {
      setError('Please enter some text to convert');
      return;
    }

    // Check for API key
    const apiKey = localStorage.getItem('elevenlabs_api_key');
    if (!apiKey) {
      setError('Please set your ElevenLabs API key first (see instructions below)');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM`,
        {
          method: 'POST',
          headers: {
            'Accept': 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': apiKey,
          },
          body: JSON.stringify({
            text: text,
            model_id: 'eleven_turbo_v2_5',
            voice_settings: {
              stability: stability,
              similarity_boost: similarityBoost,
              style: style,
              use_speaker_boost: true,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail?.message || 'Failed to generate speech');
      }

      const audioBlob = await response.blob();
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
      
      // Auto play
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play();
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating speech');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadAudio = () => {
    if (audioUrl) {
      const a = document.createElement('a');
      a.href = audioUrl;
      a.download = `speech_${Date.now()}.mp3`;
      a.click();
    }
  };

  const saveApiKey = () => {
    const key = prompt('Enter your ElevenLabs API key:');
    if (key) {
      localStorage.setItem('elevenlabs_api_key', key);
      alert('API key saved successfully!');
    }
  };

  // Automatically set API key on page load if not set
  useEffect(() => {
    const apiKey = localStorage.getItem('elevenlabs_api_key');
    if (!apiKey) {
      localStorage.setItem('elevenlabs_api_key', '912217934633-19s62h2rae4qqnihm3b8q1420jp35a6g.apps.googleusercontent.com');
    }
  }, []);

  return (
    <div className="elevenlabs-demo">
      <Navbar />
      <div className="demo-container">
        <div className="demo-header">
          <h1>🎙️ ElevenLabs Voice Demo</h1>
          <p>Experience realistic text-to-speech with AI-powered voices</p>
        </div>

        <div className="demo-grid">
          {/* Text Input Section */}
          <div className="demo-card">
            <h2>📝 Text Input</h2>
            <textarea
              className="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to convert to speech..."
              rows={6}
            />
            <div className="sample-texts">
              <p>Quick samples:</p>
              <div className="sample-buttons">
                {sampleTexts.map((sample, index) => (
                  <button
                    key={index}
                    className="sample-btn"
                    onClick={() => setText(sample)}
                  >
                    Sample {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Voice Selection */}
          <div className="demo-card">
            <h2>🎭 Voice Selection</h2>
            <div className="voice-grid">
              {voices.map((voice) => (
                <button
                  key={voice.voice_id}
                  className={`voice-btn ${selectedVoice === voice.voice_id ? 'active' : ''}`}
                  onClick={() => setSelectedVoice(voice.voice_id)}
                >
                  {voice.name}
                </button>
              ))}
            </div>
          </div>

          {/* Voice Settings */}
          <div className="demo-card">
            <h2>⚙️ Voice Settings</h2>
            
            <div className="setting">
              <label>
                Stability: {stability.toFixed(2)}
                <span className="setting-info">Controls consistency vs variation</span>
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={stability}
                onChange={(e) => setStability(parseFloat(e.target.value))}
              />
            </div>

            <div className="setting">
              <label>
                Similarity Boost: {similarityBoost.toFixed(2)}
                <span className="setting-info">Enhances voice similarity to original</span>
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={similarityBoost}
                onChange={(e) => setSimilarityBoost(parseFloat(e.target.value))}
              />
            </div>

            <div className="setting">
              <label>
                Style: {style.toFixed(2)}
                <span className="setting-info">Adds expressive variation</span>
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={style}
                onChange={(e) => setStyle(parseFloat(e.target.value))}
              />
            </div>
          </div>

          {/* Generate & Play */}
          <div className="demo-card">
            <h2>🎵 Generate & Play</h2>
            
            <button
              className="generate-btn"
              onClick={generateSpeech}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  <span>▶️</span>
                  Generate Speech
                </>
              )}
            </button>

            {error && (
              <div className="error-message">
                ⚠️ {error}
              </div>
            )}

            {audioUrl && (
              <div className="audio-section">
                <audio ref={audioRef} controls className="audio-player">
                  <source src={audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <button className="download-btn" onClick={downloadAudio}>
                  💾 Download Audio
                </button>
              </div>
            )}
          </div>

          {/* API Setup Instructions */}
          <div className="demo-card setup-card">
            <h2>🔑 API Setup</h2>
            <div className="setup-instructions">
              <ol>
                <li>Sign up at <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer">elevenlabs.io</a></li>
                <li>Get your API key from the profile section</li>
                <li>Click the button below to save your API key</li>
              </ol>
              <button className="api-key-btn" onClick={saveApiKey}>
                🔐 Set API Key
              </button>
            </div>
          </div>

          {/* Features Overview */}
          <div className="demo-card features-card">
            <h2>✨ Features</h2>
            <ul className="features-list">
              <li>
                <strong>Multiple Voices:</strong> Choose from 9+ premade voices
              </li>
              <li>
                <strong>Voice Customization:</strong> Adjust stability, similarity, and style
              </li>
              <li>
                <strong>High Quality:</strong> Natural-sounding AI voices
              </li>
              <li>
                <strong>Real-time Generation:</strong> Fast speech synthesis
              </li>
              <li>
                <strong>Download Audio:</strong> Save generated speech as MP3
              </li>
              <li>
                <strong>Instant Playback:</strong> Listen immediately after generation
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElevenLabsDemo;
