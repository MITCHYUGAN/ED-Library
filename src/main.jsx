import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, ArrowRight, BookOpen, Check, ChevronDown,
  ClipboardCheck, GraduationCap, LibraryBig, Menu, Play, Sparkles, X,
  BarChart3, ShieldCheck, UsersRound, WalletCards
} from 'lucide-react';
import './styles.css';

const products = [
  { id: 'courses', label: 'Courses', eyebrow: '01 / Teach', icon: GraduationCap, title: 'Create courses people can follow.', copy: 'Build structured lessons, add multimedia content, and keep learning resources organised for your learners.', stats: ['Modules', 'Video + files', 'Progress'] },
  { id: 'library', label: 'Library', eyebrow: '02 / Publish', icon: LibraryBig, title: 'Publish books and resources in one place.', copy: 'Create digital books with chapters and pages, then support borrowing, purchasing, and controlled downloads.', stats: ['Digital books', 'Chapters', 'Resources'] },
  { id: 'exams', label: 'Exams', eyebrow: '03 / Assess', icon: ClipboardCheck, title: 'Connect learning content with assessment.', copy: 'Create exams, manage approved access, and keep results connected to the courses and organisations they belong to.', stats: ['Exams', 'Results', 'Certificates'] },
  { id: 'records', label: 'Records', eyebrow: '04 / Understand', icon: BarChart3, title: 'The operational view behind every learner story.', copy: 'Manage learner records, payment history, certificates, and progress within the organisation workspace.', stats: ['Records', 'Payments', 'Progress'] },
];

const audiences = [
  ['01', 'Schools', 'Bring lessons, exams, student records, certificates and resources into one organised digital space.'],
  ['02', 'Tutors', 'Package lessons, share resources, track learners, and keep teaching materials available anywhere.'],
  ['03', 'Training centres', 'Deliver structured programmes, manage cohorts, publish resources, and review progress across courses.'],
  ['04', 'Course creators', 'Create modules, upload videos and files, publish books, and connect learning content with assessments.'],
  ['05', 'NGOs & communities', 'Support community learning, literacy projects, skills training, and accountable programme reporting.'],
  ['06', 'Businesses', 'Train staff, share policies, organise onboarding, and monitor completion in one workspace.'],
];

