import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

type Lang = 'fr' | 'en'
type Copy = { fr: string; en: string }

const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: 'fr',
  setLang: () => undefined,
})

export function useLanguage() {
  return useContext(LanguageContext)
}

export function T({ children }: { children: Copy }) {
  const { lang } = useLanguage()
  return <>{children[lang]}</>
}

export const copy = (fr: string, en: string): Copy => ({ fr, en })

export function Button({
  to,
  children,
  variant = 'gold',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'gold' | 'outline' | 'dark'
  className?: string
}) {
  return (
    <Link to={to} className={`button button-${variant} ${className}`}>
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </Link>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow: ReactNode
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-title ${align === 'center' ? 'text-center mx-auto' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-copy">{body}</p>}
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const { lang, setLang } = useLanguage()
  const location = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Bloque le défilement de la page quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    ['/', copy('Accueil', 'Home')],
    ['/carte', copy('La Carte', 'Menu')],
    ['/soirees', copy('Soirées', 'Nights')],
    ['/privatisation', copy('Privatisation', 'Private events')],
  ] as const

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo-link notranslate" translate="no" aria-label="Seven Seven Dakar, accueil">
          <img src="/images/logo-seven-seven.png" alt="Seven Seven Dakar" className="logo-img" style={{ height: 56, width: 'auto', display: 'block' }} />
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label[lang]}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="lang-switch notranslate"
            translate="no"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            aria-label="Changer de langue"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <Button to="/reserver" className="desktop-book">
            <T>{copy('Réserver une table', 'Book a table')}</T>
          </Button>
          <button className="menu-trigger" onClick={() => setOpen(true)} aria-label="Ouvrir le menu">
            <Menu />
          </button>
        </div>
      </div>
      {createPortal(
      <div
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: '#0B0A09',
          overflowY: 'auto',
        }}
      >
        <div className="mobile-menu-top">
          <img src="/images/logo-seven-seven.png" alt="Seven Seven Dakar" className="logo-img" style={{ height: 56, width: 'auto', display: 'block' }} />
          <button onClick={() => setOpen(false)} aria-label="Fermer le menu"><X /></button>
        </div>
        <nav>
          {links.map(([to, label], index) => (
            <NavLink key={to} to={to}>
              <span>0{index + 1}</span>{label[lang]}<ChevronRight />
            </NavLink>
          ))}
        </nav>
        <Button to="/reserver"><T>{copy('Réserver une table', 'Book a table')}</T></Button>
        <p>Route de Ngor · Almadies, Dakar</p>
      </div>,
      document.body,
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <img src="/images/logo-seven-seven.png" alt="Seven Seven Dakar" className="logo-img logo-img-footer" style={{ height: 110, width: 'auto', display: 'block', marginBottom: 16 }} />
          <div className="logo notranslate" translate="no">SEVEN <span>SEVEN</span> DAKAR</div>
          <p><T>{copy("Le feu, la table, la nuit. Une expérience d'exception à Dakar.", 'Fire, table, night. An exceptional experience in Dakar.')}</T></p>
        </div>
        <div>
          <p className="footer-label"><T>{copy('Horaires', 'Opening hours')}</T></p>
          <p><Clock3 size={16} /><T>{copy('Lundi — Dimanche', 'Monday — Sunday')}</T><br /><span><T>{copy('Midi dès 12h · Soir dès 19h', 'Lunch from 12pm · Dinner from 7pm')}</T></span></p>
        </div>
        <div>
          <p className="footer-label"><T>{copy('Nous trouver', 'Find us')}</T></p>
          <p><MapPin size={16} />Route de Ngor<br /><span>Almadies, Dakar</span></p>
          <a href="https://maps.google.com/?q=Route+de+Ngor+Almadies+Dakar" target="_blank" rel="noreferrer">
            <T>{copy('Itinéraire', 'Directions')}</T> <ArrowUpRight size={14} />
          </a>
          <p className="footer-note"><T>{copy('Parking gratuit · Accessible en fauteuil roulant', 'Free parking · Wheelchair accessible')}</T></p>
        </div>
        <div>
          <p className="footer-label"><T>{copy('Suivez la flamme', 'Follow the flame')}</T></p>
          <div className="socials">
            <a href="https://instagram.com" aria-label="Instagram"><Camera /></a>
            <a href="https://wa.me/" aria-label="WhatsApp"><MessageCircle /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom container">
        <span className="notranslate" translate="no">© {new Date().getFullYear()} Seven Seven Dakar</span>
        <span><T>{copy('Maquette de démonstration non officielle — design par Studio Make', 'Unofficial demo concept — design by Studio Make')}</T></span>
      </div>
    </footer>
  )
}

export function Layout() {
  const [lang, setLang] = useState<Lang>('fr')
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="site-shell">
        <Navbar />
        <main><Outlet /></main>
        <Footer />
        <Link to="/reserver" className="mobile-floating-book">
          <span><T>{copy('Réserver', 'Book')}</T></span><ArrowUpRight size={17} />
        </Link>
      </div>
    </LanguageContext.Provider>
  )
}
