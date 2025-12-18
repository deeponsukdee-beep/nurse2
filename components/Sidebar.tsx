
import React from 'react';
import { USER_PROFILE } from '../constants';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const SidebarItem: React.FC<{ 
  icon: string; 
  label: string; 
  active?: boolean; 
  hasBadge?: boolean;
  onClick: () => void;
}> = ({ icon, label, active, hasBadge, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
      ? 'bg-primary text-white shadow-lg shadow-primary/20' 
      : 'text-text-secondary hover:bg-gray-100 hover:text-text-main'
    }`}
  >
    <div className="relative">
      <span className={`material-symbols-outlined ${active ? 'filled' : ''}`}>{icon}</span>
      {hasBadge && !active && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>}
    </div>
    <span className="text-sm font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <aside className="w-64 h-full bg-white border-r border-gray-200 flex flex-col flex-shrink-0 z-20">
      <div className="p-6 pb-8">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <span className="material-symbols-outlined filled" style={{ fontSize: '32px' }}>local_hospital</span>
          </div>
          <div className="flex flex-col text-left">
            <h1 className="text-base font-bold leading-tight">รพ.เทพสตรี</h1>
            <p className="text-text-secondary text-xs font-normal">ระบบจัดเวรพยาบาล</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-2">
        <SidebarItem 
          icon="dashboard" 
          label="แดชบอร์ด" 
          active={activeTab === 'dashboard'} 
          onClick={() => onTabChange('dashboard')}
        />
        <SidebarItem 
          icon="calendar_month" 
          label="ตารางเวร" 
          active={activeTab === 'schedule'} 
          onClick={() => onTabChange('schedule')}
        />
        <SidebarItem 
          icon="groups" 
          label="รายชื่อบุคลากร" 
          active={activeTab === 'staff'} 
          onClick={() => onTabChange('staff')}
        />
        <SidebarItem 
          icon="auto_awesome" 
          label="จัดตารางเวร" 
          active={activeTab === 'generator'} 
          onClick={() => onTabChange('generator')}
        />
        <SidebarItem 
          icon="pie_chart" 
          label="รายงาน" 
          active={activeTab === 'reports'} 
          onClick={() => onTabChange('reports')}
        />
        <div className="my-2 border-t border-gray-100"></div>
        <SidebarItem 
          icon="settings" 
          label="ตั้งค่าระบบ" 
          active={activeTab === 'settings'} 
          onClick={() => onTabChange('settings')}
        />
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
          <img 
            src={USER_PROFILE.avatarUrl} 
            alt={USER_PROFILE.name}
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
          />
          <div className="flex flex-col overflow-hidden text-left">
            <p className="text-sm font-bold truncate text-text-main">{USER_PROFILE.name}</p>
            <p className="text-xs text-text-secondary truncate">{USER_PROFILE.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
