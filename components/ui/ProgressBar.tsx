interface ProgressBarProps {
  value: number;
  color?: string;
  label?: string;
  showPercent?: boolean;
}

const colorMap: Record<string, string> = {
  'coral': 'bg-coral',
  'mandarine': 'bg-mandarine',
  'soleil': 'bg-soleil',
  'yoou-rose': 'bg-yoou-rose',
  'nuit': 'bg-nuit',
};

export default function ProgressBar({ value, color = 'coral', label, showPercent = false }: ProgressBarProps) {
  const barColor = colorMap[color] || 'bg-coral';
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-sm font-semibold text-nuit/70">{label}</span>}
          {showPercent && <span className="text-sm font-bold text-nuit/50">{clamped}%</span>}
        </div>
      )}
      <div className="h-2 bg-nuit/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-500`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
