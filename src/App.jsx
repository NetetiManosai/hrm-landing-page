import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight, Sparkles, CheckCircle2, Moon, Sun, 
  Users, Wallet, MapPin, FileText, Calendar, 
  BarChart3, Languages, ClipboardList, Award, 
  Mail, Phone, Globe, Star, Shield, Zap, Cpu, Layers,
  Megaphone, UserPlus, TrendingUp, Receipt, LogOut, FormInput,
  Fingerprint, MessageSquare, ShieldCheck, Briefcase, Lock,
  MessageCircle, FileDown, ExternalLink, Menu, X
} from 'lucide-react'
import logo from './assets/logo.png'
import employeeImg from './assets/employee.png'
import payrollImg from './assets/payroll.png'
import hrmTrackingImg from './assets/hrm_tracking.png'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [isYearly, setIsYearly] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  const isMobile = windowWidth <= 768
  const isTablet = windowWidth <= 1024 && windowWidth > 768

  const navigateTo = (page) => {
    setCurrentPage(page)
    setIsMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navLinks = ['Home', 'Features', 'Pricing', 'Contact']
  
  const floatingFeatures = [
    { title: 'Survey Forms', desc: 'Employee Survey Forms', icon: <ClipboardList />, top: '10%', right: '5%' },
    { title: 'Multi Languages', desc: 'Multi Languages Support', icon: <Languages />, top: '25%', right: '15%' },
    { title: 'Attendance Tracking', desc: 'Employee Attendance', icon: <Calendar />, top: '35%', right: '0%' },
    { title: 'Leaves', desc: 'Manage Employee Leaves', icon: <Users />, top: '45%', right: '10%' },
    { title: 'Letter Heads', desc: 'Dynamic Letter Heads', icon: <FileText />, top: '55%', right: '0%' },
    { title: 'Locations', desc: 'Multiple Locations', icon: <MapPin />, top: '65%', right: '15%' },
    { title: 'Assets', desc: 'Manage Company Assets', icon: <BarChart3 />, top: '75%', right: '5%' },
    { title: 'Payroll Processing', desc: 'One Click Payroll', icon: <Wallet />, top: '85%', right: '10%' },
  ]

  const coreFeatures = [
    'HR Management', 'Employee Management', 'Asset Management', 'Shifts', 'Appreciations', 
    'Holiday', 'Leave Management', 'Company Policy', 'Attendance', 'Roles', 
    'Permissions', 'News', 'Offboarding', 'Survey Form', 'Accounting', 
    'Payroll', 'Increment/Promotion', 'Currencies', 'Expenses', 'Awards', 'Salary Slips'
  ]

  const testimonials = [
    { 
      name: 'Mitch', 
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      quote: 'The easy of the SHNOOR software allowed me to migrate out current workflow into the system along with train our employees without hardship.' 
    },
    { 
      name: 'Aaron', 
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      quote: 'Leveraging modern technology and passion for supporting local Ag, SHNOOR is the next evolutionary stage in the procurement of software to streamline workflow for processors.' 
    },
    { 
      name: 'William', 
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      quote: 'Having the ability to streamline my teams from processing to retail with one system has changed the way we do business.' 
    }
  ]

  const logos = [
    { name: 'TechFlow', icon: <Sparkles size={24} /> },
    { name: 'GlobalNet', icon: <Globe size={24} /> },
    { name: 'Vertex', icon: <Layers size={24} /> },
    { name: 'Securely', icon: <Shield size={24} /> },
    { name: 'Quantum', icon: <Zap size={24} /> },
    { name: 'NexGen', icon: <Cpu size={24} /> },
  ]

  const featureCards = {
    employee: [
      { title: 'News', desc: 'Keep your team updated with company-wide announcements, policy changes, and important events in real-time.', icon: <Megaphone size={40} /> },
      { title: 'Leaves/Attendance', desc: 'Streamline employee attendance tracking and leave requests with an automated, easy-to-use approval workflow.', icon: <Calendar size={40} /> },
      { title: 'Location Based Employee', desc: 'Manage field staff and remote teams effectively with location-based tracking and regional management tools.', icon: <MapPin size={40} /> }
    ],
    payroll: [
      { title: 'Once Click Payroll', desc: 'Generate error-free payroll for your entire organization with a single click, including automated tax calculations and deductions.', icon: <Wallet size={40} /> },
      { title: 'Salary Slips', desc: 'Automatically generate and distribute professional, itemized salary slips to employees via email or the self-service portal.', icon: <FileText size={40} /> },
      { title: 'Increment/Promotion', desc: 'Track employee growth and manage salary hikes or position changes with a structured, data-driven promotion system.', icon: <TrendingUp size={40} /> }
    ],
    accounting: [
      { title: 'Expense Management', desc: 'Simplify business spending with digital receipt uploads, automated reimbursements, and real-time expense tracking.', icon: <Receipt size={40} /> },
      { title: 'Offboarding', desc: 'Ensure a smooth exit process with automated checklists for asset recovery, final settlements, and exit interviews.', icon: <LogOut size={40} /> },
      { title: 'Survey Forms', desc: 'Gather valuable feedback from your employees with custom-built survey forms for engagement, satisfaction, and performance.', icon: <FormInput size={40} /> }
    ]
  }

  const pricingPlans = [
    {
      name: 'Free',
      desc: 'Perfect for getting started with professional hrm',
      price: 0,
      features: ['Up to 10 employees', 'Basic invoice templates', 'Email support', 'Payment reminders', 'Basic reporting'],
      buttonText: 'Start Free',
      popular: false
    },
    {
      name: 'Professional',
      desc: 'Best for growing business',
      price: 19,
      features: ['Unlimited employees', 'Advanced HRM templates', 'Priority email support', 'Smart payment reminders', 'Custom branding', 'Team collaboration (5 Users)'],
      buttonText: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Business',
      desc: 'For established businesses',
      price: 49,
      features: ['Everything in Professional', 'Custom HRM templates', '24/7 phone support', 'Automated payment reminders', 'White-label branding', 'Unlimited team members'],
      buttonText: 'Start Free Trial',
      popular: false
    }
  ]


  const headerBg = isDarkMode ? '#0A051D' : '#60D1B0';
  const headerTextColor = isDarkMode ? '#F8FAFC' : '#000';
  const logoFilter = isDarkMode ? 'brightness(0) invert(1)' : 'drop-shadow(0 0 8px rgba(0,0,0,0.15))';

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="header" style={{ 
        background: headerBg, 
        padding: '0 5%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        position: 'fixed',
        width: '100%',
        height: '85px',
        zIndex: 1000,
        transition: 'all 0.4s ease',
        borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer' }} onClick={() => navigateTo('home')}>
          <img src={logo} alt="Logo" style={{ height: '65px', filter: logoFilter }} />
          <div style={{ fontSize: '1.8rem', fontWeight: '900', letterSpacing: '1px', color: headerTextColor, textTransform: 'uppercase' }} className="logo-text">SHNOOR</div>
        </div>
        
        <nav className="desktop-nav" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {navLinks.map(link => (
            <button 
              key={link} 
              className={`pill ${currentPage === link.toLowerCase() ? 'pill-dark' : 'pill-orange'}`} 
              style={{ 
                padding: '8px 22px', 
                fontSize: '0.9rem', 
                boxShadow: '0 4px 15px rgba(217, 140, 45, 0.3)',
                border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : 'none'
              }}
              onClick={() => navigateTo(link.toLowerCase())}
            >
              {link}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginLeft: '20px' }}>
            <button className="pill pill-orange" style={{ padding: '8px 22px', fontSize: '0.9rem' }} onClick={() => navigateTo('register')}>Register</button>
            <button className="pill pill-orange" style={{ padding: '8px 22px', fontSize: '0.9rem' }} onClick={() => navigateTo('login')}>Login</button>
            <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} style={{ marginLeft: '10px', color: headerTextColor }}>
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>
        </nav>

        <div className="mobile-toggle" style={{ display: 'none', gap: '15px', alignItems: 'center' }}>
          <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} style={{ color: headerTextColor }}>
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ background: 'none', color: headerTextColor }}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu*/}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'fixed',
                top: '85px',
                right: 0,
                width: '100%',
                height: 'calc(100vh - 85px)',
                background: isDarkMode ? '#0A051D' : '#60D1B0',
                zIndex: 999,
                padding: '40px 10%',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                boxShadow: '-10px 0 30px rgba(0,0,0,0.1)'
              }}
            >
              {navLinks.map(link => (
                <button 
                  key={link} 
                  style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: '900', 
                    color: headerTextColor, 
                    textTransform: 'uppercase',
                    background: 'none',
                    textAlign: 'left',
                    padding: '10px 0'
                  }}
                  onClick={() => navigateTo(link.toLowerCase())}
                >
                  {link}
                </button>
              ))}
              <div style={{ marginTop: 'auto', marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <button 
                  className="pill pill-orange" 
                  style={{ 
                    width: '100%', 
                    justifyContent: 'center', 
                    padding: '18px', 
                    fontSize: '1.2rem', 
                    fontWeight: '900'
                  }}
                  onClick={() => navigateTo('register')}
                >
                  Register
                </button>
                <button 
                  className="pill pill-orange" 
                  style={{ 
                    width: '100%', 
                    justifyContent: 'center', 
                    padding: '18px', 
                    fontSize: '1.2rem', 
                    fontWeight: '900'
                  }}
                  onClick={() => navigateTo('login')}
                >
                  Login
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main style={{ paddingTop: '85px', background: 'var(--bg-main)', color: 'var(--text-main)', transition: 'all 0.4s ease' }}>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <section className="hero-gradient" id="home">
                <div className="container" style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', 
                  alignItems: 'center', 
                  minHeight: isMobile ? 'auto' : '90vh',
                  paddingTop: isMobile ? '60px' : '0',
                  paddingBottom: isMobile ? '60px' : '0'
                }}>
                  <div className={`hero-content ${isMobile ? 'mobile-center' : ''}`} style={{ 
                    padding: isMobile ? '0 20px' : '0',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isMobile ? 'center' : 'flex-start'
                  }}>
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }} className={isMobile ? 'mobile-center' : ''} style={{ display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'center' : 'flex-start', gap: '12px', marginBottom: '25px', flexWrap: 'nowrap', width: '100%' }}>
                      <motion.div animate={{ rotate: 360, y: [2, 0] }} transition={{ duration: 0.8 }} style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FACC15', boxShadow: '0 0 15px #FACC15', flexShrink: 0 }} />
                      <h3 style={{ color: '#FACC15', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', fontSize: isMobile ? '0.75rem' : '0.9rem', margin: 0, whiteSpace: 'nowrap', textAlign: isMobile ? 'center' : 'left' }}>Grow Your Business With SHNOOR</h3>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className={isMobile ? 'mobile-center' : ''} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      <h1 style={{ 
                        fontSize: isMobile ? '1.2rem' : '4.5rem', 
                        marginBottom: '12px', 
                        lineHeight: isMobile ? '1.3' : '1.1', 
                        fontWeight: '900', 
                        color: 'white',
                        wordBreak: 'break-word',
                        overflowWrap: 'break-word',
                        textAlign: isMobile ? 'center' : 'left'
                      }}>Next Generation HR Management For Your Company</h1>
                      <p style={{ fontSize: isMobile ? '0.75rem' : '1.25rem', color: 'rgba(255,255,255,0.75)', marginBottom: '25px', maxWidth: isMobile ? '90%' : '650px', lineHeight: '1.6', margin: isMobile ? '0 auto 25px' : '0 0 45px', textAlign: isMobile ? 'center' : 'left' }}>Best-rated HR management application for small to large business. SHNOOR INTERNATIONAL LLC have all major features related to lead management to improve your business growth</p>
                      <div className={`hero-feature-list ${isMobile ? 'mobile-center' : ''}`} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', marginBottom: '35px', width: 'auto' }}>
                        {['No hidden fees', 'Start with a free account', 'Edit online, no software needed', 'Multiple Language Support', 'Safe and Secure'].map(item => (
                          <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#22C55E22', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><CheckCircle2 size={10} color="#22C55E" strokeWidth={3} /></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'white', textAlign: isMobile ? 'center' : 'left' }}>{item}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexDirection: isMobile ? 'column' : 'row', width: '100%', alignItems: 'center' }}>
                        <button className="pill" style={{ background: 'white', color: '#0A051D', padding: isMobile ? '12px 30px' : '18px 40px', fontSize: isMobile ? '0.9rem' : '1.1rem', fontWeight: '800', width: isMobile ? '100%' : 'auto', justifyContent: 'center' }} onClick={() => navigateTo('register')}>Start Free Trail</button>
                        <button className="pill" style={{ border: '1px solid rgba(255,255,255,0.3)', color: 'white', padding: isMobile ? '12px 30px' : '18px 40px', fontSize: isMobile ? '0.9rem' : '1.1rem', background: 'transparent', fontWeight: '800', width: isMobile ? '100%' : 'auto', justifyContent: 'center' }} onClick={() => navigateTo('features')}>Explore All Features</button>
                      </div>
                    </motion.div>
                  </div>
                  <div style={{ 
                    position: 'relative', 
                    height: isMobile ? 'auto' : '100%', 
                    minHeight: isMobile ? 'auto' : '600px', 
                    marginTop: isMobile ? '60px' : '0',
                    display: isMobile ? 'grid' : 'block',
                    gridTemplateColumns: isMobile ? (window.innerWidth < 400 ? '1fr' : '1fr 1fr') : 'none',
                    gap: isMobile ? '12px' : '0'
                  }}>
                    {floatingFeatures.map((f, i) => (
                      <motion.div 
                        key={i} 
                        className="hero-feature-pill" 
                        style={{ 
                          top: isMobile ? 'auto' : f.top, 
                          right: isMobile ? 'auto' : f.right,
                          position: isMobile ? 'static' : 'absolute',
                          margin: '0',
                          width: '100%',
                          maxWidth: isMobile ? 'none' : 'max-content',
                          justifyContent: 'flex-start'
                        }} 
                        initial={{ opacity: 0, y: isMobile ? 30 : 0, scale: isMobile ? 1 : 0.8 }} 
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.5 }} 
                        whileHover={{ scale: 1.05, y: -5 }}
                      >
                        <div style={{ padding: '8px', borderRadius: '10px', background: 'var(--primary-glow)', color: 'var(--primary)', flexShrink: 0 }}>{f.icon}</div>
                        <div style={{ minWidth: 0 }}><div style={{ fontWeight: '900', fontSize: '0.85rem', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.title}</div><div style={{ fontSize: '0.75rem', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.desc}</div></div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>


              <section className="section-padding" style={{ textAlign: 'center', background: isDarkMode ? '#111827' : '#FFD56B', overflow: 'hidden' }}>
                <h2 style={{ marginBottom: '60px', fontWeight: '900', fontSize: isMobile ? '1.8rem' : '2.8rem', color: isDarkMode ? 'white' : 'black', letterSpacing: isMobile ? '1px' : '2px' }}>Trusted by Companies around the World</h2>
                <div style={{ display: 'flex', width: '200%' }}>
                  <motion.div style={{ display: 'flex', gap: '100px', alignItems: 'center' }} animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}>
                     {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
                       <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.6rem', fontWeight: '900', color: isDarkMode ? 'white' : 'black', whiteSpace: 'nowrap', textTransform: 'uppercase' }}>
                         <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: isDarkMode ? 'rgba(255,255,255,0.1)' : '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{logo.icon}</div>
                         {logo.name}
                       </div>
                     ))}
                  </motion.div>
                </div>
              </section>

              {/* Home Feature Section 1: Employee Management */}
              <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '40px' : '100px', alignItems: 'center' }}>
                  <motion.div initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: isMobile ? 'center' : 'left', order: isMobile ? 2 : 1 }}>
                    <h2 style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '24px', fontWeight: '900', color: 'var(--text-main)' }}>Employee Management</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem' }}>Manage your company employees in easy way including based on their roles and location and position</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      {['Manage Employee Based On Locations', 'Assign Roles & Manager', 'Manage Employee Leaves, Attendance etc.', 'Powerful Dashboard For Employee View'].map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left' }}>
                          <CheckCircle2 size={24} color="#16A34A" />
                          <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div className="glass-card" style={{ height: isMobile ? '300px' : '450px', background: 'var(--card-bg)', border: '1px solid var(--border-main)', order: isMobile ? 1 : 2 }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                     <img src={employeeImg} alt="Employee" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </motion.div>
                </div>
              </section>

              {/* Home Feature Section 2: Payroll Management */}
              <section className="section-padding" style={{ background: 'var(--bg-pale)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: isMobile ? '40px' : '100px', alignItems: 'center' }}>
                  <motion.div className="glass-card" style={{ height: isMobile ? '300px' : '450px', background: 'var(--card-bg)', border: '1px solid var(--border-main)' }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                    <img src={payrollImg} alt="Payroll" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: isMobile ? 'center' : 'left' }}>
                    <h2 style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '24px', fontWeight: '900', color: 'var(--text-main)' }}>Payroll Management</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem' }}>Easy to manage employee payroll/salary.</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      {['One Click Payroll Generator', 'Salary Slip Auto-Generation', 'Tax & Compliance Management'].map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left' }}>
                          <CheckCircle2 size={24} color="#3B82F6" />
                          <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* Home Feature Section 3: HRM Tracking */}
              <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '40px' : '100px', alignItems: 'center' }}>
                  <motion.div initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: isMobile ? 'center' : 'left', order: isMobile ? 2 : 1 }}>
                    <h2 style={{ fontSize: isMobile ? '2.5rem' : '3rem', marginBottom: '24px', fontWeight: '900', color: 'var(--text-main)' }}>Powerful Tracking For HRM</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem' }}>Hrmifly comes with some unique features which is required for a HRM</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      {['Attendance Management', 'Leave/Holiday Management', 'Accounting & Expenses', 'Appreciation & Awards'].map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left' }}>
                          <CheckCircle2 size={24} color="#D98C2D" />
                          <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)' }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div className="glass-card" style={{ height: isMobile ? '300px' : '450px', background: 'var(--card-bg)', border: '1px solid var(--border-main)', order: isMobile ? 1 : 2 }} initial={{ opacity: 0, scale: 0.9, x: 100 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                     <img src={hrmTrackingImg} alt="Tracking" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </motion.div>
                </div>
              </section>

              {/* Home Feature Section 4: Tag Cloud Section */}
              <section className="section-padding" style={{ 
                background: isDarkMode ? '#020617' : 'linear-gradient(135deg, #CFFAFE 0%, #FFEDD5 50%, #E0E7FF 100%)',
                padding: '120px 5%',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div className="container">
                  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                    <h2 style={{ fontSize: isMobile ? '2.5rem' : '4.5rem', fontWeight: '900', marginBottom: '20px', color: isDarkMode ? 'white' : '#0F172A', letterSpacing: isMobile ? '-1px' : '-2px' }}>Great & Powerful Features</h2>
                    <p style={{ fontSize: isMobile ? '1.1rem' : '1.4rem', color: isDarkMode ? '#94A3B8' : '#475569', maxWidth: '800px', margin: '0 auto 80px', fontWeight: '600', lineHeight: '1.6' }}>Features which will increase your business growth and increase your business profit...</p>
                  </motion.div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                    {coreFeatures.map((feat, i) => (
                      <motion.div 
                        key={feat}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.03, duration: 0.5 }}
                        whileHover={{ scale: 1.1, y: -5, boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
                        style={{ 
                          background: isDarkMode ? '#1E293B' : '#FFFFFF',
                          padding: '16px 35px',
                          borderRadius: '99px',
                          fontSize: '1.15rem',
                          fontWeight: '800',
                          color: isDarkMode ? 'white' : '#0F172A',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                          cursor: 'pointer',
                          border: isDarkMode ? '1px solid rgba(255,255,255,0.05)' : 'none'
                        }}
                      >
                        <div style={{ 
                          width: '10px', 
                          height: '10px', 
                          borderRadius: '50%', 
                          background: `hsl(${i * 18}, 70%, 60%)`,
                          boxShadow: `0 0 10px hsl(${i * 18}, 70%, 60%)` 
                        }} />
                        {feat}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Testimonials */}
              <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
                <div className="container">
                  <h2 style={{ textAlign: 'center', fontSize: isMobile ? '2.2rem' : '3.5rem', marginBottom: isMobile ? '40px' : '80px', fontWeight: '900', color: 'var(--text-main)' }}>Loved by Many Business Across The World</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '30px' }}>
                    {testimonials.map((t, i) => (
                      <div key={i} className="testimonial-card" style={{ background: 'var(--card-bg)', border: '2px solid var(--border-main)', borderRadius: '16px', padding: isMobile ? '25px' : '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                          <img src={t.image} alt={t.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
                          <div>
                            <div style={{ fontWeight: '900', fontSize: '1.2rem', textTransform: 'uppercase', color: 'var(--text-main)' }}>{t.name}</div>
                            <div style={{ display: 'flex', gap: '4px' }}>{[1,2,3,4,5].map(s => <Star key={s} size={18} fill="#EAB308" color="#EAB308" />)}</div>
                          </div>
                        </div>
                        <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', fontWeight: '600' }}>"{t.quote}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Expert Connection Section */}
              <section className="section-padding" style={{ background: isDarkMode ? '#0A051D' : '#F8FAFC', padding: isMobile ? '60px 5%' : '120px 5%', textAlign: 'center' }}>
                <div className="container">
                  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                    <h2 style={{ fontSize: isMobile ? '2.5rem' : '4rem', fontWeight: '900', marginBottom: '16px', color: 'var(--text-main)' }}>Connect with experts</h2>
                    <p style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 80px', lineHeight: '1.8' }}>Our team of certified HRM specialists is ready to help you optimize your business workflow and achieve peak organizational performance.</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '40px', maxWidth: '1000px', margin: '0 auto 80px' }}>
                      {[
                        { val: '195+', label: 'Successful Projects' },
                        { val: '23 years', label: 'Experienced Experts' },
                        { val: '98.99%', label: 'Success Rate' }
                      ].map((stat, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '15px', justifyContent: 'center' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0F172A' }}><CheckCircle2 size={18} strokeWidth={3} /></div>
                          <div style={{ textAlign: 'left' }}>
                            <div style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--text-main)' }}>{stat.val}</div>
                            <div style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '700' }}>{stat.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ maxWidth: '750px', margin: '0 auto' }}>
                      <div className="expert-form-container" style={{ 
                        backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
                        padding: '6px',
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        alignItems: 'center',
                        gap: '10px',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
                        border: '1px solid transparent',
                        backgroundImage: !isDarkMode ? 'linear-gradient(white, white), linear-gradient(to right, #CFFAFE, #FFEDD5, #E0E7FF)' : 'none',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'padding-box, border-box'
                      }}>
                        <input type="email" placeholder="Enter email to get started" style={{ 
                          flex: 1, 
                          padding: '20px 30px', 
                          border: 'none', 
                          background: 'transparent', 
                          fontSize: '1.1rem', 
                          fontWeight: '600',
                          color: 'var(--text-main)',
                          width: '100%'
                        }} />
                        <button className="pill" style={{ background: '#0F172A', color: 'white', padding: '18px 45px', fontSize: '1.1rem', fontWeight: '800', width: isMobile ? 'calc(100% - 12px)' : 'auto', margin: isMobile ? '6px' : '0' }}>Join Now</button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '25px', color: '#64748B', fontWeight: '600', fontSize: '0.95rem' }}>
                        <Lock size={16} /> We don’t share or sell your email address publicly
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === 'features' && (
            <motion.div key="features" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: isDarkMode ? '#020617' : 'var(--bg-main)', minHeight: '100vh', transition: 'all 0.4s ease' }}>
              <div style={{ textAlign: 'center', paddingTop: '100px', paddingBottom: '20px' }}>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'inline-block', background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)', padding: '10px 35px', borderRadius: '99px', color: isDarkMode ? '#F8FAFC' : '#164e63', fontSize: '0.9rem', fontWeight: '800', textTransform: 'uppercase', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #164e63', boxShadow: isDarkMode ? '0 0 30px rgba(255,255,255,0.05)' : '0 8px 25px rgba(22, 78, 99, 0.1)' }}>Powerful Features</motion.div>
              </div>
              {['employee', 'payroll', 'accounting'].map((type, index) => (
                <section key={type} className="section-padding" style={{ background: isDarkMode ? '#020617' : (index % 2 === 0 ? 'var(--forest-bg)' : 'var(--bg-pale)'), borderBottom: isDarkMode ? 'none' : '1px solid var(--forest-border)', padding: isMobile ? '60px 5%' : '80px 5%', position: 'relative' }}>
                  <div className="container" style={{ textAlign: 'center' }}>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                      <h2 className="gradient-heading" style={{ fontSize: isMobile ? '2.5rem' : '4.5rem', fontWeight: '900', marginBottom: '16px', letterSpacing: isMobile ? '-1px' : '-2px' }}>{type === 'employee' ? 'Employee Management' : type === 'payroll' ? 'Payroll Management' : 'Accounting'}</h2>
                      <p style={{ fontSize: isMobile ? '1.1rem' : '1.4rem', color: isDarkMode ? '#64748B' : 'var(--forest-contrast)', maxWidth: '850px', margin: '0 auto 40px', fontWeight: '500', lineHeight: '1.6' }}>{type === 'employee' ? 'Manage your company employee with their attendance, leaves, assets etc.' : type === 'payroll' ? 'Manage your company employee salary in easy way' : 'Manage company accounts and their expenses'}</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '80px' }}>
                        <div style={{ height: '1px', flex: 0.1, background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(22, 78, 99, 0.2)' }} />
                        <Fingerprint size={32} color={isDarkMode ? '#3B82F6' : '#164e63'} style={{ opacity: 0.5 }} />
                        <div style={{ height: '1px', flex: 0.1, background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(22, 78, 99, 0.2)' }} />
                      </div>
                    </motion.div>
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '30px' }}>
                      {featureCards[type].map((card, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }} whileHover={{ y: -12, boxShadow: isDarkMode ? '0 30px 60px rgba(59, 130, 246, 0.15)' : '0 20px 40px rgba(0,0,0,0.08)' }} style={{ background: isDarkMode ? '#0F172A' : '#FFFFFF', padding: isMobile ? '40px 30px' : '60px 45px', borderRadius: '40px', textAlign: 'left', border: isDarkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid #E2E8F0', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden' }}>
                          <div style={{ background: isDarkMode ? 'rgba(59, 130, 246, 0.12)' : '#F0F9FF', width: '70px', height: '70px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '35px', color: isDarkMode ? '#3B82F6' : '#164e63', border: isDarkMode ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid #BAE6FD' }}>{card.icon}</div>
                          <h3 style={{ fontSize: '1.9rem', fontWeight: '900', color: isDarkMode ? 'white' : '#0F172A', marginBottom: '20px', letterSpacing: '-0.5px' }}>{card.title}</h3>
                          <p style={{ color: isDarkMode ? '#94A3B8' : '#475569', lineHeight: '1.8', fontSize: '1.15rem', fontWeight: '500' }}>{card.desc}</p>
                          <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '100px', height: '100px', background: isDarkMode ? 'rgba(59, 130, 246, 0.03)' : 'rgba(0,0,0,0.02)', borderRadius: '50%' }} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>
              ))}
            </motion.div>
          )}

          {currentPage === 'pricing' && (
            <motion.div key="pricing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: isDarkMode ? '#020617' : 'var(--bg-main)', minHeight: '100vh', transition: 'all 0.4s ease' }}>
              <section 
                className="section-padding" 
                style={{ 
                  paddingTop: '120px',
                  background: isDarkMode ? '#020617' : 'var(--bg-pale)',
                  borderBottom: isDarkMode ? 'none' : '1px solid var(--forest-border)',
                  position: 'relative'
                }}
              >
                <div className="container" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'inline-block', background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)', padding: '8px 25px', borderRadius: '99px', color: isDarkMode ? '#F8FAFC' : '#164e63', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '25px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid #164e63' }}>Pricing Plans</div>
                  <h2 className="gradient-heading" style={{ fontSize: isMobile ? '2.5rem' : '4.5rem', fontWeight: '900', marginBottom: '20px', display: 'block' }}>Simple Plans. Clear Value.</h2>
                  <p style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 50px', fontWeight: '500' }}>Choose the plan that fits your business. Start free and upgrade as you grow. No hidden fees.</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '80px' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: '700', color: isYearly ? 'var(--text-muted)' : 'var(--text-main)' }}>Monthly</span>
                    <button onClick={() => setIsYearly(!isYearly)} style={{ width: '60px', height: '32px', background: isDarkMode ? '#1E293B' : '#E2E8F0', borderRadius: '99px', position: 'relative', transition: '0.3s' }}>
                      <motion.div animate={{ x: isYearly ? 30 : 4 }} style={{ width: '24px', height: '24px', background: '#D98C2D', borderRadius: '50%', position: 'absolute', top: '4px' }} />
                    </button>
                    <span style={{ fontSize: '1.1rem', fontWeight: '700', color: isYearly ? 'var(--text-main)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>Yearly <span style={{ background: '#000', color: 'white', padding: '4px 10px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: '900' }}>SAVE 20%</span></span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '30px', alignItems: 'flex-start' }}>
                    {pricingPlans.map((plan, i) => (
                      <motion.div key={plan.name} whileHover={{ y: -15 }} style={{ background: isDarkMode ? '#0F172A' : '#FFFFFF', padding: isMobile ? '40px 30px' : '60px 45px', borderRadius: '40px', textAlign: 'left', border: plan.popular ? '3px solid #D98C2D' : (isDarkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid #E2E8F0'), position: 'relative', boxShadow: plan.popular ? '0 20px 50px rgba(217, 140, 45, 0.15)' : '0 10px 30px rgba(0,0,0,0.05)', transition: '0.4s', marginBottom: isMobile ? '40px' : '0' }}>
                        {plan.popular && <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', background: '#D98C2D', color: 'white', padding: '8px 20px', borderRadius: '99px', fontSize: '0.8rem', fontWeight: '900', textTransform: 'uppercase' }}>Most Popular</div>}
                        <h3 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '10px' }}>{plan.name}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem', minHeight: '60px' }}>{plan.desc}</p>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '50px' }}>
                          <span style={{ fontSize: '3.5rem', fontWeight: '900' }}>₹{isYearly ? Math.floor(plan.price * 12 * 0.8) : plan.price}</span>
                          <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: '600' }}>/{isYearly ? 'year' : 'month'}</span>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 50px 0', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                          {plan.features.map(f => (
                            <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem', fontWeight: '500', color: 'var(--text-main)' }}>
                              <CheckCircle2 size={20} color="#10B981" strokeWidth={3} /> {f}
                            </li>
                          ))}
                        </ul>
                        <button className="pill" style={{ width: '100%', padding: '20px', fontSize: '1.2rem', fontWeight: '800', background: plan.popular ? '#D98C2D' : '#BAE6FD', color: plan.popular ? 'white' : '#0369A1', boxShadow: plan.popular ? '0 10px 20px rgba(217, 140, 45, 0.2)' : 'none' }} onClick={() => navigateTo('register')}>{plan.buttonText}</button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: isDarkMode ? '#020617' : 'var(--bg-main)', minHeight: '100vh', transition: 'all 0.4s ease' }}>
              <section 
                className="section-padding" 
                style={{ 
                  paddingTop: '120px',
                  background: isDarkMode ? '#020617' : 'var(--bg-pale)',
                  borderBottom: isDarkMode ? 'none' : '1px solid var(--forest-border)',
                  position: 'relative'
                }}
              >
                <div className="container" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '40px' : '80px', alignItems: 'flex-start' }}>
                  <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
                    <div style={{ color: isDarkMode ? '#3B82F6' : '#6366F1', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '20px', letterSpacing: '1px' }}>Contact Us</div>
                    <h2 className="gradient-heading" style={{ fontSize: isMobile ? '2.5rem' : '4.5rem', fontWeight: '900', marginBottom: '24px', display: 'block' }}>Let's Talk About Your HRM Needs</h2>
                    <p style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', color: 'var(--text-muted)', marginBottom: '60px', lineHeight: '1.8', maxWidth: '550px', margin: isMobile ? '0 auto 60px' : '0 0 60px' }}>Have questions about our features or pricing? Our team is here to help you simplify your workforce management and streamline your workflow.</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      <div style={{ display: 'flex', gap: '24px', textAlign: 'left' }}><div style={{ width: '56px', height: '56px', background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#F0FDFA', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDarkMode ? '#3B82F6' : '#14B8A6', flexShrink: 0 }}><Mail size={24} /></div><div><h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Email Us</h4><p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Our friendly team is here to help.</p><a href="mailto:info@shnoor.com" style={{ fontWeight: '700', color: 'var(--text-main)' }}>info@shnoor.com</a></div></div>
                      <div style={{ display: 'flex', gap: '24px', textAlign: 'left' }}><div style={{ width: '56px', height: '56px', background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#F0FDFA', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDarkMode ? '#3B82F6' : '#14B8A6', flexShrink: 0 }}><Phone size={24} /></div><div><h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Call Us</h4><p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Mon-Fri from 9am to 6pm.</p><div style={{ fontWeight: '700', color: 'var(--text-main)' }}>+91-94296 94298</div></div></div>
                      <div style={{ display: 'flex', gap: '24px', textAlign: 'left' }}><div style={{ width: '56px', height: '56px', background: isDarkMode ? 'rgba(59, 130, 246, 0.1)' : '#F0FDFA', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDarkMode ? '#3B82F6' : '#14B8A6', flexShrink: 0 }}><MapPin size={24} /></div><div><h4 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Visit Us</h4><p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Come say hello at our office.</p><div style={{ fontWeight: '700', color: 'var(--text-main)', maxWidth: '280px' }}>Mount Tabor Road, Odessa, United States</div></div></div>
                    </div>
                  </div>
                  <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} style={{ background: isDarkMode ? 'rgba(255,255,255,0.03)' : '#F0FDF4', padding: isMobile ? '10px' : '15px', borderRadius: '32px', border: isDarkMode ? '1px solid rgba(255,255,255,0.05)' : 'none', width: '100%' }}>
                    <div style={{ background: isDarkMode ? '#0F172A' : '#FFFFFF', padding: isMobile ? '30px 20px' : '50px', borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' }}>
                       <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}><MessageSquare size={28} color={isDarkMode ? '#3B82F6' : '#164E63'} /><h3 style={{ fontSize: '1.5rem', fontWeight: '900' }}>Send us a Message</h3></div>
                       <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                         <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '24px' }}>
                           <div><label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>First Name</label><input type="text" placeholder="John" style={{ width: '100%', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div>
                           <div><label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Last Name</label><input type="text" placeholder="Doe" style={{ width: '100%', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div>
                         </div>
                         <div><label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Email Address</label><input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div>
                         <div><label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Message</label><textarea placeholder="How can we help you?" rows="4" style={{ width: '100%', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500', resize: 'none' }}></textarea></div>
                         <button className="pill" style={{ background: isDarkMode ? '#164E63' : '#164E63', color: 'white', padding: '20px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '800', display: 'flex', justifyContent: 'center', gap: '12px' }}>Send Message <ArrowRight size={20} /></button>
                       </form>
                    </div>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {(currentPage === 'register' || currentPage === 'login') && (
            <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: isDarkMode ? '#020617' : 'var(--bg-main)', minHeight: '100vh', transition: 'all 0.4s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <section className="section-padding" style={{ width: '100%', maxWidth: '1200px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? '40px' : '80px', alignItems: 'center' }}>
                  <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
                    <div style={{ color: isDarkMode ? '#3B82F6' : '#D98C2D', fontSize: '0.9rem', fontWeight: '900', textTransform: 'uppercase', marginBottom: '20px', letterSpacing: '1.5px' }}>{currentPage === 'register' ? 'Join Shnoor HRM' : 'Welcome Back'}</div>
                    <h2 className="gradient-heading" style={{ fontSize: isMobile ? '2.5rem' : '4rem', fontWeight: '900', marginBottom: '30px', display: 'block' }}>{currentPage === 'register' ? 'Start Your Journey with Shnoor' : 'Access Your Dashboard'}</h2>
                    <p style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', color: 'var(--text-muted)', marginBottom: '50px', lineHeight: '1.8' }}>{currentPage === 'register' ? 'Create your account to start managing your workforce efficiently. Join thousands of companies scaling with our HRM solution.' : 'Sign in to manage your company attendance, payroll, and employee records in one place.'}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}><div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={20} color="#22C55E" /></div><span style={{ fontWeight: '700', fontSize: '1.1rem' }}>Secure Enterprise-Grade Platform</span></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}><div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Briefcase size={20} color="#3B82F6" /></div><span style={{ fontWeight: '700', fontSize: '1.1rem' }}>All-in-One Workforce Management</span></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}><div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={20} color="#F59E0B" /></div><span style={{ fontWeight: '700', fontSize: '1.1rem' }}>AI-Powered Payroll Insights</span></div>
                    </div>
                  </div>
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: isDarkMode ? '#0F172A' : '#FFFFFF', padding: isMobile ? '30px 20px' : '60px', borderRadius: '40px', border: isDarkMode ? '1px solid rgba(255,255,255,0.05)' : '1px solid #E2E8F0', boxShadow: '0 30px 60px rgba(0,0,0,0.1)', width: '100%' }}>
                    <h3 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '40px', textAlign: 'center' }}>{currentPage === 'register' ? 'Register' : 'Login'}</h3>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      {currentPage === 'register' && (<><div><label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Full Name</label><input type="text" placeholder="John Doe" style={{ width: '100%', padding: '18px 24px', borderRadius: '15px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div><div><label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Company Name</label><input type="text" placeholder="Acme Corp" style={{ width: '100%', padding: '18px 24px', borderRadius: '15px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div></>)}
                      <div><label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Email Address</label><input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '18px 24px', borderRadius: '15px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div>
                      <div><label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Password</label><div style={{ position: 'relative' }}><input type="password" placeholder="••••••••" style={{ width: '100%', padding: '18px 24px', borderRadius: '15px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /><Lock size={20} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} /></div></div>
                      {currentPage === 'register' && (<div><label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', color: '#94A3B8' }}>Confirm Password</label><input type="password" placeholder="••••••••" style={{ width: '100%', padding: '18px 24px', borderRadius: '15px', border: '1px solid var(--border-main)', background: 'var(--bg-main)', color: 'var(--text-main)', fontWeight: '500' }} /></div>)}
                      <button className="pill" style={{ width: '100%', padding: '20px', fontSize: '1.2rem', fontWeight: '800', background: isDarkMode ? '#FACC15' : '#3B82F6', color: isDarkMode ? '#000' : '#FFF', borderRadius: '15px', marginTop: '10px', boxShadow: isDarkMode ? '0 10px 20px rgba(250, 204, 21, 0.2)' : '0 10px 20px rgba(59, 130, 246, 0.2)' }}>{currentPage === 'register' ? 'Create Account' : 'Sign In'}</button>
                      <div style={{ textAlign: 'center', marginTop: '10px', fontWeight: '600', color: 'var(--text-muted)' }}>{currentPage === 'register' ? (<>Already have an account? <span style={{ color: isDarkMode ? '#FACC15' : '#3B82F6', cursor: 'pointer' }} onClick={() => navigateTo('login')}>Login here</span></>) : (<>Don't have an account? <span style={{ color: isDarkMode ? '#FACC15' : '#3B82F6', cursor: 'pointer' }} onClick={() => navigateTo('register')}>Register here</span></>)}</div>
                    </form>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer id="contact" style={{ background: '#000', color: 'white', padding: '100px 5% 50px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr 1fr 1fr', gap: isMobile ? '40px' : '60px', textAlign: isMobile ? 'center' : 'left' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', alignItems: isMobile ? 'center' : 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => navigateTo('home')}>
              <img src={logo} alt="Logo" style={{ height: '60px', filter: 'brightness(0) invert(1)' }} />
              <div style={{ fontSize: '1.8rem', fontWeight: '800', letterSpacing: '1px' }}>SHNOOR</div>
            </div>
            <div>
               <h4 style={{ color: '#D98C2D', marginBottom: '20px', fontSize: '1.1rem', fontWeight: '900', textTransform: 'uppercase' }}>Let's Connect</h4>
               <div style={{ display: 'flex', gap: '20px', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                 <a href="https://www.linkedin.com/company/shnoor-international/" target="_blank" rel="noreferrer" style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#0A66C2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: '0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                 <a href="https://api.whatsapp.com/send/?phone=9041914601&text=HI%21&type=phone_number&app_absent=0" target="_blank" rel="noreferrer" style={{ width: '45px', height: '45px', borderRadius: '12px', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: '0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}><MessageCircle size={24} /></a>
               </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h4 style={{ color: '#D98C2D', marginBottom: '4px', fontSize: '1.1rem', fontWeight: '900', textTransform: 'uppercase' }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: '#94A3B8' }}>
              {[
                'Cloud-Management', 
                'Enterprise-Management', 
                'Data & Artificial-Intelligence', 
                'Consulting-and-Staffing',
                'Background Verification',
                'Health care'
              ].map(s => (
                <a key={s} href="https://www.shnoor.com/httpswwwshnoorcomcloud-migration-services" target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: '0.95rem' }}>{s}</a>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h4 style={{ color: '#D98C2D', marginBottom: '4px', fontSize: '1.1rem', fontWeight: '900', textTransform: 'uppercase' }}>Useful Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: '#94A3B8' }}>
              <a href="https://www.shnoor.com/privacy-policy" target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: '0.95rem' }}>Privacy Policy</a>
              <a href="https://www.shnoor.com/terms-and-conditions" target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: '0.95rem' }}>Terms & Conditions</a>
              <a href="/company-profile.pdf" download className="footer-link" style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: isMobile ? 'center' : 'flex-start' }}>Company Profile <FileDown size={16} /></a>
            </div>
            <div style={{ marginTop: '10px' }}>
              <h4 style={{ color: '#D98C2D', marginBottom: '20px', fontSize: '1.1rem', fontWeight: '900', textTransform: 'uppercase' }}>Products</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', color: '#94A3B8' }}>
                {navLinks.map(link => <a key={link} href="#" className="footer-link" style={{ fontSize: '0.9rem' }} onClick={(e) => { e.preventDefault(); navigateTo(link.toLowerCase()); }}>{link}</a>)}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h4 style={{ color: '#D98C2D', marginBottom: '4px', fontSize: '1.1rem', fontWeight: '900', textTransform: 'uppercase' }}>Contacts</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#94A3B8', alignItems: isMobile ? 'center' : 'flex-start' }}>
              <div style={{ display: 'flex', gap: '15px', textAlign: isMobile ? 'center' : 'left', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'flex-start' }}>
                <Mail size={22} color="#D98C2D" style={{ flexShrink: 0 }} />
                <div>
                  <a href="mailto:info@shnoor.com" className="footer-link" style={{ display: 'block', fontSize: '0.95rem' }}>info@shnoor.com (General)</a>
                  <a href="mailto:proc@shnoor.com" className="footer-link" style={{ display: 'block', fontSize: '0.95rem', marginTop: '8px' }}>proc@shnoor.com (Sales)</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '15px', textAlign: isMobile ? 'center' : 'left', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'flex-start' }}>
                <MapPin size={22} color="#D98C2D" style={{ flexShrink: 0 }} />
                <div style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>10009 Mount Tabor Road, Odessa Missouri, United States.</div>
              </div>
              <div style={{ display: 'flex', gap: '15px', textAlign: isMobile ? 'center' : 'left', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'center' : 'flex-start' }}>
                <Phone size={22} color="#D98C2D" style={{ flexShrink: 0 }} />
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'white' }}>+91-94296 94298</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1A1A1A', marginTop: '80px', paddingTop: '50px', textAlign: 'center', color: '#64748B', fontSize: '0.9rem' }}>©Copyrights 2026. All Rights Reserved. SHNOOR INTERNATIONAL LLC</div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://api.whatsapp.com/send/?phone=9041914601&text=HI%21&type=phone_number&app_absent=0" 
        target="_blank" 
        rel="noreferrer"
        className="whatsapp-btn"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        style={{ 
          position: 'fixed', 
          bottom: '30px', 
          right: '30px', 
          width: '65px', 
          height: '65px', 
          background: '#25D366', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          color: 'white', 
          boxShadow: '0 10px 30px rgba(37, 211, 102, 0.4)',
          zIndex: 1000,
          border: '4px solid rgba(255,255,255,0.2)'
        }}
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  )
}

export default App
