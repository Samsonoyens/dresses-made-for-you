import { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import AboutUs from './components/AboutUs';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import EnquirySection from './components/EnquirySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import AdminModal from './components/AdminModal';
import PolicyModals from './components/PolicyModals';
import { getBusinessConfig } from './config/businessConfig';
import { BusinessConfig, CollectionItem, ServiceItem, EnquiryType } from './types';

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(getBusinessConfig());
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | null>(null);

  // Preselected enquiry state
  const [preselectedType, setPreselectedType] = useState<EnquiryType | undefined>(undefined);
  const [preselectedProduct, setPreselectedProduct] = useState<string | undefined>(undefined);

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCollection = (col: CollectionItem) => {
    setPreselectedType(col.enquiryType);
    setPreselectedProduct(col.title);
    scrollToEnquiry();
  };

  const handleSelectService = (srv: ServiceItem) => {
    setPreselectedType(srv.enquiryType);
    setPreselectedProduct(srv.title);
    scrollToEnquiry();
  };

  const handleEnquireAboutLook = (lookTitle: string, category: string) => {
    let type: EnquiryType = 'Custom Tailoring';
    if (category === 'traditional') type = 'Traditional Wear';
    else if (category === 'ready-to-wear') type = 'Clothing Purchase';
    else if (category === 'fabrics') type = 'Fabrics and Textiles';

    setPreselectedType(type);
    setPreselectedProduct(lookTitle);
    scrollToEnquiry();
  };

  const handleMakeEnquiryDirect = (type?: string, product?: string) => {
    if (type) setPreselectedType(type as EnquiryType);
    if (product) setPreselectedProduct(product);
    scrollToEnquiry();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141414] flex flex-col selection:bg-[#C5A059] selection:text-white">
      {/* Navigation Header */}
      <Navbar
        config={config}
        onOpenEnquiry={handleMakeEnquiryDirect}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreCollections={scrollToCollections}
          onMakeEnquiry={scrollToEnquiry}
        />

        {/* Featured Collections */}
        <FeaturedCollections onSelectCollection={handleSelectCollection} />

        {/* About Us & Craftsmanship */}
        <AboutUs />

        {/* Our Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Fashion Gallery & Lightbox */}
        <GallerySection onEnquireAboutLook={handleEnquireAboutLook} />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Testimonials */}
        <Testimonials />

        {/* Customer Enquiry Form Section */}
        <EnquirySection
          config={config}
          preselectedType={preselectedType}
          preselectedProduct={preselectedProduct}
          onClearPreselected={() => {
            setPreselectedType(undefined);
            setPreselectedProduct(undefined);
          }}
        />

        {/* Contact Information & Studio Showroom */}
        <ContactSection
          config={config}
          onOpenEnquiry={scrollToEnquiry}
        />
      </main>

      {/* Footer */}
      <Footer
        config={config}
        onOpenPrivacy={() => setPolicyType('privacy')}
        onOpenTerms={() => setPolicyType('terms')}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloatingButton config={config} />

      {/* Admin Management Dashboard Modal */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onConfigUpdated={(updated) => setConfig({ ...updated })}
      />

      {/* Privacy & Terms Modals */}
      <PolicyModals
        type={policyType}
        onClose={() => setPolicyType(null)}
        config={config}
      />
    </div>
  );
}
