import {
  Beef,
  Check,
  ChefHat,
  ChevronRight,
  Flame,
  GlassWater,
  Martini,
  Music2,
  PartyPopper,
  QrCode,
  Sparkles,
  UtensilsCrossed,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Button, SectionTitle, T, copy, useLanguage } from './components'
import { images, menuCategories } from './data'

const FeatureCard = ({ icon: Icon, title, text }: { icon: typeof Beef; title: ReturnType<typeof copy>; text: ReturnType<typeof copy> }) => (
  <article className="feature-card">
    <div className="icon-box"><Icon /></div>
    <h3><T>{title}</T></h3>
    <p><T>{text}</T></p>
    <span className="card-index">07</span>
  </article>
)

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

// Écrit --p (de -1 à 1) sur l'élément selon sa position à l'écran : sert au défilement décalé
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const half = window.innerHeight / 2
      const p = (half - (rect.top + rect.height / 2)) / (half + rect.height / 2)
      el.style.setProperty('--p', Math.max(-1, Math.min(1, p)).toFixed(3))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    const listen = () => { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll) }
    const unlisten = () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { listen(); update() } else { unlisten() }
    }, { rootMargin: '250px 0px' })
    observer.observe(el)
    return () => { observer.disconnect(); unlisten(); if (frame) cancelAnimationFrame(frame) }
  }, [])
  return ref
}

const experiencePhotos = [
  { src: '/images/experience-1.jpg', ratio: '4 / 5', pos: '50% 45%' },
  { src: '/images/experience-2.jpg', ratio: '3 / 4', pos: '50% 38%' },
  { src: '/images/experience-3.jpg', ratio: '3 / 4', pos: '50% 40%' },
  { src: '/images/experience-4.jpg', ratio: '3 / 4', pos: '50% 62%' },
  { src: '/images/experience-5.jpg', ratio: '4 / 3', pos: '50% 50%' },
  { src: '/images/experience-6.jpg', ratio: '3 / 4', pos: '50% 50%' },
]

