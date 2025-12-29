
import React from 'react';
import { FEATURED_PROJECT } from '../constants';

const RecentProject: React.FC = () => {
  return (
    <section className="py-12">
      <h2 className="text-gray-200 text-2xl font-display font-bold leading-tight tracking-tight px-4 pb-4 pt-5">최근 프로젝트</h2>
      <div className="px-4">
        <div className="bg-surface-dark rounded-lg overflow-hidden flex flex-col md:flex-row items-center gap-8 p-6 border border-gray-800 shadow-dreamy hover:border-accent/20 transition-all duration-300 group">
          <div className="w-full md:w-1/3 overflow-hidden rounded-md">
            <img 
              className="w-full h-48 md:h-64 object-cover transform group-hover:scale-110 transition-transform duration-700" 
              src={FEATURED_PROJECT.imageUrl} 
              alt={FEATURED_PROJECT.title}
            />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-display font-bold text-white mb-4 group-hover:text-accent transition-colors">{FEATURED_PROJECT.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">{FEATURED_PROJECT.description}</p>
            <button className="mt-6 text-accent text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
              자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentProject;
