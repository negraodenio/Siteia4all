
import React from 'react';

const WhatsAppButton: React.FC = () => {
  const whatsappUrl = "https://wa.me/351921389999?text=Olá!%20Vim%20pelo%20site%20ia4all.eu%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20soluções%20de%20IA.";

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-accent-neon hover:bg-accent-neon/80 text-background-dark-deep rounded-full flex items-center justify-center shadow-lg shadow-accent-neon/30 transition-all hover:scale-110 active:scale-90 group relative"
        aria-label="Contact us on WhatsApp"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-accent-neon blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
        
        <span className="material-symbols-outlined text-4xl relative z-10 font-bold">
          chat
        </span>
        
        {/* Tooltip */}
        <div className="absolute right-20 bg-background-dark-deep border border-accent-neon/30 text-accent-neon text-xs font-bold py-2 px-4 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none tech-noir-block shadow-xl">
          TALK TO US
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;
