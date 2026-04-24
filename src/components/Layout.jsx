import { Outlet, NavLink } from 'react-router-dom'
import { Mail, Phone, Clock } from 'lucide-react'
import styles from './Layout.module.css'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/important-dates', label: 'Important Dates' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/downloads', label: 'Downloads' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  return (
    <div className={styles.wrapper}>
      {/* Top bar */}
      <div className={styles.topbar}>
        <span className={styles.topbarItem}>
          <Mail size={13} />
          helpdesk@pgcet.gov.in
        </span>
        <span className={styles.topbarItem}>
          <Phone size={13} />
          1800-425-1102
        </span>
        <span className={styles.topbarItemRight}>
          <Clock size={13} />
          Office Hours: 10:00 AM – 5:30 PM (Mon–Sat)
        </span>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg viewBox="0 0 80 80" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="38" fill="#1a2a4a" stroke="#b8860b" strokeWidth="3"/>
                <circle cx="40" cy="40" r="28" fill="none" stroke="#b8860b" strokeWidth="1.5"/>
                <text x="40" y="38" textAnchor="middle" fill="#b8860b" fontSize="10" fontWeight="bold" fontFamily="serif">PGCET</text>
                <text x="40" y="52" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="serif">EXAM</text>
                <path d="M20 62 Q40 70 60 62" fill="none" stroke="#b8860b" strokeWidth="1.5"/>
                <path d="M18 20 Q40 10 62 20" fill="none" stroke="#b8860b" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className={styles.logoText}>
              <h1 className={styles.logoTitle}>Post Graduate Common Entrance Test (PGCET)</h1>
              <p className={styles.logoSubtitle}>Admissions Portal 2026</p>
              <p className={styles.logoDept}>Government of Examination Authority • Higher Education Department</p>
            </div>
          </div>
        </div>
      </header>

      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Page content */}
      <main className={styles.main}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerCol}>
            <h3 className={styles.footerHeading}>
              <span className={styles.footerBar} />
              Policies
            </h3>
            <ul className={styles.footerList}>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Disclaimer</a></li>
              <li><a href="#">Accessibility</a></li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h3 className={styles.footerHeading}>
              <span className={styles.footerBar} />
              Helpdesk
            </h3>
            <ul className={styles.footerList}>
              <li>Phone: 1800-425-1102</li>
              <li>Fax: 080-23460460</li>
              <li>Email: helpdesk@pgcet.gov.in</li>
              <li>Technical: tech@pgcet.gov.in</li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h3 className={styles.footerHeading}>
              <span className={styles.footerBar} />
              Address
            </h3>
            <address className={styles.footerAddress}>
              Examination Authority,<br />
              18th Cross, Malleshwaram,<br />
              Bengaluru – 560012<br />
              Karnataka, India
            </address>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 Government of Examination Authority, Higher Education Department. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
