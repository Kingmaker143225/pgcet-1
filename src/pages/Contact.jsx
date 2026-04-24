import { useState } from 'react'
import { MapPin, Phone, Mail, Send } from 'lucide-react'
import styles from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', appNum: '', message: '' })

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    alert('Your message has been sent. We will respond within 2 business days.')
    setForm({ name: '', email: '', appNum: '', message: '' })
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          Contact Helpdesk
        </h2>
        <div className={styles.layout}>
          {/* Left info cards */}
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><MapPin size={20} /></div>
              <div>
                <h3 className={styles.infoTitle}>Office Address</h3>
                <p className={styles.infoText}>Examination Authority,<br />18th Cross, Malleshwaram,<br />Bengaluru – 560012</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><Phone size={20} /></div>
              <div>
                <h3 className={styles.infoTitle}>Call Us</h3>
                <p className={styles.infoText}>Toll Free: 1800-425-1102<br />Phone: 080-23460460</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><Mail size={20} /></div>
              <div>
                <h3 className={styles.infoTitle}>Email Support</h3>
                <p className={styles.infoText}>General: helpdesk@pgcet.gov.in<br />Technical: tech@pgcet.gov.in</p>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Send us a message</h3>
            <form onSubmit={submit} className={styles.form}>
              <div className={styles.row}>
                <input
                  name="name" value={form.name} onChange={handle}
                  placeholder="Full Name" required className={styles.input}
                />
                <input
                  name="email" type="email" value={form.email} onChange={handle}
                  placeholder="Email Address" required className={styles.input}
                />
              </div>
              <input
                name="appNum" value={form.appNum} onChange={handle}
                placeholder="Application Number (Optional)" className={styles.input}
              />
              <textarea
                name="message" value={form.message} onChange={handle}
                placeholder="Your Message" required rows={6} className={styles.textarea}
              />
              <button type="submit" className={styles.submitBtn}>
                Send Message <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
