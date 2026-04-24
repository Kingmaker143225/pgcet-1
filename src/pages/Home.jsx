import { Link } from 'react-router-dom'
import {
  CreditCard, Users, GraduationCap, MapPin, Bell,
  CheckCircle, BookOpen, FileText, HelpCircle, ArrowRight, Download, Rocket
} from 'lucide-react'
import styles from './Home.module.css'

const quickAccess = [
  { icon: <CreditCard size={32} />, label: 'Online Application', desc: 'Register and fill your application form online', color: '#4a90d9' },
  { icon: <Users size={32} />, label: 'Check Status', desc: 'Track your application and payment status', color: '#7c4dff' },
  { icon: <GraduationCap size={32} />, label: 'Hall Ticket', desc: 'Download your admit card for examination', color: '#00bcd4' },
]

const infoPanels = [
  { icon: <CheckCircle size={28} />, title: 'Eligibility', desc: "Detailed academic requirements and domicile criteria for various courses." },
  { icon: <BookOpen size={28} />, title: 'Exam Pattern', desc: 'Marking scheme, duration, and structure of the PGCET question paper.' },
  { icon: <FileText size={28} />, title: 'Syllabus', desc: 'Comprehensive subject-wise syllabus for all entrance disciplines.' },
  { icon: <MapPin size={28} />, title: 'Regional Centers', desc: 'List of examination and document verification centers across the state.' },
  { icon: <Bell size={28} />, title: 'Important Instructions', desc: "Dos and Don'ts for candidates before and during the examination day." },
  { icon: <HelpCircle size={28} />, title: 'FAQs', desc: 'Frequently asked questions regarding application, payment, and counseling.' },
]

const announcements = [
  { date: 'Sep 28, 2026', text: 'Online Registration for PGCET 2026 commences from October 1, 2026.' },
  { date: 'Sep 20, 2026', text: 'Information Bulletin for PGCET 2026 released. Download from Notifications section.' },
  { date: 'Sep 10, 2026', text: 'PGCET 2026 examination schedule announced. MBA/MCA on Nov 25, M.Tech/M.Arch on Nov 26.' },
  { date: 'Aug 30, 2026', text: 'Hall Ticket release date: November 15, 2026. Candidates advised to check official portal.' },
]

