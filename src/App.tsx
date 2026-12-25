import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, Pause, Phone, Play, Star, X } from 'lucide-react'
import Comparison from './Comparison'
import { company, heroImages, imageUrl, imageWidths, processSteps, projects, services, testimonials, type ImageAsset } from './site'

const navLinks = [
  ['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Projects', '#projects'], ['Contact', '#contact'],
]

function Mark() {
  return <svg className="brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M4 39h40M8 35V17l6-5 6 5v18m4 0V13l6-5 6 5v22m4 0V18l4-3" stroke="currentColor" strokeWidth="2.7" strokeLinejoin="miter" />
  </svg>
}

function Brand() {
  return <a className="brand" href="#home" aria-label={company.name + ' home'}>
    <Mark /><span><strong>{company.name}</strong><small>{company.descriptor}</small></span>
  </a>
}

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('#home')
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      setSolid(window.scrollY > 32)
      let current = '#home'
      for (const [, href] of navLinks) { const section = document.querySelector(href); if (section && section.getBoundingClientRect().top <= 150) current = href }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  return <header className={'site-header' + (solid || open ? ' solid' : '')}>
    <div className="header-progress" style={{ transform: `scaleX(${progress})` }} />
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(([name, href]) => <a key={href} href={href} className={active === href ? 'nav-current' : ''} aria-current={active === href ? 'location' : undefined}>{name}</a>)}</nav>
      <div className="header-actions"><a className="button call-cta" href="#contact"><Phone size={16} /> Call to discuss</a><a className="button header-cta" href="#contact">Get a Free Estimate <ArrowUpRight size={17} /></a></div>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>
      {navLinks.map(([name, href], i) => <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .035 }}>{name}<ArrowUpRight size={17} /></motion.a>)}
      <a className="button dark-button" href="#contact" onClick={() => setOpen(false)}>Get a Free Estimate <ArrowUpRight size={17} /></a>
      <a className="mobile-call-link" href="#contact" onClick={() => setOpen(false)}><Phone size={16} /> Call to discuss</a>
    </motion.nav>}</AnimatePresence>
  </header>
}
function Reveal({ children, className = '' }: { children: ReactNode, className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .08 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function Photo({ image, eager = false, className = '' }: { image: ImageAsset, eager?: boolean, className?: string }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [image.id])
  return <img className={className} src={failed ? '/fence-fallback.svg' : imageUrl(image, eager ? 2200 : 1200)}
    srcSet={failed ? undefined : imageWidths(image).map(w => imageUrl(image, w) + ' ' + w + 'w').join(', ')}
    sizes={eager ? '100vw' : '(max-width: 760px) 100vw, 60vw'} alt={failed ? 'Architectural fence illustration' : image.alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
    style={{ objectPosition: image.position || 'center' }} onError={() => setFailed(true)} />
}

function Hero() {
  const [slide, setSlide] = useState(0)
  const [videoPaused, setVideoPaused] = useState(false)
  const section = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  function toggleVideo() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) { video.play().catch(() => undefined); setVideoPaused(false) }
    else { video.pause(); setVideoPaused(true) }
  }
  return <section className="hero" id="home" ref={section} aria-labelledby="hero-title">
    <motion.div className="hero-photo" style={reduced ? undefined : { scale }}>
      <AnimatePresence initial={false}>{heroImages.map((item, i) => i === slide && <motion.div className={'hero-slide' + (i === 0 ? ' hero-feature' : '')} key={item.image.id}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .55 }}>
        <Photo image={item.image} eager />
      </motion.div>)}</AnimatePresence>
    </motion.div>
    <video ref={videoRef} className="hero-video" autoPlay={!reduced} muted loop playsInline preload="metadata" poster={imageUrl(heroImages[0].image, 1200)} aria-hidden="true">
      <source src="/videos/florida-fence-installation.mp4" type="video/mp4" />
    </video>
    <div className="hero-shade" />
    <div className="shell hero-content">
      <motion.div className="hero-kicker" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}><span className="rule" /> Florida Fencing &amp; Outdoor Works</motion.div>
      <motion.h1 id="hero-title" initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}>
        Boundaries<br />built with <em>purpose.</em>
      </motion.h1>
      <motion.p initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : .15, duration: .55 }}>
        Thoughtful fences and gates for Florida sun, rain, and outdoor living.
      </motion.p>
      <div className="hero-actions">
        <a className="button light-button" href="#contact">Get a Free Estimate <ArrowUpRight size={19} /></a>
        <a className="hero-link" href="#services">Explore Our Services <ArrowDown size={17} /></a>
      </div>
    </div>
    <div className="shell hero-bottom">
      <div className="slide-control" aria-label="Choose hero image">
        {heroImages.map((item, i) => <button key={item.label} type="button" aria-label={'Show ' + item.label} aria-pressed={slide === i} onClick={() => setSlide(i)}>
          <span>0{i + 1}</span><i />
        </button>)}
      </div>
      <div className="hero-caption"><span>AI-generated installation scene</span><strong>Concept video · Florida fencing</strong></div>
      <button className="hero-video-toggle" type="button" aria-label={videoPaused ? 'Play hero video' : 'Pause hero video'} onClick={toggleVideo}>{videoPaused ? <Play size={17} /> : <Pause size={17} />}</button>
    </div>
  </section>
}
function SectionLabel({ number, children }: { number: string, children: ReactNode }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>
}

