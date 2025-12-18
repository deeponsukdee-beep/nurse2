
import React from 'react';
import { Shift } from '../types';

interface ShiftCardProps {
  shift: Shift;
}

const ShiftCard: React.FC<ShiftCardProps> = ({ shift }) => {
  const isUrgent = shift.status === 'urgent';
  const progress = (shift.count / shift.total) * 100;
  
  const accentColors: Record<string, string> = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    red: 'bg-red-500',
  };

  const badgeLabels = {
    normal: 'ปกติ',
    starting: 'กำลังเริ่ม',
    urgent: 'ต้องการคนด่วน',
  };

  const badgeStyles = {
    normal: 'bg-emerald-50 text-emerald-700',
    starting: 'bg-blue-50 text-blue-700',
    urgent: 'bg-red-50 text-red-700',
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
      <div className={`absolute top-0 left-0 w-1.5 h-full ${accentColors[shift.color]}`}></div>
      
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-base font-bold text-text-main">{shift.name}</h4>
            <p className="text-xs text-text-secondary font-medium">{shift.timeRange}</p>
          </div>
          <span className={`${badgeStyles[shift.status]} text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest`}>
            {badgeLabels[shift.status]}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-3xl font-black text-text-main tracking-tight">
            {shift.count}
            <span className="text-lg text-gray-300 font-bold ml-0.5">/{shift.total}</span>
          </span>
          <span className={`text-sm font-semibold ${isUrgent ? 'text-red-600' : 'text-emerald-600'}`}>
            {isUrgent ? `ขาด ${shift.total - shift.count} คน` : 'ครบจำนวน'}
          </span>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2.5 mt-1 overflow-hidden">
          <div 
            className={`${accentColors[shift.color]} h-full rounded-full transition-all duration-1000`} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-gray-50 pt-4">
        <div className="flex -space-x-2">
          {shift.staffAvatars.map((url, i) => (
            <img 
              key={i}
              src={url} 
              alt="Staff" 
              className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover" 
            />
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500">
            +{shift.total - shift.staffAvatars.length}
          </div>
        </div>
        
        {isUrgent ? (
          <button className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-xl text-xs font-bold transition-all transform hover:scale-105">
            จัดคนเพิ่ม
          </button>
        ) : (
          <button className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
            ดูรายชื่อ
          </button>
        )}
      </div>
    </div>
  );
};

export default ShiftCard;
