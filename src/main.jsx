import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, ArrowRight, BookOpen, Check, ChevronDown, CircleHelp,
  ClipboardCheck, GraduationCap, LibraryBig, Menu, Play, Sparkles, X,
  BarChart3, ShieldCheck, UsersRound, WalletCards
} from 'lucide-react';
import './styles.css';

const products = [
  { id: 'courses', label: 'Courses', eyebrow: '01 / Teach', icon: GraduationCap, title: 'Turn your expertise into a programme people can follow.', copy: 'Build structured lessons, add media and files, and keep every cohort moving with a clear learning path.', stats: ['Modules', 'Video + files', 'Progress'] },
  { id: 'library', label: 'Library', eyebrow: '02 / Publish', icon: LibraryBig, title: 'A living library for the knowledge your organisation owns.', copy: 'Publish books, policies, guides, and resources once — then give every member a place to return to.', stats: ['Books', 'Collections', 'Searchable'] },
  { id: 'exams', label: 'Exams', eyebrow: '03 / Assess', icon: ClipboardCheck, title: 'Make assessment feel like a natural part of learning.', copy: 'Create approved exams, review attempts, and keep results connected to the programme they belong to.', stats: ['Question sets', 'Secure access', 'Results'] },
  { id: 'records', label: 'Records', eyebrow: '04 / Understand', icon: BarChart3, title: 'The operational view behind every learner story.', copy: 'Keep certificates, payment history, attendance, and progress together so your team can act with confidence.', stats: ['Certificates', 'Payments', 'Reporting'] },
];

const audiences = [
  ['01', 'Schools', 'Bring lessons, exams, student records, and resources into one organised space.'],
  ['02', 'Learning programmes', 'Deliver structured programmes, manage cohorts, and review progress without the admin maze.'],
  ['03', 'Education organisations', 'Create modules, upload rich content, publish books, and connect learning to assessment.'],
  ['04', 'Authors & experts', 'Give your knowledge a branded home with the tools to publish, organise, and share it.'],
  ['05', 'Community learning', 'Support literacy, skills training, and accountable programme reporting with ease.'],
  ['06', 'Growing teams', 'Train staff, share policies, organise onboarding, and monitor completion in one workspace.'],
];

const faqs = [
  ['What is ED Library?', 'ED Library is a branded digital learning workspace for organisations. It brings courses, books, exams, records, payments, and certificates into one calm place.'],
  ['Who is it for?', 'Schools, education organisations, learning programmes, authors, community learning teams, and growing organisations that need a more organised way to share knowledge.'],
  ['Can we use our own brand?', 'Yes. The workspace is designed to feel like your organisation — with your domain, your content, your roles, and your way of working.'],
  ['Do we need to install software?', 'No. ED Library is designed to be accessible from the browser, so learners and teams can pick up their work wherever they are.'],
];

function Brand({ dark = false }) {
  return <a className={`brand ${dark ? 'brand--dark' : ''}`} href="#top" aria-label="ED Library home"><span className="brand-mark">ED</span><span className="brand-copy"><strong>ED Library</strong><small>Learning workspace</small></span></a>;
}