function About() {
  return <section className="about section-space" id="about">
    <div className="shell">
      <Reveal className="about-layout">
        <div><SectionLabel number="01">Our approach</SectionLabel>
          <h2 className="display-heading">The boundary is part of the architecture.</h2>
        </div>
        <div className="about-copy">
          <p>Good fencing should feel like it was always meant to be there. We bring material, proportion, and site conditions together to create a considered finish.</p>
          <div className="principles"><span><b>01</b> Material guidance</span><span><b>02</b> Careful installation</span><span><b>03</b> Clear communication</span></div>
        </div>
      </Reveal>
    </div>
  </section>
}

function Services() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  function keyNav(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % services.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index + services.length - 1) % services.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = services.length - 1
    else return
    e.preventDefault(); setActive(next); tabs.current[next]?.focus()
  }
  const service = services[active]
  return <section className="services section-space" id="services">
    <div className="shell">
      <Reveal><SectionLabel number="02">Materials &amp; services</SectionLabel>
        <div className="section-heading-row"><h2 className="display-heading">Explore the range.</h2><p>Choose a service to see its materials, character, and application.</p></div>
      </Reveal>
      <div className="service-explorer">
        <div className="service-tabs" role="tablist" aria-label="Fencing services" aria-orientation="vertical">
          {services.map((item, i) => <button key={item.title} ref={el => { tabs.current[i] = el }} role="tab" id={'service-tab-' + i}
            aria-selected={i === active} aria-controls="service-panel" tabIndex={i === active ? 0 : -1}
            className={i === active ? 'active' : ''} onClick={() => setActive(i)} onKeyDown={e => keyNav(e, i)}>
            <span className="tab-index">0{i + 1}</span><strong>{item.title}</strong><ArrowUpRight size={19} />
          </button>)}
        </div>
        <div className="service-panel" role="tabpanel" id="service-panel" aria-labelledby={'service-tab-' + active} tabIndex={0}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={service.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .18 }}>
              <div className="service-image"><Photo image={service.image} /><span className="image-tag">{service.category}</span></div>
              <div className="service-description"><div><h3>{service.title}</h3><p>{service.description}</p></div>
                <ul>{service.details.map(detail => <li key={detail}><Check size={15} />{detail}</li>)}</ul>
                <a className="inline-link" href={'#contact'} onClick={() => window.dispatchEvent(new CustomEvent('select-service', { detail: service.title }))}>Discuss this service <ArrowRight size={17} /></a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  </section>
}

