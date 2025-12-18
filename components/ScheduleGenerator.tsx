
import React, { useState } from 'react';
import { Staff, GeneratedShift, MonthlySchedule } from '../types';

interface ScheduleGeneratorProps {
  staffList: Staff[];
  onSave: (schedule: MonthlySchedule) => void;
}

const ScheduleGenerator: React.FC<ScheduleGeneratorProps> = ({ staffList, onSave }) => {
  const [selectedMonth, setSelectedMonth] = useState(9); // October (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2023);
  const [generatedData, setGeneratedData] = useState<Record<number, GeneratedShift[]>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  const months = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const generateSchedule = () => {
    setIsGenerating(true);
    setSaveStatus('idle');
    
    setTimeout(() => {
      const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
      const newSchedule: Record<number, GeneratedShift[]> = {};
      let staffPointer = 0;

      for (let day = 1; day <= daysInMonth; day++) {
        const dateObj = new Date(selectedYear, selectedMonth, day);
        const dayOfWeek = dateObj.getDay(); // 0 (Sun) to 6 (Sat)
        
        const shifts: GeneratedShift[] = [];
        const shiftTypes: ('เช้า' | 'บ่าย' | 'ดึก')[] = ['เช้า', 'บ่าย', 'ดึก'];

        shiftTypes.forEach(type => {
          let attempts = 0;
          let assignedNurse: Staff | null = null;

          while (attempts < staffList.length) {
            const potentialNurse = staffList[staffPointer];
            const isUnavailableDate = potentialNurse.availability.unavailableDates.includes(day);
            const isUnavailableDayOfWeek = potentialNurse.availability.unavailableDaysOfWeek.includes(dayOfWeek);

            if (!isUnavailableDate && !isUnavailableDayOfWeek) {
              assignedNurse = potentialNurse;
              staffPointer = (staffPointer + 1) % staffList.length;
              break;
            } else {
              staffPointer = (staffPointer + 1) % staffList.length;
              attempts++;
            }
          }

          shifts.push({ type, nurse: assignedNurse });
        });

        newSchedule[day] = shifts;
      }

      setGeneratedData(newSchedule);
      setIsGenerating(false);
    }, 800);
  };

  const handleSave = () => {
    if (Object.keys(generatedData).length === 0) return;
    
    setSaveStatus('saving');
    const scheduleToSave: MonthlySchedule = {
      id: `${selectedYear}-${selectedMonth}`,
      month: selectedMonth,
      year: selectedYear,
      data: generatedData,
      createdAt: new Date().toISOString()
    };

    setTimeout(() => {
      onSave(scheduleToSave);
      setSaveStatus('success');
      // Reset status after a few seconds
      setTimeout(() => setSaveStatus('idle'), 3000);
    }, 500);
  };

  const getDayName = (day: number) => {
    const d = new Date(selectedYear, selectedMonth, day);
    return d.toLocaleDateString('th-TH', { weekday: 'short' });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-in fade-in duration-300">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-text-main flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[32px]">auto_awesome</span>
            ระบบจัดตารางเวรอัตโนมัติ
          </h1>
          <p className="text-text-secondary text-sm mt-1">ระบบจะคำนวณการจัดเวรโดยเรียงลำดับตามรายชื่อและตรวจสอบวันว่างของพยาบาล</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <select 
              value={selectedMonth} 
              onChange={(e) => {
                setSelectedMonth(parseInt(e.target.value));
                setGeneratedData({});
              }}
              className="px-4 py-2.5 rounded-xl border-gray-200 text-sm font-bold focus:ring-primary/20"
            >
              {months.map((m, i) => <option key={i} value={i}>{m}</option>)}
            </select>
            <select 
              value={selectedYear} 
              onChange={(e) => {
                setSelectedYear(parseInt(e.target.value));
                setGeneratedData({});
              }}
              className="px-4 py-2.5 rounded-xl border-gray-200 text-sm font-bold focus:ring-primary/20"
            >
              {[2023, 2024, 2025].map(y => <option key={y} value={y}>{y + 543}</option>)}
            </select>
          </div>
          <button 
            onClick={generateSchedule}
            disabled={isGenerating || staffList.length === 0}
            className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>กำลังจัดเวร...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                <span>จัดตารางเวร</span>
              </>
            )}
          </button>
        </div>
      </div>

      {Object.keys(generatedData).length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in slide-in-from-bottom-4 duration-500">
          {(Object.entries(generatedData) as [string, GeneratedShift[]][]).map(([day, shifts]) => (
            <div key={day} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                <span className="text-lg font-black text-text-main">วันที่ {day}</span>
                <span className="text-xs font-bold text-text-secondary uppercase">{getDayName(parseInt(day))}</span>
              </div>
              <div className="p-4 space-y-3">
                {shifts.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-3 group">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-[10px]
                      ${s.type === 'เช้า' ? 'bg-emerald-100 text-emerald-700' : 
                        s.type === 'บ่าย' ? 'bg-blue-100 text-blue-700' : 
                        'bg-purple-100 text-purple-700'}
                    `}>
                      {s.type}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      {s.nurse ? (
                        <div className="flex items-center gap-2">
                          <img src={s.nurse.avatarUrl} className="w-6 h-6 rounded-full object-cover" alt="" />
                          <span className="text-sm font-bold text-text-main truncate">{s.nurse.name}</span>
                        </div>
                      ) : (
                        <span className="text-sm font-bold text-red-500 italic">ไม่มีพยาบาลว่าง</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-gray-50 p-6 rounded-full mb-4">
            <span className="material-symbols-outlined text-[48px] text-gray-300">calendar_add_on</span>
          </div>
          <h3 className="text-xl font-bold text-text-main">ยังไม่มีข้อมูลการจัดเวร</h3>
          <p className="text-text-secondary text-sm mt-1">เลือกเดือนและกดปุ่ม "จัดตารางเวร" เพื่อเริ่มการทำงาน</p>
        </div>
      )}

      {Object.keys(generatedData).length > 0 && (
        <div className="flex flex-col items-center gap-4 pb-12">
          <button 
            onClick={handleSave}
            disabled={saveStatus !== 'idle'}
            className={`px-10 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 border-2
              ${saveStatus === 'success' 
                ? 'bg-emerald-500 border-emerald-500 text-white' 
                : 'bg-white border-primary text-primary hover:bg-primary/5'}
            `}
          >
            {saveStatus === 'saving' ? (
              <>
                <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></span>
                <span>กำลังบันทึก...</span>
              </>
            ) : saveStatus === 'success' ? (
              <>
                <span className="material-symbols-outlined">check_circle</span>
                <span>บันทึกสำเร็จ!</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">save</span>
                <span>บันทึกตารางเวรชุดนี้</span>
              </>
            )}
          </button>
          {saveStatus === 'success' && (
             <p className="text-emerald-600 text-xs font-bold animate-bounce">
               ข้อมูลถูกบันทึกไปยังเมนู "รายงาน" แล้ว
             </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ScheduleGenerator;
