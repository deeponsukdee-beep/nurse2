
import React from 'react';

interface StatsCardProps {
  icon: string;
  label: string;
  value: string;
  badge?: string;
  badgeColor?: string;
  iconBg: string;
  iconColor: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ icon, label, value, badge, badgeColor = 'emerald', iconBg, iconColor }) => {
  const badgeClasses = {
    emerald: 'text-emerald-600 bg-emerald-50',
    orange: 'text-orange-600 bg-orange-50',
    red: 'text-red-600 bg-red-50',
    purple: 'text-purple-600 bg-purple-50',
  }[badgeColor] || 'text-gray-600 bg-gray-50';

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-primary/30 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className={`${iconBg} ${iconColor} p-3 rounded-xl transition-transform group-hover:scale-110`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        {badge && (
          <span className={`${badgeClasses} px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide`}>
            {badge}
          </span>
        )}
      </div>
      <p className="text-text-secondary text-sm font-medium mb-1">{label}</p>
      <h3 className="text-2xl font-extrabold text-text-main">{value}</h3>
    </div>
  );
};

export default StatsCard;
