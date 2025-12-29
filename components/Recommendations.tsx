
import React from 'react';
import { RECOMMENDATIONS } from '../constants';

const Recommendations: React.FC = () => {
  return (
    <section className="py-12">
      <h2 className="text-gray-200 text-2xl font-display font-bold leading-tight tracking-tight px-4 pb-4">이런 분들께 추천합니다</h2>
      <div className="px-4 space-y-2">
        {RECOMMENDATIONS.map((rec, index) => (
          <div 
            key={rec.id} 
            className={`flex items-center gap-x-3 py-4 ${index !== RECOMMENDATIONS.length - 1 ? 'border-b border-gray-800' : ''} hover:bg-white/5 transition-colors px-2 rounded-md`}
          >
            <span className="material-symbols-outlined text-accent animate-pulse">auto_awesome</span>
            <p className="text-gray-300 text-base font-normal leading-normal">{rec.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
