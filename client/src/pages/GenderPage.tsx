import { useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import GenderSelector from '@/components/GenderSelector';
import MysticalButton from '@/components/MysticalButton';
import { useLanguage } from '@/contexts/LanguageContext';

interface GenderPageProps {
  onNext: (gender: string) => void;
  onBack: () => void;
}

export default function GenderPage({ onNext, onBack }: GenderPageProps) {
  const [selectedGender, setSelectedGender] = useState('');
  const { t } = useLanguage();

  const genderOptions = [
    { value: 'homme', label: t('gender.male'), icon: '♂' },
    { value: 'femme', label: t('gender.female'), icon: '♀' },
    { value: 'autre', label: t('gender.other'), icon: '⚥' }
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
        {t('gender.title')}
      </h1>
      
      <p className="text-[#b19cd9] text-xl mb-12 leading-relaxed">
        {t('gender.subtitle')}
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
          ← {t('gender.back')}
        </MysticalButton>
        <MysticalButton onClick={handleNext} disabled={!selectedGender}>
          {t('gender.next')}
        </MysticalButton>
      </div>
    </div>
  );
}