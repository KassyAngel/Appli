import { useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import MysticalInput from '@/components/MysticalInput';
import MysticalButton from '@/components/MysticalButton';
import { useLanguage } from '@/contexts/LanguageContext';

interface NamePageProps {
  onNext: (name: string) => void;
}

export default function NamePage({ onNext }: NamePageProps) {
  const [name, setName] = useState('');
  const { t } = useLanguage();

  const handleNext = () => {
    if (name.trim()) {
      console.log('Name submitted:', name);
      onNext(name.trim());
    }
  };

  return (
    <div className="intro-page active flex flex-col justify-center items-center min-h-[80vh] text-center max-w-2xl w-full mx-auto">
      <ProgressBar progress={33} />
      
      <h1 className="mystical-title text-4xl md:text-5xl font-bold font-serif mb-8">
        {t('name.title')}
      </h1>
      
      <p className="text-[#b19cd9] text-xl mb-12 leading-relaxed">
        {t('name.subtitle')}
      </p>
      
      <div className="w-full mb-8">
        <MysticalInput
          placeholder={t('name.placeholder')}
          value={name}
          onChange={setName}
          maxLength={30}
          data-testid="input-name"
          className="w-full"
        />
      </div>
      
      <MysticalButton
        onClick={handleNext}
        disabled={!name.trim()}
        data-testid="button-next"
      >
        {t('name.next')}
      </MysticalButton>
    </div>
  );
}