function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? 'section-label--light' : ''}`}><span className="section-label-dot" />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState('courses');
  const [demoStep, setDemoStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const active = products.find((product) => product.id === activeProduct);
  const ProductIcon = active.icon;

  const closeMenu = () => setMenuOpen(false);

  return <div id="top" className="app">
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className={`desktop-nav ${menuOpen ? 'desktop-nav--open' : ''}`} aria-label="Primary navigation">
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#audiences" onClick={closeMenu}>Who it’s for</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#login" onClick={closeMenu}>Login <ArrowUpRight size={14} /></a>
        </nav>
        <a className="button button--small button--nav" href="#demo">Book a demo <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <SectionLabel light>Learning, organised beautifully</SectionLabel>
            <h1>Put your<br /><em>knowledge</em><br />to work.</h1>
            <p className="hero-lede">ED Library gives organisations one clear, branded home for the courses, books, exams, and records that move people forward.</p>
            <div className="hero-actions"><a className="button button--coral" href="#demo">Book a demo <ArrowUpRight size={17} /></a><a className="text-link text-link--light" href="#platform">Explore the platform <ArrowRight size={16} /></a></div>
            <div className="hero-proof"><span><Check size={14} /> No software to install</span><span><Check size={14} /> Built for organisations</span></div>
          </div>
          <div className="hero-visual" aria-label="ED Library workspace preview">
            <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
            <div className="workspace-card">
              <div className="workspace-topbar"><span className="mini-brand"><span className="brand-mark brand-mark--mini">ED</span> ED Library</span><span className="topbar-status"><span className="status-dot" /> Workspace live</span></div>
              <div className="workspace-body"><aside className="workspace-sidebar"><span className="sidebar-pill sidebar-pill--active"><GraduationCap size={15} /> Overview</span><span className="sidebar-pill"><BookOpen size={15} /> Courses</span><span className="sidebar-pill"><LibraryBig size={15} /> Library</span><span className="sidebar-pill"><ClipboardCheck size={15} /> Exams</span><span className="sidebar-pill"><BarChart3 size={15} /> Records</span><div className="sidebar-user"><span className="avatar">AM</span><span>Amina Mensah<small>Administrator</small></span></div></aside><div className="workspace-content"><div className="workspace-greeting"><div><span className="micro-label">MONDAY, 28 OCTOBER 2024</span><h3>Good morning, Amina</h3></div><span className="workspace-bell">✦</span></div><div className="workspace-metrics"><div><span className="metric-label">Active learners</span><strong>1,284</strong><small className="metric-up">↗ 12.8%</small></div><div><span className="metric-label">Completion rate</span><strong>78%</strong><small className="metric-neutral">on track</small></div></div><div className="chart-card"><div className="chart-heading"><span>Learning activity</span><small>Last 30 days⌄</small></div><div className="chart"><span className="chart-y y1">100</span><span className="chart-y y2">50</span><span className="chart-y y3">0</span><svg viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3157d5" stopOpacity=".24" /><stop offset="1" stopColor="#3157d5" stopOpacity="0" /></linearGradient></defs><path d="M0,94 C28,89 29,71 56,77 S91,62 116,67 S150,34 174,55 S209,43 233,48 S263,20 290,32 S328,14 360,18 V120 H0 Z" fill="url(#chartFill)" /><path d="M0,94 C28,89 29,71 56,77 S91,62 116,67 S150,34 174,55 S209,43 233,48 S263,20 290,32 S328,14 360,18" fill="none" stroke="#3157d5" strokeWidth="2.5" /></svg><div className="chart-x"><span>01 Oct</span><span>15 Oct</span><span>28 Oct</span></div></div></div></div></div>
            </div>
            <div className="floating-note floating-note--top"><span className="note-icon"><Sparkles size={15} /></span><span><strong>Everything in one place</strong><small>courses · books · records</small></span></div>
            <div className="floating-note floating-note--bottom"><span className="note-check"><Check size={15} /></span><span><strong>Workspace ready</strong><small>for your organisation</small></span></div>
          </div>
        </div>
        <div className="hero-scroll"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="logo-strip"><div className="container logo-strip-inner"><span className="logo-strip-label">Made for the work<br />behind the learning</span><div className="logo-list"><span><ShieldCheck size={16} /> Secure by design</span><span><UsersRound size={16} /> Organisation-ready</span><span><WalletCards size={16} /> Payments & records</span><span><Sparkles size={16} /> Calm by default</span></div></div></section>

      <section id="platform" className="section section--platform"><div className="container"><div className="section-intro section-intro--split"><div><SectionLabel>One workspace, four powerful tools</SectionLabel><h2>Less admin.<br /><em>More learning.</em></h2></div><p>Bring the everyday work of learning into one dependable place — designed around the way organisations actually operate.</p></div><div className="product-layout"><div className="product-list">{products.map((product) => { const Icon = product.icon; return <button key={product.id} className={`product-tab ${activeProduct === product.id ? 'product-tab--active' : ''}`} onClick={() => setActiveProduct(product.id)}><span className="product-tab-number">{product.eyebrow}</span><span className="product-tab-name"><Icon size={19} />{product.label}</span><ArrowUpRight size={17} /></button>; })}</div><div className="product-detail"><div className="product-detail-visual"><div className="product-detail-grid" /><div className="product-detail-header"><span className="product-detail-icon"><ProductIcon size={22} /></span><span className="detail-window"><span /><span /><span /></span><span className="detail-live">Live workspace</span></div><div className="detail-content"><span className="micro-label">{active.eyebrow}</span><h3>{active.title}</h3><p>{active.copy}</p><div className="detail-stats">{active.stats.map((stat) => <span key={stat}>{stat} <Check size={13} /></span>)}</div></div><div className="detail-footer"><span>ED Library / {active.label}</span><span>01—04</span></div></div><div className="product-detail-copy"><span className="micro-label">The workspace</span><h3>One calm system for the whole journey.</h3><p>From first lesson to final certificate, your team can see what’s happening and your learners always know what comes next.</p><a className="text-link" href="#demo">See how it works <ArrowRight size={16} /></a></div></div></div></div></section>

      <section id="audiences" className="section section--audiences"><div className="container"><div className="section-intro"><SectionLabel>Who is ED Library for?</SectionLabel><h2>Built for organisations<br />that <em>teach, share,</em> and grow.</h2></div><div className="audience-grid">{audiences.map(([number, title, copy]) => <div className="audience-card" key={title}><span className="audience-number">{number}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={18} /></div>)}</div></div></section>

      <section className="section section--benefits"><div className="container benefits-layout"><div className="benefits-copy"><SectionLabel light>Why teams choose ED Library</SectionLabel><h2>Your work is complex.<br /><em>Your workspace<br />doesn’t have to be.</em></h2><p>Every detail is designed to take a little weight off your team — so the important work gets more of your attention.</p><a className="button button--outline-light" href="#demo">Book a walkthrough <ArrowUpRight size={16} /></a></div><div className="benefit-stack"><div className="benefit-card benefit-card--large"><span className="benefit-icon"><ShieldCheck size={20} /></span><span className="micro-label">01 / One source of truth</span><h3>Everything your organisation knows, in one place.</h3><p>Courses, books, records, payments, certificates — connected from day one.</p><div className="benefit-lines"><i /><i /><i /><i /><i /></div></div><div className="benefit-row"><div className="benefit-card"><span className="benefit-icon benefit-icon--coral"><UsersRound size={19} /></span><h3>Give everyone the right role.</h3><p>Simple permissions for admins, instructors, authors, and learners.</p></div><div className="benefit-card"><span className="benefit-icon benefit-icon--aqua"><Sparkles size={19} /></span><h3>Make progress visible.</h3><p>Clear signals for your team and better momentum for learners.</p></div></div></div></div></section>

      <section id="demo" className="section section--demo"><div className="container"><div className="demo-heading"><div><SectionLabel>See it in action</SectionLabel><h2>A better day starts<br />with a <em>clearer view.</em></h2></div><p>Take a guided look at the moments that matter — from setting up a programme to seeing your organisation’s progress.</p></div><div className="demo-window"><div className="demo-sidebar"><span className="demo-sidebar-brand">ED <span>Library</span></span>{['Set up your space', 'Build your content', 'Bring people in', 'See what’s working'].map((label, index) => <button key={label} className={demoStep === index ? 'active' : ''} onClick={() => setDemoStep(index)}><span>0{index + 1}</span>{label}<ArrowRight size={14} /></button>)}<span className="demo-sidebar-foot">A calmer way to work</span></div><div className="demo-main"><div className="demo-main-top"><span className="micro-label">ED LIBRARY WALKTHROUGH / 0{demoStep + 1}</span><span className="demo-progress"><i style={{ width: `${(demoStep + 1) * 25}%` }} /></span></div><div className="demo-main-content"><span className="demo-number">0{demoStep + 1}</span><h3>{['Start with a space that feels like yours.', 'Turn your knowledge into a clear path.', 'Give every learner a next step.', 'Keep the full picture in view.'][demoStep]}</h3><p>{['Choose your organisation name, domain, and roles. Your workspace is ready before the first learner arrives.', 'Build courses, publish books, upload resources, and connect assessments without switching tools.', 'Invite teams and learners into a simple experience that makes momentum feel natural.', 'See progress, records, payments, and certificates without assembling the story yourself.'][demoStep]}</p><div className="demo-actions"><button className="button button--dark" onClick={() => setDemoStep((demoStep + 1) % 4)}>{demoStep === 3 ? 'Start again' : 'Next moment'} <ArrowRight size={16} /></button><span><Play size={15} fill="currentColor" /> 04:12 total walkthrough</span></div></div><div className="demo-graphic"><div className="graphic-circle graphic-circle--one" /><div className="graphic-circle graphic-circle--two" /><div className="graphic-card"><span className="graphic-card-top">Your workspace <span>•••</span></span><div className="graphic-bars"><i /><i /><i /><i /></div><span className="graphic-card-bottom">{['Workspace setup', 'Course builder', 'Learner view', 'Progress report'][demoStep]}</span></div></div></div></div></div></section>

      <section id="pricing" className="section section--pricing"><div className="container"><div className="pricing-heading"><div><SectionLabel>Simple to start</SectionLabel><h2>Choose the room<br />your work <em>needs.</em></h2></div><p>Every organisation is different. Start with the essentials, then shape a workspace that fits how you teach, publish, and grow.</p></div><div className="pricing-grid"><div className="price-card"><span className="micro-label">For getting started</span><h3>Essentials</h3><p>Everything you need to bring your core learning resources together.</p><div className="price"><strong>Custom</strong><span>for your organisation</span></div><a className="text-link" href="#demo">Talk to us <ArrowRight size={16} /></a><div className="price-features"><span><Check size={15} /> Courses & library</span><span><Check size={15} /> Learner records</span><span><Check size={15} /> Branded workspace</span></div></div><div className="price-card price-card--featured"><span className="price-badge">Most popular</span><span className="micro-label">For growing programmes</span><h3>Organisation</h3><p>The full workspace for teams ready to make learning a system.</p><div className="price"><strong>Custom</strong><span>for your organisation</span></div><a className="button button--coral button--full" href="#demo">Book a demo <ArrowUpRight size={16} /></a><div className="price-features"><span><Check size={15} /> Everything in Essentials</span><span><Check size={15} /> Exams & certificates</span><span><Check size={15} /> Payments & reporting</span></div></div><div className="price-card"><span className="micro-label">For a tailored setup</span><h3>Partner</h3><p>A considered implementation for complex, multi-programme teams.</p><div className="price"><strong>Let’s talk</strong><span>about your needs</span></div><a className="text-link" href="#demo">Start a conversation <ArrowRight size={16} /></a><div className="price-features"><span><Check size={15} /> Custom onboarding</span><span><Check size={15} /> Domain & roles</span><span><Check size={15} /> Guided support</span></div></div></div></div></section>

      <section id="faq" className="section section--faq"><div className="container faq-layout"><div><SectionLabel>Questions, answered</SectionLabel><h2>Good to know<br /><em>before you begin.</em></h2><p className="faq-intro">Still curious? We’d love to show you around.</p><a className="text-link" href="#demo">Book a conversation <ArrowRight size={16} /></a></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? 'faq-item--open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>

      <section className="final-cta"><div className="container final-cta-inner"><SectionLabel>Ready when you are</SectionLabel><h2>Make space for<br /><em>better learning.</em></h2><p>Let’s talk about what your organisation is building — and the workspace it deserves.</p><a className="button button--dark" href="#demo">Book a demo <ArrowUpRight size={17} /></a></div></section>
    </main>

    <footer className="site-footer" id="login"><div className="container footer-grid"><div><Brand dark /><p className="footer-note">A calmer, clearer way<br />to organise learning.</p></div><div className="footer-column"><span>Explore</span><a href="#platform">Platform</a><a href="#audiences">Who it’s for</a><a href="#pricing">Pricing</a></div><div className="footer-column"><span>Connect</span><a href="#demo">Book a demo</a><a href="#faq">FAQ</a><a href="#login">Login</a></div><div className="footer-column"><span>Contact</span><a href="mailto:hello@edlibrary.org">hello@edlibrary.org</a><a href="#top">Back to top ↑</a></div></div><div className="container footer-bottom"><span>© 2024 ED Library. All rights reserved.</span><span>Built for the work behind the learning.</span></div></footer>
  </div>;
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
