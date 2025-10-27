import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  value: number;
  label: string;
  showPercentage?: boolean;
}

export default function ProgressBar({ value, label, showPercentage = true }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-3">
        <span className="text-lg font-medium text-foreground">{label}</span>
        {showPercentage && (
          <span className="text-2xl font-bold text-primary">{value}%</span>
        )}
      </div>
      <Progress value={value} className="h-4" />
    </div>
  );
}
