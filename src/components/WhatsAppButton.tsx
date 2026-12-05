import React from 'react';

interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline' | 'outline';
  label?: string;
  className?: string;
}

const WHATSAPP_URL =
  'https://wa.me/0501288593?text=Hello%20OnPath%20Learning%20Solutions%2C%20I%20would%20like%20to%20enquire%20about%20the%20Applied%20AI%208-Week%20Programme.';

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2.1.4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1 1.3 1.7 1.7.2.1.4.1.5 0l.5-.4c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.4-2.4 0-1.6-.6-3.2-2.2-3.8-3.8-.4-1-.3-1.9 0-2.4z" />
  </svg>
);

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  variant = 'inline',
  label = 'Chat on WhatsApp',
  className = '',
}) => {
  if (variant === 'floating') {
    return (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with OnPath Learning Solutions on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 no-print inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 bg-[#0E1726] text-[#FAF8F3] border border-[#C5A059] shadow-lg hover:bg-[#1A273D] hover:border-[#D4B16E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] transition-colors whitespace-nowrap shrink-0 ${className}`}
      >
        <WhatsAppGlyph className="w-4 h-4 text-[#C5A059] shrink-0" />
        <span className="text-xs font-semibold tracking-wide">{label}</span>
      </a>
    );
  }

  if (variant === 'outline') {
    return (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold border border-[#C5A059] text-[#0E1726] bg-[#FAF8F3] hover:bg-[#0E1726] hover:text-[#FAF8F3] hover:border-[#0E1726] transition-colors whitespace-nowrap shrink-0 ${className}`}
      >
        <WhatsAppGlyph className="w-4 h-4 text-[#7D5E24] shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2.5 text-xs font-semibold bg-[#0E1726] text-[#FAF8F3] border border-[#C5A059]/70 hover:bg-[#1A273D] hover:border-[#C5A059] transition-colors whitespace-nowrap shrink-0 ${className}`}
    >
      <WhatsAppGlyph className="w-4 h-4 text-[#C5A059] shrink-0" />
      <span>{label}</span>
    </a>
  );
};
