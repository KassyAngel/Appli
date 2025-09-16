import MysticalButton from '@/components/MysticalButton';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const { t } = useLanguage();

  return (
    <div className="landing-page min-h-screen flex flex-col justify-center items-center text-center p-5 relative">
      
      {/* Sélecteur de langue en haut à droite */}
      <div className="absolute top-5 right-5 z-20">
        <LanguageSelector />
      </div>
      
      <div className="relative z-10">
        <h1 className="mystical-title text-6xl md:text-8xl font-bold font-serif mb-8 text-[#ffd700] drop-shadow-2xl">
          {t('landing.title')}
        </h1>
        
        <p className="text-[#b19cd9] text-xl md:text-2xl mb-16 leading-relaxed max-w-2xl mx-auto font-serif">
          {t('landing.subtitle')}
        </p>
        
        <MysticalButton 
          onClick={onEnter}
          className="text-xl py-6 px-12"
          data-testid="button-enter"
        >
          {t('landing.enter')}
        </MysticalButton>
      </div>
    </div>
  );
}