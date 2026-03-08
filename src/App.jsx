import './App.css'

function App() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: 'url(/womensday-tower.png)' }}>
        <div className="hero-overlay">
          <h1>Happy International Women's Day</h1>
          <p className="hero-subtitle">March 8 &mdash; A special tribute</p>
          <div className="hero-divider"></div>
        </div>
      </section>

      <section className="video-section">
        <div className="container">
          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/sb852rvF3R0?autoplay=1&mute=0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Women's Day Tribute"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="message-section">
        <div className="container">
          <div className="message">
            <span className="quote-mark">&ldquo;</span>
            <p>
              To all the women who inspire, transform, and brighten the world around them:
              <br />you are strength, courage, and love. Happy Women's Day!
            </p>
            <span className="quote-mark">&rdquo;</span>
          </div>
        </div>
      </section>

      <footer>
        <p>&hearts; Happy Women's Day 2026 &hearts;</p>
      </footer>
    </>
  )
}

export default App
