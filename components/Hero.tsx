
import React from 'react';
import { HERO_IMAGE } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="@container mb-12">
      <div className="@[480px]:p-4">
        <div 
          className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 rounded-xl items-center justify-center p-8 text-center border border-gray-800 shadow-dreamy relative overflow-hidden"
          style={{ 
            backgroundImage: `linear-gradient(rgba(13, 17, 23, 0.5) 0%, rgba(13, 17, 23, 0.8) 100%), url("${HERO_IMAGE}")` 
          }}
        >
          <div className="absolute inset-0 bg-blue-400/5 mix-blend-overlay pointer-events-none"></div>
          <h1 className="text-white text-4xl font-display font-bold leading-tight tracking-tight @[480px]:text-5xl max-w-2xl drop-shadow-lg animate-fade-in">
            움직임에 생명을 불어넣는 예술, <br/>애니메이션의 세계로 당신을 초대합니다.
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
