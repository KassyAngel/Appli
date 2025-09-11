import { useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import GenderSelector from '@/components/GenderSelector';
import MysticalButton from '@/components/MysticalButton';

interface GenderPageProps {
  onNext: (gender: string) => void;
  onBack: () => void;
}

export default function GenderPage({ onNext, onBack }: GenderPageProps) {
  const [selectedGender, setSelectedGender] = useState('');

  const genderOptions = [
    { value: 'homme', label: 'Homme', icon: '♂' },
    { value: 'femme', label: 'Féminin', icon: '♀' },
    { value: 'autre', label: 'Autre', icon: '⚥' }
  ];

  const handleNext = () => {
    if (selectedGender) {
      console.log('Gender submitted:', selectedGender);
      onNext(selectedGender);
    }
  };

  return (
    <div className="intro-page active flex flex-col justify-center items-center min-h-[80vh] text-center max-w-2xl w-full mx-auto">
      <ProgressBar progress={100} />
      
      <h1 className="mystical-title text-4xl md:text-5xl font-bold font-serif mb-8">
        Sexe
      </h1>
      
      <p className="text-[#b19cd9] text-xl mb-12 leading-relaxed">
        Entrez votre sexe pour fournir un contexte à l'IA
      </p>
      
      <div className="mb-10">
        <GenderSelector
          value={selectedGender}
          onChange={setSelectedGender}
          options={genderOptions}
        />
      </div>
      
      <div className="flex gap-5 flex-wrap justify-center">
        <MysticalButton variant="secondary" onClick={onBack}>
          ← RETOUR
        </MysticalButton>
        <MysticalButton onClick={handleNext} disabled={!selectedGender}>
          COMMENCER
        </MysticalButton>
      </div>
    </div>
  );
}