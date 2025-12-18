
import React, { useState } from 'react';
import { Staff, NurseAvailability } from '../types';
import { DEPARTMENTS } from '../constants';

interface StaffManagementProps {
  staffList: Staff[];
  onStaffUpdate: (newList: Staff[]) => void;
}

const StaffManagement: React.FC<StaffManagementProps> = ({ staffList, onStaffUpdate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Staff>>({
    name: '',
    role: '',
    department: DEPARTMENTS[0],
    avatarUrl: '',
    availability: { unavailableDates: [], unavailableDaysOfWeek: [] }
  });

  const openModal = (staff: Staff | null = null) => {
    if (staff) {
      setEditingStaff(staff);
      setFormData(staff);
    } else {
      setEditingStaff(null);
      setFormData({
        name: '',
        role: 'พยาบาลวิชาชีพ',
        department: DEPARTMENTS[0],
        avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=150&q=80',
        availability: { unavailableDates: [], unavailableDaysOfWeek: [] }
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingStaff) {
      onStaffUpdate(staffList.map(s => s.id === editingStaff.id ? { ...s, ...formData } as Staff : s));
    } else {
      const newStaff: Staff = {
        ...formData,
        id: Date.now().toString(),
      } as Staff;
      onStaffUpdate([...staffList, newStaff]);
    }
    setIsModalOpen(false);
  };

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedStaff = DEPARTMENTS.reduce((acc, dept) => {
    const staffInDept = filteredStaff.filter(s => s.department === dept);
    if (staffInDept.length > 0) acc[dept] = staffInDept;
    return acc;
  }, {} as Record<string, Staff[]>);

  const toggleAvailabilityDate = (day: number) => {
    const current = formData.availability?.unavailableDates || [];
    const updated = current.includes(day) 
      ? current.filter(d => d !== day) 
      : [...current, day].sort((a, b) => a - b);
    setFormData({ ...formData, availability: { ...formData.availability!, unavailableDates: updated } });
  };

  const toggleAvailabilityDayOfWeek = (dayIdx: number) => {
    const current = formData.availability?.unavailableDaysOfWeek || [];
    const updated = current.includes(dayIdx) 
      ? current.filter(d => d !== dayIdx) 
      : [...current, dayIdx].sort((a, b) => a - b);
    setFormData({ ...formData, availability: { ...formData.availability!, unavailableDaysOfWeek: updated } });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-text-main">รายชื่อบุคลากร</h1>
          <p className="text-text-secondary text-sm">จัดการข้อมูลพยาบาลและกำหนดเงื่อนไขการขึ้นเวร</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 material-symbols-outlined text-[20px]">search</span>
            <input 
              type="text" 
              placeholder="ค้นหาชื่อหรือแผนก..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all w-64"
            />
          </div>
          <button 
            onClick={() => openModal()}
            className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            <span>เพิ่มพยาบาล</span>
          </button>
        </div>
      </div>

      {Object.entries(groupedStaff).map(([dept, members]) => (
        <div key={dept} className="flex flex-col gap-4">
          <h3 className="text-lg font-bold text-text-main flex items-center gap-2 px-1">
            <span className="w-1 h-6 bg-primary rounded-full"></span>
            {dept}
            <span className="text-sm font-normal text-text-secondary bg-gray-100 px-2 py-0.5 rounded-md ml-2">{members.length} คน</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map(nurse => (
              <div key={nurse.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group flex gap-4">
                <img src={nurse.avatarUrl} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-gray-50 shrink-0" alt={nurse.name} />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-text-main group-hover:text-primary transition-colors">{nurse.name}</h4>
                    <p className="text-xs text-text-secondary font-medium">{nurse.role}</p>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => openModal(nurse)}
                      className="text-[11px] font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[14px]">edit</span>
                      แก้ไขข้อมูล
                    </button>
                    <button className="text-[11px] font-bold text-gray-400 hover:text-red-500 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                      ประวัติเวร
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-text-main/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-black text-text-main">{editingStaff ? 'แก้ไขข้อมูลพยาบาล' : 'เพิ่มพยาบาลใหม่'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-text-main transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {/* Profile Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-secondary uppercase tracking-wider">ชื่อ-นามสกุล</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 text-sm font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-secondary uppercase tracking-wider">ตำแหน่ง</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 text-sm font-medium"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-secondary uppercase tracking-wider">แผนก</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 text-sm font-medium"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                  >
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-text-secondary uppercase tracking-wider">URL รูปภาพ</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 text-sm font-medium"
                      value={formData.avatarUrl}
                      onChange={(e) => setFormData({...formData, avatarUrl: e.target.value})}
                    />
                    <img src={formData.avatarUrl} className="w-12 h-12 rounded-xl object-cover border border-gray-100" />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8">
                <h3 className="text-sm font-black text-text-main mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">event_busy</span>
                  เงื่อนไขการขึ้นเวร (ความไม่สะดวก)
                </h3>
                
                <div className="space-y-8">
                  {/* Days of week */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-text-secondary">วันที่ไม่สะดวกในแต่ละสัปดาห์</label>
                    <div className="flex flex-wrap gap-2">
                      {['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map((day, idx) => {
                        const isSelected = formData.availability?.unavailableDaysOfWeek.includes(idx);
                        return (
                          <button
                            key={day}
                            onClick={() => toggleAvailabilityDayOfWeek(idx)}
                            className={`w-10 h-10 rounded-xl text-xs font-bold transition-all border
                              ${isSelected ? 'bg-red-500 text-white border-red-500 shadow-md shadow-red-200' : 'bg-white text-text-secondary border-gray-200 hover:border-red-200'}
                            `}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Days of month */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-text-secondary">วันที่ไม่สะดวกในเดือนนี้ (1-31)</label>
                    <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
                      {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                        const isSelected = formData.availability?.unavailableDates.includes(day);
                        return (
                          <button
                            key={day}
                            onClick={() => toggleAvailabilityDate(day)}
                            className={`h-9 flex items-center justify-center rounded-lg text-xs font-bold transition-all border
                              ${isSelected ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'}
                            `}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-text-secondary hover:bg-gray-100 transition-all"
              >
                ยกเลิก
              </button>
              <button 
                onClick={handleSave}
                className="bg-primary text-white px-8 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all"
              >
                บันทึกข้อมูล
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
