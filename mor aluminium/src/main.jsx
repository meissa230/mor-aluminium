import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, ArrowDown, Menu, X, Phone, Check, ChevronDown, ChevronLeft, ChevronRight, Maximize2, Hammer, Ruler, Sparkles, Send, Info, Plus, Minus, Copy, CheckCircle2, Layers3, Wrench, MapPin } from 'lucide-react';
import './styles.css';

const PHONE = '+221778622580';
const whatsapp = (message = 'Bonjour MOR ALUMINIUM, je souhaite discuter de mon projet.') => `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(message)}`;
const navItems = [ ['accueil', 'Accueil'], ['activites', 'Mes activités'], ['realisations', 'Mes réalisations'], ['parcours', 'Mon parcours'], ['contact', 'Contact'] ];

function WhatsApp({ size = 20, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d="M20.52 3.48A11.88 11.88 0 0 0 12.04 0C5.42 0 .04 5.38.04 12c0 2.12.55 4.18 1.6 6L0 24l6.15-1.61A11.96 11.96 0 0 0 12.04 24h.01C18.67 24 24 18.62 24 12c0-3.2-1.24-6.2-3.48-8.52ZM12.04 21.8a9.78 9.78 0 0 1-4.99-1.36l-.36-.21-3.65.96.97-3.56-.23-.37A9.78 9.78 0 0 1 2.24 12c0-5.4 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.93 2.88A9.72 9.72 0 0 1 21.8 12c0 5.4-4.4 9.8-9.76 9.8Zm5.38-7.34c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.95 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.06-.18-.29-.02-.45.13-.6.13-.13.3-.34.44-.51.15-.17.2-.29.3-.49.1-.2.05-.36-.02-.51-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.51.07-.78.36-.27.29-1.03 1.01-1.03 2.47 0 1.46 1.06 2.88 1.21 3.08.15.2 2.08 3.18 5.04 4.46.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.08 1.74-.71 1.98-1.4.25-.69.25-1.28.18-1.4-.07-.13-.27-.2-.56-.35Z" fill="currentColor" /></svg>;
}

function Brand({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#accueil" aria-label="MOR ALUMINIUM — Accueil">{footer ? <img src="/images/logo-white.png" alt="MOR ALUMINIUM" className="brand-full" /> : <><img src="/images/logo-mark.png" alt="" className="brand-mark" /><img src="/images/logo-wordmark.png" alt="MOR ALUMINIUM" className="brand-wordmark" /></>}</a>;
}

function Eyebrow({ children, light = false }) { return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</div>; }

function ServiceIcon({ type }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (type === 'window') return <svg viewBox="0 0 48 48" {...common}><rect x="7" y="5" width="34" height="38" rx="1"/><path d="M24 5v38M7 24h34M11 9h9v11h-9zM28 9h9v11h-9zM11 28h9v11h-9zM28 28h9v11h-9z"/></svg>;
  if (type === 'sliding') return <svg viewBox="0 0 48 48" {...common}><path d="M5 7h38v34H5zM19 7v34M29 7v34M9 11h6v26H9zM33 11h6v26h-6zM22 22v6M26 22v6M3 44h42"/></svg>;
  if (type === 'profiles') return <svg viewBox="0 0 48 48" {...common}><path d="m7 13 24-6 10 7-24 6zM7 13v24l10 7V20M17 44l24-6V14M23 18v24M7 25l10 7 24-6M7 37l10 7M17 32v12"/><path d="m31 7 10 7M11 19l6 4M11 31l6 4"/></svg>;
  if (type === 'inox') return <svg viewBox="0 0 48 48" {...common}><path d="M7 10h34v28H7zM7 18h34M7 30h34M13 10v28M35 10v28M7 24h34"/><path d="m19 24 5-5 5 5-5 5zM3 42h42"/></svg>;
  return <svg viewBox="0 0 48 48" {...common}><path d="M5 42V18l19-11 19 11v24M5 28l19-11 19 11M5 18l19 11 19-11M24 7v35M5 42h38M13 23v19M35 23v19"/></svg>;
}

const services = [
  { id: 'portes', icon: 'window', title: 'Portes & fenêtres', text: 'Des ouvertures qui donnent du caractère à votre espace.', detail: 'Portes et fenêtres en aluminium : parlons de vos dimensions, de l’esthétique souhaitée et de l’usage de chaque ouverture. La faisabilité et les possibilités sont à confirmer ensemble avant tout engagement.' },
  { id: 'baies', icon: 'sliding', title: 'Baies vitrées', text: 'Plus de lumière. Une nouvelle perspective sur votre intérieur.', detail: 'Une baie vitrée peut ouvrir votre intérieur sur l’extérieur. Présentez votre espace et vos envies pour étudier les options adaptées à votre projet, selon les compétences disponibles.' },
  { id: 'menuiserie', icon: 'profiles', title: 'Menuiserie aluminium', text: 'Des projets à vos mesures, du premier tracé à la pose.', detail: 'Des besoins particuliers en menuiserie aluminium ? Échangeons sur les dimensions, les usages et les contraintes. Chaque ouvrage est évalué selon sa faisabilité et le niveau de maîtrise nécessaire.' },
  { id: 'inox', icon: 'inox', title: 'Petites réalisations en inox', text: 'Des ouvrages simples, soignés et pensés pour votre quotidien.', detail: 'Pour les petites réalisations en inox, décrivez votre besoin et partagez si possible une photo ou un croquis. La nature de l’ouvrage et les possibilités de réalisation seront confirmées avec vous.' },
  { id: 'garde-corps', icon: 'railing', title: 'Garde-corps & ouvrages', text: 'Des lignes épurées pour sécuriser et sublimer vos espaces.', detail: 'Garde-corps et autres ouvrages métalliques : chaque projet doit être étudié avec attention. Les contraintes, les exigences de sécurité et la faisabilité seront discutées avant toute confirmation.' },
];

const projects = [
  { id: 1, title: 'Des lignes qui font la différence', category: 'Aluminium', type: 'Portes & fenêtres', image: '/images/windows.webp', alt: 'Façade contemporaine avec de grandes fenêtres à cadres aluminium noirs', description: 'Des ouvertures généreuses et des profils sobres pour laisser entrer la lumière. Un exemple d’inspiration pour vos futurs projets.' },
  { id: 2, title: 'Ouvrir l’espace, laisser entrer la lumière', category: 'Aluminium', type: 'Baies vitrées', image: '/images/sliding.webp', alt: 'Portes vitrées à cadre aluminium noir dans un intérieur lumineux', description: 'Des lignes fines et une continuité entre les espaces. Une illustration des possibilités de la menuiserie aluminium.' },
  { id: 3, title: 'Le détail qui change tout', category: 'Inox', type: 'Garde-corps & inox', image: '/images/inox.webp', alt: 'Garde-corps en verre avec main courante en inox sur un escalier', description: 'L’association du verre et de l’inox pour un résultat épuré. Une piste d’inspiration à étudier selon votre projet.' },
  { id: 4, title: 'Une ouverture sur l’extérieur', category: 'Aluminium', type: 'Baies vitrées', image: '/images/terrace-dusk.webp', alt: 'Grande baie vitrée contemporaine ouverte sur une terrasse au crépuscule', description: 'Une grande ouverture vitrée qui prolonge l’intérieur vers la terrasse. Exemple illustratif, non réalisé par MOR ALUMINIUM.' },
  { id: 5, title: 'Une entrée au caractère affirmé', category: 'Aluminium', type: 'Portes & entrées', image: '/images/entrance.webp', position: 'center 48%', alt: 'Porte d’entrée contemporaine noire avec inserts horizontaux et vitrage latéral', description: 'Des lignes graphiques et des contrastes de matières pour une entrée remarquée. Image d’inspiration ; les matériaux et la faisabilité restent à étudier.' },
  { id: 6, title: 'La transparence, sans compromis', category: 'Inox', type: 'Garde-corps & inox', image: '/images/balcony.webp', alt: 'Garde-corps en verre et inox sur un balcon contemporain', description: 'Un garde-corps en verre et inox qui préserve la vue. Une inspiration pour les balcons et terrasses, à confirmer selon les contraintes du projet.' },
  { id: 7, title: 'La lumière au cœur du projet', category: 'Aluminium', type: 'Baies vitrées', image: '/images/terrace-garden.webp', alt: 'Large baie coulissante noire donnant sur un jardin et une terrasse', description: 'Une façade vitrée qui met la lumière à l’honneur. Exemple illustratif de menuiserie aluminium pour un espace de vie.' },
  { id: 8, title: 'Des espaces qui se répondent', category: 'Aluminium', type: 'Menuiserie aluminium', image: '/images/interior-doors.webp', position: 'center 58%', alt: 'Double porte intérieure à cadre noir et vitrage transparent', description: 'Des portes vitrées qui séparent sans cloisonner. Une inspiration pour une menuiserie intérieure épurée.' },
  { id: 9, title: 'L’élégance des lignes simples', category: 'Aluminium', type: 'Portes & fenêtres', image: '/images/minimal-door.webp', position: 'center 58%', alt: 'Porte et fenêtre noires sur une façade claire et contemporaine', description: 'Un ensemble porte et fenêtre aux lignes simples. Image d’illustration pour explorer les possibilités esthétiques de votre projet.' },
  { id: 10, title: 'Un escalier qui respire', category: 'Inox', type: 'Garde-corps & inox', image: '/images/glass-staircase.webp', position: 'center 52%', alt: 'Escalier contemporain avec garde-corps en verre et poteaux inox', description: 'Des garde-corps en verre et inox qui apportent de la légèreté à un escalier. Exemple d’inspiration, non réalisé par MOR ALUMINIUM.' },
  { id: 11, title: 'Une entrée qui vous ressemble', category: 'Aluminium', type: 'Portes aluminium', image: '/images/door.webp', alt: 'Porte d’entrée contemporaine à cadre noir et vitrage décoratif', description: 'Des formes simples et une présence affirmée. Un exemple d’inspiration pour une ouverture sur mesure.' },
  { id: 12, title: 'La matière prend forme', category: 'Fabrication', type: 'Détails de fabrication', image: '/images/details.webp', alt: 'Gros plan illustratif d’étincelles lors du travail du métal', description: 'Un regard sur le travail de la matière et les gestes du métier. Image illustrative, non issue d’un chantier de MOR ALUMINIUM.' },
];

function Modal({ children, onClose, className = '', label }) {
  const panel = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector('button, a, input')?.focus();
    const keydown = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab') {
        const focusable = panel.current?.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]');
        if (!focusable?.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keydown); previous?.focus(); };
  }, []);
  return <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}><div ref={panel} className={`modal ${className}`} role="dialog" aria-modal="true" aria-label={label}><button className="modal-close" onClick={onClose} aria-label="Fermer"><X size={21} /></button>{children}</div></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('accueil');
  const [filter, setFilter] = useState('Tous');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', project: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formUrl, setFormUrl] = useState('');
  const [formText, setFormText] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
    navItems.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handler = (e) => {
      const items = filter === 'Tous' ? projects : projects.filter(p => p.category === filter);
      if (e.key === 'ArrowRight') setSelectedProject((id) => items[(items.findIndex(p => p.id === id) + 1) % items.length].id);
      if (e.key === 'ArrowLeft') setSelectedProject((id) => items[(items.findIndex(p => p.id === id) - 1 + items.length) % items.length].id);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [selectedProject, filter]);

  const navigate = (id) => { setActive(id); setMenuOpen(false); };
  const filtered = filter === 'Tous' ? projects : projects.filter(p => p.category === filter);
  const visible = filter === 'Tous' && !showAll ? filtered.slice(0, 9) : filtered;
  const lightboxProjects = filter === 'Tous' ? projects : projects.filter(p => p.category === filter);
  const currentProject = projects.find(p => p.id === selectedProject);
  const moveProject = (direction) => setSelectedProject((id) => {
    const items = lightboxProjects.length ? lightboxProjects : projects;
    return items[(items.findIndex(p => p.id === id) + direction + items.length) % items.length].id;
  });

  function submitForm(e) {
    e.preventDefault();
    const message = `Bonjour MOR ALUMINIUM,\n\nJe m’appelle ${form.name.trim()}.\nTéléphone : ${form.phone.trim()}\nProjet : ${form.project}\n\n${form.message.trim()}\n\nMerci de me recontacter pour en discuter.`;
    const url = whatsapp(message);
    setFormText(message); setFormUrl(url); setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async function copyMessage() {
    try { await navigator.clipboard.writeText(formText); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch { setCopied(false); }
  }

  return <>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">{navItems.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => navigate(id)}>{label}</a>)}</nav>
        <a className="button button-header" href="#contact" onClick={() => navigate('contact')}>Parlons de votre projet <ArrowUpRight size={17} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Navigation mobile">{navItems.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => navigate(id)}>{label}<ArrowUpRight size={18}/></a>)}<a className="mobile-contact" href={whatsapp()} target="_blank" rel="noreferrer"><WhatsApp /> Contacter sur WhatsApp</a></nav>}
    </header>

    <main>
      <section className="hero" id="accueil">
        <img className="hero-image" src="/images/hero.webp" alt="Artisan au travail dans un atelier, étincelles de soudure — image d’illustration" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-content">
          <Eyebrow light>ARTISANAT · ALUMINIUM · INOX</Eyebrow>
          <h1>Donner forme à<br />vos idées, <span>une<br className="desktop-break" /> réalisation à la fois.</span></h1>
          <p className="hero-description">MOR ALUMINIUM, une activité artisanale dédiée au travail de l’aluminium et de l’inox, portée par la passion, la détermination et l’envie de bien faire.</p>
          <div className="hero-actions"><a className="button button-orange" href="#realisations" onClick={() => navigate('realisations')}>Découvrir les travaux <ArrowUpRight size={19}/></a><a className="button button-outline" href={whatsapp()} target="_blank" rel="noreferrer"><WhatsApp size={18}/>Contacter sur WhatsApp</a></div>
          <a href="#activites" className="hero-scroll"><span className="scroll-line"/>DÉCOUVRIR MOR ALUMINIUM <ArrowDown size={14}/></a>
        </div>
        <div className="hero-caption"><span className="caption-line"/><div>Le travail. La passion.<br/><strong>Le sens du détail.</strong></div></div>
        <div className="hero-image-note">Image d’illustration</div>
      </section>

      <section className="values-strip" aria-label="Nos valeurs"><div className="container values-inner"><div className="value"><Hammer size={27}/><div><strong>Une approche artisanale</strong><span>Du travail concret, à taille humaine.</span></div></div><div className="value"><Ruler size={27}/><div><strong>À vos mesures</strong><span>Vos besoins au cœur de chaque projet.</span></div></div><div className="value"><Sparkles size={27}/><div><strong>L’ambition de bien faire</strong><span>Apprendre, progresser, se dépasser.</span></div></div></div></section>

      <section className="section services-section" id="activites"><div className="container">
        <div className="section-heading"><div><Eyebrow>01 — MES ACTIVITÉS</Eyebrow><h2>De l’idée à la matière.</h2></div><p>Des solutions en aluminium et en inox,<br className="desktop-break"/> pensées pour votre quotidien.</p></div>
        <div className="services-grid">{services.map((service, i) => <button className="service-card" key={service.id} onClick={() => setSelectedService(service)}><div className="service-card-top"><ServiceIcon type={service.icon}/><span>0{i + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><span className="service-link">En savoir plus <Plus size={17}/></span></button>)}</div>
        <div className="service-note"><Info size={16}/><p>Chaque projet est étudié avec vous. Les prestations sont confirmées selon leur faisabilité et les compétences disponibles.</p></div>
      </div></section>

      <section className="section gallery-section" id="realisations"><div className="container">
        <div className="section-heading"><div><Eyebrow light>02 — MES RÉALISATIONS</Eyebrow><h2>Les idées prennent forme.</h2></div><p>12 images pour explorer les possibilités.<br/>Aluminium, inox et détails de fabrication.</p></div>
        <div className="gallery-toolbar"><div className="filters" aria-label="Filtrer la galerie">{['Tous', 'Aluminium', 'Inox', 'Fabrication', 'Avant / après'].map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => { setFilter(item); setShowAll(true); }} aria-pressed={filter === item}>{item}</button>)}</div><span className="gallery-count">{filter === 'Avant / après' ? 'À VENIR' : filter === 'Tous' ? `${String(visible.length).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')} INSPIRATIONS` : `${String(visible.length).padStart(2, '0')} INSPIRATIONS`}</span></div>
        {filter === 'Avant / après' ? <div className="gallery-empty"><Layers3 size={42}/><h3>Les transformations à venir.</h3><p>Les comparaisons avant / après seront ajoutées avec les photographies des futurs projets. Aucune réalisation n’est présentée comme personnelle sans l’être.</p><a href="#contact" className="text-link">Et si le prochain projet était le vôtre ? <ArrowUpRight size={18}/></a></div> : <div className="gallery-grid">{visible.map((project, index) => <button className="project-card" key={project.id} onClick={() => setSelectedProject(project.id)} aria-label={`Agrandir : ${project.title}`}><div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" style={{ objectPosition: project.position || 'center' }}/><span className="example-label"><span/>EXEMPLE ILLUSTRATIF</span><span className="project-expand"><Maximize2 size={20}/></span><span className="project-number">0{index + 1}</span></div><div className="project-info"><div><span>{project.type}</span><h3>{project.title}</h3></div><ArrowUpRight size={22}/></div></button>)}</div>}
        <div className="gallery-bottom"><p><Info size={15}/>Ces images sont des exemples d’inspiration, pas des réalisations de MOR ALUMINIUM. Mes travaux personnels seront ajoutés au fil des projets.</p>{filter === 'Tous' && <button className="text-link" onClick={() => setShowAll(!showAll)}>{showAll ? 'Réduire la galerie' : `Voir les ${projects.length - 9} autres inspirations`}{showAll ? <Minus size={18}/> : <ArrowRight size={18}/>}</button>}</div>
      </div></section>

      <section className="section journey-section" id="parcours"><div className="container journey-grid"><div className="journey-visual"><div className="journey-image"><img src="/images/craft.webp" alt="Artisan travaillant le métal — photographie illustrative" loading="lazy"/><span className="image-label">Image d’illustration</span></div><div className="journey-image-caption"><span>LE SAVOIR-FAIRE SE CONSTRUIT.</span><strong>Un projet à la fois.</strong><ArrowUpRight size={28}/></div><div className="journey-outline" aria-hidden="true"/></div><div className="journey-copy"><Eyebrow>03 — MON PARCOURS</Eyebrow><h2>Une passion, une ambition,<br/>un savoir-faire <span>en construction.</span></h2><p>MOR ALUMINIUM, c’est le début d’une aventure artisanale. Une activité portée par un jeune entrepreneur, avec l’envie de travailler la matière, d’apprendre chaque jour et de donner vie à des projets concrets.</p><p>Pas de promesses démesurées. Du travail, de la rigueur et le souci de bien faire. Chaque projet est une occasion de progresser et de construire une relation de confiance.</p><div className="journey-steps"><div><span>01</span><strong>Apprendre</strong></div><div><span>02</span><strong>Réaliser</strong></div><div><span>03</span><strong>Progresser</strong></div></div><blockquote>« Chaque réalisation est un pas<br/>vers l’excellence. »<span>LA SIGNATURE MOR ALUMINIUM</span></blockquote></div></div></section>

      <section className="section contact-section" id="contact"><div className="container contact-grid"><div className="contact-copy"><Eyebrow light>04 — CONTACT</Eyebrow><h2>Votre idée mérite<br/>de <span>prendre forme.</span></h2><p>Un projet en tête ? Une question sur une réalisation ? Parlons-en simplement, sans engagement.</p><a className="phone-link" href={`tel:${PHONE}`}><span className="phone-icon"><Phone size={23}/></span><span><small>APPELEZ-MOI DIRECTEMENT</small><strong>+221 77 862 25 80</strong></span><ArrowUpRight size={21}/></a><a className="button button-orange contact-whatsapp" href={whatsapp()} target="_blank" rel="noreferrer"><WhatsApp size={20}/>Discuter sur WhatsApp <ArrowUpRight size={18}/></a><div className="contact-location"><MapPin size={15}/>Sénégal · Échangeons sur votre projet</div></div><div className="contact-form-wrap">{submitted ? <div className="form-success"><span className="success-icon"><CheckCircle2 size={37}/></span><h3>Votre demande est prête.</h3><p>WhatsApp s’ouvre avec votre message. Il ne vous reste plus qu’à l’envoyer pour me le faire parvenir.</p><a href={formUrl} target="_blank" rel="noreferrer" className="button button-orange"><WhatsApp size={19}/>Ouvrir WhatsApp <ArrowUpRight size={18}/></a><button className="copy-button" onClick={copyMessage}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Message copié' : 'Copier mon message'}</button><button className="edit-message" onClick={() => setSubmitted(false)}>Modifier mon message</button></div> : <form onSubmit={submitForm}><div className="form-heading"><h3>Parlons de votre projet.</h3><p>Quelques informations suffisent pour commencer.</p></div><div className="form-row"><label>Votre nom <span>*</span><input name="name" placeholder="Comment vous appelez-vous ?" autoComplete="name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}/></label><label>Votre téléphone <span>*</span><input type="tel" name="phone" placeholder="+221 77 000 00 00" autoComplete="tel" required minLength={8} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}/></label></div><label>Votre projet <span>*</span><span className="select-wrap"><select name="project" required value={form.project} onChange={e => setForm({...form, project: e.target.value})}><option value="" disabled>Sélectionnez un type de projet</option>{services.map(s => <option key={s.id}>{s.title}</option>)}<option>Autre / à discuter</option></select><ChevronDown size={17}/></span></label><label>Décrivez votre idée <span>*</span><textarea name="message" rows="4" placeholder="Dimensions, besoins, envies… Dites-m’en un peu plus." required minLength={10} value={form.message} onChange={e => setForm({...form, message: e.target.value})}/></label><button type="submit" className="button button-orange submit-button">Envoyer ma demande <ArrowUpRight size={19}/></button><p className="form-note"><WhatsApp size={13}/>Votre demande sera envoyée via WhatsApp. Vos informations restent privées.</p></form>}</div></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-top"><div><Brand footer/><p>Le travail. La passion. Le sens du détail.</p></div><nav aria-label="Navigation de pied de page">{navItems.slice(1).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><a className="back-top" href="#accueil" aria-label="Retour en haut"><ArrowUpRight size={23}/></a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} MOR ALUMINIUM. Tous droits réservés.</p><p>Une ambition artisanale, au Sénégal.</p></div></div></footer>

    <a className="floating-whatsapp" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Contacter MOR ALUMINIUM sur WhatsApp"><span className="floating-tooltip">Un projet en tête ? Parlons-en.</span><WhatsApp size={29}/><span className="floating-dot"/></a>

    {selectedService && <Modal onClose={() => setSelectedService(null)} className="service-modal" label={selectedService.title}><div className="modal-service-icon"><ServiceIcon type={selectedService.icon}/></div><Eyebrow>À ÉTUDIER ENSEMBLE</Eyebrow><h2>{selectedService.title}</h2><p>{selectedService.detail}</p><ul><li><Check size={17}/>Un échange sur vos besoins</li><li><Check size={17}/>Une faisabilité confirmée avant engagement</li><li><Check size={17}/>Une proposition adaptée à votre projet</li></ul><a className="button button-orange" href={whatsapp(`Bonjour MOR ALUMINIUM, je souhaite discuter d’un projet : ${selectedService.title}.`)} target="_blank" rel="noreferrer"><WhatsApp size={19}/>Discuter de ce projet <ArrowUpRight size={18}/></a></Modal>}
    {currentProject && <Modal onClose={() => setSelectedProject(null)} className="gallery-modal" label={currentProject.title}><div className="lightbox-image"><img src={currentProject.image} alt={currentProject.alt}/><button className="lightbox-prev" onClick={() => moveProject(-1)} aria-label="Image précédente"><ChevronLeft size={25}/></button><button className="lightbox-next" onClick={() => moveProject(1)} aria-label="Image suivante"><ChevronRight size={25}/></button></div><div className="lightbox-caption"><div><span>{currentProject.type} · EXEMPLE ILLUSTRATIF</span><h3>{currentProject.title}</h3><p>{currentProject.description}</p></div><span className="lightbox-counter">{String(lightboxProjects.findIndex(p => p.id === currentProject.id) + 1).padStart(2,'0')} / {String(lightboxProjects.length).padStart(2,'0')}</span></div></Modal>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
