
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 flex items-center justify-between">
      <div className="flex flex-col">
        <h2 className="text-xl font-bold text-text-main">ภาพรวมการปฏิบัติงาน</h2>
        <p className="text-sm text-text-secondary">วันจันทร์ที่ 24 ตุลาคม 2566</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:flex items-center">
          <span className="absolute left-3 text-gray-400 material-symbols-outlined text-[20px]">search</span>
          <input 
            type="text" 
            className="pl-10 pr-4 py-2.5 w-72 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder-gray-400"
            placeholder="ค้นหาบุคลากร, เวร..."
          />
        </div>
        
        <button className="relative p-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-primary hover:border-primary/30 transition-all">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse border-2 border-white"></span>
        </button>

        <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shadow-lg shadow-primary/25">
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>จัดเวรเพิ่ม</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
