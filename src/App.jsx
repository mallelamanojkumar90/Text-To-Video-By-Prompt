import { useState, useEffect } from 'react'

function App() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_OPENAI_API_KEY || '')
  const [showSettings, setShowSettings] = useState(false)
  const [error, setError] = useState(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    if (!apiKey || apiKey === 'your_api_key_here') {
      setShowSettings(true)
      return
    }

    setIsGenerating(true)
    setGeneratedContent(null)
    setError(null)

    try {
      // Using DALL-E 3 as a "Scene Generator" since Sora API is not fully public yet
      const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "dall-e-3",
          prompt: prompt,
          n: 1,
          size: "1024x1024",
          quality: "standard",
          style: "vivid"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to generate content')
      }

      setGeneratedContent({
        type: 'image',
        url: data.data[0].url
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="container">
      <div className="bg-glow glow-1" />
      <div className="bg-glow glow-2" />

      <header style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', width: '100%', maxWidth: '800px' }}>
        <button 
          onClick={() => setShowSettings(!showSettings)}
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            background: 'transparent',
            border: '1px solid var(--surface-border)',
            color: 'var(--text-secondary)',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            cursor: 'pointer'
          }}
        >
          ⚙️ Settings
        </button>
        <h1>VisionForge</h1>
        <p style={{ fontSize: '1.2rem' }}>Transform your text into cinematic reality.</p>
      </header>

      {showSettings && (
        <div className="card" style={{ marginBottom: '2rem', animation: 'fadeIn 0.3s ease' }}>
          <h3 style={{ marginBottom: '1rem' }}>API Configuration</h3>
          <div className="input-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              OpenAI API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid var(--surface-border)',
                color: 'white'
              }}
            />
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
              Note: Currently using DALL-E 3 for Scene Generation. Video API (Sora) support will be added when publicly available.
            </p>
          </div>
        </div>
      )}

      <main className="card">
        <div className="input-group">
          <label 
            style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontWeight: 600, 
              color: 'var(--text-secondary)' 
            }}
          >
            Describe your imagination
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A futuristic city with flying cars in a cyberpunk style, neon lights, rain..."
            disabled={isGenerating}
          />
        </div>

        {error && (
          <div style={{ 
            padding: '1rem', 
            background: 'rgba(220, 38, 38, 0.1)', 
            border: '1px solid rgba(220, 38, 38, 0.2)', 
            borderRadius: '0.5rem', 
            color: '#f87171',
            marginBottom: '1.5rem'
          }}>
            Error: {error}
          </div>
        )}

        <button 
          className="btn-primary"
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
        >
          {isGenerating ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <div className="loader" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
              Generating Scene...
            </span>
          ) : (
            'Generate Scene'
          )}
        </button>

        <div className="video-container">
          {isGenerating ? (
            <div className="video-placeholder">
              <div className="loader" />
              <p>Dreaming up your scene...</p>
            </div>
          ) : generatedContent ? (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img 
                src={generatedContent.url} 
                alt="Generated Scene" 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain',
                  boxShadow: '0 0 50px rgba(99, 102, 241, 0.2)'
                }}
              />
            </div>
          ) : (
            <div className="video-placeholder">
              <svg 
                width="64" 
                height="64" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                style={{ opacity: 0.5 }}
              >
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                <line x1="7" y1="2" x2="7" y2="22"></line>
                <line x1="17" y1="2" x2="17" y2="22"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <line x1="2" y1="7" x2="7" y2="7"></line>
                <line x1="2" y1="17" x2="7" y2="17"></line>
                <line x1="17" y1="17" x2="22" y2="17"></line>
                <line x1="17" y1="7" x2="22" y2="7"></line>
              </svg>
              <p>Your generated scene will appear here</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App;
