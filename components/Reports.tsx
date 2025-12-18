
import React, { useState } from 'react';
import { MonthlySchedule, GeneratedShift } from '../types';

interface ReportsProps {
  savedSchedules: MonthlySchedule[];
}

const Reports: React.FC<ReportsProps> = ({ savedSchedules }) => {
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>('');

  const months = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const currentSchedule = savedSchedules.find(s => s.id === selectedScheduleId);

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-in fade-in duration-300">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl font-black text-text-main flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[32px]">pie_chart</span>
              รายงานตารางเวรที่บันทึกไว้
            </h1>
            <p className="text-text-secondary text-sm mt-1">เลือกเดือนที่ต้องการเพื่อดูรายละเอียดตารางเวรที่ได้บันทึกไว้</p>
          </div>

          <div className="w-full md:w-auto">
            <select 
              value={selectedScheduleId}
              onChange={(e) => setSelectedScheduleId(e.target.value)}
              className="w-full md:w-64 px-4 py-3 rounded-xl border-gray-200 text-sm font-bold focus:ring-primary/20 appearance-none bg-gray-50"
            >
              <option value="">-- เลือกเดือน --</option>
              {savedSchedules.sort((a,b) => b.year - a.year || b.month - a.month).map(s => (
                <option key={s.id} value={s.id}>
                  {months[s.month]} {s.year + 543}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {currentSchedule ? (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-xl font-black text-lg">
                   {months[currentSchedule.month]} {currentSchedule.year + 543}
                </div>
                <div className="text-xs text-text-secondary">
                  บันทึกเมื่อ: {new Date(currentSchedule.createdAt).toLocaleString('th-TH')}
                </div>
             </div>
             <button className="flex items-center gap-2 text-primary hover:text-primary-dark font-bold text-sm bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
                <span className="material-symbols-outlined text-[18px]">print</span>
                พิมพ์รายงาน
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {(Object.entries(currentSchedule.data) as [string, GeneratedShift[]][]).map(([day, shifts]) => (
                <div key={day} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:border-primary/20 transition-all">
                   <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                      <span className="text-lg font-black text-text-main">วันที่ {day}</span>
                      <span className="text-[10px] font-bold text-text-secondary px-2 py-0.5 bg-gray-50 rounded-md">
                         {new Date(currentSchedule.year, currentSchedule.month, parseInt(day)).toLocaleDateString('th-TH', { weekday: 'short' })}
                      </span>
                   </div>
                   <div className="space-y-2">
                      {shifts.map((s, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                           <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[9px] font-black
                              ${s.type === 'เช้า' ? 'bg-emerald-50 text-emerald-600' : 
                                s.type === 'บ่าย' ? 'bg-blue-50 text-blue-600' : 
                                'bg-purple-50 text-purple-600'}
                           `}>
                              {s.type.charAt(0)}
                           </span>
                           <div className="flex items-center gap-1.5 min-w-0">
                              {s.nurse ? (
                                <>
                                  <img src={s.nurse.avatarUrl} className="w-5 h-5 rounded-full object-cover border border-gray-100" />
                                  <span className="text-xs font-bold text-text-main truncate">{s.nurse.name.split(' ')[0]}</span>
                                </>
                              ) : (
                                <span className="text-[10px] text-red-400 italic font-medium">ไม่มีเวร</span>
                              )}
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-40 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-gray-50 p-6 rounded-full mb-4">
            <span className="material-symbols-outlined text-[48px] text-gray-300">find_in_page</span>
          </div>
          {savedSchedules.length > 0 ? (
            <>
              <h3 className="text-xl font-bold text-text-main">เลือกรายงานที่ต้องการดู</h3>
              <p className="text-text-secondary text-sm mt-1">เลือกรายการจากเมนูขวาบนเพื่อแสดงรายละเอียด</p>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold text-text-main">ไม่มีรายงานที่บันทึกไว้</h3>
              <p className="text-text-secondary text-sm mt-1">คุณต้องไปที่เมนู "จัดตารางเวร" และกดบันทึกก่อน</p>
              <button 
                onClick={() => {}} // This could be handled via a prop to change tab
                className="mt-6 text-primary text-sm font-bold flex items-center gap-1 hover:underline"
              >
                ไปหน้าจัดตารางเวร <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Reports;
