import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { useGlobalData } from '../context/GlobalDataContext';
import { getTelHref } from '../utils/phone';
import styles from './CTASection.module.css';

const CTASection = ({ title, subtitle, btnText = "Get a Free Consultation", btnLink = "/contact", eyebrow }) => {
  const { siteSettings } = useGlobalData();
  const phoneHref = getTelHref(siteSettings?.contact_phone);

  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaContainer}>
        {eyebrow && <span className="text-overline" style={{ marginBottom: '1rem', display: 'block' }}>{eyebrow}</span>}
        <h2 className={styles.title}>
          {title || "Ready to Bring Your Vision to Life?"}
        </h2>
        <p className={styles.description}>
          {subtitle || "Contact our team of experts today for a free site visit and project estimation."}
        </p>
        <div className={styles.buttonGroup}>
          <Link to={btnLink} className={styles.primaryButton}>
            {btnText} <ArrowRight size={16} />
          </Link>
          {phoneHref && (
            <a href={phoneHref} className={styles.secondaryButton}>
              Call Us Now <Phone size={16} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
