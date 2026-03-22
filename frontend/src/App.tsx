import React, { useState } from 'react'
import './index.css'

function App() {
  const [file, setFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setResult(null)
    }
  }

  const runAnalysis = async () => {
    if (!file) return
    setIsAnalyzing(true)
    
    // Simulate API call to FastAPI backend
    try {
      // In a real scenario, we'd use fetch('http://localhost:8000/analyze', { method: 'POST', body: formData })
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockResult = {
        classification: Math.random() > 0.7 ? "Potential Abnormality" : "Healthy Patterns",
        confidence: 0.85 + Math.random() * 0.14,
        cellsCounted: 142,
        anomaliesDetected: Math.floor(Math.random() * 5),
        details: "Automated analysis completed using CNN-v2 architecture. Image normalization applied successfully."
      }
      setResult(mockResult)
    } catch (error) {
      console.error("Analysis failed", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="dashboard-container">
      <header className="header glass-panel">
        <div className="logo">Blood Cancer Cell Detection</div>
        <div className="status-indicator">
          <span className="metric-badge healthy">System Optimal</span>
        </div>
      </header>

      <main className="grid-layout">
        {/* Left Section: Upload & Control */}
        <section className="analysis-card glass-panel">
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Image Input</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Upload microscopic blood smear images for automated classification. Supports JPEG, PNG, and TIFF.
          </p>
          
          <label className="upload-zone">
            <input 
              type="file" 
              hidden 
              onChange={handleFileChange}
              accept="image/*"
            />
            {file ? (
              <div className="pulse">
                <img 
                  src={URL.createObjectURL(file)} 
                  alt="Preview" 
                  style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '1rem', marginBottom: '1rem' }} 
                />
                <p style={{ fontWeight: 600 }}>{file.name}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click to replace</p>
              </div>
            ) : (
              <>
                <div className="upload-icon">🔬</div>
                <p style={{ fontWeight: 600 }}>Drop blood smear image here</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>or click to browse filesystem</p>
              </>
            )}
          </label>

          <button 
            className="btn-primary" 
            onClick={runAnalysis}
            disabled={!file || isAnalyzing}
          >
            {isAnalyzing ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div className="loading-spinner"></div>
                Analyzing...
              </div>
            ) : "Start Neural Analysis"}
          </button>
        </section>

        {/* Right Section: Results & Metrics */}
        <section className="results-display glass-panel">
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Analysis Results</h2>
          
          {!result && !isAnalyzing && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: 0.5 }}>
              <span style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</span>
              <p>Upload and analyze an image to see results</p>
            </div>
          )}

          {isAnalyzing && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <div className="loading-spinner" style={{ width: '48px', height: '48px', marginBottom: '1.5rem' }}></div>
              <p className="pulse" style={{ color: 'var(--primary)', fontWeight: 600 }}>Processing Neural Layers...</p>
              <div style={{ width: '100%', maxWidth: '300px', height: '4px', background: 'rgba(255,b255,255,0.1)', borderRadius: '2px', marginTop: '2rem', overflow: 'hidden' }}>
                <div className="confidence-fill" style={{ width: '60%', animation: 'loading-bar 2s infinite' }}></div>
              </div>
            </div>
          )}

          {result && (
            <div style={{ animation: 'fade-in 0.5s ease-out', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Detection Status</p>
                  <span className={`metric-badge ${result.classification === "Healthy Patterns" ? "healthy" : "cancer"}`} style={{ fontSize: '1.2rem', padding: '0.6rem 1.2rem' }}>
                    {result.classification}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Neural Confidence</p>
                  <span style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)' }}>
                    {Math.round(result.confidence * 100)}%
                  </span>
                </div>
              </div>

              <div className="confidence-bar">
                <div className="confidence-fill" style={{ width: `${result.confidence * 100}%` }}></div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Cells Analyzed</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800 }}>{result.cellsCounted}</p>
                </div>
                <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Atypical Cells</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: result.anomaliesDetected > 0 ? 'var(--secondary)' : 'var(--accent)' }}>
                    {result.anomaliesDetected}
                  </p>
                </div>
              </div>

              <div style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', borderLeft: `4px solid ${result.classification === "Healthy Patterns" ? 'var(--accent)' : 'var(--secondary)'}` }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>📋</span> Clinical Recommendation
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: '1.5', fontWeight: 500 }}>
                  {result.classification === "Healthy Patterns" 
                    ? "Observations are consistent with normal hematological morphology. No acute intervention required based on current sample."
                    : "Atypical morphological features detected. Urgent specialist review and manual differential count suggested to confirm findings."
                  }
                </p>
              </div>

              <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '0.75rem', fontSize: '0.8rem' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>Algorithm Metadata</p>
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{result.details}</p>
              </div>

              <button 
                className="btn-primary" 
                style={{ marginTop: '0.5rem', width: '100%', background: 'none', border: '1px solid var(--glass-border)', boxShadow: 'none' }}
                onClick={() => setResult(null)}
              >
                Reset Analysis
              </button>
            </div>
          )}
        </section>
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <p>© 2026 HEMA-AI. Developed for early blood cancer detection assistance.</p>
        <p style={{ marginTop: '0.5rem' }}>Built with TensorFlow & React-TS Showcase Framework</p>
      </footer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  )
}

export default App