function DesignComparison() {
  return <section className="design-section section-space" id="comparison"><div className="shell">
    <Reveal><SectionLabel number="03">Design study</SectionLabel>
      <div className="section-heading-row"><h2 className="display-heading">See the difference.</h2><p>Explore how a renewed fence can change the feel of the same outdoor space.</p></div>
      <Comparison />
      <p className="caption-note">Reference photos show existing and finished fence styles; they are not a documented customer before and after.</p>
    </Reveal>
  </div></section>
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = projects.map((p, i) => ({ ...p, i })).filter(p => filter === 'All' || p.type === filter)
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal()
    if (selected === null && dialog.current?.open) dialog.current.close()
  }, [selected])
  const move = (direction: number) => {
    if (selected === null) return
    const index = visible.findIndex(p => p.i === selected)
    setSelected(visible[(index + direction + visible.length) % visible.length].i)
  }
  const current = selected === null ? null : projects[selected]
  return <section className="projects section-space" id="projects"><div className="shell">
    <Reveal><SectionLabel number="04">Project gallery</SectionLabel>
      <div className="section-heading-row"><h2 className="display-heading">A closer look.</h2><p>Material and layout studies for residential and commercial spaces.</p></div>
    </Reveal>
    <div className="filter-row" aria-label="Filter project studies">{['All', 'Wood', 'Vinyl', 'Metal'].map(type =>
      <button key={type} type="button" aria-pressed={filter === type} className={filter === type ? 'selected' : ''} onClick={() => setFilter(type)}>{type}</button>)}</div>
    <div className="project-grid">{visible.map((project, i) => <motion.button layout key={project.title} type="button" className={'project-item project-' + (i % 4)} onClick={() => setSelected(project.i)}>
      <span className="project-image"><Photo image={project.image} /><span className="project-open"><ArrowUpRight size={21} /></span></span>
      <span className="project-meta"><span><small>{project.type} study</small><strong>{project.title}</strong></span><ArrowUpRight size={18} /></span>
    </motion.button>)}</div>
    <p className="caption-note">Reference photography for design inspiration. Replace with approved project images before launch.</p>
    <dialog ref={dialog} className="gallery-dialog" onClose={() => setSelected(null)}
      onClick={e => { if (e.target === dialog.current) setSelected(null) }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }}>
      {current && <div className="dialog-content">
        <button className="dialog-close" aria-label="Close gallery" onClick={() => setSelected(null)} autoFocus><X size={21} /></button>
        <div className="dialog-image"><Photo image={current.image} eager /></div>
        <div className="dialog-info"><div><span className="section-label">{current.type} study</span><h3>{current.title}</h3><p>{current.description}</p>
          <a className="inline-link" href={current.image.source} target="_blank" rel="noreferrer">{current.image.credit} <ArrowUpRight size={14} /></a></div>
          <div className="dialog-controls"><button aria-label="Previous image" onClick={() => move(-1)} disabled={visible.length < 2}><ChevronLeft /></button>
            <button aria-label="Next image" onClick={() => move(1)} disabled={visible.length < 2}><ChevronRight /></button></div></div>
      </div>}
    </dialog>
  </div></section>
}

