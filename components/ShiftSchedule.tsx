
import React, { useState } from 'react';

interface DayShift {
  type: 'เช้า' | 'บ่าย' | 'ดึก';
  count: number;
  total: number;
  status: 'normal' | 'urgent';
}

const ShiftSchedule: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState('ตุลาคม 2566');
  
  // Mock data for specific days
  const getShiftsForDay = (day: number): DayShift[] => {
    if (day === 24) return [
      { type: 'เช้า', count: 15, total: 15, status: 'normal' },
      { type: 'บ่าย', count: 12, total: 12, status: 'normal' },
      { type: 'ดึก', count: 9, total: 10, status: 'urgent' },
    ];
    if (day % 3 === 0) return [
      { type: 'เช้า', count: 14, total: 15, status: 'normal' },
      { type: 'บ่าย', count: 10, total: 12, status: 'urgent' },
    ];
    if (day % 5 === 0) return [
      { type: 'เช้า', count: 15, total: 15, status: 'normal' },
      { type: 'ดึก', count: 10, total: 10, status: 'normal' },
    ];
    return [{ type: 'เช้า', count: 15, total: 15, status: 'normal' }];
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  const startDayOffset = 0; // Starts on Sunday for this mock

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-black text-text-main">ตารางเวรรายเดือน</h1>
          <p className="text-text-secondary text-sm">จัดการและตรวจสอบการขึ้นเวรของบุคลากรทั้งหมด</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <span className="px-4 font-bold text-sm min-w-[120px] text-center">{currentMonth}</span>
            <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg transition-all">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
            <span className="material-symbols-outlined text-[20px]">file_download</span>
            <span>ส่งออก PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Calendar Header */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
          {['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'].map(day => (
            <div key={day} className="py-4 text-center text-[11px] font-black text-text-secondary uppercase tracking-widest">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 auto-rows-[140px]">
          {daysInMonth.map((day) => {
            const shifts = getShiftsForDay(day);
            const isToday = day === 24;

            return (
              <div 
                key={day} 
                className={`border-r border-b border-gray-50 p-3 transition-colors hover:bg-blue-50/30 group cursor-pointer relative
                  ${isToday ? 'bg-blue-50/50' : ''}
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full transition-all
                    ${isToday ? 'bg-primary text-white shadow-md' : 'text-text-main group-hover:text-primary'}
                  `}>
                    {day}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  {shifts.map((s, idx) => (
                    <div 
                      key={idx} 
                      className={`text-[10px] px-2 py-1 rounded-lg flex items-center justify-between font-bold
                        ${s.type === 'เช้า' ? 'bg-emerald-50 text-emerald-700' : 
                          s.type === 'บ่าย' ? 'bg-blue-50 text-blue-700' : 
                          'bg-purple-50 text-purple-700'}
                        ${s.status === 'urgent' ? 'ring-1 ring-red-400' : ''}
                      `}
                    >
                      <span>{s.type}</span>
                      <span>{s.count}/{s.total}</span>
                    </div>
                  ))}
                </div>

                {shifts.some(s => s.status === 'urgent') && (
                  <div className="absolute bottom-2 right-2">
                    <span className="flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
          {/* Fill remaining cells */}
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={`empty-${i}`} className="border-r border-b border-gray-50 bg-gray-50/20"></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
            <span className="material-symbols-outlined">wb_sunny</span>
          </div>
          <div>
            <p className="text-xs text-text-secondary font-bold uppercase tracking-wider">เวรเช้าเฉลี่ย</p>
            <h4 className="text-xl font-black text-text-main">14.8 คน</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
            <span className="material-symbols-outlined">dark_mode</span>
          </div>
          <div>
            <p className="text-xs text-text-secondary font-bold uppercase tracking-wider">เวรบ่ายเฉลี่ย</p>
            <h4 className="text-xl font-black text-text-main">11.2 คน</h4>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
            <span className="material-symbols-outlined">bedtime</span>
          </div>
          <div>
            <p className="text-xs text-text-secondary font-bold uppercase tracking-wider">เวรดึกเฉลี่ย</p>
            <h4 className="text-xl font-black text-text-main">8.5 คน</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftSchedule;
