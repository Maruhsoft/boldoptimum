import React from 'react';

const imagesCol1 = [
  "https://picsum.photos/seed/code/600/800",
  "https://picsum.photos/seed/server/600/800",
  "https://picsum.photos/seed/database/600/800",
  "https://picsum.photos/seed/devops/600/800",
];

const imagesCol2 = [
  "https://picsum.photos/seed/network/600/800",
  "https://picsum.photos/seed/binary/600/800",
  "https://picsum.photos/seed/cloud/600/800",
  "https://picsum.photos/seed/security/600/800",
];

const imagesCol3 = [
  "https://picsum.photos/seed/circuit/600/800",
  "https://picsum.photos/seed/matrix/600/800",
  "https://picsum.photos/seed/api/600/800",
  "https://picsum.photos/seed/system/600/800",
];

const imagesCol4 = [
    "https://picsum.photos/seed/tech13/600/800",
    "https://picsum.photos/seed/frontend/600/800",
    "https://picsum.photos/seed/backend/600/800",
    "https://picsum.photos/seed/mobile-dev/600/800",
];

interface ImageColumnProps {
  images: string[];
  duration?: string;
  reverse?: boolean;
}

const ImageColumn: React.FC<ImageColumnProps> = ({ images, duration = '40s', reverse = false }) => {
  const animationName = `scroll-${Math.random().toString(36).substring(7)}`;

  return (
    <div className="flex flex-col gap-4 w-1/4 px-2">
      <style>{`
        @keyframes ${animationName} {
          from { transform: translateY(${reverse ? '-100%' : '0'}); }
          to { transform: translateY(${reverse ? '0' : '-100%'}); }
        }
        .${animationName}-animate {
          animation: ${animationName} ${duration} linear infinite;
        }
      `}</style>
      <div className={`${animationName}-animate`}>
        {[...images, ...images].map((src, index) => (
          <img key={index} src={src} alt="" className="w-full h-auto object-cover rounded-lg shadow-lg mb-4" />
        ))}
      </div>
    </div>
  );
};


const HeroImageScroll: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 flex flex-nowrap overflow-hidden opacity-30">
            <ImageColumn images={imagesCol1} duration="30s" />
            <ImageColumn images={imagesCol2} duration="45s" reverse />
            <ImageColumn images={imagesCol3} duration="35s" />
            <ImageColumn images={imagesCol4} duration="50s" reverse />
        </div>
    )
}

export default HeroImageScroll;