// Galerie : les colonnes montent et descendent en sens opposés pendant le défilement
function ParallaxGallery() {
  const ref = useScrollProgress<HTMLDivElement>()
  const mobile = useMediaQuery('(max-width: 640px)')
  const columns = mobile ? [[0, 2, 5], [1, 3, 4]] : [[0, 3], [1, 4], [2, 5]]
  return (
    <div className="px-gallery" ref={ref}>
      {columns.map((column, c) => (
        <div className="px-col" key={c}>
          {column.map((n) => (
            <div className="px-photo" key={n} style={{ aspectRatio: experiencePhotos[n].ratio }}>
              <img src={experiencePhotos[n].src} alt="" loading="lazy" style={{ objectPosition: experiencePhotos[n].pos }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

type StripItem = number | ReturnType<typeof copy>
const stripA: StripItem[] = [0, copy('Live cooking', 'Live cooking'), 3, copy('Cocktails', 'Cocktails'), 5, copy('Terrasse', 'Terrace')]
const stripB: StripItem[] = [copy('Tomahawk', 'Tomahawk'), 2, copy('DJ résident', 'Resident DJ'), 4, copy('Wagyu', 'Wagyu'), 1, copy('Dakar', 'Dakar')]

// Deux bandes qui défilent vers la gauche et vers la droite pendant le scroll
function ParallaxStrips() {
  const ref = useScrollProgress<HTMLElement>()
  const { lang } = useLanguage()
  const row = (items: StripItem[], key: string) => [...items, ...items].map((item, i) => typeof item === 'number'
    ? <div className="px-card" key={`${key}${i}`}><img src={experiencePhotos[item].src} alt="" loading="lazy" style={{ objectPosition: experiencePhotos[item].pos }} /></div>
    : <span className="px-word" key={`${key}${i}`}>{item[lang]}</span>)
  return (
    <section className="px-strips" ref={ref} aria-hidden="true">
      <div className="px-track px-a">{row(stripA, 'a')}</div>
      <div className="px-track px-b">{row(stripB, 'b')}</div>
    </section>
  )
}

export function HomePage() {
  const { lang } = useLanguage()
  const signatures = [
    ['Tomahawk', copy('La pièce maîtresse, saisie au feu et découpée devant vous.', 'The centrepiece, fire-seared and carved before you.'), images.meat],
    ['Wagyu', copy('Persillage d’exception, cuisson précise, émotion pure.', 'Exceptional marbling, precise cooking, pure emotion.'), images.wagyu],
    ['Seven Signature', copy('Bissap, agrumes, spiritueux brun et une touche de fumée.', 'Hibiscus, citrus, dark spirit and a touch of smoke.'), images.cocktail],
  ]
  return (
    <>
      <section className="home-hero">
        <div className="hero-bg" />
        <div className="embers" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <i key={i} />)}</div>
        <div className="container hero-content">
          <p className="eyebrow"><T>{copy('Steakhouse · Live cooking · Cocktails', 'Steakhouse · Live cooking · Cocktails')}</T></p>
          <h1><T>{copy("L'art de la ", 'The art of exceptional ')}</T><em><T>{copy("viande", 'meat')}</T></em><T>{copy(" d'exception.", '.')}</T></h1>
          <p className="hero-lead"><T>{copy(
            "Des pièces haut de gamme travaillées sous vos yeux, une carte fusion, des cocktails signature et une terrasse qui s’enflamme chaque week-end.",
            'Premium cuts prepared before your eyes, fusion cuisine, signature cocktails and a terrace that comes alive every weekend.',
          )}</T></p>
          <div className="hero-actions">
            <Button to="/reserver"><T>{copy('Réserver une table', 'Book a table')}</T></Button>
            <Button to="/carte" variant="outline"><T>{copy('Découvrir la carte', 'Explore the menu')}</T></Button>
          </div>
        </div>
        <div className="hero-facts container">
          <div><span>01</span><p>Route de Ngor<small>Almadies, Dakar</small></p></div>
          <div><span>02</span><p><T>{copy('7j/7', '7 days a week')}</T><small><T>{copy('Midi & soir', 'Lunch & dinner')}</T></small></p></div>
          <div><span>03</span><p>DJ résident<small><T>{copy('Le week-end', 'Every weekend')}</T></small></p></div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow={<T>{copy('Notre expérience', 'Our experience')}</T>} title={<><T>{copy('Simple. Généreux. ', 'Simple. Generous. ')}</T><em><T>{copy('Spectaculaire.', 'Spectacular.')}</T></em></>} body={<T>{copy('Une cuisine sincère et une mise en scène maîtrisée, du premier verre à la dernière braise.', 'Honest cuisine with a mastered sense of theatre, from the first drink to the last ember.')}</T>} />
        <div className="features-grid">
          <FeatureCard icon={Beef} title={copy("Viandes d'exception", 'Exceptional meats')} text={copy('Des pièces sélectionnées pour leur origine et leur persillage.', 'Cuts selected for their origin and marbling.')} />
          <FeatureCard icon={Flame} title={copy('Live cooking show', 'Live cooking show')} text={copy('La découpe, la flamme et le geste, directement à votre table.', 'Carving, fire and craft, directly at your table.')} />
          <FeatureCard icon={Martini} title={copy('Cocktails signature', 'Signature cocktails')} text={copy('Des créations précises, inspirées par les saveurs locales.', 'Precise creations inspired by local flavours.')} />
          <FeatureCard icon={Music2} title={copy('Terrasse festive', 'Vibrant terrace')} text={copy('La nuit dakaroise entre DJ sets et conversations tardives.', 'Dakar nights filled with DJ sets and late conversations.')} />
        </div>
      </section>

      <section className="why-strip">
        <div className="container">
          <p className="eyebrow"><T>{copy('Pourquoi Seven', 'Why Seven')}</T></p>
          <ul className="why-list">
            <li><T>{copy('Excellents cocktails', 'Excellent cocktails')}</T></li>
            <li><T>{copy('Toit-terrasse', 'Rooftop terrace')}</T></li>
            <li><T>{copy('Concerts & DJ', 'Live concerts & DJs')}</T></li>
            <li><T>{copy('Desserts signature', 'Signature desserts')}</T></li>
            <li><T>{copy('Ambiance haut de gamme', 'Upscale atmosphere')}</T></li>
            <li><T>{copy('Ouvert tard', 'Open late')}</T></li>
          </ul>
        </div>
      </section>

      <ParallaxStrips />

      <section className="section signatures-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionTitle eyebrow={<T>{copy('À la carte', 'From the menu')}</T>} title={<><T>{copy('Nos ', 'Our ')}</T><em>signatures</em></>} />
            <Button to="/carte" variant="outline"><T>{copy('Voir toute la carte', 'View the full menu')}</T></Button>
          </div>
          <div className="signature-grid">
            {signatures.map(([name, text, image], i) => (
              <article className="image-card" key={name as string}>
                <img src={image as string} alt={name as string} />
                <div className="image-shade" />
                <span className="badge"><Sparkles size={12} />Signature</span>
                <div className="image-card-content"><span>0{i + 1}</span><h3>{name as string}</h3><p>{(text as ReturnType<typeof copy>)[lang]}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nights-strip">
        <div className="container">
          <p className="eyebrow"><T>{copy('Les nuits du Seven', 'Seven nights')}</T></p>
          <div className="nights-grid">
            {[
              [copy('Jeudi', 'Thursday'), 'Live music', copy('Au bar central', 'At the central bar')],
              [copy('Vendredi', 'Friday'), 'Resident DJ', copy('En terrasse', 'On the terrace')],
              [copy('Samedi', 'Saturday'), 'Saturday Night', copy("Jusqu'au bout de la nuit", 'Until late')],
            ].map(([day, event, note], i) => (
              <div key={event as string} className="night-item">
                <span>0{i + 1}</span><p>{(day as ReturnType<typeof copy>)[lang]}</p><h3>{event as string}</h3><small>{(note as ReturnType<typeof copy>)[lang]}</small>
              </div>
            ))}
          </div>
          <Link to="/soirees" className="text-link"><T>{copy('Découvrir toutes nos soirées', 'Discover all our nights')}</T><ChevronRight /></Link>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow={<T>{copy('En images', 'In pictures')}</T>} title={<><T>{copy("L'expérience ", 'The Seven ')}</T><em>Seven</em></>} />
        <ParallaxGallery />
      </section>
      <FinalCta />
    </>
  )
}

function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container">
        <p className="eyebrow"><T>{copy('Route de Ngor · Dakar', 'Route de Ngor · Dakar')}</T></p>
        <h2><T>{copy('Votre table vous ', 'Your table is ')}</T><em><T>{copy('attend.', 'waiting.')}</T></em></h2>
        <p><T>{copy('Le feu est allumé. Il ne manque plus que vous.', 'The fire is lit. All that is missing is you.')}</T></p>
        <Button to="/reserver"><T>{copy('Réserver une table', 'Book a table')}</T></Button>
      </div>
    </section>
  )
}

// Carte : révèle les plats un par un (depuis la gauche, au ralenti) quand ils entrent à l'écran
function useDishReveal(category: string) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const list = ref.current
    if (!list) return undefined
    const items = Array.from(list.querySelectorAll<HTMLElement>('.menu-item'))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-in'))
      return undefined
    }
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entry, k) => {
          const el = entry.target as HTMLElement
          el.style.setProperty('--d', `${Math.min(k, 5) * 0.3}s`)
          el.classList.add('is-in')
          observer.unobserve(el)
        })
    }, { threshold: 0.2 })
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [category])
  return ref
}

export function MenuPage() {
  const [active, setActive] = useState('meats')
  const { lang } = useLanguage()
  const category = menuCategories.find((item) => item.id === active)!
  const listRef = useDishReveal(active)
  return (
    <>
      <PageHero eyebrow={copy('Notre sélection', 'Our selection')} title={copy('La carte', 'The menu')} subtitle={copy('Ce soir, on partage.', 'Tonight, we share.')} />
      <section className="menu-section container">
        <div className="menu-tabs" role="tablist">
          {menuCategories.map((item) => <button key={item.id} onClick={() => setActive(item.id)} className={active === item.id ? 'active' : ''}>{item.label[lang]}</button>)}
        </div>
        <div className="menu-list" ref={listRef}>
          {category.items.map(([name, description, badge, image]) => (
            <article className="menu-item reveal" key={name as string}>
              <img src={image as string} alt="" />
              <div className="menu-item-copy">
                <div><h3>{name as string}</h3>{badge && <span className="badge">{badge as string}</span>}</div>
                <p>{(description as ReturnType<typeof copy>)[lang]}</p>
              </div>
              <strong>— FCFA</strong>
            </article>
          ))}
        </div>
        <div className="qr-note"><QrCode /><div><h3><T>{copy('La carte, toujours avec vous.', 'The menu, always with you.')}</T></h3><p><T>{copy('Scannez le QR code sur votre table pour retrouver cette carte.', 'Scan the QR code on your table to access this menu.')}</T></p></div></div>
      </section>
      <FinalCta />
    </>
  )
}

function PageHero({ eyebrow, title, subtitle, image }: { eyebrow: ReturnType<typeof copy>; title: ReturnType<typeof copy>; subtitle: ReturnType<typeof copy>; image?: string }) {
  return (
    <section className={`page-hero ${image ? 'page-hero-image' : ''}`} style={image ? { backgroundImage: `linear-gradient(90deg, rgba(11,10,9,.95), rgba(11,10,9,.3)), url(${image})` } : undefined}>
      <div className="container"><p className="eyebrow"><T>{eyebrow}</T></p><h1><T>{title}</T></h1><p><T>{subtitle}</T></p></div>
    </section>
  )
}

export function EventsPage() {
  const schedule = [
    [copy('Lundi', 'Monday'), copy('Dîner & cocktails', 'Dinner & cocktails'), copy('Une soirée calme pour bien commencer la semaine.', 'A quiet evening to start the week well.'), copy('Midi 12h–16h · Soir 19h–00h', 'Lunch 12–4pm · Dinner 7pm–12am')],
    [copy('Mardi', 'Tuesday'), copy('Grillades & cocktails', 'Grill & cocktails'), copy('Les braises, la carte et une ambiance détendue.', 'Embers, the menu and a relaxed mood.'), copy('Midi 12h–16h · Soir 19h–00h', 'Lunch 12–4pm · Dinner 7pm–12am')],
    [copy('Mercredi', 'Wednesday'), copy('Dîner & cocktails', 'Dinner & cocktails'), copy('Une soirée feutrée pour prendre le temps.', 'An intimate evening made for taking your time.'), copy('Midi 12h–16h · Soir 19h–00h', 'Lunch 12–4pm · Dinner 7pm–12am')],
    [copy('Jeudi', 'Thursday'), copy('Live music au bar central', 'Live music at the central bar'), copy('Voix live, cocktails et lumière tamisée.', 'Live vocals, cocktails and low light.'), copy('Midi 12h–16h · Soir 19h–01h', 'Lunch 12–4pm · Dinner 7pm–1am')],
    [copy('Vendredi', 'Friday'), copy('DJ résident en terrasse', 'Resident DJ on the terrace'), copy('Le week-end commence au rythme de Dakar.', 'The weekend starts to the rhythm of Dakar.'), copy('Midi 12h–17h · Soir 19h–02h30', 'Lunch 12–5pm · Dinner 7pm–2:30am')],
    [copy('Samedi', 'Saturday'), copy('Saturday Night', 'Saturday Night'), copy('Notre nuit iconique. Réservation conseillée.', 'Our iconic night. Booking recommended.'), copy('Midi 12h–17h · Soir 19h–03h', 'Lunch 12–5pm · Dinner 7pm–3am')],
    [copy('Dimanche', 'Sunday'), copy('Sunday chill', 'Sunday chill'), copy('Grillades, sons doux et dernière soirée de la semaine.', 'Grill, mellow sounds and one last night out.'), copy('Midi 12h–17h · Soir 19h–00h', 'Lunch 12–5pm · Dinner 7pm–12am')],
  ]
  const { lang } = useLanguage()
  return (
    <>
      <PageHero eyebrow={copy('Le programme', 'The programme')} title={copy('Chaque soir a son ambiance.', 'Every night has its own mood.')} subtitle={copy('Du live, des DJ sets et toujours le feu en cuisine.', 'Live music, DJ sets and fire in the kitchen, always.')} image={images.terrace} />
      <section className="section container">
        <SectionTitle eyebrow={<T>{copy('Du lundi au dimanche', 'Monday to Sunday')}</T>} title={<><T>{copy('Votre semaine au ', 'Your week at ')}</T><em>Seven</em></>} />
        <div className="schedule-list">
          {schedule.map(([day, title, text, hours], i) => (
            <article key={day[lang]} className="schedule-card">
              <span className="schedule-number">0{i + 1}</span><h3>{day[lang]}</h3><div><h4>{title[lang]}</h4><p>{text[lang]}</p><p style={{ color: 'var(--gold)', opacity: .85 }}>{hours[lang]}</p></div>
              <Button to="/reserver" variant="dark"><T>{copy('Réserver pour ce soir', 'Book for tonight')}</T></Button>
            </article>
          ))}
        </div>
      </section>
      <section className="section events-upcoming">
        <div className="container">
          <SectionTitle eyebrow={<T>{copy('À noter', 'Save the date')}</T>} title={<><T>{copy('Événements à ', 'Upcoming ')}</T><em><T>{copy('venir', 'events')}</T></em></>} />
          <div className="event-grid">
            {[
              ['14 FÉV', copy('Soirée Saint-Valentin', "Valentine's night"), images.dinner],
              ['31 DÉC', copy('Nouvel An au Seven', 'New Year at Seven'), images.terrace],
              ['BIENTÔT', copy('DJ invité · Special night', 'Guest DJ · Special night'), images.bar],
            ].map(([date, name, image]) => (
              <article className="event-card" key={date as string}><img src={image as string} alt="" /><span className="badge">{date as string}</span><h3>{(name as ReturnType<typeof copy>)[lang]}</h3><Link to="/reserver"><T>{copy('Réserver', 'Book')}</T><ChevronRight /></Link></article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  )
}

const selectClass = 'form-control'
export function ReservePage() {
  const [done, setDone] = useState(false)
  const [place, setPlace] = useState<'Salle' | 'Terrasse'>('Salle')
  const [closed, setClosed] = useState(false)
  const [summary, setSummary] = useState({ people: '', date: '', time: '' })
  const times = useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const minutes = i < 8 ? 12 * 60 + i * 30 : 19 * 60 + (i - 8) * 30
    return `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}h${String(minutes % 60).padStart(2, '0')}`
  }), [])
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setSummary({ people: String(data.get('people')), date: String(data.get('date')), time: String(data.get('time')) })
    setDone(true)
  }
  return (
    <section className="booking-page">
      <div className="booking-visual" style={{ backgroundImage: `linear-gradient(0deg, rgba(11,10,9,.9), rgba(11,10,9,.1)), url(${images.room})` }}>
        <div><p className="eyebrow"><T>{copy('Votre soirée commence ici', 'Your evening starts here')}</T></p><h1><T>{copy('Réserver une ', 'Book a ')}</T><em>table.</em></h1></div>
        <div className="booking-info"><p><T>{copy('Lundi — Dimanche', 'Monday — Sunday')}</T><strong><T>{copy('Déjeuner dès 12h · Dîner dès 19h', 'Lunch from 12pm · Dinner from 7pm')}</T></strong></p><p>Route de Ngor<strong>Almadies, Dakar</strong></p></div>
      </div>
      <div className="booking-form-wrap">
        {done ? <Confirmation title={copy('Votre table est presque réservée.', 'Your table is almost booked.')} text={copy(`Table pour ${summary.people} personne(s) le ${summary.date} à ${summary.time} — confirmation par WhatsApp.`, `Table for ${summary.people} guest(s) on ${summary.date} at ${summary.time} — confirmation via WhatsApp.`)} /> : (
          <form className="form-card" onSubmit={submit}>
            <p className="eyebrow"><T>{copy('Réservation', 'Reservation')}</T></p><h2><T>{copy('À vous de jouer.', 'Your turn.')}</T></h2>
            <div className="form-grid">
              <label className="full"><span><T>{copy('Nom complet', 'Full name')}</T></span><input required name="name" className={selectClass} placeholder="Aminata Diop" /></label>
              <label><span><T>{copy('Téléphone', 'Phone')}</T></span><input required name="phone" type="tel" className={selectClass} placeholder="+221 77 000 00 00" /></label>
              <label><span><T>{copy('Nombre de personnes', 'Number of guests')}</T></span><select required name="people" className={selectClass}><option value="">—</option>{Array.from({ length: 12 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}<option value="12+">12+ groupe</option></select></label>
              <label><span><T>{copy('Date', 'Date')}</T></span><input required name="date" type="date" min={new Date().toISOString().split('T')[0]} className={selectClass} onChange={() => setClosed(false)} />{closed && <small className="form-error"><T>{copy('Fermé le lundi et le mardi', 'Closed Monday and Tuesday')}</T></small>}</label>
              <label><span><T>{copy('Heure', 'Time')}</T></span><select required name="time" className={selectClass}>{times.map((time) => <option key={time}>{time}</option>)}</select></label>
              <fieldset className="full"><legend><T>{copy('Votre espace', 'Your space')}</T></legend><div className="choice-buttons">{(['Salle', 'Terrasse'] as const).map((item) => <button type="button" key={item} onClick={() => setPlace(item)} className={place === item ? 'active' : ''}>{item === 'Salle' ? <UtensilsCrossed /> : <Sparkles />}{item}</button>)}</div></fieldset>
              <label className="full"><span><T>{copy('Demande particulière', 'Special request')}</T></span><textarea name="note" className={selectClass} placeholder={langPlaceholder('Anniversaire, allergie…', 'Birthday, allergy…')} /></label>
            </div>
            <button className="submit-button" type="submit" disabled={closed}><T>{copy('Confirmer la réservation', 'Confirm reservation')}</T><ChevronRight /></button>
            <p className="form-privacy"><T>{copy('Votre réservation sera confirmée par WhatsApp.', 'Your booking will be confirmed via WhatsApp.')}</T></p>
            <div className="good-to-know">
              <p className="footer-label"><T>{copy('Bon à savoir', 'Good to know')}</T></p>
              <ul>
              <li><T>{copy('Réservations acceptées', 'Bookings accepted')}</T></li>
              <li><T>{copy('Groupes bienvenus', 'Groups welcome')}</T></li>
              <li><T>{copy('Chaises hautes et menu enfant', 'High chairs and kids menu')}</T></li>
              <li><T>{copy('Cartes bancaires et paiement mobile', 'Cards and mobile payment')}</T></li>
              <li><T>{copy('Parking gratuit', 'Free parking')}</T></li>
              </ul>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function langPlaceholder(fr: string, en: string) {
  return navigator.language.startsWith('fr') ? fr : en
}

function Confirmation({ title, text }: { title: ReturnType<typeof copy>; text: ReturnType<typeof copy> }) {
  return <div className="confirmation"><div className="check-ring"><Check /></div><p className="eyebrow"><T>{copy('Demande envoyée', 'Request sent')}</T></p><h2><T>{title}</T></h2><p><T>{text}</T></p><Button to="/" variant="outline"><T>{copy("Retour à l'accueil", 'Back to home')}</T></Button></div>
}

export function PrivatePage() {
  const [done, setDone] = useState(false)
  const { lang } = useLanguage()
  const formats = [
    { name: copy('Anniversaire', 'Birthday'), text: copy('Une table, un espace ou tout le restaurant pour célébrer en grand.', 'A table, a dedicated space or the entire restaurant to celebrate in style.'), image: '/images/experience-8.jpg', pos: '50% 40%' },
    { name: copy("Soirée d'entreprise", 'Corporate evening'), text: copy('Recevez vos équipes et partenaires dans un cadre qui marque les esprits.', 'Host teams and partners in a setting they will remember.'), image: '/images/experience-7.jpg', pos: '50% 60%' },
    { name: copy('Lancement & événement privé', 'Launch & private event'), text: copy('Une scénographie sur mesure pour une expérience à votre image.', 'A bespoke setting for an experience shaped around you.'), image: '/images/experience-3.jpg', pos: '35% 30%' },
  ]
  return (
    <>
      <PageHero eyebrow={copy('Événements sur mesure', 'Bespoke events')} title={copy('Privatisez le Seven Seven.', 'Make Seven Seven yours.')} subtitle={copy("Anniversaires, soirées d'entreprise, lancements : on s'occupe de tout.", 'Birthdays, corporate evenings, launches: we take care of everything.')} image={images.birthday} />
      <section className="section container">
        <SectionTitle eyebrow={<T>{copy('Pour chaque occasion', 'For every occasion')}</T>} title={<><T>{copy('Votre événement, ', 'Your event, ')}</T><em><T>{copy('autrement.', 'reimagined.')}</T></em></>} />
        <div className="private-grid">{formats.map(({ name, text, image, pos }) => <article className="private-card" key={name[lang]}><img src={image} alt={name[lang]} style={{ objectPosition: pos }} /><div><h3>{name[lang]}</h3><p>{text[lang]}</p></div></article>)}</div>
      </section>
      <section className="offers-section">
        <div className="container offers-layout">
          <SectionTitle eyebrow={<T>{copy('Notre savoir-faire', 'Our expertise')}</T>} title={<><T>{copy("Ce qu'on vous ", 'What we can ')}</T><em><T>{copy('propose', 'create')}</T></em></>} body={<T>{copy('De la cuisine à la musique, chaque détail est imaginé avec vous.', 'From cuisine to music, every detail is designed with you.')}</T>} />
          <div className="offers-list">{[
            [ChefHat, copy('Menu sur mesure', 'Bespoke menu')],
            [Flame, copy('Live cooking dédié', 'Dedicated live cooking')],
            [Music2, copy('DJ & programmation musicale', 'DJ & music programming')],
            [GlassWater, copy('Cocktails personnalisés', 'Custom cocktails')],
            [PartyPopper, copy('Décoration & mise en scène', 'Decoration & styling')],
          ].map(([Icon, text]) => { const I = Icon as typeof ChefHat; return <div key={(text as ReturnType<typeof copy>)[lang]}><I /><span>{(text as ReturnType<typeof copy>)[lang]}</span><Check /></div> })}</div>
        </div>
      </section>
      <section className="section container quote-layout">
        <div><p className="eyebrow"><T>{copy('Parlons de votre projet', 'Tell us about your project')}</T></p><h2><T>{copy('Commençons à ', "Let's create ")}</T><em><T>{copy('imaginer.', 'something.')}</T></em></h2><p><T>{copy('Partagez-nous votre idée. Notre équipe vous répond avec une proposition personnalisée.', 'Share your idea. Our team will return with a tailored proposal.')}</T></p></div>
        {done ? <Confirmation title={copy('Merci pour votre confiance.', 'Thank you for your trust.')} text={copy('Notre équipe vous recontacte sous 24h.', 'Our team will contact you within 24 hours.')} /> : (
          <form className="form-card quote-form" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
            <div className="form-grid">
              <label><span><T>{copy('Nom / Entreprise', 'Name / Company')}</T></span><input required className={selectClass} /></label>
              <label><span><T>{copy('Téléphone', 'Phone')}</T></span><input required type="tel" className={selectClass} /></label>
              <label className="full"><span>Email</span><input required type="email" className={selectClass} /></label>
              <label><span><T>{copy("Type d'événement", 'Event type')}</T></span><select className={selectClass}><option><T>{copy('Anniversaire', 'Birthday')}</T></option><option><T>{copy("Soirée d'entreprise", 'Corporate evening')}</T></option><option><T>{copy('Lancement de produit', 'Product launch')}</T></option><option><T>{copy('Autre', 'Other')}</T></option></select></label>
              <label><span><T>{copy("Nombre d'invités", 'Number of guests')}</T></span><select className={selectClass}>{['10–25', '25–50', '50–100', '100+'].map((n) => <option key={n}>{n}</option>)}</select></label>
              <label className="full"><span><T>{copy('Date souhaitée', 'Preferred date')}</T></span><input type="date" className={selectClass} /></label>
              <label className="full"><span><T>{copy('Description du projet', 'Project description')}</T></span><textarea required className={selectClass} rows={4} /></label>
            </div>
            <button className="submit-button"><T>{copy('Demander un devis', 'Request a quote')}</T><ChevronRight /></button>
          </form>
        )}
      </section>
    </>
  )
}
