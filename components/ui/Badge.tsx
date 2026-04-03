interface BadgeProps {
  label: string;
  color?: 'coral' | 'mandarine' | 'soleil' | 'yoou-rose' | 'nuit';
  icon?: React.ReactNode;
}

const colorClasses: Record<string, string> = {
  'coral': 'bg-coral/10 text-coral',
  'mandarine': 'bg-mandarine/10 text-mandarine',
  'soleil': 'bg-soleil/10 text-nuit',
  'yoou-rose': 'bg-yoou-rose/10 text-yoou-rose',
  'nuit': 'bg-nuit/10 text-nuit',
};

export default function Badge({ label, color = 'coral', icon }: BadgeProps) {
  const classes = colorClasses[color] || colorClasses['coral'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${classes}`}>
      {icon && <span className="flex items-center">{icon}</span>}
      {label}
    </span>
  );
}
