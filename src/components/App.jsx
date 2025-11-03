import React, { useState, useEffect } from 'react'
import Logo from '../assets/Logo.png'
import Xray from '../assets/x-ray-pic.png'
import AiPic from '../assets/ai_pic.png'
import Tooth from '../assets/tooth_cover.png'
import Sunny from '../assets/Sunny.png'
import Moon from '../assets/Moon.png'

function Nav({ dark, onToggle }) {
  return (
    <header className="nav">
      <div className="nav-left">
        <img src={Logo} alt="logo" className="logo" />
      </div>
      <nav className="nav-right">
        <a>Homepage</a>
        <a>Catalog</a>
        <a>About</a>
        <div className="theme" role="button" tabIndex={0} onClick={onToggle} onKeyDown={(e)=>{ if(e.key==='Enter') onToggle() }} aria-label="Toggle theme">
          <img src={dark ? Moon : Sunny} alt={dark ? 'Moon icon' : 'Sun icon'} className="theme-icon" />
        </div>
        <div className="auth">
          <a>Log in</a>
          <button className="btn-primary">Sign Up</button>
        </div>
      </nav>
    </header>
  )
}

function UploadCard({ onFile }) {
  const inputRef = React.useRef(null)

  function openPicker() {
    inputRef.current && inputRef.current.click()
  }

  function handleFiles(files) {
    if (!files || files.length === 0) return
    const f = files[0]
    // only accept images or dcm for now
    onFile && onFile(f)
  }

  function onDrop(e) {
    e.preventDefault()
    e.stopPropagation()
    handleFiles(e.dataTransfer.files)
  }

  function onDragOver(e) {
    e.preventDefault()
  }

  return (
    <div className="upload-card">
      <div className="upload-inner" onDrop={onDrop} onDragOver={onDragOver} onClick={openPicker} role="button" tabIndex={0} onKeyDown={(e)=>{ if(e.key==='Enter') openPicker() }}>
        <div className="upload-icon"> <img src="/src/assets/file_icon.png" alt="file" style={{width:48}}/></div>
        <button type="button" className="upload-btn" onClick={(e)=>{ e.stopPropagation(); openPicker() }}>Upload Image</button>
        <p className="upload-hint">Click here to upload or drop file here</p>
        <input ref={inputRef} type="file" accept="image/*,.dcm" style={{display:'none'}} onChange={(e)=>{ handleFiles(e.target.files) }} />
      </div>
      <p className="supported">Supported: jpg, png, dcm (up to 25MB)</p>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [uploadedSrc, setUploadedSrc] = useState(null)
  const lastUrl = React.useRef(null)

  useEffect(()=>{
    // Add/remove a top-level class so CSS can apply dark theme
    document.documentElement.classList.toggle('dark', dark)
  },[dark])

  useEffect(()=>{
    // revoke previous object URL when uploadedSrc changes
    return ()=>{
      if (lastUrl.current) URL.revokeObjectURL(lastUrl.current)
    }
  },[])

  function handleFile(file){
    if(!file) return
    const url = URL.createObjectURL(file)
    if(lastUrl.current) URL.revokeObjectURL(lastUrl.current)
    lastUrl.current = url
    setUploadedSrc(url)
  }

  return (
    <div>
      <Nav dark={dark} onToggle={()=>setDark(d=>!d)} />

      <main className="hero">
        <section className="hero-left">
          <img src={uploadedSrc || Xray} alt="xray" className="hero-image" />
          <h3 className="kicker">AI Dental Implant Assistant</h3>
          <p className="sub">Fast, Accurate, and Easy to Use</p>
          <p className="terms">By uploading an X-ray image, you agree to our Terms of Service. To learn more about how our system handles your data, please check our Privacy Policy.</p>
        </section>

        <aside className="hero-right">
          <h2>Restore Any Dental Implant</h2>
          <p className="lead">Smart dental assistant for identifying implant brands and sizes.</p>
          <UploadCard onFile={handleFile} />
          <div className="quick-tips">Quick tips: avoid blur/tilt · scan at 300 DPI · use 10 mm marker for accurate scale</div>
        </aside>
      </main>

      <section className="features">
        <h2 className="center">Identify Dental Implants with AI-powered Analysis</h2>
        <div className="feature-grid">
          <div className="feature-media">
            <div className="media-square">
              <img src={AiPic} alt="ai" />
            </div>
          </div>
          <div className="feature-list">
            <h4>Powered by AI</h4>
            <p>Proprietary Deep Learning algorithm</p>

            <h4>Expert-Driven Insights</h4>
            <p>Identify implant brand, size, and technical features with accuracy</p>

            <h4>Seamless Experience</h4>
            <p>Upload a dental X-ray and instantly receive brand and dimension details</p>
          </div>
        </div>
      </section>

      <section className="simplified">
        <h3 className="center">A Simplified Implant Identifier</h3>
        <div className="two-col">
          <div>
            <h4>Comprehensive</h4>
            <p>Covers the 5 main implant brands with detailed reference of fixtures, abutments, and screws.</p>

            <h4>Accurate</h4>
            <p>Identifies implant brand and estimates size directly from radiographs with AI-powered precision.</p>

            <h4>User-Friendly</h4>
            <p>Simply upload a radiograph to view implant details — brand, size, and components — in an easy-to-read report.</p>
          </div>
          <div className="illustration">
            <img src={Tooth} alt="tooth" />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h5>Link</h5>
            <ul>
              <li>About me</li>
              <li>Contact Us</li>
              <li>Terms and Conditions</li>
            </ul>
          </div>
          <div>
            <h5>Tools</h5>
            <ul>
              <li>Dental implant search engin</li>
            </ul>
          </div>
          <div>
            <h5>Contact us</h5>
            <p>Email Support</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
