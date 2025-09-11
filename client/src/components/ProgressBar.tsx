interface ProgressBarProps {
  progress: number; // 0-100
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full h-1.5 bg-white/20 rounded-full mb-12 overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-[#ffd700] to-[#ff6b9d] rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}