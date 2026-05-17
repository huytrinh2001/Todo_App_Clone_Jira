import React from 'react';
import { LayoutDashboard, CheckSquare, Settings, Menu } from 'lucide-react';

/**
 * Component Layout chính bao gồm Sidebar và vùng chứa nội dung
 * @param children - Các component con được render trong vùng main
 * @param activeTab - Tab đang được chọn (Board hoặc My Tasks)
 * @param onTabChange - Hàm xử lý khi chuyển tab
 */
interface LayoutProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab = 'Board', onTabChange }) => {
  return (
    <div className="flex h-screen w-full bg-white text-jira-dark overflow-hidden">
      {/* Sidebar - Jira style */}
      <aside className="w-16 md:w-64 bg-[#f4f5f7] border-r border-gray-200 flex flex-col transition-all duration-300">
        <div className="p-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-jira-blue rounded flex items-center justify-center text-white shrink-0">
            <CheckSquare size={20} />
          </div>
          <span className="font-bold text-xl hidden md:block">JiraTask</span>
        </div>

        <nav className="flex-1 mt-6 px-2 space-y-1">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Board" 
            active={activeTab === 'Board'} 
            onClick={() => onTabChange?.('Board')} 
          />
          <NavItem 
            icon={<CheckSquare size={20} />} 
            label="My Tasks" 
            active={activeTab === 'My Tasks'} 
            onClick={() => onTabChange?.('My Tasks')} 
          />
          <NavItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === 'Settings'} 
            onClick={() => onTabChange?.('Settings')} 
          />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-gray-200 flex items-center px-6 justify-between bg-white">
          <div className="flex items-center gap-2">
            <Menu className="md:hidden cursor-pointer" size={24} />
            <h1 className="text-lg font-semibold text-gray-700">{activeTab === 'Board' ? 'Project Board' : activeTab}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
              TH
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 bg-white">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ 
  icon, label, active, onClick 
}) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${
      active ? 'bg-[#deebff] text-jira-blue' : 'hover:bg-jira-hover text-gray-600'
    }`}
  >
    {icon}
    <span className="font-medium hidden md:block">{label}</span>
  </div>
);

export default Layout;
