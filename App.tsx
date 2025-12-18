
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ShiftSchedule from './components/ShiftSchedule';
import StaffManagement from './components/StaffManagement';
import ScheduleGenerator from './components/ScheduleGenerator';
import Reports from './components/Reports';
import Settings from './components/Settings';
import { INITIAL_STAFF } from './constants';
import { Staff, MonthlySchedule } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [staffList, setStaffList] = useState<Staff[]>(INITIAL_STAFF);
  const [savedSchedules, setSavedSchedules] = useState<MonthlySchedule[]>([]);

  const handleUpdateStaff = (newList: Staff[]) => {
    setStaffList(newList);
  };

  const handleSaveSchedule = (newSchedule: MonthlySchedule) => {
    setSavedSchedules(prev => {
      // Check if we already have a schedule for this month/year and replace it, or add new
      const filtered = prev.filter(s => !(s.month === newSchedule.month && s.year === newSchedule.year));
      return [...filtered, newSchedule];
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard staffList={staffList} savedSchedules={savedSchedules} />;
      case 'schedule':
        return <ShiftSchedule />;
      case 'staff':
        return <StaffManagement staffList={staffList} onStaffUpdate={handleUpdateStaff} />;
      case 'generator':
        return <ScheduleGenerator staffList={staffList} onSave={handleSaveSchedule} />;
      case 'reports':
        return <Reports savedSchedules={savedSchedules} />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-text-secondary p-8">
            <span className="material-symbols-outlined text-[64px] mb-4 opacity-20">construction</span>
            <h3 className="text-xl font-bold text-text-main">กำลังพัฒนาส่วนนี้</h3>
            <p>เมนู {activeTab} จะพร้อมใช้งานเร็วๆ นี้</p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="mt-6 bg-primary text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-primary/20"
            >
              กลับสู่แดชบอร์ด
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-background-light overflow-hidden font-display">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto scroll-smooth bg-[#f8fafc]">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
