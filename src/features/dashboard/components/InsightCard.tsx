import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface InsightCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'flat';
  trendLabel?: string;
  icon: LucideIcon;
  progress?: number; // 0 to 100
  color?: 'green' | 'red' | 'blue' | 'gray';
}

export function InsightCard({
  title,
  value,
  subtitle,
  trend,
  trendLabel,
  icon: Icon,
  progress,
  color = 'blue',
}: InsightCardProps) {
  const colorMap = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    red: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    gray: 'bg-gray-500/10 text-gray-600 dark:text-gray-400',
  };

  return (
    <div className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:shadow-sm transition-all group">
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2 rounded-lg ${colorMap[color]}`}>
          <Icon size={18} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
            trend === 'up' ? 'bg-rose-500/10 text-rose-600' : 
            trend === 'down' ? 'bg-emerald-500/10 text-emerald-600' :
            'bg-gray-500/10 text-gray-600'
          }`}>
            {trend === 'up' ? <TrendingUp size={10} /> : trend === 'down' ? <TrendingDown size={10} /> : <Minus size={10} />}
            {trendLabel}
          </div>
        )}
      </div>

      <div>
        <p className="text-[12px] font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors">
          {title}
        </p>
        <h4 className="text-lg font-bold text-[var(--color-text-primary)] mt-0.5">
          {value}
        </h4>
        {subtitle && (
          <p className="text-[11px] text-[var(--color-text-muted)] mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {progress !== undefined && (
        <div className="mt-4">
          <div className="h-1.5 w-full bg-[var(--color-surface-secondary)] rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                color === 'green' ? 'bg-emerald-500' : 
                color === 'red' ? 'bg-rose-500' : 
                'bg-blue-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
