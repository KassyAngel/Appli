import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface MysticalInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  maxLength?: number;
  type?: 'text' | 'email' | 'password';
  'data-testid'?: string;
}

export default function MysticalInput({ 
  placeholder, 
  value, 
  onChange, 
  className,
  maxLength,
  type = 'text',
  'data-testid': testId,
  ...props 
}: MysticalInputProps) {
  return (
    <Input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      maxLength={maxLength}
      className={cn(
        'mystical-input',
        'rounded-full py-4 px-6 text-lg text-center font-serif',
        'bg-white/10 border-2 border-[#6d4c41] text-white placeholder:text-white/60',
        'focus:border-[#ffd700] focus:ring-0 focus:outline-none',
        'max-w-md mx-auto',
        className
      )}
      data-testid={testId}
      {...props}
    />
  );
}