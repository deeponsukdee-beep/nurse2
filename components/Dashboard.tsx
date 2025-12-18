
import React from 'react';
import StatsCard from './StatsCard';
import { Staff, MonthlySchedule, GeneratedShift } from '../types';

interface DashboardProps {
  staffList: Staff[];
  savedSchedules: MonthlySchedule[];
}

const Dashboard: React.FC<DashboardProps> = ({ staffList, savedSchedules }) => {
  const today = new Date();
  const todayDay = today.getDate();
  const todayMonth = today.getMonth();
  const todayYear = today.getFullYear();
  const todayDayOfWeek = today.getDay();

  // Find schedule for current month
  const currentSchedule = savedSchedules.find(s => s.month === todayMonth && s.year === todayYear);
  const todayShifts: GeneratedShift[] = currentSchedule?.data[todayDay] || [];

  // Calculate real stats
  const nursesOnDutyCount = todayShifts.filter(s => s.nurse !== null).length;
  const missingShiftsCount = todayShifts.length > 0 ? todayShifts.filter(s => s.nurse === null).length : 0;
  
  const nursesOnLeaveCount = staffList.filter(s => 
    s.availability.unavailableDates.includes(todayDay) || 
    s.availability.unavailableDaysOfWeek.includes(todayDayOfWeek)
  ).length;

  // For visual demo, we'll keep "Exchange Requests" as a mock but could be linked to future features
  const exchangeRequestsCount = 5;

  const monthsTh = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 pb-16">
      {/* Welcome Banner */}
      <div className="w-full relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-primary to-blue-600 shadow-xl shadow-primary/20">
        <div 
          className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="relative z-10 px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white">
            <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">สวัสดี, คุณสมศรี</h1>
            <p className="text-blue-100 font-medium text-lg opacity-90 max-w-xl">
              วันนี้มีพยาบาลปฏิบัติงาน {nursesOnDutyCount} คน {missingShiftsCount > 0 && (
                <> และมี <span className="text-white font-bold underline decoration-red-400 decoration-2">{missingShiftsCount} เวรที่ต้องการคนเพิ่มด่วน</span></>
              )}
            </p>
          </div>
          <div className="flex gap-4">
             <button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-md px-6 py-3 rounded-2xl font-bold transition-all text-sm">
                ดูรายงานสรุป
             </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          icon="badge" 
          label="พยาบาลขึ้นเวรวันนี้" 
          value={`${nursesOnDutyCount} คน`} 
          badge={nursesOnDutyCount > 0 ? "มีข้อมูล" : "รอจัดเวร"}
          iconBg="bg-blue-50" 
          iconColor="text-primary"
        />
        <StatsCard 
          icon="swap_horiz" 
          label="คำร้องแลกเวร" 
          value={`${exchangeRequestsCount} รายการ`} 
          badge="รออนุมัติ" 
          badgeColor="orange"
          iconBg="bg-orange-50" 
          iconColor="text-orange-600"
        />
        <StatsCard 
          icon="warning" 
          label="เวรที่ขาดคน" 
          value={`${missingShiftsCount} เวร`} 
          badge={missingShiftsCount > 0 ? "ด่วน" : "ปกติ"} 
          badgeColor={missingShiftsCount > 0 ? "red" : "emerald"}
          iconBg="bg-red-50" 
          iconColor="text-red-600"
        />
        <StatsCard 
          icon="sick" 
          label="ลางาน/ไม่สะดวกวันนี้" 
          value={`${nursesOnLeaveCount} คน`} 
          iconBg="bg-purple-50" 
          iconColor="text-purple-600"
        />
      </div>

      {/* Shift Status Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-text-main flex items-center gap-2">
            <span className="material-symbols-outlined text-primary font-bold">schedule</span>
            สถานะเวรประจำวัน ({todayDay} {monthsTh[todayMonth]})
          </h3>
          <a href="#" className="text-sm text-primary font-bold hover:underline flex items-center gap-1">
            ดูตารางเต็ม <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        
        {todayShifts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {todayShifts.map((shift, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className={`absolute top-0 left-0 w-1.5 h-full ${shift.type === 'เช้า' ? 'bg-emerald-500' : shift.type === 'บ่าย' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-text-main">เวร{shift.type}</h4>
                      <p className="text-xs text-text-secondary font-medium">
                        {shift.type === 'เช้า' ? '08:00 - 16:00' : shift.type === 'บ่าย' ? '16:00 - 00:00' : '00:00 - 08:00'}
                      </p>
                    </div>
                    <span className={`${shift.nurse ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'} text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest`}>
                      {shift.nurse ? 'ปกติ' : 'ขาดคน'}
                    </span>
                  </div>
                  
                  {shift.nurse ? (
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                      <img src={shift.nurse.avatarUrl} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" alt="" />
                      <div>
                        <p className="text-sm font-bold text-text-main">{shift.nurse.name}</p>
                        <p className="text-[10px] text-text-secondary">{shift.nurse.role}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-16 bg-red-50 rounded-xl border border-dashed border-red-200">
                      <span className="text-red-500 text-xs font-bold">ไม่มีพยาบาลปฏิบัติงาน</span>
                    </div>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
                   <button className="text-xs font-bold text-primary hover:underline">จัดการรายชื่อ</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center">
             <div className="bg-gray-50 p-4 rounded-full mb-4">
                <span className="material-symbols-outlined text-gray-300 text-4xl">calendar_today</span>
             </div>
             <h4 className="text-lg font-bold text-text-main">ยังไม่ได้จัดตารางเวรสำหรับวันนี้</h4>
             <p className="text-text-secondary text-sm max-w-md mt-1">กรุณาไปที่เมนู "จัดตารางเวร" เพื่อสร้างและบันทึกตารางเวรสำหรับเดือน {monthsTh[todayMonth]}</p>
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Notifications */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-text-main">บุคลากรที่ลางาน/ไม่สะดวกวันนี้</h3>
            <span className="text-xs font-bold text-text-secondary bg-gray-50 px-3 py-1 rounded-full">ทั้งหมด {nursesOnLeaveCount} คน</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {staffList.filter(s => s.availability.unavailableDates.includes(todayDay) || s.availability.unavailableDaysOfWeek.includes(todayDayOfWeek)).slice(0, 6).map(nurse => (
              <div key={nurse.id} className="flex gap-4 items-center p-3 hover:bg-gray-50 rounded-2xl transition-all border border-transparent hover:border-gray-100">
                <img src={nurse.avatarUrl} className="w-12 h-12 rounded-xl object-cover grayscale opacity-60" alt="" />
                <div className="flex-1 min-w-0">
                   <h4 className="text-sm font-bold text-text-main truncate">{nurse.name}</h4>
                   <p className="text-[10px] text-text-secondary font-medium truncate">{nurse.department}</p>
                </div>
                <div className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-1 rounded-lg">ไม่สะดวก</div>
              </div>
            ))}
            {nursesOnLeaveCount === 0 && (
              <div className="col-span-2 py-8 text-center text-text-secondary text-sm italic">
                 ไม่มีใครลางานในวันนี้
              </div>
            )}
          </div>
        </div>

        {/* Calendar Widget */}
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-text-main mb-6">ตารางเดือน{monthsTh[todayMonth]}</h3>
          <div className="flex-1 flex flex-col">
            <div className="grid grid-cols-7 gap-2 w-full text-center mb-4">
              {['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(day => (
                <div key={day} className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-3 w-full">
              {(() => {
                const firstDayOfMonth = new Date(todayYear, todayMonth, 1).getDay();
                const daysInPrevMonth = new Date(todayYear, todayMonth, 0).getDate();
                const daysInThisMonth = new Date(todayYear, todayMonth + 1, 0).getDate();
                
                const calendarDays = [];
                // Previous month padding
                for (let i = firstDayOfMonth - 1; i >= 0; i--) {
                  calendarDays.push({ day: daysInPrevMonth - i, current: false });
                }
                // Current month
                for (let i = 1; i <= daysInThisMonth; i++) {
                  calendarDays.push({ day: i, current: true });
                }
                
                return calendarDays.slice(0, 35).map((d, idx) => {
                  const isToday = d.current && d.day === todayDay;
                  const daySchedule = d.current ? currentSchedule?.data[d.day] : null;
                  const hasMissing = daySchedule?.some(s => s.nurse === null);
                  const hasFull = daySchedule && daySchedule.every(s => s.nurse !== null);

                  return (
                    <div 
                      key={idx} 
                      className={`aspect-square flex flex-col items-center justify-center text-sm rounded-xl cursor-pointer relative transition-all hover:bg-gray-50
                        ${!d.current ? 'text-gray-200 pointer-events-none' : 'text-text-main font-semibold'}
                        ${isToday ? 'bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:bg-primary-dark' : ''}
                      `}
                    >
                      {d.day}
                      {!isToday && d.current && (
                        <div className="flex gap-0.5 mt-1 absolute bottom-1.5">
                           {hasMissing && <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>}
                           {hasFull && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>}
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm"></span> ครบ
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm"></span> ขาด
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-sm"></span> วันนี้
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
