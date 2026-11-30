import React, { useState, useRef } from 'react';
import SEO from '../components/SEO.jsx';
import { Link } from 'react-router-dom';
import {
  Briefcase, GraduationCap, MapPin, Clock, DollarSign,
  CheckCircle2, ArrowRight,
  Send, Loader2, HelpCircle, Search, Rocket,
  Code
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────────────────────────
   STARTUP-FOCUSED OPEN ROLES (DEVELOPERS, TECH, OPERATIONS & GROWTH)
   ───────────────────────────────────────────────────────────────────────────── */
const ROLES = [
  // ── 1. Android Developer ──────────────────────────────────────────────────
  {
    id: 'android-dev',
    title: 'Android Developer (Kotlin / Android Studio)',
    category: 'tech',
    department: 'Mobile Engineering',
    type: 'both',
    typeLabel: '📱 Android Developer (Intern / Full-Time)',
    location: 'Jaipur HQ / Hybrid / Remote',
    compensation: '₹8,000 – ₹15,000 / mo (Intern) | ₹20,000 – ₹32,000 / mo (Full-Time)',
    duration: '3 Months Internship / Permanent',
    tags: ['Android Studio', 'Kotlin', 'Java / Flutter', 'GPS Live Tracking', 'Partner App', 'Customer App', 'REST APIs'],
    summary: 'Develop and enhance VisvasaHome’s two native Android apps — the Customer App for booking house help in 15 minutes, and the Partner App used by maids and technicians for live GPS job dispatch.',
    responsibilities: [
      'Build and refine features in our Android Customer and Partner apps using Kotlin / Java and Android Studio.',
      'Implement real-time GPS location tracking, background geofencing, and live technician arrival routing.',
      'Integrate Firebase Cloud Messaging (FCM) push alerts, SMS OTP authentication, and in-app camera verification.',
      'Optimize battery consumption and ensure the Partner App runs smoothly on entry-level budget Android smartphones.'
    ],
    requirements: [
      'Hands-on experience with Android development (Kotlin/Java or Flutter/React Native) and Android Studio.',
      'Understanding of Activities, Fragments, Services, SQLite/Room, and Retrofit/HTTP networking.',
      'Have built at least 1 working Android APK or personal app project (share your GitHub repo or Google Drive APK link).',
      'Passionate about building fast, reliable mobile apps for real on-ground users in Jaipur.'
    ]
  },

  // ── 2. Full Stack Developer ───────────────────────────────────────────────
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer (React.js + Node.js / Python)',
    category: 'tech',
    department: 'Core Tech & Product',
    type: 'both',
    typeLabel: '💻 Full Stack (Intern / Full-Time)',
    location: 'Jaipur HQ / Hybrid',
    compensation: '₹10,000 – ₹16,000 / mo (Intern) | ₹22,000 – ₹35,000 / mo (Full-Time)',
    duration: '3 Months Internship / Permanent',
    tags: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs', 'FastAPI', 'Full Stack'],
    summary: 'End-to-end builder who can develop features across the customer web catalog, instant booking checkout, backend dispatch APIs, and admin dashboard directly alongside founder Kunal.',
    responsibilities: [
      'Develop end-to-end features connecting the React 19 frontend with Node/Python backend microservices.',
      'Build and optimize booking lifecycle APIs: instant booking creation, pricing algorithms, and dispatch logic.',
      'Integrate payment gateways (UPI, Razorpay / Cashfree) and secure webhook event listeners.',
      'Build features for the Admin Panel dashboard used for monitoring live Jaipur bookings and partner supply.'
    ],
    requirements: [
      'Hands-on experience with React.js on the frontend and Node.js (Express) or Python (FastAPI/Django) on backend.',
      'Good understanding of relational databases (PostgreSQL/MySQL) and building clean REST APIs.',
      'Excitement about startup speed, clean code, and building scalable core architecture from scratch.'
    ]
  },

  // ── 3. Database & Backend Developer ───────────────────────────────────────
  {
    id: 'database-dev',
    title: 'Backend & Database Developer (PostgreSQL / SQL / APIs)',
    category: 'tech',
    department: 'Backend & Data Architecture',
    type: 'both',
    typeLabel: '🗄️ Database & Backend (Intern / Full-Time)',
    location: 'Jaipur HQ / Hybrid / Remote',
    compensation: '₹8,000 – ₹15,000 / mo (Intern) | ₹20,000 – ₹32,000 / mo (Full-Time)',
    duration: '3 Months Internship / Permanent',
    tags: ['PostgreSQL', 'Database Design', 'SQL Optimization', 'Node.js', 'FastAPI', 'Schema Migrations'],
    summary: 'Architect and optimize our database schemas, write high-performance SQL queries, manage database migrations, and build fast, reliable backend endpoints for high-throughput bookings.',
    responsibilities: [
      'Design clean, normalized schemas for users, service catalogs, bookings, partner earnings, and audit logs.',
      'Write and optimize complex SQL queries, indexes, and ensure ACID transaction consistency during peak hours.',
      'Build secure, scalable REST/GraphQL endpoints with token authentication, query caching, and rate-limiting.',
      'Set up automated database backups, data seeding scripts, and data integrity checks.'
    ],
    requirements: [
      'Strong knowledge of SQL and relational databases (PostgreSQL, MySQL, or SQLite).',
      'Experience building backend services using Node.js, Express, Python (FastAPI/Django), or similar.',
      'Understanding of database relationships (foreign keys, joins, indexing, connection pooling).'
    ]
  },

  // ── 4. Frontend Web Developer ─────────────────────────────────────────────
  {
    id: 'frontend-dev',
    title: 'Frontend Web Developer (React.js / Vite / Tailwind)',
    category: 'tech',
    department: 'Frontend Engineering',
    type: 'both',
    typeLabel: '🌐 Frontend Developer (Intern / Full-Time)',
    location: 'Jaipur HQ / Hybrid',
    compensation: '₹7,000 – ₹12,000 / mo (Intern) | ₹18,000 – ₹28,000 / mo (Full-Time)',
    duration: '3 Months Internship / Permanent',
    tags: ['React 19', 'Vite', 'JavaScript', 'Mobile-First Web', 'Responsive UI', 'SEO Structured Data'],
    summary: 'Craft blazing-fast, mobile-first web pages for VisvasaHome website, customer booking cart, and operational admin tools.',
    responsibilities: [
      'Develop modular, reusable React 19 components for service pages, booking reviews, and policy documentation.',
      'Optimize core web vitals, asset sizes, and mobile loading speed for 4G/5G users in Jaipur.',
      'Connect frontend forms with backend REST APIs and handle network fallbacks gracefully.',
      'Implement responsive layouts, CSS animations, and cross-browser compatibility.'
    ],
    requirements: [
      'Strong fundamentals in modern JavaScript (ES6+), React hooks, HTML5, and CSS / Tailwind.',
      'Have built at least 1 or 2 small React/Web projects (college project, personal website, or GitHub repo).',
      'Attention to visual detail, clean spacing, and mobile responsiveness.'
    ]
  },

  // ── 5. UI/UX & Mobile Product Designer ────────────────────────────────────
  {
    id: 'uiux-designer',
    title: 'UI/UX & Mobile Product Designer (Figma)',
    category: 'tech',
    department: 'Product & Design',
    type: 'both',
    typeLabel: '🎨 UI/UX Designer (Intern / Full-Time)',
    location: 'Jaipur HQ / Remote',
    compensation: '₹7,000 – ₹12,000 / mo (Intern) | ₹18,000 – ₹26,000 / mo (Full-Time)',
    duration: '2–3 Months / Permanent',
    tags: ['Figma', 'Mobile App UI', 'Design System', 'User Research', 'Wireframing'],
    summary: 'Design clean, intuitive mobile app screens and web interfaces for both homeowners booking chores and blue-collar partners accepting jobs.',
    responsibilities: [
      'Design intuitive user flows in Figma for the Android Customer App and Partner App.',
      'Create modern visual banners, service package icons, and app micro-interactions.',
      'Test prototypes with real users in Jaipur to identify UX friction points and simplify navigation.'
    ],
    requirements: [
      'Active Figma portfolio showing mobile app or web design case studies.',
      'Empathy for non-tech-savvy users and appreciation for simple, clean design.'
    ]
  },

  // ── 6. DevOps & Cloud Infrastructure Associate ────────────────────────────
  {
    id: 'devops-eng',
    title: 'DevOps & Cloud Infrastructure Associate',
    category: 'tech',
    department: 'Cloud & Infrastructure',
    type: 'both',
    typeLabel: '⚙️ Cloud & DevOps (Part-Time / Full-Time)',
    location: 'Remote / Jaipur HQ',
    compensation: '₹7,000 – ₹14,000 / mo (Intern) | ₹20,000 – ₹30,000 / mo (Full-Time)',
    duration: 'Flexible / Permanent',
    tags: ['Docker', 'Linux / VPS', 'Render / Cloud', 'CI/CD', 'Nginx', 'SSL & Backups'],
    summary: 'Keep our servers fast, secure, and always online. Manage cloud deployments, database replication, server monitors, and domain DNS.',
    responsibilities: [
      'Maintain and automate deployments on Render, VPS, or cloud hosts with Docker.',
      'Set up CI/CD pipelines (GitHub Actions) for automatic testing and build deployment.',
      'Monitor server uptime, error logs, rate-limits, and configure automated database backups.'
    ],
    requirements: [
      'Knowledge of Linux command line, Docker containers, and web servers (Nginx/Node).',
      'Basic understanding of SSL certificates, DNS records, and cloud hosting platforms.'
    ]
  },

  // ── 7. Operations & Field Associate ───────────────────────────────────────
  {
    id: 'ops-associate',
    title: 'Operations & Field Associate (Hub & Field)',
    category: 'ops',
    department: 'Ground Operations',
    type: 'both',
    typeLabel: '🤝 Operations (Intern / Full-Time)',
    location: 'Vaishali Nagar, Jaipur (Field & Hub)',
    compensation: '₹6,000 – ₹10,000 / mo (Intern) | ₹15,000 – ₹22,000 / mo (Full-Time)',
    duration: '2–3 Months / Permanent',
    tags: ['Ground Ops', 'Partner Onboarding', 'Vaishali Nagar', 'Mansarovar', 'Field Work'],
    summary: 'Join our ground team in Jaipur to onboard and verify domestic helpers, cleaners, and technicians, and ensure under-15-minute doorstep service.',
    responsibilities: [
      'Meet domestic service partners (maids, cooks, cleaners) in Jaipur residential hubs (Vaishali Nagar, Mansarovar, Malviya Nagar).',
      'Collect documents, run basic police & Aadhaar verification, and help partners install and use the partner app.',
      'Assist in morning dispatch coordination, issuing uniforms/starter kits, and tracking live arrivals.'
    ],
    requirements: [
      'College student or graduate residing in Jaipur (BBA, B.Com, BA, BCA, B.Tech, etc.).',
      'Fluent in Hindi with polite and patient communication with working-class partners.',
      'Own a two-wheeler for movement within Jaipur (local travel/fuel is reimbursed).'
    ]
  },

  // ── 8. Customer Support & Dispatch Coordinator ────────────────────────────
  {
    id: 'support-coord',
    title: 'Customer Support & Dispatch Coordinator',
    category: 'ops',
    department: 'Customer Care & Dispatch',
    type: 'job',
    typeLabel: '💼 Customer Support (Full-Time / Part-Time)',
    location: 'Jaipur Office (Vaishali Nagar)',
    compensation: '₹12,000 – ₹18,000 / month',
    duration: 'Permanent Full-Time / Shift-Based',
    tags: ['Customer Support', 'WhatsApp Calling', 'Dispatch', 'Jaipur Locality Knowledge'],
    summary: 'Be the polite, helpful voice of VisvasaHome. Answer incoming booking inquiries on WhatsApp and phone, coordinate arrivals, and resolve customer queries.',
    responsibilities: [
      'Answer customer calls and WhatsApp chats for booking requests, pricing details, and service questions.',
      'Coordinate with nearby service partners so they reach the customer’s address in under 15 minutes.',
      'Reschedule visits if requested and promptly resolve any customer questions.'
    ],
    requirements: [
      'Warm, respectful, and patient speaking etiquette in Hindi (basic English is helpful).',
      'Comfortable using WhatsApp Business, Google Sheets, and basic computer/mobile tools.'
    ]
  },

  // ── 9. Social Media & Reel Creator Intern ─────────────────────────────────
  {
    id: 'creator-intern',
    title: 'Social Media & Reel Creator Intern (Instagram / Jaipur)',
    category: 'ops',
    department: 'Marketing & Brand',
    type: 'internship',
    typeLabel: '🎬 Content Creator (Paid Internship)',
    location: 'Jaipur (On-Ground & Hub)',
    compensation: '₹5,000 – ₹8,000 / month + Bonus',
    duration: '2 to 3 Months',
    tags: ['Instagram Reels', 'Video Shooting', 'CapCut / VN', 'Jaipur Lifestyle', 'Candid Content'],
    summary: 'Capture the real action! Shoot before-and-after cleaning reels, partner stories, and relatable Jaipur household humor to grow VisvasaHome’s social presence.',
    responsibilities: [
      'Shoot real, aesthetic, and candid video clips during service jobs and partner training sessions.',
      'Edit short-form Instagram Reels & YouTube Shorts using CapCut, VN, or Premiere.'
    ],
    requirements: [
      'Creative eye for smartphone video shooting, aesthetic angles, and trending audio on Instagram.',
      'Hands-on phone video editing experience.'
    ]
  },

  // ── 10. Founder's Office Generalist ───────────────────────────────────────
  {
    id: 'founders-office',
    title: 'Founder’s Office Generalist (Intern / Fresher)',
    category: 'ops',
    department: 'Founder’s Office',
    type: 'both',
    typeLabel: '🤝 Founder’s Office (High Ownership)',
    location: 'Jaipur HQ (Vaishali Nagar)',
    compensation: '₹6,000 – ₹10,000 / month',
    duration: '2 to 4 Months',
    tags: ['High Ownership', 'Startup All-Rounder', 'Direct Mentorship', 'Zero Bureaucracy'],
    summary: 'Work directly alongside founder Kunal across high-priority challenges — operations, customer calls, ground surveys, and testing new service ideas.',
    responsibilities: [
      'Shadow the founder and help tackle whatever problem needs fixing that week.',
      'Conduct ground surveys with customers, research pricing, and brainstorm growth experiments.'
    ],
    requirements: [
      'High hunger to learn, common sense, and high reliability.',
      'Not afraid of getting your hands dirty — ready to talk to customers, visit hubs, and solve problems.'
    ]
  }
];

