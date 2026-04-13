import { useState } from 'react'
import { Sword, Zap, Shield, Download, Terminal } from 'lucide-react'
import Markdown from 'react-markdown'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [vibe, setVibe] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const forgeCharacter = async () => {
    if (!name || !vibe) return alert("System requires Name and Vibe input.")
    setLoading(true)
    try {
      const response = await fetch('http://127.0.0.1:8000/forge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, vibe })
      })
      const data = await response.json()
      setResult(data.result || data.error)
    } catch (err) {
      setResult("CRITICAL ERROR: Connection to Forge Backend severed.")
    } finally {
      setLoading(false)
    }
  }

  const downloadProfile = () => {
    const element = document.createElement("a");
    const file = new Blob([result], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${name}_Profile.txt`;
    document.body.appendChild(element);
    element.click();
  }

  return (
    <div className="dashboard">
      <nav className="top-nav">
        <div className="logo"><Terminal size={20} /> FORGE_OS v1.0</div>
        <div className="status-light">SYSTEM_READY</div>
      </nav>

      <div className="main-layout">
        <aside className="input-panel">
          <h2><Zap size={20} color="#ff4d4d" /> CHARACTER_INPUT</h2>
          <div className="field">
            <label>SUBJECT_NAME</label>
            <input placeholder="ENTER NAME..." onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field">
            <label>ATMospheric_VIBE</label>
            <textarea placeholder="DESCRIBE VIBE..." onChange={(e) => setVibe(e.target.value)} />
          </div>
          <button onClick={forgeCharacter} disabled={loading}>
            {loading ? 'SYNTHESIZING...' : 'INITIATE_FORGE'}
          </button>
        </aside>

        <main className="output-panel">
          <div className="header-row">
            <h2><Shield size={20} color="#ff4d4d" /> GENERATED_INTEL</h2>
            {result && <button className="btn-icon" onClick={downloadProfile}><Download size={16} /> EXPORT_DATA</button>}
          </div>
          <div className="terminal-screen">
            {!result && !loading && <div className="placeholder">AWAITING_INPUT_FOR_ANALYSIS...</div>}
            {loading && <div className="scanning">SCANNING_DATABASE...</div>}
            {result && <Markdown>{result}</Markdown>}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App