import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' }
];

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex items-center gap-2 text-white/80">
      <Globe className="w-4 h-4" />
      <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
        <SelectTrigger 
          className="w-40 bg-white/10 border-white/20 text-white/90 focus:border-[#ffd700] data-testid-language-selector"
          data-testid="select-language"
        >
          <SelectValue>
            {languages.find(l => l.code === language)?.flag} {languages.find(l => l.code === language)?.name}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-purple-900 border-purple-700">
          {languages.map((lang) => (
            <SelectItem 
              key={lang.code} 
              value={lang.code}
              className="text-white hover:bg-purple-800 focus:bg-purple-800"
              data-testid={`option-${lang.code}`}
            >
              <span className="flex items-center gap-2">
                {lang.flag} {lang.name}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}