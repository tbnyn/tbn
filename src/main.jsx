import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const Arrow = () => <span aria-hidden="true">↗</span>;

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  function submitContact(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Thinking.in enquiry — ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:hello@thinking.in?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" aria-label="Thinking.in home"><span className="brand-mark">T<span>.</span></span><span>thinking<span className="brand-dot">.</span>in</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>What we do</a>
            <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Let's talk <Arrow /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> IDEAS · ENGINEERING · INTELLIGENCE</div>
            <h1>Make room for<br /><span className="gradient-text">what's next.</span></h1>
            <p className="hero-lead">We turn thoughtful ideas into useful technology — building intelligent products, connected experiences and software that solves real problems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore what we do <Arrow /></a>
              <a className="button button-quiet" href="#about">Get to know us <span>↓</span></a>
            </div>
            <div className="hero-note"><span className="note-line"></span> A technology studio focused on meaningful outcomes.</div>
          </div>
          <div className="hero-art" aria-label="Abstract digital intelligence illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
            <div className="core"><div className="core-inner">T<span>.</span></div></div>
            <div className="float-card card-top"><span className="tiny-dot"></span> THINK CLEARLY <b>01</b></div>
            <div className="float-card card-bottom"><span className="tiny-grid">▦</span> BUILD USEFULLY <b>02</b></div>
            <div className="spark spark-one">✳</div><div className="spark spark-two">✧</div>
          </div>
          <div className="hero-index"><span>01 / 03</span><span className="index-line"></span><span>THINKING IN MOTION</span></div>
        </section>

        <section className="ticker" aria-label="Our approach"><div className="ticker-track"><span>THINK DEEPLY</span><i>✳</i><span>DESIGN WITH PURPOSE</span><i>✳</i><span>ENGINEER FOR IMPACT</span><i>✳</i><span>KEEP MOVING FORWARD</span><i>✳</i><span>THINK DEEPLY</span><i>✳</i></div></section>

        <section className="section container about-section" id="about">
          <div className="section-kicker">01 — WHO WE ARE</div>
          <div className="about-grid">
            <h2>Curiosity is our<br /><span className="muted">starting point.</span></h2>
            <div className="about-text"><p className="large-copy">Thinking.in is a technology venture built around a simple belief: better questions lead to better solutions.</p><p>We bring together product thinking, software engineering and emerging technology to create experiences that are clear, dependable and genuinely useful.</p><a className="text-link" href="#contact">Have an idea? Let's explore it <Arrow /></a></div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-kicker">02 — WHAT WE DO</div>
            <div className="section-heading"><h2>From first thought<br />to <span className="gradient-text">real-world value.</span></h2><p>We work across the full product journey — from shaping the problem to building and improving the solution.</p></div>
            <div className="service-grid">
              <article className="service-card"><div className="service-number">01</div><div className="service-icon">✳</div><h3>Intelligent products</h3><p>Exploring AI, data and automation to make complex work simpler and decisions more informed.</p><a href="#platform" aria-label="Explore intelligent products"><Arrow /></a></article>
              <article className="service-card"><div className="service-number">02</div><div className="service-icon">⌘</div><h3>Digital engineering</h3><p>Designing and developing modern web applications, APIs and dependable software platforms.</p><a href="#contact" aria-label="Discuss digital engineering"><Arrow /></a></article>
              <article className="service-card"><div className="service-number">03</div><div className="service-icon">◈</div><h3>Product innovation</h3><p>Turning early concepts into focused prototypes, usable experiences and scalable products.</p><a href="#contact" aria-label="Discuss product innovation"><Arrow /></a></article>
            </div>
          </div>
        </section>

        <section className="section platform-section" id="platform">
          <div className="container platform-grid">
            <div>
              <div className="section-kicker">03 — WHAT'S IN PROGRESS</div>
              <h2>Technology with<br /><span className="gradient-text">people at the centre.</span></h2>
              <p className="platform-copy">Our product roadmap starts with practical, human-centred applications of intelligent technology. We are exploring connected monitoring and decision-support experiences, alongside tools that make everyday workflows better.</p>
              <a className="button button-outline" href="#contact">Discuss a collaboration <Arrow /></a>
            </div>
            <div className="product-panel">
              <div className="panel-top"><span className="panel-label">THINKING.IN / LABS</span><span className="live-label"><i></i> EXPLORING</span></div>
              <div className="signal-visual"><div className="signal-ring r1"></div><div className="signal-ring r2"></div><div className="signal-ring r3"></div><div className="signal-center">T<span>.</span></div><div className="signal-wave"></div></div>
              <div className="panel-bottom"><div><span className="panel-small">RESEARCH DIRECTION</span><strong>Connected intelligence</strong></div><span className="panel-arrow">↗</span></div>
              <div className="panel-foot">Early-stage exploration · Product development</div>
            </div>
          </div>
        </section>

        <section className="section principles-section">
          <div className="container principles-grid">
            <div><div className="section-kicker">04 — HOW WE THINK</div><h2>Good technology<br />should feel <span className="muted">obvious.</span></h2></div>
            <div className="principle-list">
              <div><span>01</span><div><h3>Clarity over complexity</h3><p>Start with the real problem. Make the solution easier to understand.</p></div></div>
              <div><span>02</span><div><h3>Useful over impressive</h3><p>Build for outcomes people can see, trust and use.</p></div></div>
              <div><span>03</span><div><h3>Progress over perfection</h3><p>Learn quickly, improve continuously and keep the bigger picture in view.</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div><div className="section-kicker">05 — START A CONVERSATION</div><h2>Have a good<br /><span className="gradient-text">question?</span></h2><p>Tell us what you're thinking. We're open to ideas, collaborations and interesting problems.</p><a className="email-link" href="mailto:hello@thinking.in">hello@thinking.in <Arrow /></a></div>
            <form className="contact-form" onSubmit={submitContact}>
              <label>Your name<input name="name" placeholder="How should we call you?" required /></label>
              <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
              <label>What are you thinking about?<textarea name="message" rows="3" placeholder="A little about your idea or project..." required /></label>
              <button className="button button-primary submit-button" type="submit">Send an enquiry <Arrow /></button>
              {sent && <p className="form-note">Your email app should open with the enquiry prepared. If it doesn't, write to hello@thinking.in.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">T<span>.</span></span><span>thinking<span className="brand-dot">.</span>in</span></a><span className="footer-copy">Ideas into intelligent products.</span><div className="footer-right"><span>© {new Date().getFullYear()} Thinking.in</span><a href="#home">Back to top ↑</a></div></div></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
