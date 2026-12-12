import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BusinessConfig } from '../types';

interface WhatsAppFloatingButtonProps {
  config: BusinessConfig;
}

export default function WhatsAppFloatingButton({ config }: WhatsAppFloatingButtonProps) {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const defaultMessage = `Hello ${config.brandName}. I would like to make an enquiry about your clothing and fashion products.`;
  const cleanNumber = config.whatsAppNumber.replace(/[^0-9]/g, '');
  const whatsAppUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Optional gentle callout prompt */}
      {!tooltipDismissed && (
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#141417] text-white border border-[#C5A059]/40 shadow-xl text-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-light">Chat directly with our styling desk</span>
          <button
            onClick={() => setTooltipDismissed(true)}
            className="p-1 text-stone-400 hover:text-white transition-colors"
            aria-label="Dismiss chat tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with LookUnik"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-black shadow-2xl hover:scale-108 active:scale-95 transition-all duration-200 border-2 border-white/20"
      >
        <MessageCircle className="w-7 h-7 fill-black text-[#25D366]" />

        {/* Floating pulse wave effect */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none group-hover:opacity-0" />
      </a>
    </div>
  );
}
