export type EnquiryType =
  | 'General Enquiry'
  | 'Clothing Purchase'
  | 'Fabrics and Textiles'
  | 'Custom Tailoring'
  | 'Traditional Wear'
  | "Men's Fashion"
  | "Women's Fashion"
  | 'Bulk Order'
  | 'Other';

export type ContactMethod = 'WhatsApp' | 'Phone' | 'Email';

export type EnquiryStatus = 'New' | 'In Progress' | 'Resolved';

export interface Enquiry {
  id: string;
  referenceNumber: string;
  fullName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  productOrService?: string;
  preferredBudget?: string;
  quantityRequired?: string;
  message: string;
  preferredContactMethod: ContactMethod;
  status: EnquiryStatus;
  createdAt: string;
  adminNotes?: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  features: string[];
  enquiryType: EnquiryType;
  highlight?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  enquiryType: EnquiryType;
  iconName: 'Shirt' | 'Scissors' | 'Layers' | 'Sparkles' | 'Users' | 'PackageCheck';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'traditional' | 'fabrics' | 'ready-to-wear' | 'tailoring';
  image: string;
  description: string;
  tags: string[];
}

export interface BusinessConfig {
  brandName: string;
  slogan: string;
  description: string;
  phoneDisplay: string;
  phoneDial: string;
  whatsAppDisplay: string;
  whatsAppNumber: string; // international digits without + or spaces for wa.me
  email: string;
  address: string;
  studioHours: string;
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  formspreeEndpoint: string;
  adminPasscode: string;
}
