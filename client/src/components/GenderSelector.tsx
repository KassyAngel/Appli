import { cn } from '@/lib/utils';

interface GenderOption {
  value: string;
  label: string;
  icon: string;
}

interface GenderSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
  options: GenderOption[];
  className?: string;
}

export default function GenderSelector({ value, onChange, options, className }: GenderSelectorProps) {
  return (
    <div className={cn('flex justify-center gap-8 flex-wrap', className)}>
      {options.map((option) => (
        <div
          key={option.value}
          className={cn(
            'mystical-card rounded-3xl p-8 cursor-pointer min-w-[120px] text-center',
            'transition-all duration-300 hover:-translate-y-1',
            value === option.value && 'selected border-[#ffd700] bg-gradient-to-br from-[#4a2c85] to-[#6d4c41]'
          )}
          onClick={() => onChange?.(option.value)}
          data-testid={`gender-${option.value}`}
        >
          <div className="text-5xl mb-4">{option.icon}</div>
          <div className="text-lg font-bold text-[#ffd700]">{option.label}</div>
        </div>
      ))}
    </div>
  );
}