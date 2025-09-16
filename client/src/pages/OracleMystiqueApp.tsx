import { useState } from 'react';
import StarsBackground from '@/components/StarsBackground';
import LandingPage from './LandingPage';
import NamePage from './NamePage';
import DatePage from './DatePage';
import GenderPage from './GenderPage';
import OracleSelection from './OracleSelection';
import CardGame from './CardGame';
import RevelationPage from './RevelationPage';
import HoroscopePage from './HoroscopePage';
import { UserSession, ZodiacSign } from '@shared/schema';
import { oracleData } from '@/data/oracleData';

type AppStep = 'landing' | 'name' | 'date' | 'gender' | 'oracle' | 'game' | 'revelation' | 'horoscope';

export default function OracleMystiqueApp() {
  const [currentStep, setCurrentStep] = useState<AppStep>('landing');
  const [user, setUser] = useState<UserSession>({
    name: '',
    birthDate: '',
    gender: ''
  });
  const [selectedOracle, setSelectedOracle] = useState('');
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([]);

  const handleEnter = () => {
    setCurrentStep('name');
  };

  const handleNameSubmit = (name: string) => {
    setUser(prev => ({ ...prev, name }));
    setCurrentStep('date');
  };

  const handleDateSubmit = (birthDate: string, zodiacSign?: ZodiacSign) => {
    setUser(prev => ({ ...prev, birthDate, zodiacSign }));
    setCurrentStep('gender');
  };

  const handleGenderSubmit = (gender: string) => {
    setUser(prev => ({ ...prev, gender }));
    setCurrentStep('oracle');
  };

  const handleOracleSelect = (oracleType: string) => {
    setSelectedOracle(oracleType);
    // L'horoscope va directement à la page horoscope, les autres vont au jeu de cartes
    if (oracleType === 'horoscope') {
      setCurrentStep('horoscope');
    } else {
      setCurrentStep('game');
    }
  };

  const handleCardsSelected = (cardIndices: number[]) => {
    setSelectedCardIndices(cardIndices);
    setCurrentStep('revelation');
  };

  const handleBackToName = () => setCurrentStep('name');
  const handleBackToDate = () => setCurrentStep('date');
  const handleBackToGender = () => setCurrentStep('gender');
  const handleBackToOracle = () => setCurrentStep('oracle');
  const handleBackToHome = () => {
    setCurrentStep('landing');
    setUser({ name: '', birthDate: '', gender: '' });
    setSelectedOracle('');
    setSelectedCardIndices([]);
  };

  const oracle = selectedOracle ? oracleData[selectedOracle] : null;

  return (
    <div className="min-h-screen relative">
      <StarsBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto p-5 min-h-screen flex flex-col justify-center items-center">
        {currentStep === 'landing' && (
          <LandingPage onEnter={handleEnter} />
        )}
        
        {currentStep === 'name' && (
          <NamePage onNext={handleNameSubmit} />
        )}
        
        {currentStep === 'date' && (
          <DatePage onNext={handleDateSubmit} onBack={handleBackToName} />
        )}
        
        {currentStep === 'gender' && (
          <GenderPage onNext={handleGenderSubmit} onBack={handleBackToDate} />
        )}
        
        {currentStep === 'oracle' && (
          <OracleSelection 
            user={user}
            onOracleSelect={handleOracleSelect}
            onBack={handleBackToGender}
            onHome={handleBackToHome}
          />
        )}
        
        {currentStep === 'game' && oracle && (
          <CardGame
            user={user}
            oracle={oracle}
            oracleType={selectedOracle as any}
            onCardsSelected={handleCardsSelected}
            onBack={handleBackToOracle}
          />
        )}
        
        {currentStep === 'revelation' && oracle && (
          <RevelationPage
            user={user}
            oracle={oracle}
            oracleType={selectedOracle as any}
            selectedCardIndices={selectedCardIndices}
            onBack={handleBackToOracle}
            onHome={handleBackToHome}
          />
        )}
        
        {currentStep === 'horoscope' && (
          <HoroscopePage
            user={user}
            onBack={handleBackToOracle}
            onHome={handleBackToHome}
          />
        )}
      </div>
    </div>
  );
}