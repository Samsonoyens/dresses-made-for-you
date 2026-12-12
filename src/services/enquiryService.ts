import { Enquiry, EnquiryType, ContactMethod, EnquiryStatus } from '../types';
import { getBusinessConfig } from '../config/businessConfig';

const STORAGE_KEY = 'lookunik_enquiries_database_v1';

// Seed sample enquiries for initial demonstration
const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: 'seed-enq-1',
    referenceNumber: 'LK-2026-1042',
    fullName: 'Chinedu Eze',
    email: 'chinedu.eze@example.com',
    phone: '+234 802 123 4567',
    enquiryType: 'Traditional Wear',
    productOrService: 'Royal Emerald Agbada with Gold Threading',
    preferredBudget: '₦120,000 - ₦180,000',
    quantityRequired: '1 Set (Agbada + Kaftan + Fila)',
    message: 'I have a traditional wedding coming up next month and would like a fitting for the royal emerald Agbada showcased in your collection.',
    preferredContactMethod: 'WhatsApp',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    adminNotes: 'Contacted on WhatsApp; fabric swatch approved. Fitting booked for Saturday 11am.',
  },
  {
    id: 'seed-enq-2',
    referenceNumber: 'LK-2026-1043',
    fullName: 'Oluwaseun Adeleke',
    email: 'seun.adeleke@example.com',
    phone: '+234 813 987 6543',
    enquiryType: 'Fabrics and Textiles',
    productOrService: 'Authentic Swiss Lace and Wax Prints',
    preferredBudget: '₦250,000+',
    quantityRequired: '25 Yards (5 rolls)',
    message: 'Inquiring about bulk pricing for luxury wax prints and Swiss voile lace for family aso-ebi event.',
    preferredContactMethod: 'Email',
    status: 'New',
    createdAt: new Date(Date.now() - 14 * 3600 * 1000).toISOString(),
    adminNotes: '',
  },
  {
    id: 'seed-enq-3',
    referenceNumber: 'LK-2026-1044',
    fullName: 'Grace Temitope',
    email: 'grace.t@example.com',
    phone: '+234 805 555 7890',
    enquiryType: 'Custom Tailoring',
    productOrService: 'Corporate Two-Piece Blazer and Trouser Set',
    preferredBudget: '₦75,000 - ₦100,000',
    quantityRequired: '2 sets',
    message: 'Looking for made-to-measure tailored trouser suit for executive presentation. Need high-quality non-crease fabric.',
    preferredContactMethod: 'Phone',
    status: 'Resolved',
    createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    adminNotes: 'Order delivered and verified by client. High satisfaction.',
  },
];

export function getEnquiries(): Enquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ENQUIRIES));
      return SEED_ENQUIRIES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ENQUIRIES));
      return SEED_ENQUIRIES;
    }
    return parsed;
  } catch (err) {
    console.error('Error reading enquiries from storage', err);
    return SEED_ENQUIRIES;
  }
}

export function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `LK-${year}-${randomSuffix}`;
}

