/**
 * Normalize a contact phone string from site settings.
 * Returns trimmed string if it contains at least one digit, otherwise empty string.
 */
export const getContactPhone = (phone) => {
  if (typeof phone !== 'string') return '';
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  return digits ? trimmed : '';
};

/**
 * Extract digits only from a contact phone string (e.g. for wa.me links).
 */
export const getPhoneDigits = (phone) => {
  const clean = getContactPhone(phone);
  return clean ? clean.replace(/\D/g, '') : '';
};

/**
 * Build a tel: href from a contact phone string, preserving a leading '+'.
 */
export const getTelHref = (phone) => {
  const clean = getContactPhone(phone);
  if (!clean) return '';
  const digits = clean.replace(/\D/g, '');
  return clean.startsWith('+') ? `tel:+${digits}` : `tel:${digits}`;
};
