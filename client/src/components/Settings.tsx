import React from 'react';
import { Sun, Moon, Palette, Sliders, Bell } from 'lucide-react';

interface SettingsProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

/**
 * Component Settings - Quản lý cài đặt giao diện (chế độ Dark Mode) và cấu hình ứng dụng
 * @param isDarkMode - Trạng thái Dark Mode hiện tại
 * @param onToggleDarkMode - Hàm chuyển đổi trạng thái Dark Mode
 */
const Settings: React.FC<SettingsProps> = ({ isDarkMode, onToggleDarkMode }) => {
  const accentColors = [
    { name: 'Jira Blue', color: 'bg-[#0052cc]', border: 'border-[#0052cc]' },
    { name: 'Success Green', color: 'bg-emerald-500', border: 'border-emerald-500' },
    { name: 'Alert Red', color: 'bg-rose-500', border: 'border-rose-500' },
    { name: 'Amber Orange', color: 'bg-amber-500', border: 'border-amber-500' },
    { name: 'Royal Purple', color: 'bg-indigo-600', border: 'border-indigo-600' }
  ];

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-300">
      
      {/* 1. CHỦ ĐỀ GIAO DIỆN (THEME SETTINGS) */}
      <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <Palette className="text-jira-blue dark:text-blue-400" size={20} />
          <h3 className="text-lg font-bold text-jira-dark dark:text-slate-100">
            Chủ đề giao diện
          </h3>
        </div>

        {/* Nút bật/tắt Dark Mode với thiết kế cao cấp */}
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-gray-100/80 dark:border-slate-800/80">
          <div className="space-y-0.5">
            <h4 className="text-sm font-bold text-jira-dark dark:text-slate-200">
              Chế độ tối (Dark Mode)
            </h4>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              Chuyển đổi giao diện sang tông màu tối để bảo vệ mắt và tiết kiệm pin.
            </p>
          </div>

          {/* Switch Dark Mode Toggle bóng bẩy với icon di chuyển */}
          <button
            onClick={onToggleDarkMode}
            className={`relative w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-500 focus:outline-none shadow-inner ${
              isDarkMode ? 'bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.4)]' : 'bg-gray-300'
            }`}
            aria-label="Toggle Dark Mode"
          >
            {/* Thanh trượt hình tròn chứa icon */}
            <div
              className={`w-6 h-6 rounded-full bg-white dark:bg-slate-950 flex items-center justify-center shadow-md transform transition-transform duration-500 ease-out ${
                isDarkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              {isDarkMode ? (
                <Moon size={12} className="text-blue-400 animate-spin-once" />
              ) : (
                <Sun size={12} className="text-amber-500 animate-spin-once" />
              )}
            </div>
          </button>
        </div>

        {/* Lựa chọn màu sắc thương hiệu Jira */}
        <div className="mt-6 space-y-3">
          <h4 className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
            Màu chủ đạo (Accents)
          </h4>
          <div className="flex flex-wrap gap-3">
            {accentColors.map((accent) => (
              <button
                key={accent.name}
                className="group relative flex items-center justify-center w-8 h-8 rounded-full border-2 border-white dark:border-slate-950 shadow-sm cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95"
                title={accent.name}
              >
                <span className={`w-full h-full rounded-full ${accent.color}`} />
                {accent.name === 'Jira Blue' && (
                  <span className="absolute w-2 h-2 rounded-full bg-white shadow-xs" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. CẤU HÌNH SPRINT (SPRINT PREFERENCES) */}
      <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs transition-all duration-300">
        <div className="flex items-center gap-3 mb-6">
          <Sliders className="text-jira-blue dark:text-blue-400" size={20} />
          <h3 className="text-lg font-bold text-jira-dark dark:text-slate-100">
            Tùy chọn hoạt động
          </h3>
        </div>

        <div className="space-y-4">
          {/* Tùy chọn 1: Lưu tự động */}
          <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-slate-800 last:border-0">
            <div>
              <h4 className="text-sm font-bold text-jira-dark dark:text-slate-200">
                Tự động đồng bộ (Auto Sync)
              </h4>
              <p className="text-xs text-gray-400 dark:text-slate-400">
                Đồng bộ hóa thay đổi trạng thái và ưu tiên tức thì với máy chủ.
              </p>
            </div>
            <div className="w-10 h-6 bg-blue-600 rounded-full p-0.5 flex items-center cursor-pointer shadow-xs">
              <div className="w-5 h-5 rounded-full bg-white translate-x-4 transition-transform duration-300" />
            </div>
          </div>

          {/* Tùy chọn 2: Âm thanh thông báo */}
          <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-slate-800 last:border-0">
            <div>
              <h4 className="text-sm font-bold text-jira-dark dark:text-slate-200">
                Âm thanh hoàn thành
              </h4>
              <p className="text-xs text-gray-400 dark:text-slate-400">
                Phát âm thanh chúc mừng vui nhộn khi kéo một tác vụ sang cột "Done".
              </p>
            </div>
            <div className="w-10 h-6 bg-gray-300 dark:bg-slate-800 rounded-full p-0.5 flex items-center cursor-pointer shadow-xs">
              <div className="w-5 h-5 rounded-full bg-white transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. THÔNG BÁO HỆ THỐNG */}
      <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs transition-all duration-300 flex items-center justify-between">
        <div className="flex gap-3">
          <Bell className="text-gray-400 dark:text-slate-400 shrink-0" size={20} />
          <div>
            <h4 className="text-sm font-bold text-jira-dark dark:text-slate-200">
              Nhận thông báo cập nhật Sprint
            </h4>
            <p className="text-xs text-gray-400 dark:text-slate-400">
              Đăng ký nhận thông báo đẩy khi thành viên trong nhóm chỉnh sửa task.
            </p>
          </div>
        </div>
        <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 text-xs font-bold rounded-lg transition-all cursor-pointer">
          Cho phép
        </button>
      </div>

    </div>
  );
};

export default Settings;