export async function submitEnquiry(data: {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  productOrService?: string;
  preferredBudget?: string;
  quantityRequired?: string;
  message: string;
  preferredContactMethod: ContactMethod;
  formspreeEndpoint?: string;
}): Promise<Enquiry> {
  const config = getBusinessConfig();
  const endpoint = (data.formspreeEndpoint ?? config.formspreeEndpoint)?.trim();

  const newEnquiry: Enquiry = {
    id: 'enq-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
    referenceNumber: generateReferenceNumber(),
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone.trim(),
    enquiryType: data.enquiryType,
    productOrService: data.productOrService?.trim() || undefined,
    preferredBudget: data.preferredBudget?.trim() || undefined,
    quantityRequired: data.quantityRequired?.trim() || undefined,
    message: data.message.trim(),
    preferredContactMethod: data.preferredContactMethod,
    status: 'New',
    createdAt: new Date().toISOString(),
    adminNotes: '',
  };

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New LookUnik Enquiry [${newEnquiry.referenceNumber}] - ${newEnquiry.enquiryType}`,
        _replyto: newEnquiry.email,
        referenceNumber: newEnquiry.referenceNumber,
        fullName: newEnquiry.fullName,
        email: newEnquiry.email,
        phone: newEnquiry.phone,
        enquiryType: newEnquiry.enquiryType,
        productOrService: newEnquiry.productOrService || 'Not specified',
        preferredBudget: newEnquiry.preferredBudget || 'Not specified',
        quantityRequired: newEnquiry.quantityRequired || 'Not specified',
        preferredContactMethod: newEnquiry.preferredContactMethod,
        message: newEnquiry.message,
        submittedAt: new Date(newEnquiry.createdAt).toLocaleString(),
      }),
    });

    if (!response.ok) {
      let errorMessage = 'Unable to send your enquiry right now. Please try again or contact us via WhatsApp.';
      try {
        const errorData = await response.json();
        if (Array.isArray(errorData?.errors) && errorData.errors.length > 0) {
          errorMessage = errorData.errors
            .map((err: { message?: string }) => err.message)
            .filter(Boolean)
            .join(' ');
        } else if (typeof errorData?.error === 'string' && errorData.error) {
          errorMessage = errorData.error;
        }
      } catch {
        // Ignore JSON parse errors and keep fallback message
      }
      throw new Error(errorMessage);
    }
  } else {
    // Fallback simulation latency when no Formspree endpoint is configured
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  const existing = getEnquiries();
  const updated = [newEnquiry, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to persist enquiry', err);
  }

  return newEnquiry;
}

export function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  adminNotes?: string
): Enquiry | null {
  const current = getEnquiries();
  const idx = current.findIndex((e) => e.id === id);
  if (idx === -1) return null;

  const updatedItem: Enquiry = {
    ...current[idx],
    status,
    adminNotes: adminNotes !== undefined ? adminNotes : current[idx].adminNotes,
  };

  current[idx] = updatedItem;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.error('Failed to update enquiry', err);
  }
  return updatedItem;
}

export function deleteEnquiry(id: string): boolean {
  const current = getEnquiries();
  const filtered = current.filter((e) => e.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (err) {
    console.error('Failed to delete enquiry', err);
    return false;
  }
}

export function exportEnquiriesToCSV(enquiries: Enquiry[]): void {
  const headers = [
    'Reference Number',
    'Date Submitted',
    'Full Name',
    'Email Address',
    'Phone / WhatsApp',
    'Enquiry Type',
    'Product / Service of Interest',
    'Preferred Budget',
    'Quantity Required',
    'Preferred Contact Method',
    'Status',
    'Customer Message',
    'Admin Notes',
  ];

  const escapeCSV = (value: string | undefined) => {
    if (!value) return '""';
    const stringValue = String(value).replace(/"/g, '""');
    return `"${stringValue}"`;
  };

  const rows = enquiries.map((item) => [
    escapeCSV(item.referenceNumber),
    escapeCSV(new Date(item.createdAt).toLocaleString()),
    escapeCSV(item.fullName),
    escapeCSV(item.email),
    escapeCSV(item.phone),
    escapeCSV(item.enquiryType),
    escapeCSV(item.productOrService || 'N/A'),
    escapeCSV(item.preferredBudget || 'N/A'),
    escapeCSV(item.quantityRequired || 'N/A'),
    escapeCSV(item.preferredContactMethod),
    escapeCSV(item.status),
    escapeCSV(item.message),
    escapeCSV(item.adminNotes || ''),
  ]);

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute(
    'download',
    `LookUnik_Enquiries_Export_${new Date().toISOString().split('T')[0]}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function createWhatsAppChatUrl(options?: {
  referenceNumber?: string;
  fullName?: string;
  enquiryType?: string;
  productOrService?: string;
  customMessage?: string;
}): string {
  const config = getBusinessConfig();
  const phone = config.whatsAppNumber.replace(/[^0-9]/g, '');

  let text = '';
  if (options?.customMessage) {
    text = options.customMessage;
  } else if (options?.referenceNumber) {
    text = `Hello ${config.brandName},\n\nI have submitted an enquiry on your website.\n*Reference:* ${options.referenceNumber}\n*Name:* ${options.fullName || 'Customer'}\n*Type:* ${options.enquiryType || 'General Enquiry'}\n${options.productOrService ? `*Product:* ${options.productOrService}\n` : ''}\nI would like to follow up on this with your team. Thank you!`;
  } else {
    text = `Hello ${config.brandName}. I would like to make an enquiry about your clothing and fashion products.`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