export default function CareersPage() {
  const [filterType, setFilterType] = useState('all'); // all, tech, android, internship, job, ops
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLES[0].title);
  const [expandedRoleId, setExpandedRoleId] = useState(ROLES[0].id);

  // Form State
  const [appType, setAppType] = useState('internship'); // internship, job
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Jaipur, Rajasthan');
  const [collegeOrCompany, setCollegeOrCompany] = useState('');
  const [degreeOrExp, setDegreeOrExp] = useState('');
  const [availability, setAvailability] = useState('Immediate');
  const [resumeUrl, setResumeUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');

  // UI Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const formRef = useRef(null);
  const rolesRef = useRef(null);

  const scrollToForm = (roleTitle = null, roleType = null) => {
    if (roleTitle) setSelectedRole(roleTitle);
    if (roleType && (roleType === 'internship' || roleType === 'job')) {
      setAppType(roleType);
    }
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToRoles = () => {
    if (rolesRef.current) {
      rolesRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered Roles
  const filteredRoles = ROLES.filter(r => {
    let matchesType = true;
    if (filterType === 'tech') {
      matchesType = r.category === 'tech';
    } else if (filterType === 'android') {
      matchesType = r.id === 'android-dev' || r.tags.includes('Kotlin') || r.tags.includes('Android Studio');
    } else if (filterType === 'internship') {
      matchesType = r.type === 'internship' || r.type === 'both';
    } else if (filterType === 'job') {
      matchesType = r.type === 'job' || r.type === 'both';
    } else if (filterType === 'ops') {
      matchesType = r.category === 'ops';
    }

    const matchesSearch =
      !searchQuery.trim() ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!resumeUrl.trim()) {
      setErrorMsg('Please provide a link to your Resume, GitHub, or LinkedIn profile');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const refId = `VH-APP-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      const applicationData = {
        refId,
        appType,
        selectedRole,
        fullName,
        email,
        phone: cleanPhone,
        city,
        collegeOrCompany,
        degreeOrExp,
        availability,
        resumeUrl,
        portfolioUrl,
        coverNote,
        submittedAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem('visvasa_job_applications') || '[]');
        existing.unshift(applicationData);
        localStorage.setItem('visvasa_job_applications', JSON.stringify(existing));
      } catch {
        // Fallback
      }

      setIsSubmitting(false);
      setSubmittedRef(refId);
    }, 1000);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCollegeOrCompany('');
    setDegreeOrExp('');
    setResumeUrl('');
    setPortfolioUrl('');
    setCoverNote('');
  };

  return (
    <div style={{
      background: 'var(--bg-page)',
      minHeight: '100vh',
      color: 'var(--ink-0)',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    }}>
      <SEO
        title="Careers & Developer Roles | Join the Visvasa Home Team in Jaipur"
        description="We are hiring Android Developers, Full Stack Developers, Database Engineers, UI/UX Designers, and Operations Associates at Visvasa Home in Jaipur. Apply for internships and full-time roles."
        canonical="/careers"
        keywords="Visvasa Home careers, Android developer Jaipur, full stack developer Jaipur, database developer Jaipur, paid internships Jaipur, student developer jobs, tech startup Jaipur"
      />

      {/* ── 1. Hero Section ───────────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #FFFFFF 0%, var(--bg-page) 100%)',
        borderBottom: '1px solid var(--border)',
        padding: 'clamp(44px, 6vw, 76px) 20px clamp(36px, 5vw, 56px)',
        overflow: 'hidden'
      }}>
        {/* Subtle background glow */}
        <div style={{
          position: 'absolute', top: -140, left: '50%', transform: 'translateX(-50%)',
          width: 'min(800px, 95vw)', height: 340,
          background: 'radial-gradient(ellipse, rgba(14, 29, 199, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          
          {/* Top Pill */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 9999,
            background: 'var(--primary-light)', border: '1px solid rgba(14, 29, 199, 0.2)',
            color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 700,
            letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 18
          }}>
            <Rocket size={14} />
            <span>We are Hiring Developers &amp; Ground Team · Jaipur HQ</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 4.2vw, 3.1rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            color: 'var(--ink-0)',
            lineHeight: 1.18,
            marginBottom: 18,
            maxWidth: 880,
            margin: '0 auto 18px'
          }}>
            Join the Founding Tech &amp; Operations Team at VisvasaHome
          </h1>

          <p style={{
            fontSize: 'clamp(0.98rem, 2vw, 1.15rem)',
            color: 'var(--ink-3)',
            lineHeight: 1.6,
            maxWidth: 780,
            margin: '0 auto 32px'
          }}>
            We are actively looking for <strong>Android Developers</strong>, <strong>Full Stack Engineers</strong>, <strong>Database Specialists</strong>, <strong>UI/UX Designers</strong>, and <strong>Ground Operations Associates</strong>. 
            Work directly with founder Kunal on live apps and production code with real impact across Jaipur.
          </p>

          {/* Quick Action CTAs */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 12, flexWrap: 'wrap', marginBottom: 44
          }}>
            <button
              onClick={scrollToRoles}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 24px', borderRadius: 10,
                background: 'var(--primary)', color: '#fff',
                fontWeight: 700, fontSize: '0.94rem', border: 'none',
                cursor: 'pointer', boxShadow: '0 4px 14px rgba(14, 29, 199, 0.25)',
                transition: 'transform 0.15s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Code size={18} />
              <span>View Developer &amp; Ops Openings ({ROLES.length} Roles)</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => scrollToForm()}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 24px', borderRadius: 10,
                background: '#fff', color: 'var(--ink-0)',
                fontWeight: 700, fontSize: '0.94rem',
                border: '1.5px solid var(--border)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.color = 'var(--primary)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--ink-0)';
              }}
            >
              <Send size={15} />
              <span>Apply Online Form (2 Mins)</span>
            </button>
          </div>

          {/* 4 Startup Badges */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: 12,
            maxWidth: 960,
            margin: '0 auto'
          }}>
            {[
              { label: 'Real Tech Stack', value: 'Android & React 19', sub: 'Kotlin, PostgreSQL, Vite, REST' },
              { label: 'Mentorship', value: 'Direct with Founder', sub: 'Zero red tape, high autonomy' },
              { label: 'Paid Stipend / Salary', value: '₹7,000 – ₹32,000', sub: 'Based on role & experience' },
              { label: 'Genuine Growth', value: 'Certificate + LOR + PPO', sub: 'Full-time conversion on performance' }
            ].map((stat, i) => (
              <div key={i} style={{
                background: '#fff', border: '1px solid var(--border)',
                borderRadius: 12, padding: '14px 16px', textAlign: 'left',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)', margin: '4px 0 2px' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-3)' }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 2. Open Roles Section ─────────────────────────────────────────── */}
      <section ref={rolesRef} id="open-roles" style={{
        background: '#fff',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: 'clamp(44px, 5vw, 68px) 20px'
      }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 16, marginBottom: 28
          }}>
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Open Positions
              </span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 800, color: 'var(--ink-0)', margin: '4px 0 0' }}>
                All Tech, Developer &amp; Startup Roles
              </h2>
            </div>

            {/* Filter Tabs */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'var(--bg-page)', padding: 4, borderRadius: 10,
              border: '1px solid var(--border)', flexWrap: 'wrap'
            }}>
              {[
                { id: 'all', label: 'All Roles' },
                { id: 'tech', label: '💻 All Developers' },
                { id: 'android', label: '📱 Android' },
                { id: 'internship', label: '🎓 Internships' },
                { id: 'job', label: '💼 Full-Time' },
                { id: 'ops', label: '⚙️ Operations & Support' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setFilterType(tab.id)}
                  style={{
                    padding: '7px 13px', borderRadius: 8,
                    border: 'none', background: filterType === tab.id ? 'var(--primary)' : 'transparent',
                    color: filterType === tab.id ? '#fff' : 'var(--ink-3)',
                    fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', marginBottom: 24, maxWidth: 440 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-4)' }} />
            <input
              type="text"
              placeholder="Search by role, language (e.g. Android, Kotlin, React, SQL)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%', padding: '9px 14px 9px 38px',
                borderRadius: 8, border: '1.5px solid var(--border)',
                background: 'var(--bg-page)', color: 'var(--ink-0)',
                fontSize: '0.88rem', outline: 'none',
                fontFamily: 'inherit'
              }}
              onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
              onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
            />
          </div>

          {/* Roles Cards List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filteredRoles.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '40px 20px',
                background: 'var(--bg-page)', borderRadius: 14, border: '1px dashed var(--border)'
              }}>
                <HelpCircle size={32} color="var(--ink-4)" style={{ marginBottom: 10 }} />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-1)', margin: 0 }}>
                  No roles match this keyword
                </h3>
                <p style={{ color: 'var(--ink-4)', fontSize: '0.88rem', margin: '4px 0 14px' }}>
                  Don’t worry! You can apply directly through our General Application form.
                </p>
                <button
                  onClick={() => scrollToForm('Founder’s Office Generalist (Intern / Fresher)')}
                  style={{
                    padding: '9px 18px', borderRadius: 8,
                    background: 'var(--primary)', color: '#fff',
                    border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                  }}
                >
                  Apply as Generalist
                </button>
              </div>
            ) : (
              filteredRoles.map(role => {
                const isExpanded = expandedRoleId === role.id;
                return (
                  <div
                    key={role.id}
                    style={{
                      border: isExpanded ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                      borderRadius: 12,
                      background: isExpanded ? '#FAFBFD' : '#fff',
                      padding: '18px 20px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                      boxShadow: isExpanded ? 'var(--shadow-md)' : 'var(--shadow-sm)'
                    }}
                  >
                    {/* Header Row */}
                    <div style={{
                      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                      flexWrap: 'wrap', gap: 12
                    }}>
                      <div style={{ flex: '1 1 320px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span style={{
                            padding: '2px 8px', borderRadius: 6,
                            background: role.category === 'tech' ? 'rgba(14, 29, 199, 0.08)' : '#F1F5F9',
                            color: role.category === 'tech' ? 'var(--primary)' : 'var(--ink-2)',
                            fontSize: '0.72rem', fontWeight: 800
                          }}>
                            {role.typeLabel}
                          </span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--ink-4)', fontWeight: 600 }}>
                            {role.department}
                          </span>
                        </div>

                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--ink-0)', margin: '0 0 6px' }}>
                          {role.title}
                        </h3>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--ink-3)' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <MapPin size={13} color="var(--primary)" /> {role.location}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <DollarSign size={13} color="#059669" /> <strong>{role.compensation}</strong>
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={13} color="var(--ink-4)" /> {role.duration}
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button
                          onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                          style={{
                            padding: '7px 12px', borderRadius: 8,
                            border: '1px solid var(--border)', background: '#fff',
                            color: 'var(--ink-2)', fontSize: '0.8rem', fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          {isExpanded ? 'Less' : 'Details'}
                        </button>

                        <button
                          onClick={() => scrollToForm(role.title, role.type === 'job' ? 'job' : 'internship')}
                          style={{
                            display: 'inline-flex', alignItems: 'center', gap: 5,
                            padding: '8px 16px', borderRadius: 8,
                            border: 'none', background: 'var(--primary)',
                            color: '#fff', fontSize: '0.84rem', fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          <span>Apply</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Details Area */}
                    {isExpanded && (
                      <div style={{
                        marginTop: 14, paddingTop: 14,
                        borderTop: '1px solid var(--border)'
                      }}>
                        <p style={{ fontSize: '0.9rem', color: 'var(--ink-2)', lineHeight: 1.5, marginBottom: 14 }}>
                          {role.summary}
                        </p>

                        <div style={{
                          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                          gap: 16, marginBottom: 14
                        }}>
                          {/* Responsibilities */}
                          <div>
                            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-0)', letterSpacing: '0.04em', marginBottom: 8 }}>
                              What you will do:
                            </h4>
                            <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.84rem', color: 'var(--ink-3)', lineHeight: 1.45 }}>
                              {role.responsibilities.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Requirements */}
                          <div>
                            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--ink-0)', letterSpacing: '0.04em', marginBottom: 8 }}>
                              What we look for:
                            </h4>
                            <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.84rem', color: 'var(--ink-3)', lineHeight: 1.45 }}>
                              {role.requirements.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Tech tags */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.74rem', color: 'var(--ink-4)', fontWeight: 600 }}>Tech Stack:</span>
                          {role.tags.map(t => (
                            <span key={t} style={{
                              padding: '2px 7px', borderRadius: 4,
                              background: '#F1F5F9', color: '#475569',
                              fontSize: '0.72rem', fontWeight: 600
                            }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* ── 3. Application Form ────────────────────────────────────────────── */}
      <section ref={formRef} id="apply-form" style={{ padding: 'clamp(44px, 5vw, 76px) 20px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Direct Candidate Application
            </span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 900, color: 'var(--ink-0)', margin: '6px 0 8px' }}>
              Apply for Developer, Intern or Ops Roles
            </h2>
            <p style={{ color: 'var(--ink-3)', fontSize: '0.92rem', maxWidth: 560, margin: '0 auto' }}>
              Fill in your basic details, paste your Resume or GitHub/LinkedIn link. Founder Kunal or our tech lead will review your profile and message you on WhatsApp / Phone within 24 to 48 hours.
            </p>
          </div>

          {/* Form Card */}
          <div style={{
            background: '#fff',
            border: '1.5px solid var(--border)',
            borderRadius: 16,
            padding: 'clamp(20px, 3.5vw, 32px)',
            boxShadow: 'var(--shadow-md)'
          }}>

            {submittedRef ? (
              /* Success Screen */
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: '#ECFDF5', color: '#059669',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px'
                }}>
                  <CheckCircle2 size={36} />
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--ink-0)', marginBottom: 6 }}>
                  Application Received!
                </h3>
                
                <p style={{ color: 'var(--ink-3)', fontSize: '0.95rem', maxWidth: 500, margin: '0 auto 16px', lineHeight: 1.5 }}>
                  Hey <strong>{fullName}</strong>, your application for <strong>{selectedRole}</strong> has been received.
                </p>

                <div style={{
                  display: 'inline-block',
                  background: 'var(--bg-page)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '10px 20px', marginBottom: 20
                }}>
                  <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Reference Number
                  </span>
                  <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.02em' }}>
                    {submittedRef}
                  </span>
                </div>

                {/* Next Steps */}
                <div style={{
                  background: '#F8FAFC', border: '1px solid #E2E8F0',
                  borderRadius: 12, padding: '16px 18px', textAlign: 'left',
                  maxWidth: 520, margin: '0 auto 24px'
                }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '0.86rem', fontWeight: 800, color: '#1E293B' }}>
                    What happens next?
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.84rem', color: '#475569' }}>
                    <div>1. <strong>Direct Review:</strong> We review your resume or GitHub/projects within 24–48 hours.</div>
                    <div>2. <strong>Short Chat / Code Discussion:</strong> A friendly WhatsApp call with founder Kunal or tech lead.</div>
                    <div>3. <strong>Offer &amp; Onboarding:</strong> Quick offer rollout and kickoff on live projects!</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={resetForm}
                    style={{
                      padding: '10px 20px', borderRadius: 8,
                      background: 'var(--primary)', color: '#fff',
                      border: 'none', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer'
                    }}
                  >
                    Apply for Another Role
                  </button>
                  <Link
                    to="/"
                    style={{
                      padding: '10px 20px', borderRadius: 8,
                      background: '#fff', color: 'var(--ink-2)',
                      border: '1px solid var(--border)', fontWeight: 700,
                      fontSize: '0.88rem', textDecoration: 'none', display: 'inline-block'
                    }}
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : (
              /* Application Form Fields */
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                
                {/* 1. Track Selector */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 6, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                    What are you applying for? *
                  </label>
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8
                  }}>
                    <button
                      type="button"
                      onClick={() => setAppType('internship')}
                      style={{
                        padding: '10px 12px', borderRadius: 8,
                        border: appType === 'internship' ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                        background: appType === 'internship' ? 'rgba(14, 29, 199, 0.05)' : '#fff',
                        color: appType === 'internship' ? 'var(--primary)' : 'var(--ink-2)',
                        fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                      }}
                    >
                      <GraduationCap size={16} />
                      <span>🎓 College Internship</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAppType('job')}
                      style={{
                        padding: '10px 12px', borderRadius: 8,
                        border: appType === 'job' ? '2px solid var(--primary)' : '1.5px solid var(--border)',
                        background: appType === 'job' ? 'rgba(14, 29, 199, 0.05)' : '#fff',
                        color: appType === 'job' ? 'var(--primary)' : 'var(--ink-2)',
                        fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                      }}
                    >
                      <Briefcase size={16} />
                      <span>💼 Full-Time / Part-Time Job</span>
                    </button>
                  </div>
                </div>

                {/* 2. Target Position Dropdown */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                    Select Developer or Ops Role *
                  </label>
                  <select
                    value={selectedRole}
                    onChange={e => setSelectedRole(e.target.value)}
                    style={{
                      width: '100%', padding: '10px 12px',
                      borderRadius: 8, border: '1.5px solid var(--border)',
                      background: 'var(--bg-page)', color: 'var(--ink-0)',
                      fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                    }}
                  >
                    {ROLES.map(r => (
                      <option key={r.id} value={r.title}>
                        {r.title} ({r.department})
                      </option>
                    ))}
                    <option value="Other / General Application (Specify in notes)">
                      Other / General Application (Specify in notes)
                    </option>
                  </select>
                </div>

                {/* 3. Name & Email row */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                  gap: 14
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      required
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. rahul@gmail.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>
                </div>

                {/* 4. Phone & Current City */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                  gap: 14
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      WhatsApp Number *
                    </label>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span style={{
                        padding: '10px 10px', background: '#F1F5F9', border: '1.5px solid var(--border)',
                        borderRadius: 8, fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-3)'
                      }}>
                        +91
                      </span>
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        required
                        maxLength={10}
                        style={{
                          width: '100%', padding: '10px 12px',
                          borderRadius: 8, border: '1.5px solid var(--border)',
                          background: 'var(--bg-page)', color: 'var(--ink-0)',
                          fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                        }}
                        onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                        onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      Current City (Jaipur / Remote) *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Jaipur (Vaishali Nagar) or Remote"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      required
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>
                </div>

                {/* 5. College / Experience */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                  gap: 14
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      {appType === 'internship' ? 'College / University Name' : 'Past Company / College'}
                    </label>
                    <input
                      type="text"
                      placeholder={appType === 'internship' ? 'e.g. MNIT, Rajasthan University, Poornima' : 'e.g. Fresher or 1 yr in development'}
                      value={collegeOrCompany}
                      onChange={e => setCollegeOrCompany(e.target.value)}
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                      {appType === 'internship' ? 'Course & Year (e.g. B.Tech / BCA 3rd Year)' : 'Experience / Background'}
                    </label>
                    <input
                      type="text"
                      placeholder={appType === 'internship' ? 'e.g. B.Tech CS (3rd Year) / MCA' : 'e.g. 1 yr React / Fresher'}
                      value={degreeOrExp}
                      onChange={e => setDegreeOrExp(e.target.value)}
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>
                </div>

                {/* 5b. Joining Availability */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                    When can you join?
                  </label>
                  <select
                    value={availability}
                    onChange={e => setAvailability(e.target.value)}
                    style={{
                      width: '100%', padding: '10px 12px',
                      borderRadius: 8, border: '1.5px solid var(--border)',
                      background: 'var(--bg-page)', color: 'var(--ink-0)',
                      fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                    }}
                  >
                    <option value="Immediate">Immediately</option>
                    <option value="Within 1 week">Within 1 week</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="After exams / 1 month">After exams / Within 1 month</option>
                  </select>
                </div>

                {/* 6. Resume Link & GitHub / Portfolio Link */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                  gap: 14
                }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 3 }}>
                      Resume / CV Link or LinkedIn Profile *
                    </label>
                    <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--ink-4)', marginBottom: 5 }}>
                      (Google Drive / Dropbox / LinkedIn. Please ensure link is public)
                    </span>
                    <input
                      type="url"
                      placeholder="https://drive.google.com/... or linkedin.com/in/..."
                      value={resumeUrl}
                      onChange={e => setResumeUrl(e.target.value)}
                      required
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 3 }}>
                      GitHub / Projects / APK Link (Recommended for Devs)
                    </label>
                    <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--ink-4)', marginBottom: 5 }}>
                      Share your GitHub profile, live project demo, or APK drive link
                    </span>
                    <input
                      type="text"
                      placeholder="github.com/... or live portfolio link"
                      value={portfolioUrl}
                      onChange={e => setPortfolioUrl(e.target.value)}
                      style={{
                        width: '100%', padding: '10px 12px',
                        borderRadius: 8, border: '1.5px solid var(--border)',
                        background: 'var(--bg-page)', color: 'var(--ink-0)',
                        fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none'
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                      onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                    />
                  </div>
                </div>

                {/* 7. Brief Note on Skills */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-2)', marginBottom: 5 }}>
                    Skills &amp; Projects (Short Note)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us what languages/tools you know (Kotlin, React, Node, PostgreSQL, etc.) and what you've built so far..."
                    value={coverNote}
                    onChange={e => setCoverNote(e.target.value)}
                    style={{
                      width: '100%', padding: '10px 12px',
                      borderRadius: 8, border: '1.5px solid var(--border)',
                      background: 'var(--bg-page)', color: 'var(--ink-0)',
                      fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
                      resize: 'vertical'
                    }}
                    onFocus={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  />
                </div>

                {/* Error Banner */}
                {errorMsg && (
                  <div style={{
                    padding: '10px 14px', borderRadius: 8,
                    background: '#FEF2F2', border: '1px solid #FEE2E2',
                    color: '#DC2626', fontSize: '0.85rem', fontWeight: 600
                  }}>
                    {errorMsg}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%', padding: '13px',
                    borderRadius: 10, border: 'none',
                    background: isSubmitting ? 'var(--ink-4)' : 'var(--primary)',
                    color: '#fff', fontSize: '0.96rem', fontWeight: 800,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 14px rgba(14, 29, 199, 0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'all 0.15s ease'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--ink-4)', margin: 0 }}>
                  Developers can also email code samples or APKs directly to{' '}
                  <a href="mailto:careers@visvasahome.com" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
                    careers@visvasahome.com
                  </a>.
                </p>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* ── 4. Developer & Candidate FAQs ─────────────────────────────────── */}
      <section style={{
        background: '#fff',
        borderTop: '1px solid var(--border)',
        padding: 'clamp(44px, 5vw, 68px) 20px'
      }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Developer &amp; Candidate FAQs
            </span>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: 800, color: 'var(--ink-0)', margin: '4px 0 0' }}>
              Frequently Asked Questions by Developers &amp; Students
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              {
                q: 'Android Developers ke liye kya stack hai aur kya kaam hoga?',
                a: 'Hamare paas do Android apps hain: 1) Customer App (instant bookings) aur 2) Partner App (maids/technicians ke liye live GPS routing & OTP job start). Aap Kotlin, Android Studio, Firebase aur background location tracking par kaam karenge.'
              },
              {
                q: 'Full Stack aur Database roles mein kaunse technologies use hoti hain?',
                a: 'Frontend par React 19, Vite, Tailwind hai; backend par Node.js / Express aur Python FastAPI microservices hain; database mein PostgreSQL aur SQLite use hota hai. Aap live booking APIs, payment gateways (UPI/Razorpay) aur database indexing par kaam karenge.'
              },
              {
                q: 'Kya tech internships paid hain aur certificate milega?',
                a: 'Haan, 100%! Hum kisi bhi developer ya intern se unpaid kaam nahi karwate. Developer interns ko monthly ₹7,000 se ₹16,000 ka stipend timely diya jata hai. Internship poori hone par official Certificate aur Founder-signed Letter of Recommendation (LOR) milta hai.'
              },
              {
                q: 'Kya college students hybrid ya remote kaam kar sakte hain?',
                a: 'Developers ke liye hybrid aur remote options available hain, lekin Jaipur HQ (Vaishali Nagar) aakar founder aur team ke sath baithkar kaam karne se learning aur output 5x fast hota hai.'
              },
              {
                q: 'Hiring process kitna lamba hota hai?',
                a: 'Early-stage startup hone ke karan koi 5-round lamba corporate test nahi hota. Hum aapka GitHub / sample code dekhte hain, ek 20-minute WhatsApp call par conversation hoti hai, aur 24–48 ghante ke andar direct decision mil jata hai.'
              }
            ].map((faq, idx) => (
              <details
                key={idx}
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '14px 18px'
                }}
              >
                <summary style={{
                  fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink-0)',
                  cursor: 'pointer', listStyle: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                  <span>{faq.q}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.1rem', marginLeft: 12 }}>+</span>
                </summary>
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)', color: 'var(--ink-3)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
