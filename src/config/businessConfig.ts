import { BusinessConfig } from '../types';

export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'LookUnik Textiles and Clothing Enterprise',
  slogan: 'Your Style, Your Identity, Your Uniqueness.',
  description:
    'Where style meets quality and every outfit tells a story. LookUnik Textiles and Clothing Enterprise provides bespoke traditional and contemporary fashion, authentic fabrics, and master tailoring designed to help you stand out.',
  phoneDisplay: '+234 (0) 803 000 0000',
  phoneDial: '+2348030000000',
  whatsAppDisplay: '+234 (0) 803 000 0000',
  whatsAppNumber: '2348030000000', // Owner's WhatsApp digits without '+' or spaces for wa.me link
  email: 'enquiries@lookunik.com',
  address: 'Suite 14, Heritage Fashion Galleria, Victoria Island, Lagos, Nigeria',
  studioHours: 'Monday – Saturday: 9:00 AM – 6:30 PM (Sundays by appointment)',
  socials: {
    instagram: 'https://instagram.com/lookunik_official',
    facebook: 'https://facebook.com/lookunikfashion',
    tiktok: 'https://tiktok.com/@lookunik_style',
  },
  formspreeEndpoint: 'https://formspree.io/f/mrpqalzo',
  adminPasscode: 'admin123', // Demo passcode clearly indicated in Admin modal
};

const CONFIG_STORAGE_KEY = 'lookunik_business_config_v1';

export function getBusinessConfig(): BusinessConfig {
  try {
    const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_BUSINESS_CONFIG, ...JSON.parse(saved) };
    }
  } catch {
    // fallback
  }
  return DEFAULT_BUSINESS_CONFIG;
}

export function saveBusinessConfig(config: BusinessConfig): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save business config', error);
  }
}
