
import React from 'react';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, benefits, isFeatured }) => {
  return (
    <div className={`group bg-background-dark-deep p-8 rounded-lg border border-accent-neon/20 hover:border-accent-neon transition-all hover:shadow-xl hover:shadow-accent-neon/10 flex flex-col h-full tech-noir-block relative overflow-hidden`}>
      {isFeatured && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-neon/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500 opacity-20"></div>
      )}
      
      <div className="w-14 h-14 bg-accent-neon/10 rounded-md flex items-center justify-center text-accent-neon mb-6 border border-accent-neon/20 group-hover:bg-accent-neon group-hover:text-background-dark-deep transition-colors shadow-sm shadow-accent-neon/5 relative z-10">
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      
      <h3 className="text-xl font-bold mb-3 text-text-light group-hover:tech-noir-glow-text relative z-10 transition-all">
        {title}
      </h3>
      
      <p className="text-text-subtle leading-relaxed mb-6 flex-grow relative z-10">
        {description}
      </p>
      
      <ul className="space-y-2 mb-6 relative z-10">
        {benefits.map((benefit, idx) => (
          <li key={idx} className="flex items-center gap-2 text-sm text-text-subtle">
            <span className="material-symbols-outlined text-accent-neon text-lg tech-noir-glow-text">check_circle</span>
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServiceCard;