function Process() {
  return <section className="process section-space" id="process"><div className="shell process-layout">
    <Reveal className="process-heading"><SectionLabel number="05">The process</SectionLabel><h2 className="display-heading">From first line to final check.</h2>
      <p>A clear path from the initial conversation through the finished installation.</p>
      <a className="inline-link" href="#contact">Start your estimate <ArrowRight size={17} /></a>
    </Reveal>
    <div className="timeline">{processSteps.map(([title, description], i) => <Reveal key={title} className="timeline-step">
      <span className="step-number">0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div>
    </Reveal>)}</div>
  </div></section>
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const review = testimonials[index]
  useEffect(() => {
    if (paused || testimonials.length < 2) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % testimonials.length), 4800)
    return () => window.clearInterval(timer)
  }, [paused])
  return <section className="testimonials section-space" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="shell testimonial-layout">
      <div><SectionLabel number="06">Customer voices</SectionLabel><h2 className="display-heading">What clients say.</h2>
        <p className="caption-note">Sample review copy for layout preview. Replace with verified customer feedback before publishing.</p></div>
      <div className="quote-block" aria-live="polite"><span className="quote-mark">“</span>
        <AnimatePresence mode="wait" initial={false}><motion.div key={index} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .24 }}>
          <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}<span>5.0</span></div>
          <blockquote>{review.quote}</blockquote><p><strong>{review.label}</strong> · {review.location}</p>
        </motion.div></AnimatePresence>
        <div className="quote-controls"><button aria-label="Previous testimonial" onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}><ArrowLeft size={19} /></button>
          <span>0{index + 1} / 0{testimonials.length}</span><button aria-label="Next testimonial" onClick={() => setIndex((index + 1) % testimonials.length)}><ArrowRight size={19} /></button></div>
      </div>
    </div>
  </section>
}
type EstimateData = { name: string, phone: string, email: string, service: string, details: string }
function Contact() {
  const [service, setService] = useState('')
  const [summary, setSummary] = useState<EstimateData | null>(null)
  const [draft, setDraft] = useState<EstimateData | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [copied, setCopied] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const endpoint = import.meta.env.VITE_ESTIMATE_ENDPOINT?.trim()
  useEffect(() => {
    const select = (e: Event) => setService((e as CustomEvent<string>).detail)
    window.addEventListener('select-service', select)
    return () => window.removeEventListener('select-service', select)
  }, [])
  useEffect(() => { if (summary) resultRef.current?.focus() }, [summary])
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const request: EstimateData = { name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(), email: String(data.get('email')).trim(), service, details: String(data.get('details')).trim() }
    if (!request.name || !request.details || request.phone.replace(/\D/g, '').length < 10) {
      setStatus('error'); return
    }
    setDraft(request)
    if (endpoint) {
      setStatus('sending')
      try {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(request) })
        if (!response.ok) throw new Error('Request failed')
        setStatus('sent')
      } catch { setStatus('error'); return }
    } else setStatus('idle')
    setSummary(request)
  }
  const summaryText = summary ? `Name: ${summary.name}\nPhone: ${summary.phone}\nEmail: ${summary.email}\nService: ${summary.service}\nProject: ${summary.details}` : ''
  async function copy() {
    try { await navigator.clipboard.writeText(summaryText); setCopied(true) } catch { setCopied(false) }
  }
  return <section className="contact section-space" id="contact"><div className="shell contact-layout">
    <div className="contact-intro"><SectionLabel number="07">Start a project</SectionLabel>
      <h2 className="display-heading">Ready to upgrade your property?</h2>
      <p>Request a free estimate. Share a few details about your site and the fence or gate you have in mind.</p>
      <div className="contact-details">
        <div><small>Phone</small>{company.phone ? <a href={'tel:' + company.phone}><Phone size={16} />{company.phoneLabel}</a> : <span>{company.phoneLabel}</span>}</div>
        <div><small>Email</small>{company.email ? <a href={'mailto:' + company.email}>{company.email}</a> : <span>Email to be added</span>}</div>
        <div><small>Service area</small><span>{company.area}</span></div>
      </div>
    </div>
    <div className="form-surface">
      {summary ? <div className="form-result" ref={resultRef} tabIndex={-1} role="status">
        <div className="result-icon"><Check size={23} /></div><h3>{status === 'sent' ? 'Request received' : 'Request summary ready'}</h3>
        <p>{status === 'sent' ? 'Your estimate request was submitted successfully.' : 'Your details are shown below. No request has been sent.'}</p>
        <dl>{Object.entries(summary).map(([key, value]) => <div key={key}><dt>{key === 'details' ? 'Project details' : key}</dt><dd>{value}</dd></div>)}</dl>
        <div className="result-actions">{status !== 'sent' && <button className="button dark-button" onClick={copy}>{copied ? 'Copied' : 'Copy summary'}</button>}
          {status !== 'sent' && company.email && <a className="button" href={'mailto:' + company.email + '?subject=' + encodeURIComponent('Free estimate request') + '&body=' + encodeURIComponent(summaryText)}>Email request</a>}
          <button className="inline-link" onClick={() => { if (status === 'sent') { setDraft(null); setService('') }; setSummary(null); setStatus('idle'); setCopied(false) }}>{status === 'sent' ? 'Start another request' : 'Edit details'}</button></div>
      </div> : <form ref={formRef} onSubmit={submit}>
        <h3>Free estimate request</h3><p className="form-subtitle">All fields are required.</p>
        <div className="form-grid">
          <label>Full name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" defaultValue={draft?.name} /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={25} placeholder="(000) 000-0000" defaultValue={draft?.phone} /></label>
          <label className="full">Email address<input name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" defaultValue={draft?.email} /></label>
          <label className="full">Service required<select name="service" required value={service} onChange={e => setService(e.target.value)}>
            <option value="">Select a service</option>{services.map(s => <option key={s.title}>{s.title}</option>)}<option>Custom Installation</option><option>Commercial Fencing</option>
          </select></label>
          <label className="full">Project details<textarea name="details" required maxLength={3000} rows={4} placeholder="Tell us about your property and project" defaultValue={draft?.details} /></label>
        </div>
        {status === 'error' && <p className="form-error" role="alert">Please check your details. If you already checked them, the request could not be sent. Try again.</p>}
        <button className="button dark-button submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : endpoint ? 'Submit estimate request' : 'Review request'} <ArrowUpRight size={18} /></button>
        {!endpoint && <p className="form-note">Preview mode. Your details stay in this browser until you choose to share them.</p>}
      </form>}
    </div>
  </div></section>
}

function Footer() {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-ribbon"><span>Fencing, with a little more thought.</span><a href="#projects">Explore our work <ArrowUpRight size={17} /></a></div>
      <div className="footer-main"><Brand />
        <div className="footer-message"><p>Ready to shape your outdoor space?</p><a className="footer-cta" href="#contact">Start with a free estimate <ArrowRight size={17} /></a></div>
        <nav aria-label="Footer navigation">{navLinks.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span><span>Fencing &amp; Outdoor Works · {company.area}</span><a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a></div>
    </div>
  </footer>
}
export default function App() {
  return <><Header /><main><Hero /><About /><Services /><DesignComparison /><Projects /><Process /><Testimonials /><Contact /></main><Footer /></>
}
