
import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Initial valid credentials
  const [adminPassword, setAdminPassword] = useState('admin123');
  
  // New password state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changeStatus, setChangeStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === adminPassword) {
      setIsAuthorized(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setErrorMessage('รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      setChangeStatus('error');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('รหัสผ่านไม่ตรงกัน');
      setChangeStatus('error');
      return;
    }

    setAdminPassword(newPassword);
    setChangeStatus('success');
    setNewPassword('');
    setConfirmPassword('');
    setErrorMessage('');
    
    // Auto clear success message after 3 seconds
    setTimeout(() => setChangeStatus('idle'), 3000);
  };

  if (!isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] p-4 animate-in fade-in duration-500">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-xl shadow-primary/5 border border-gray-100 overflow-hidden">
          <div className="bg-primary p-8 text-center text-white">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
              <span className="material-symbols-outlined text-[32px] filled">admin_panel_settings</span>
            </div>
            <h2 className="text-2xl font-black">เข้าสู่ระบบผู้ดูแล</h2>
            <p className="text-white/70 text-sm mt-1">กรุณายืนยันตัวตนเพื่อตั้งค่าระบบ</p>
          </div>
          
          <form onSubmit={handleLogin} className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">ชื่อผู้ใช้ (Username)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 material-symbols-outlined text-[20px]">person</span>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  placeholder="admin"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">รหัสผ่าน (Password)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 material-symbols-outlined text-[20px]">lock</span>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-shake">
                <span className="material-symbols-outlined text-[16px]">error</span>
                {loginError}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              ยืนยันการเข้าใช้
              <span className="material-symbols-outlined text-[20px]">login</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto flex flex-col gap-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-2xl text-primary">
            <span className="material-symbols-outlined text-[32px] filled">settings</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-text-main">ตั้งค่าระบบ</h1>
            <p className="text-text-secondary text-sm">จัดการความปลอดภัยและรหัสผ่านของผู้ดูแลระบบ</p>
          </div>
        </div>
        <button 
          onClick={() => setIsAuthorized(false)}
          className="text-text-secondary hover:text-red-500 font-bold text-sm px-4 py-2 rounded-xl hover:bg-red-50 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          ออกจากระบบ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h3 className="text-lg font-bold text-text-main mb-2">เปลี่ยนรหัสผ่าน</h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            กรุณาใช้รหัสผ่านที่คาดเดายากเพื่อความปลอดภัยของระบบข้อมูลโรงพยาบาล
          </p>
        </div>

        <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <form onSubmit={handleChangePassword} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">รหัสผ่านใหม่ (New Password)</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  placeholder="รหัสผ่านใหม่อย่างน้อย 6 ตัวอักษร"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">ยืนยันรหัสผ่านใหม่ (Confirm Password)</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  placeholder="กรอกรหัสผ่านใหม่ซ้ำอีกครั้ง"
                />
              </div>
            </div>

            {changeStatus === 'error' && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">warning</span>
                {errorMessage}
              </div>
            )}

            {changeStatus === 'success' && (
              <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl text-xs font-bold flex items-center gap-2 animate-in zoom-in">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                บันทึกรหัสผ่านใหม่สำเร็จแล้ว!
              </div>
            )}

            <div className="pt-4 border-t border-gray-50 flex justify-end">
              <button 
                type="submit"
                disabled={!newPassword || !confirmPassword || changeStatus === 'success'}
                className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">save</span>
                บันทึกรหัสผ่าน
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-gray-100 p-6 rounded-2xl flex items-start gap-4">
        <span className="material-symbols-outlined text-gray-400">info</span>
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">ข้อมูลความปลอดภัย</p>
          <p className="text-xs text-gray-400">
            ระบบจัดตารางเวรโรงพยาบาลเทพสตรีใช้การเข้ารหัสข้อมูลในระดับมาตรฐานสากล <br/>
            หากคุณพบปัญหาในการเข้าใช้งาน กรุณาติดต่อฝ่ายไอที โทร. 1234
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
