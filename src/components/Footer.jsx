import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Share2, MessageSquare, Send, Clock } from 'lucide-react';
import { appConfig } from '../data/appConfig';
import { navigationData } from '../data/navigationData';
import Logo from './Logo';
import { useGlobalData } from '../context/GlobalDataContext';
import { getContactPhone, getTelHref } from '../utils/phone';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { footerLinks } = navigationData;
  const { siteSettings } = useGlobalData();
  const contactPhone = getContactPhone(siteSettings?.contact_phone);
  const phoneHref = getTelHref(contactPhone);

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.footerGrid}`}>
        {/* Brand Column */}
        <div className={`${styles.footerCol} ${styles.footerColBrand}`}>
          <div className="mb-3">
            <Logo />
          </div>
          <p className={styles.footerDescription}>
            Your One-Point Solution for All Construction Challenges
          </p>
          <div className={styles.socialLinks}>
            <a href={siteSettings?.facebook_url || appConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Page Link"><Globe size={18} /></a>
            <a href={siteSettings?.twitter_url || appConfig.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter Page Link"><MessageSquare size={18} /></a>
            <a href={siteSettings?.instagram_url || appConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram Profile Link"><Share2 size={18} /></a>
            <a href={siteSettings?.linkedin_url || appConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Profile Link"><Send size={18} /></a>
          </div>
        </div>

        {/* Links Column */}
        <div className={styles.footerCol}>
          <h3 className={styles.footerColTitle}>Quick Links</h3>
          <ul className={styles.footerLinks}>
            {footerLinks.navigation.map((link, idx) => (
              <li key={idx}><Link to={link.path}>{link.name}</Link></li>
            ))}
          </ul>
        </div>

        {/* Specialties Column */}
        <div className={styles.footerCol}>
          <h3 className={styles.footerColTitle}>Services</h3>
          <ul className={styles.footerLinks}>
            {footerLinks.specialties.map((link, idx) => (
              <li key={idx}><Link to={link.path}>{link.name}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contacts */}
        <div className={`${styles.footerCol} ${styles.footerColContact}`}>
          <h3 className={styles.footerColTitle}>Contact Info</h3>
          <div className={styles.footerContactItems}>
            <div className={styles.footerContactItem}>
              <MapPin size={16} className={styles.contactIcon} />
              <span>{siteSettings?.address || appConfig.company.address}</span>
            </div>
            {contactPhone && phoneHref && (
              <div className={styles.footerContactItem}>
                <Phone size={16} className={styles.contactIcon} />
                <a href={phoneHref}>{contactPhone}</a>
              </div>
            )}
            <div className={styles.footerContactItem}>
              <Mail size={16} className={styles.contactIcon} />
              <a href={`mailto:${siteSettings?.contact_email || appConfig.company.email}`}>{siteSettings?.contact_email || appConfig.company.email}</a>
            </div>
            {/* <div className={styles.footerContactItem}>
              <Clock size={16} className={styles.contactIcon} />
              <span>Mon - Sat: 9:00 AM - 6:00 PM<br />Sun: Closed</span>
            </div> */}
          </div>
        </div>
      </div>

      {/* Sub Footer links */}
      <div className={styles.subFooter}>
        <div className={`container ${styles.subFooterContent}`}>
          <p className={styles.copyright}>
            &copy; {currentYear} {siteSettings?.site_name || appConfig.company.name}. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            {footerLinks.legal.map((link, idx) => (
              link.path ? <Link key={idx} to={link.path}>{link.name}</Link> : <span key={idx}>{link.name}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
