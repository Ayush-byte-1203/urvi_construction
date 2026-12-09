import React from 'react';
import { Phone } from 'lucide-react';
import { useGlobalData } from '../context/GlobalDataContext';
import { getTelHref } from '../utils/phone';
import styles from './FloatingContactButtons.module.css';

const FloatingContactButtons = () => {
  const { siteSettings } = useGlobalData();
  const phoneUrl = getTelHref(siteSettings?.contact_phone);

  if (!phoneUrl) {
    return null;
  }

  return (
    <div className={styles.floatingContainer}>
      <a
        href={phoneUrl}
        className={`${styles.floatingBtn} ${styles.callBtn}`}
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};

export default FloatingContactButtons;