const importantLinks = [
  'Application Fee Structure',
  'Counseling Schedule',
  'List of Participating Colleges',
  'Previous Year Papers',
  'Results Archive',
  'Rank Card Download',
]

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h2 className={styles.heroTitle}>
              Welcome to PGCET 2026
              <span className={styles.heroTitleGold}> Admissions Portal</span>
            </h2>
            <p className={styles.heroDesc}>
              The Post Graduate Common Entrance Test (PGCET) is conducted for admission to MBA, MCA, M.E., M.Tech., and M.Arch courses in institutions across the state. Start your journey toward excellence today.
            </p>
            <div className={styles.heroBtns}>
              <Link to="/admissions" className={styles.btnPrimary}>
                <Rocket size={16} /> Apply Now
              </Link>
              <Link to="/notifications" className={styles.btnOutline}>
                <Download size={16} /> Download Notification
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              {/* Study room illustration */}
              <rect width="420" height="280" fill="#1a3a4a" rx="12"/>
              {/* Wall */}
              <rect x="0" y="0" width="420" height="200" fill="#2a5a7a"/>
              {/* Floor */}
              <rect x="0" y="200" width="420" height="80" fill="#e8d5b0"/>
              {/* Desk */}
              <rect x="80" y="170" width="260" height="12" fill="#c8a96e" rx="2"/>
              <rect x="90" y="182" width="10" height="40" fill="#a08050"/>
              <rect x="320" y="182" width="10" height="40" fill="#a08050"/>
              {/* Chair */}
              <rect x="170" y="185" width="80" height="8" fill="#5a8a9a" rx="2"/>
              <rect x="180" y="193" width="10" height="30" fill="#4a7a8a"/>
              <rect x="230" y="193" width="10" height="30" fill="#4a7a8a"/>
              <rect x="175" y="213" width="70" height="6" fill="#4a7a8a" rx="2"/>
              {/* Wall clock */}
              <circle cx="90" cy="70" r="25" fill="white" stroke="#ccc" strokeWidth="2"/>
              <circle cx="90" cy="70" r="3" fill="#333"/>
              <line x1="90" y1="70" x2="90" y2="52" stroke="#333" strokeWidth="2"/>
              <line x1="90" y1="70" x2="105" y2="78" stroke="#333" strokeWidth="1.5"/>
              {/* Whiteboard */}
              <rect x="160" y="30" width="200" height="110" fill="#f0f0f0" rx="4" stroke="#ccc" strokeWidth="2"/>
              <rect x="165" y="35" width="190" height="100" fill="#fafafa"/>
              {/* Lines on whiteboard */}
              <line x1="175" y1="55" x2="340" y2="55" stroke="#ddd" strokeWidth="1"/>
              <line x1="175" y1="70" x2="320" y2="70" stroke="#ddd" strokeWidth="1"/>
              <line x1="175" y1="85" x2="330" y2="85" stroke="#ddd" strokeWidth="1"/>
              <line x1="175" y1="100" x2="310" y2="100" stroke="#ddd" strokeWidth="1"/>
              <rect x="175" y="45" width="80" height="5" fill="#b8860b" rx="2"/>
              {/* Books */}
              <rect x="300" y="145" width="14" height="28" fill="#e74c3c" rx="1"/>
              <rect x="315" y="148" width="12" height="25" fill="#3498db" rx="1"/>
              <rect x="328" y="150" width="10" height="23" fill="#2ecc71" rx="1"/>
              {/* Plant */}
              <rect x="355" y="185" width="16" height="20" fill="#c8a96e" rx="2"/>
              <ellipse cx="363" cy="178" rx="20" ry="25" fill="#2d7a3a"/>
              <ellipse cx="355" cy="172" rx="14" ry="18" fill="#3a9a4a"/>
              <ellipse cx="371" cy="172" rx="14" ry="18" fill="#3a9a4a"/>
              {/* Bag */}
              <rect x="110" y="190" width="30" height="28" fill="#e67e22" rx="4"/>
              <rect x="118" y="186" width="14" height="8" fill="#d35400" rx="2"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionBar} />
            Quick Access
          </h2>
          <div className={styles.quickGrid}>
            {quickAccess.map((item, i) => (
              <div key={i} className={styles.quickCard}>
                <div className={styles.quickIcon} style={{ color: item.color, background: `${item.color}18` }}>
                  {item.icon}
                </div>
                <h3 className={styles.quickLabel}>{item.label}</h3>
                <p className={styles.quickDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Panels */}
      <section className={styles.sectionWhite}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionBar} />
            Information Panels
          </h2>
          <div className={styles.infoGrid}>
            {infoPanels.map((panel, i) => (
              <div key={i} className={styles.infoCard}>
                <div className={styles.infoIcon}>{panel.icon}</div>
                <h3 className={styles.infoTitle}>{panel.title}</h3>
                <p className={styles.infoDesc}>{panel.desc}</p>
                <Link to="/admissions" className={styles.readMore}>
                  Read More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Announcements + Important Links */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.twoCol}>
            <div>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionBar} />
                <Bell size={18} style={{ color: 'var(--gold)' }} />
                Latest Announcements
              </h2>
              <div className={styles.announcementList}>
                {announcements.map((item, i) => (
                  <div key={i} className={styles.announcementItem}>
                    <span className={styles.announcementDate}>{item.date}</span>
                    <p className={styles.announcementText}>{item.text}</p>
                    <Link to="/notifications" className={styles.announcementLink}>
                      View <ArrowRight size={12} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionBar} />
                Important Links
              </h2>
              <ul className={styles.linksList}>
                {importantLinks.map((link, i) => (
                  <li key={i} className={styles.linkItem}>
                    <ArrowRight size={14} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
