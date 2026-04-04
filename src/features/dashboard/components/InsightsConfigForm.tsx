import { Settings2, X, Check } from 'lucide-react';
import { useAppStore } from '@/src/store';
import type { InsightsConfig } from '@/src/lib/types';

interface InsightsConfigFormProps {
  onClose: () => void;
}

export function InsightsConfigForm({ onClose }: InsightsConfigFormProps) {
  const { insightsConfig, setInsightsConfig } = useAppStore();

  const handleChange = (key: keyof InsightsConfig, value: any) => {
    setInsightsConfig({ [key]: value });
  };

  return (
    <div className="absolute right-0 top-12 z-50 w-64 p-4 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl shadow-[var(--shadow-elevated)] animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-[12px] font-bold text-[var(--color-text-primary)] uppercase tracking-wider">
          Configure Insights
        </h5>
        <button onClick={onClose} className="p-1 rounded-md hover:bg-[var(--color-surface-secondary)] text-[var(--color-text-muted)] cursor-pointer">
          <X size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {/* Toggle Sections */}
        <div className="space-y-2">
          {[
            { key: 'showMonthlyComparison', label: 'Monthly growth comparison' },
            { key: 'showSavingsRate', label: 'Latest savings rate' },
            { key: 'showTopCategory', label: 'Top spending category' },
            { key: 'showLargestExpense', label: 'Single largest expense' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleChange(item.key as keyof InsightsConfig, !insightsConfig[item.key as keyof InsightsConfig])}
              className="flex items-center justify-between w-full px-2 py-1.5 rounded-md hover:bg-[var(--color-surface-secondary)] group transition-colors text-left"
            >
              <span className="text-[12px] font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]">
                {item.label}
              </span>
              {insightsConfig[item.key as keyof InsightsConfig] ? (
                <div className="p-0.5 rounded bg-emerald-500/10 text-emerald-600">
                  <Check size={12} strokeWidth={3} />
                </div>
              ) : (
                <div className="w-3.5 h-3.5 border border-[var(--color-border)] rounded" />
              )}
            </button>
          ))}
        </div>

        <div className="pt-2 border-t border-[var(--color-border)]">
          <p className="text-[10px] font-semibold text-[var(--color-text-muted)] uppercase tracking-widest mb-2">
            Comparison Period
          </p>
          <select 
            className="w-full text-[12px] font-medium bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md px-2 py-1.5 outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-[#16a34a]/10"
            value={insightsConfig.comparisonMode}
            onChange={(e) => handleChange('comparisonMode', e.target.value)}
          >
            <option value="month_over_month">Month over Month</option>
            <option value="yoy_stub">Year over Year (Stub)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
