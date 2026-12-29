/* eslint-disable react/prop-types */
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { CONTACT } from '../../constants'
import AppHeader from './AppHeader'

const CopyButton = ({ copyKey, value, copied, onCopy, label }) => (
  <button
    type="button"
    className={`contact-copy ${copied === copyKey ? 'is-copied' : ''}`}
    onClick={() => onCopy(copyKey, value)}
    aria-label={label}
    title={label}
  >
    {copied === copyKey ? <Check size={15} /> : <Copy size={15} />}
  </button>
)

const ContactApp = () => {
  const { t } = useTranslation()
  const [copied, setCopied] = useState('')

  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied((current) => (current === key ? '' : current)), 1600)
    } catch {
      // Clipboard can be unavailable on insecure origins.
    }
  }

  return (
    <div className="candy-app candy-contact">
      <AppHeader
        eyebrow={t('os.contact.eyebrow')}
        title={t('os.contact.heading')}
        subtitle={`${t('os.contact.status')} ${t('os.contact.waiting')}`}
        accent="#FF6FA8"
      />

      <div className="contact-scroll">
        <div className="contact-banner">
          <span className="contact-banner__icon"><Send size={28} /></span>
          <div>
            <h3>{t('os.contact.banner_title')}</h3>
            <p>{t('os.contact.banner_sub')}</p>
          </div>
          <span className="contact-stamp"><Sparkles size={13} /> {t('os.contact.stamp')}</span>
        </div>

        <div className="contact-grid">
          <div className="contact-card contact-card--primary" style={{ '--contact-accent': '#FF7A59' }}>
            <span className="contact-card__icon"><Mail size={23} /></span>
            <div className="contact-card__copy">
              <small>{t('os.contact.email')}</small>
              <strong>{CONTACT.email}</strong>
            </div>
            <div className="contact-card__tools">
              <CopyButton copyKey="email" value={CONTACT.email} copied={copied} onCopy={copy} label={t('os.contact.copy')} />
              <a href={`mailto:${CONTACT.email}`} aria-label={t('os.contact.email')}><ArrowUpRight size={18} /></a>
            </div>
          </div>

          <a href="https://www.linkedin.com/in/yassine-elkefi/" target="_blank" rel="noreferrer" className="contact-card" style={{ '--contact-accent': '#4F7CFF' }}>
            <span className="contact-card__icon"><FaLinkedin size={22} /></span>
            <div className="contact-card__copy">
              <small>LinkedIn</small>
              <strong>Yassine Elkefi</strong>
            </div>
            <ArrowUpRight size={18} className="contact-card__arrow" />
          </a>

          <a href="https://github.com/YassineElkefi" target="_blank" rel="noreferrer" className="contact-card" style={{ '--contact-accent': '#9B72F2' }}>
            <span className="contact-card__icon"><FaGithub size={22} /></span>
            <div className="contact-card__copy">
              <small>GitHub</small>
              <strong>YassineElkefi</strong>
            </div>
            <ArrowUpRight size={18} className="contact-card__arrow" />
          </a>

          <div className="contact-card contact-card--static" style={{ '--contact-accent': '#FFC93C' }}>
            <span className="contact-card__icon"><MapPin size={22} /></span>
            <div className="contact-card__copy">
              <small>{t('os.contact.location')}</small>
              <strong>{CONTACT.address}</strong>
            </div>
          </div>

          {CONTACT.phoneNo.map((phone) => (
            <div className="contact-card contact-card--static" key={phone} style={{ '--contact-accent': '#25C9A0' }}>
              <span className="contact-card__icon"><Phone size={21} /></span>
              <div className="contact-card__copy">
                <small>{t('os.contact.phone')}</small>
                <strong>{phone}</strong>
              </div>
              <CopyButton copyKey={phone} value={phone} copied={copied} onCopy={copy} label={t('os.contact.copy')} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ContactApp
