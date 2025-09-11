import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface MysticalSelectProps {
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  className?: string;
  'data-testid'?: string;
}

export default function MysticalSelect({ 
  placeholder, 
  value, 
  onChange, 
  options,
  className,
  'data-testid': testId,
  ...props 
}: MysticalSelectProps) {
  return (
    <Select value={value} onValueChange={onChange} {...props}>
      <SelectTrigger 
        className={cn(
          'mystical-input',
          'rounded-2xl py-4 px-6 text-lg text-center font-serif min-w-[100px]',
          'bg-white/10 border-2 border-[#6d4c41] text-[#ffd700]',
          'focus:border-[#ffd700] focus:ring-0',
          'data-[placeholder]:text-white/60',
          className
        )}
        data-testid={testId}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="bg-[#2d1b69] border-[#6d4c41] text-[#ffd700]">
        {options.map((option) => (
          <SelectItem 
            key={option.value} 
            value={option.value}
            className="focus:bg-[#4a2c85] focus:text-[#ffd700] cursor-pointer"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}