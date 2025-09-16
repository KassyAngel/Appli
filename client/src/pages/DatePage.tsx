import { useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import MysticalSelect from '@/components/MysticalSelect';
import MysticalButton from '@/components/MysticalButton';
import { getZodiacSign } from '@/data/oracleData';
import { useLanguage } from '@/contexts/LanguageContext';

interface DatePageProps {
  onNext: (birthDate: string, zodiacSign?: any) => void;
  onBack: () => void;
}

export default function DatePage({ onNext, onBack }: DatePageProps) {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const { t } = useLanguage();

  // Generate options
  const dayOptions = Array.from({ length: 31 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString().padStart(2, '0')
  }));

  const monthOptions = [
    { value: '1', label: t('date.months.1') },
    { value: '2', label: t('date.months.2') },
    { value: '3', label: t('date.months.3') },
    { value: '4', label: t('date.months.4') },
    { value: '5', label: t('date.months.5') },
    { value: '6', label: t('date.months.6') },
    { value: '7', label: t('date.months.7') },
    { value: '8', label: t('date.months.8') },
    { value: '9', label: t('date.months.9') },
    { value: '10', label: t('date.months.10') },
    { value: '11', label: t('date.months.11') },
    { value: '12', label: t('date.months.12') }
  ];

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 100 }, (_, i) => ({
    value: (currentYear - i).toString(),
    label: (currentYear - i).toString()
  }));

  const zodiacSign = day && month ? getZodiacSign(parseInt(month), parseInt(day)) : undefined;

  const handleNext = () => {
    if (day && month && year) {
      const birthDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
      console.log('Birth date submitted:', birthDate, 'Zodiac:', zodiacSign);
      onNext(birthDate, zodiacSign);
    }
  };

  const isComplete = day && month && year;

  return (
    <div className="intro-page active flex flex-col justify-center items-center min-h-[80vh] text-center max-w-2xl w-full mx-auto">
      <ProgressBar progress={66} />
      
      <h1 className="mystical-title text-4xl md:text-5xl font-bold font-serif mb-8">
        {t('date.title')}
      </h1>
      
      {zodiacSign && (
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#ffd700] flex items-center justify-center text-5xl mb-6 shadow-lg shadow-[#ffd700]/30">
          {zodiacSign.symbol}
        </div>
      )}
      
      <p className="text-[#b19cd9] text-xl mb-12 leading-relaxed">
        {t('date.subtitle')}
      </p>
      
      <div className="flex justify-center gap-4 flex-wrap mb-10">
        <MysticalSelect
          placeholder={t('date.day')}
          value={day}
          onChange={setDay}
          options={dayOptions}
          data-testid="select-day"
        />
        <MysticalSelect
          placeholder={t('date.month')}
          value={month}
          onChange={setMonth}
          options={monthOptions}
          data-testid="select-month"
        />
        <MysticalSelect
          placeholder={t('date.year')}
          value={year}
          onChange={setYear}
          options={yearOptions}
          data-testid="select-year"
        />
      </div>
      
      <div className="flex gap-5 flex-wrap justify-center">
        <MysticalButton variant="secondary" onClick={onBack}>
          ← {t('common.back')}
        </MysticalButton>
        <MysticalButton onClick={handleNext} disabled={!isComplete}>
          {t('date.next')}
        </MysticalButton>
      </div>
    </div>
  );
}