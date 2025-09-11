import { cn } from '@/lib/utils';

interface OracleCardProps {
  title: string;
  description: string;
  icon: string;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function OracleCard({ 
  title, 
  description, 
  icon, 
  isSelected, 
  onClick, 
  className 
}: OracleCardProps) {
  return (
    <div
      className={cn(
        'mystical-card rounded-2xl p-6 text-center cursor-pointer min-w-[200px]',
        'transition-all duration-300 hover:-translate-y-2',
        isSelected && 'selected border-[#ffd700] bg-gradient-to-br from-[#4a2c85] to-[#6d4c41]',
        className
      )}
      onClick={() => {
        console.log(`Oracle ${title} selected`);
        onClick?.();
      }}
      data-testid={`oracle-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <h3 className="text-[#ffd700] text-xl font-bold mb-3 font-serif">
        {icon} {title}
      </h3>
      <p className="text-[#c9a9dd] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}