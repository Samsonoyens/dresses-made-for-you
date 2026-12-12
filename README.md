# LookUnik Textiles and Clothing Enterprise Website

Welcome to the official web platform for **LookUnik Textiles and Clothing Enterprise**.

> **Brand Slogan:** *"Your Style, Your Identity, Your Uniqueness."*

This modern, responsive, and luxury fashion website is crafted to communicate elegance, creative heritage, bespoke tailoring precision, and client trust.

---

## 🌟 Key Features

1. **Luxury Brand Design & Aesthetic**
   - Sophisticated color palette: Black (`#0F0F12`), Ivory Cream (`#FAF8F5`), and Champagne Gold accents (`#C5A059`).
   - Refined typography pairing: Editorial Serif (`Cormorant Garamond`) and modern sans-serif (`Plus Jakarta Sans`).
   - High-fidelity fashion imagery highlighting bespoke African wear, traditional Agbada embroidery, luxury raw textiles, contemporary ready-to-wear silhouettes, and master atelier craftsmanship.

2. **Engaging Homepage Layout**
   - **Header & Navigation:** 3-zone contract compliant navigation with mobile drawer and direct "Make an Enquiry" CTA.
   - **Hero Section:** High-impact editorial imagery, brand headline, supporting narrative, and immediate call-to-actions.
   - **Featured Collections:** 6 cards covering Traditional & African Wear, Ready-to-Wear, Fabrics & Textiles, Men's Fashion, Women's Fashion, and Special Occasion Outfits with "Enquire Now" shortcuts that preselect the requested style.
   - **About Us & Atelier:** Honest brand philosophy, customer commitments, and master tailoring atelier showcase.
   - **Our Services:** 6 editable service cards for Clothing Sales, Textile Sourcing, Custom Tailoring, Traditional Wear, Personal Styling Consultations, and Bulk Orders.
   - **Fashion Gallery & Lightbox:** Filterable lookbook with interactive fullscreen lightbox preview and "Enquire About This Look" trigger.
   - **Why Choose Us:** 4 clear, honest value propositions.
   - **Testimonials:** Verified client reviews showcase.
   - **Contact & Studio Section:** Showroom location, interactive booking teaser, hours, and social channels.

3. **Customer Enquiry Form (Full 9-Field Specification)**
   - **Full Name** (Required with validation)
   - **Email Address** (Required with RFC regex validation)
   - **Phone / WhatsApp Number** (Required)
   - **Type of Enquiry** (Dropdown: General Enquiry, Clothing Purchase, Fabrics and Textiles, Custom Tailoring, Traditional Wear, Men's Fashion, Women's Fashion, Bulk Order, Other)
   - **Product or Service of Interest** (Optional / Auto-populated on click)
   - **Preferred Budget** (Optional)
   - **Quantity Required** (Optional)
   - **Message / Enquiry Details** (Required)
   - **Preferred Contact Method** (WhatsApp, Phone, Email)
   - **Anti-spam honeypot** protection
   - **Automated Enquiry Reference Code** generation (e.g., `LK-2026-XXXX`)
   - **Persistent Storage** in enterprise database with instant retrieval
   - **Instant WhatsApp Continuation** with prefilled reference details

4. **Floating WhatsApp Integration**
   - Fixed floating contact button at the bottom right.
   - Opens WhatsApp directly with the pre-formatted enquiry message:
     `"Hello LookUnik Textiles and Clothing Enterprise. I would like to make an enquiry about your clothing and fashion products."`
   - Configurable in a single configuration file.

5. **Secure Enterprise Admin Portal**
   - Protected with an administrative passcode (default: `admin123` or `admin`).
   - Real-time statistics: Total Inquiries, New, In Progress, Resolved.
   - Search by customer name, email, product, or reference number.
   - Filter by enquiry type and workflow status.
   - Manage status transitions (`New` -> `In Progress` -> `Resolved`) and add internal notes.
   - One-click reply via WhatsApp or Email.
   - One-click CSV Export for accounting, CRM, and record keeping.
   - **Live Business Profile Editor:** Update Phone, WhatsApp, Email, Hours, and Address directly from the UI without modifying source code.

---

## 🛠️ Configuration Guide for Business Owners

All business details can be updated in either of two ways:

### Option A: Through the Admin Portal (No Code Required)
1. Click **"Admin Portal"** in the top bar or footer.
2. Enter the passcode: `admin123`.
3. Navigate to the **"Business Settings"** tab.
4. Update your WhatsApp number, phone number, email, showroom address, working hours, and social media handles.
5. Click **"Save Business Settings"**. The changes update across the website instantly.

### Option B: In the Source Code
Open `src/config/businessConfig.ts` to customize:
```typescript
export const DEFAULT_BUSINESS_CONFIG = {
  brandName: 'LookUnik Textiles and Clothing Enterprise',
  slogan: 'Your Style, Your Identity, Your Uniqueness.',
  phoneDisplay: '+234 (0) 803 000 0000',
  phoneDial: '+2348030000000',
  whatsAppDisplay: '+234 (0) 803 000 0000',
  whatsAppNumber: '2348030000000', // Owner's WhatsApp digits without '+'
  email: 'enquiries@lookunik.com',
  address: 'Suite 14, Heritage Fashion Galleria, Victoria Island, Lagos, Nigeria',
  studioHours: 'Monday – Saturday: 9:00 AM – 6:30 PM',
  // ...
};
```

---

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Build production bundle
npm run build
```

---

## 🔒 Production Backend Integration

The application includes an architectural guide in the Admin Dashboard explaining how to link Google Firebase Firestore, Supabase, or SendGrid/Resend for automated email triggers.
