
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-8">
      <h2 className="text-gray-200 text-2xl font-display font-bold leading-tight tracking-tight px-4 pb-4">주요 작업 분야</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {SERVICES.map((service) => (
          <div key={service.id} className="flex flex-col gap-4 pb-3 group cursor-pointer">
            <div 
              className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg overflow-hidden border border-gray-800 group-hover:shadow-dreamy group-hover:border-accent/40 transition-all duration-500 scale-100 group-hover:scale-[1.02]"
              style={{ backgroundImage: `url("${service.imageUrl}")` }}
            >
              <div className="w-full h-full bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500"></div>
            </div>
            <div>
              <p className="text-white text-lg font-bold font-display leading-normal group-hover:text-accent transition-colors">{service.title}</p>
              <p className="text-gray-400 text-sm font-normal leading-normal">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
