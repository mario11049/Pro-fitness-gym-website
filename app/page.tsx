export default function Home() {
  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .home-container {
          background: #000000;
          min-height: 100vh;
          color: white;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          overflow: hidden;
          position: relative;
        }

        .home-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 60%);
        }

        .home-nav {
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 10;
        }

        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .home-logo {
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .pulse-icon {
          font-size: 1.5rem;
          animation: pulse 2s ease-in-out infinite;
        }

        .hero {
          padding: 3rem 2rem;
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 5;
        }

        .hero-tag {
          display: inline-block;
          padding: 0.5rem 1.25rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50px;
          font-size: 0.75rem;
          letter-spacing: 3px;
          margin-bottom: 2rem;
          animation: fadeInUp 0.6s ease-out;
        }

        .hero-title {
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 900;
          line-height: 0.95;
          letter-spacing: -2px;
          margin-bottom: 2rem;
          text-transform: uppercase;
          animation: fadeInUp 0.8s ease-out;
        }

        .hero-text {
          color: rgba(255,255,255,0.6);
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 3rem;
          max-width: 600px;
          animation: fadeInUp 1s ease-out;
        }

        .hero-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 500px;
          animation: fadeInUp 1.2s ease-out;
        }

        .btn-primary {
          padding: 1.2rem;
          background: white;
          color: black;
          border: none;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          text-decoration: none;
          text-align: center;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(255,255,255,0.2);
        }

        .btn-secondary {
          padding: 1.2rem;
          background: transparent;
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          text-decoration: none;
          text-align: center;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          border-color: white;
          background: rgba(255,255,255,0.05);
        }
      `}</style>

      <div className="home-container">
        <div className="home-bg"></div>

        <nav className="home-nav">
          <div className="logo-wrap">
            <span className="pulse-icon">〰️</span>
            <span className="home-logo">PULSE</span>
          </div>
        </nav>

        <section className="hero">
          <div className="hero-tag">
            STRENGTH · CONDITIONING · COMMUNITY
          </div>

          <h1 className="hero-title">
            Train Beyond<br />Your Limits
          </h1>

          <p className="hero-text">
            Coaching, programming, and a community engineered to push you further
            than you thought possible. No shortcuts. Just results you can measure.
          </p>

          <div className="hero-buttons">
            <a href="/auth" className="btn-primary">
              START TRAINING →
            </a>
            <a href="/dashboard" className="btn-secondary">
              EXPLORE DASHBOARD
            </a>
          </div>
        </section>
      </div>
    </>
  )
}