const faqs = [
  ['What is ED Library?', 'ED Library is a branded digital learning workspace for organisations. It brings courses, books, exams, records, payments and certificates into one organised place.'],
  ['Who is it for?', 'ED Library is designed for schools, tutors, training centres, course creators, NGOs, community organisations and businesses that need a structured digital learning space.'],
  ['Can we use our own domain and branding?', 'Yes. Each organisation can use its approved domain, logo, theme colour, homepage background and welcome expression without affecting other organisations.'],
  ['Does ED Library support books as well as courses?', 'Yes. The platform supports online courses, modules, multimedia content, digital books, chapters, pages, borrowing, purchasing and controlled downloads.'],
  ['Can schools manage records, exams, certificates and payments?', 'Yes. Approved organisation staff can manage learner records, exams, results, certificates, school-fee collection, subscription settings and payment history according to their role.'],
  ['Do we need to install software?', 'No. ED Library is designed to be accessible through the browser.'],
  ['Can I cancel my subscription?', 'Yes. Users can cancel their subscription and subscribe again if they choose.'],
  ['How is ED Library secured?', 'ED Library uses layered security controls, organisation-separated workspaces, role-based access, multi-factor authentication and protected payment processing.'],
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
          <a href="https://applib.cloud/accounts/login/" onClick={closeMenu}>Login <ArrowUpRight size={14} /></a>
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
            <SectionLabel light>Learning workspace</SectionLabel>
            <h1><span>Launch your</span><em>Digital Learning</em><span>Space</span></h1>
            <p className="hero-lede">ED Library helps organisations manage all their online learning resources.</p>
            <div className="hero-actions"><a className="button button--coral" href="#demo">Book a demo <ArrowUpRight size={17} /></a><a className="text-link text-link--light" href="#platform">Explore the platform <ArrowRight size={16} /></a></div>
            <div className="hero-proof"><span><Check size={14} /> Courses, books &amp; records</span><span><Check size={14} /> Built for organisations</span></div>
          </div>
          <div className="hero-visual" aria-label="ED Library workspace preview">
            <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
            <div className="workspace-card">
              <div className="workspace-topbar"><span className="mini-brand"><span className="brand-mark brand-mark--mini">ED</span> ED Library</span><span className="topbar-status"><span className="status-dot" /> Illustrative demo data</span></div>
              <div className="workspace-body"><aside className="workspace-sidebar"><span className="sidebar-pill sidebar-pill--active"><GraduationCap size={15} /> Overview</span><span className="sidebar-pill"><BookOpen size={15} /> Courses</span><span className="sidebar-pill"><LibraryBig size={15} /> Library</span><span className="sidebar-pill"><ClipboardCheck size={15} /> Exams</span><span className="sidebar-pill"><BarChart3 size={15} /> Records</span><div className="sidebar-user"><span className="avatar">AM</span><span>Amina Mensah<small>Administrator</small></span></div></aside><div className="workspace-content"><div className="workspace-greeting"><div><span className="micro-label">MONDAY, 28 OCTOBER 2024</span><h3>Good morning, Amina</h3></div><span className="workspace-bell">✦</span></div><div className="workspace-metrics"><div><span className="metric-label">Active learners</span><strong>1,284</strong><small className="metric-up">↗ 12.8%</small></div><div><span className="metric-label">Completion rate</span><strong>78%</strong><small className="metric-neutral">on track</small></div></div><div className="chart-card"><div className="chart-heading"><span>Learning activity</span><small>Last 30 days⌄</small></div><div className="chart"><span className="chart-y y1">100</span><span className="chart-y y2">50</span><span className="chart-y y3">0</span><svg viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3157d5" stopOpacity=".24" /><stop offset="1" stopColor="#3157d5" stopOpacity="0" /></linearGradient></defs><path d="M0,94 C28,89 29,71 56,77 S91,62 116,67 S150,34 174,55 S209,43 233,48 S263,20 290,32 S328,14 360,18 V120 H0 Z" fill="url(#chartFill)" /><path d="M0,94 C28,89 29,71 56,77 S91,62 116,67 S150,34 174,55 S209,43 233,48 S263,20 290,32 S328,14 360,18" fill="none" stroke="#3157d5" strokeWidth="2.5" /></svg><div className="chart-x"><span>01 Oct</span><span>15 Oct</span><span>28 Oct</span></div></div></div></div></div>
            </div>
            <div className="floating-note floating-note--top"><span className="note-icon"><Sparkles size={15} /></span><span><strong>Everything in one place</strong><small>courses · books · records</small></span></div>
            <div className="floating-note floating-note--bottom"><span className="note-check"><Check size={15} /></span><span><strong>Workspace ready</strong><small>for your organisation</small></span></div>
          </div>
        </div>
        <div className="hero-scroll"><span>Scroll to explore</span><span className="scroll-line" /></div>
      </section>

      <section className="logo-strip"><div className="container logo-strip-inner"><span className="logo-strip-label">Made for the work<br />behind the learning</span><div className="logo-list"><span><ShieldCheck size={16} /> Secure by design</span><span><UsersRound size={16} /> Organisation-ready</span><span><WalletCards size={16} /> Payments & records</span><span><Sparkles size={16} /> Calm by default</span></div></div></section>

      <section id="platform" className="section section--platform"><div className="container"><div className="section-intro section-intro--split"><div><SectionLabel>One workspace, four powerful tools</SectionLabel><h2>Less admin.<br /><em>More learning.</em></h2></div><p>Bring courses, books, exams, records, payments and certificates into one dependable organisation workspace.</p></div><div className="product-layout"><div className="product-list">{products.map((product) => { const Icon = product.icon; return <button key={product.id} className={`product-tab ${activeProduct === product.id ? 'product-tab--active' : ''}`} onClick={() => setActiveProduct(product.id)}><span className="product-tab-number">{product.eyebrow}</span><span className="product-tab-name"><Icon size={19} />{product.label}</span><ArrowUpRight size={17} /></button>; })}</div><div className="product-detail"><div className="product-detail-visual"><div className="product-detail-grid" /><div className="product-detail-header"><span className="product-detail-icon"><ProductIcon size={22} /></span><span className="detail-window"><span /><span /><span /></span><span className="detail-live">Live workspace</span></div><div className="detail-content"><span className="micro-label">{active.eyebrow}</span><h3>{active.title}</h3><p>{active.copy}</p><div className="detail-stats">{active.stats.map((stat) => <span key={stat}>{stat} <Check size={13} /></span>)}</div></div><div className="detail-footer"><span>ED Library / {active.label}</span><span>01—04</span></div></div><div className="product-detail-copy"><span className="micro-label">The workspace</span><h3>One calm system for the whole journey.</h3><p>From lessons and learning content through assessment, records, payments and certificates, give organisations one connected workspace for managing learning.</p><a className="text-link" href="#demo">See how it works <ArrowRight size={16} /></a></div></div></div></div></section>

      <section id="audiences" className="section section--audiences"><div className="container"><div className="section-intro"><SectionLabel>Who is ED Library for?</SectionLabel><h2>Built for organisations<br />that <em>teach, train,</em><br />publish, or support learning.</h2></div><div className="audience-grid">{audiences.map(([number, title, copy]) => <div className="audience-card" key={title}><span className="audience-number">{number}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={18} /></div>)}</div></div></section>

      <section className="section section--benefits"><div className="container benefits-layout"><div className="benefits-copy"><SectionLabel light>Benefits</SectionLabel><h2>Your work is complex.<br /><em>Your workspace<br />doesn’t have to be.</em></h2><p>ED Library brings courses, books, exams, records, payments and certificates into one organised learning workspace.</p><a className="button button--outline-light" href="#demo">Book a walkthrough <ArrowUpRight size={16} /></a></div><div className="benefit-stack"><div className="benefit-card benefit-card--large"><span className="benefit-icon"><ShieldCheck size={20} /></span><span className="micro-label">01 / One workspace</span><h3>Everything your organisation needs, in one place.</h3><p>Courses, books, exams, records, payments and certificates connected within one workspace.</p><div className="benefit-lines"><i /><i /><i /><i /><i /></div></div><div className="benefit-row"><div className="benefit-card"><span className="benefit-icon benefit-icon--coral"><UsersRound size={19} /></span><h3>Your organisation, your way.</h3><p>Give your organisation a branded learning space with your own domain, logo, theme and roles.</p></div><div className="benefit-card"><span className="benefit-icon benefit-icon--aqua"><Sparkles size={19} /></span><h3>Keep learning organised.</h3><p>Give instructors, learners, administrators and other approved users access to the content and records they need according to their role.</p></div></div></div></div></section>

      <section id="demo" className="section section--demo"><div className="container"><div className="demo-heading"><div><SectionLabel>See it in action</SectionLabel><h2>A better day starts<br />with a <em>clearer view.</em></h2></div><p>Take a guided look at the moments that matter — from setting up your organisation to creating learning content, managing learners, and reviewing progress.</p></div><div className="demo-window"><div className="demo-sidebar"><span className="demo-sidebar-brand">ED <span>Library</span></span>{['Set up your space', 'Build your content', 'Bring people in', 'See what’s working'].map((label, index) => <button key={label} className={demoStep === index ? 'active' : ''} onClick={() => setDemoStep(index)}><span>0{index + 1}</span>{label}<ArrowRight size={14} /></button>)}<span className="demo-sidebar-foot">A calmer way to work</span></div><div className="demo-main"><div className="demo-main-top"><span className="micro-label">ED LIBRARY WALKTHROUGH / 0{demoStep + 1}</span><span className="demo-progress"><i style={{ width: `${(demoStep + 1) * 25}%` }} /></span></div><div className="demo-main-content"><span className="demo-number">0{demoStep + 1}</span><h3>{['Prepare a workspace for your organisation.', 'Create courses, books and learning content.', 'Connect learners, instructors and members.', 'Manage records, exams, payments and progress.'][demoStep]}</h3><p>{['Choose your organisation details, domain, branding and plan to prepare your learning workspace.', 'Create courses, publish books, upload resources and add multimedia learning content.', 'Use organisation roles and approved access methods to connect learners, instructors and other members to the workspace.', 'Manage learner records, exams, results, certificates, payments and progress from the organisation workspace.'][demoStep]}</p><div className="demo-actions"><button className="button button--dark" onClick={() => setDemoStep((demoStep + 1) % 4)}>{demoStep === 3 ? 'Start again' : 'Next moment'} <ArrowRight size={16} /></button><span><Play size={15} fill="currentColor" /> 04:12 total walkthrough</span></div></div><div className="demo-graphic"><div className="graphic-circle graphic-circle--one" /><div className="graphic-circle graphic-circle--two" /><div className="graphic-card"><span className="graphic-card-top">Your workspace <span>•••</span></span><div className="graphic-bars"><i /><i /><i /><i /></div><span className="graphic-card-bottom">{['Workspace', 'Course builder', 'Library & exams', 'Records'][demoStep]}</span></div></div></div></div></div></section>

      <section id="pricing" className="section section--pricing"><div className="container"><div className="pricing-heading"><div><SectionLabel>Pricing</SectionLabel><h2>Plans that grow with<br /><em>your organisation.</em></h2></div><p>Choose Starter, Growth, or Professional with monthly, quarterly, or annual billing. Every paid plan includes a 30-day free trial.</p></div><div className="pricing-grid"><div className="price-card"><span className="micro-label">For smaller organisations</span><h3>Starter</h3><p>A clear starting point for organisations bringing learning online.</p><div className="price"><strong>Local currency</strong><span>pricing available for your country</span></div><a className="text-link" href="https://applib.cloud/pricing/">View pricing <ArrowRight size={16} /></a><div className="price-features"><span><Check size={15} /> Up to 20 users</span><span><Check size={15} /> 30-day free trial</span><span><Check size={15} /> Courses, books and records</span></div></div><div className="price-card price-card--featured"><span className="price-badge">For growing teams</span><span className="micro-label">For growing organisations</span><h3>Growth</h3><p>More room for organisations managing larger learning communities.</p><div className="price"><strong>Local currency</strong><span>pricing available for your country</span></div><a className="button button--coral button--full" href="https://applib.cloud/pricing/">View pricing <ArrowUpRight size={16} /></a><div className="price-features"><span><Check size={15} /> Up to 200 users</span><span><Check size={15} /> 30-day free trial</span><span><Check size={15} /> Exams, certificates and payments</span></div></div><div className="price-card"><span className="micro-label">For larger organisations</span><h3>Professional</h3><p>A higher user limit for organisations with broader learning needs.</p><div className="price"><strong>Local currency</strong><span>pricing available for your country</span></div><a className="text-link" href="https://applib.cloud/pricing/">View pricing <ArrowRight size={16} /></a><div className="price-features"><span><Check size={15} /> Up to 2,000 users</span><span><Check size={15} /> 30-day free trial</span><span><Check size={15} /> Country-based currency handling</span></div></div></div><p className="pricing-note">Pricing is shown in your selected country’s currency when available. For custom or unlimited users, contact the sales team.</p></div></section>

      <section id="faq" className="section section--faq"><div className="container faq-layout"><div><SectionLabel>Questions, answered</SectionLabel><h2>Good to know<br /><em>before you begin.</em></h2><p className="faq-intro">Still curious? We’d love to show you around.</p><a className="text-link" href="#demo">Book a conversation <ArrowRight size={16} /></a></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? 'faq-item--open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><ChevronDown size={18} /></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>

      <section className="final-cta"><div className="container final-cta-inner"><SectionLabel>Ready when you are</SectionLabel><h2>Make space for<br /><em>better learning.</em></h2><p>Let’s talk about what your organisation is building — and the workspace it needs.</p><a className="button button--dark" href="#demo">Book a demo <ArrowUpRight size={17} /></a></div></section>
    </main>

    <footer className="site-footer" id="login"><div className="container footer-grid"><div><Brand dark /><p className="footer-note">A clearer way<br />to organise learning.</p></div><div className="footer-column"><span>Explore</span><a href="#platform">Platform</a><a href="#audiences">Who it’s for</a><a href="#pricing">Pricing</a></div><div className="footer-column"><span>Connect</span><a href="#demo">Book a demo</a><a href="#faq">FAQ</a><a href="https://applib.cloud/accounts/login/">Login</a></div><div className="footer-column"><span>Contact</span><a href="https://wa.me/447876133319?text=Hello%2C%20I%20would%20like%20to%20learn%20more%20about%20ED%20Library." target="_blank" rel="noreferrer">WhatsApp</a><a href="https://applib.cloud/terms/">Terms</a><a href="https://applib.cloud/privacy/">Privacy Policy</a></div></div><div className="container footer-bottom"><span>© 2024 ED Library. All rights reserved.</span><span>Built for the work behind the learning.</span></div></footer>
  </div>;
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
