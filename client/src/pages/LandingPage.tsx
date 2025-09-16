import StarsBackground from '@/components/StarsBackground';
import MysticalButton from '@/components/MysticalButton';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="landing-page min-h-screen flex flex-col justify-center items-center text-center p-5 relative">
      <StarsBackground />
      
      <div className="relative z-10">
        <h1 className="mystical-title text-6xl md:text-8xl font-bold font-serif mb-8 text-[#ffd700] drop-shadow-2xl">
          CartoMystik
        </h1>
        
        <p className="text-[#b19cd9] text-xl md:text-2xl mb-16 leading-relaxed max-w-2xl mx-auto font-serif">
          Découvrez les mystères de votre destinée à travers les cartes, les astres et la sagesse ancienne
        </p>
        
        <MysticalButton 
          onClick={onEnter}
          className="text-xl py-6 px-12"
          data-testid="button-enter"
        >
          ENTRER
        </MysticalButton>
      </div>
    </div>
  );
}