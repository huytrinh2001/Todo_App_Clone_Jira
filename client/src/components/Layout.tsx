import React, { useState } from 'react';
import { LayoutDashboard, CheckSquare, Settings, Menu, X } from 'lucide-react';

/**
 * Component Layout chính bao gồm Sidebar (trượt trên mobile, cố định trên desktop) và Header
 * @param children - Các component con được render trong vùng nội dung
 * @param activeTab - Tab đang được chọn (Board hoặc My Tasks)
 * @param onTabChange - Hàm xử lý khi người dùng chuyển đổi tab
 */
interface LayoutProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab = 'Board', onTabChange }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-white text-jira-dark overflow-hidden relative">
      
      {/* Lớp phủ nền mờ (Backdrop Overlay) cho mobile khi mở Sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300 backdrop-blur-xs"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Jira style */}
      {/* Trượt tự động dựa trên trạng thái isSidebarOpen đối với mobile, giữ cố định w-64 trên desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#f4f5f7] border-r border-gray-200 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
      }`}>
        {/* Sidebar Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-200/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-jira-blue rounded flex items-center justify-center text-white shrink-0 shadow-sm">
              <CheckSquare size={20} />
            </div>
            <span className="font-bold text-xl text-jira-dark tracking-wide">JiraTask</span>
          </div>
          {/* Nút đóng Sidebar trên Mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-gray-500 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 mt-6 px-3 space-y-1.5">
          <NavItem 
            icon={<LayoutDashboard size={18} />} 
            label="Board" 
            active={activeTab === 'Board'} 
            onClick={() => { onTabChange?.('Board'); setIsSidebarOpen(false); }} 
          />
          <NavItem 
            icon={<CheckSquare size={18} />} 
            label="My Tasks" 
            active={activeTab === 'My Tasks'} 
            onClick={() => { onTabChange?.('My Tasks'); setIsSidebarOpen(false); }} 
          />
          <NavItem 
            icon={<Settings size={18} />} 
            label="Settings" 
            active={activeTab === 'Settings'} 
            onClick={() => { onTabChange?.('Settings'); setIsSidebarOpen(false); }} 
          />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Header */}
        <header className="h-14 border-b border-gray-200 flex items-center px-4 md:px-6 justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            {/* Nút Hamburger mở Sidebar trên Mobile */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-1.5 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-colors focus:outline-none"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-base md:text-lg font-bold text-gray-700 tracking-wide">
              {activeTab === 'Board' ? 'Project Board' : activeTab}
            </h1>
          </div>
          
          {/* User Avatar */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-orange-100 shadow-sm">
              TH
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="flex-1 overflow-auto p-4 md:p-6 bg-white">
          {children}
        </div>
      </main>
    </div>
  );
};

/**
 * Item điều hướng đơn lẻ trong Sidebar
 */
const NavItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  onClick?: () => void 
}> = ({ 
  icon, 
  label, 
  active, 
  onClick 
}) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 font-medium text-sm select-none ${
      active 
        ? 'bg-[#deebff] text-jira-blue shadow-sm font-semibold' 
        : 'hover:bg-gray-200/60 text-gray-600 hover:text-gray-900'
    }`}
  >
    <span className="shrink-0">{icon}</span>
    <span>{label}</span>
  </div>
);

export default Layout;
