import { cn } from '@/lib/utils';

interface SummaryCardProps {
  title: string;
  content: string;
  isVisible?: boolean;
  className?: string;
}

export default function SummaryCard({ 
  title, 
  content, 
  isVisible = false, 
  className 
}: SummaryCardProps) {
  if (!isVisible) return null;

  return (
    <div className={cn(
      'shimmer bg-gradient-to-br from-[#1a0033] to-[#2d1b69] border-4 border-[#ffd700] rounded-3xl p-10 relative overflow-hidden max-w-4xl mx-auto',
      'shadow-[0_12px_35px_rgba(255,215,0,0.2)]',
      className
    )}>
      <h3 className="text-[#ffd700] text-2xl font-bold text-center mb-6 font-serif relative z-10 text-shadow-glow">
        {title}
      </h3>
      <div className="text-[#e6d7ff] leading-8 text-left text-lg relative z-10 whitespace-pre-line font-serif">
        {content}
      </div>
    </div>
  );
}