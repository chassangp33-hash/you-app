import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PilierCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  progress?: number;
}

export default function PilierCard({ title, description, icon, href, color, progress }: PilierCardProps) {
  const bgMap: Record<string, string> = {
    'yoou-rose': 'bg-yoou-rose/10',
    'mandarine': 'bg-mandarine/10',
    'coral': 'bg-coral/10',
    'soleil': 'bg-soleil/10',
    'nuit': 'bg-nuit/10',
  };
  const textMap: Record<string, string> = {
    'yoou-rose': 'text-yoou-rose',
    'mandarine': 'text-mandarine',
    'coral': 'text-coral',
    'soleil': 'text-soleil',
    'nuit': 'text-nuit',
  };
  const barMap: Record<string, string> = {
    'yoou-rose': 'bg-yoou-rose',
    'mandarine': 'bg-mandarine',
    'coral': 'bg-coral',
    'soleil': 'bg-soleil',
    'nuit': 'bg-nuit',
  };

  const iconBg = bgMap[color] || 'bg-coral/10';
  const iconText = textMap[color] || 'text-coral';
  const barColor = barMap[color] || 'bg-coral';

  return (
    <Link href={href} className="block group">
      <div className="rounded-2xl shadow-sm bg-white p-5 flex flex-col gap-3 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-start justify-between">
          <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center ${iconText} shrink-0`}>
            {icon}
          </div>
          <ChevronRight size={18} strokeWidth={1.5} className="text-nuit/30 group-hover:text-nuit/60 transition-colors mt-1" />
        </div>
        <div>
          <h3 className="font-bold text-nuit text-base">{title}</h3>
          <p className="text-sm text-nuit/60 mt-0.5">{description}</p>
        </div>
        {typeof progress === 'number' && (
          <div className="mt-1">
            <div className="h-1.5 bg-nuit/10 rounded-full overflow-hidden">
              <div
                className={`h-full ${barColor} rounded-full transition-all duration-500`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-nuit/40 mt-1 inline-block">{progress}% complété</span>
          </div>
        )}
      </div>
    </Link>
  );
}
