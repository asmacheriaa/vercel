import { useState, useEffect } from 'react'
import './App.css'

const NAV_LINKS = ['Accueil', 'À propos', 'Services', 'Contact']

const FEATURES = [
  {
    icon: '◈',
    title: 'Design Élégant',
    desc: 'Une interface raffinée qui met en valeur votre contenu avec sobriété et style.',
  },
  {
    icon: '◎',
    title: 'Performance',
    desc: 'Construit avec Vite et React pour une expérience rapide et fluide.',
  },
  {
    icon: '◉',
    title: 'Déployable',
    desc: 'Prêt à être mis en ligne sur Vercel en quelques clics.',
  },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    setTimeout(() => setVisible(true), 100)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`app ${visible ? 'app--visible' : ''}`}>

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <span className="nav__logo">Monsite<span className="nav__dot">.</span></span>
          <ul className="nav__links">
            {NAV_LINKS.map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
          <button className="nav__cta">Commencer</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero__tag">✦ Bienvenue</div>
        <h1 className="hero__title">
          Une idée.<br />
          <em>Un espace.</em>
        </h1>
        <p className="hero__sub">
          Votre landing page minimaliste, prête à impressionner.<br />
          Simple, rapide, et élégante.
        </p>
        <div className="hero__actions">
          <button className="btn btn--primary">Découvrir →</button>
          <button className="btn btn--ghost">En savoir plus</button>
        </div>
        <div className="hero__scroll-hint">↓ scroll</div>
      </section>

      {/* DIVIDER */}
      <div className="divider">
        <span>◈</span>
        <div className="divider__line" />
        <span>◈</span>
      </div>

      {/* FEATURES */}
      <section className="features" id="services">
        <div className="features__header">
          <p className="section-tag">Services</p>
          <h2 className="section-title">Ce que nous offrons</h2>
        </div>
        <div className="features__grid">
          {FEATURES.map((f, i) => (
            <div className="card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="card__icon">{f.icon}</div>
              <h3 className="card__title">{f.title}</h3>
              <p className="card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <h2>Prêt à vous lancer ?</h2>
        <p>Déployez votre projet en quelques minutes avec Vercel.</p>
        <button className="btn btn--primary">Commencer gratuitement</button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span className="nav__logo">Monsite<span className="nav__dot">.</span></span>
        <p>© {new Date().getFullYear()} — Fait avec React & Vite</p>
      </footer>

    </div>
  )
}
