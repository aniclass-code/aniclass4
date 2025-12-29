
import React, { useState } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Recommendations from './components/Recommendations';
import RecentProject from './components/RecentProject';
import AIChatModal from './components/AIChatModal';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-dark">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full max-w-4xl flex-1 px-4 sm:px-6 lg:px-8">
            
            <Hero />
            
            <Services />
            
            <Recommendations />
            
            <RecentProject />

            {/* CTA Section */}
            <div className="py-12 px-4 mt-8">
              <div className="flex flex-wrap gap-4 items-center justify-center">
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-transparent border border-accent text-accent text-base font-bold hover:bg-accent/10 transition-all active:scale-95"
                >
                  <span className="truncate">상담 문의하기</span>
                </button>
                <button 
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-accent text-background-dark text-base font-bold hover:bg-white transition-all active:scale-95 shadow-lg shadow-accent/20"
                >
                  <span className="truncate">강의 문의하기</span>
                </button>
                <button 
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-gray-800 text-gray-300 text-base font-bold hover:bg-gray-700 transition-all active:scale-95"
                >
                  <span className="truncate">작품 의뢰하기</span>
                </button>
              </div>
            </div>
            
            {/* Footer */}
            <footer className="py-10 border-t border-gray-800 text-center text-gray-500 text-sm">
              <p>&copy; 2024 Dreamy Animation Studio. All rights reserved.</p>
              <p className="mt-2 font-display italic">Capturing light, movement, and dreams.</p>
            </footer>
          </div>
        </div>
      </div>

      {/* AI Chat Modal */}
      <AIChatModal 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
};

export default App;
