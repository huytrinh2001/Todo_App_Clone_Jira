import React, { useState, useEffect, useRef } from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';
import type { Task, Priority } from '../types';

interface PriorityDropdownProps {
  task: Task;
  onUpdate: (id: string, priority: Priority) => void;
  variant?: 'full' | 'minimal';
  index?: number;
  totalTasks?: number;
}

/**
 * Component Dropdown chỉnh sửa độ ưu tiên tác vụ (High, Medium, Low)
 * @param task - Thông tin tác vụ
 * @param onUpdate - Hàm xử lý cập nhật độ ưu tiên
 * @param variant - Biến thể hiển thị ('full' cho My Tasks, 'minimal' cho Kanban Board)
 * @param index - Vị trí của task trong cột (để tính toán hướng mở dropdown tránh bị che khuất)
 * @param totalTasks - Tổng số task trong cột
 */
const PriorityDropdown: React.FC<PriorityDropdownProps> = ({ 
  task, 
  onUpdate, 
  variant = 'full',
  index,
  totalTasks
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const priorities: Priority[] = ['High', 'Medium', 'Low'];

  // Định nghĩa màu sắc trực quan tương ứng với từng mức độ ưu tiên
  const getPriorityStyle = (p: Priority) => {
    switch (p) {
      case 'High':
        return {
          bg: 'bg-red-50 dark:bg-red-950/45 hover:bg-red-100/70 dark:hover:bg-red-900/40 border-red-200 dark:border-red-800/80 text-red-700 dark:text-red-400',
          dot: 'text-red-500 dark:text-red-400',
        };
      case 'Medium':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/45 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 border-amber-300/80 dark:border-amber-800/80 text-amber-800 dark:text-amber-400',
          dot: 'text-amber-600 dark:text-amber-400',
        };
      case 'Low':
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/45 hover:bg-blue-100/70 dark:hover:bg-blue-900/40 border-blue-200 dark:border-blue-800/80 text-blue-700 dark:text-blue-400',
          dot: 'text-blue-500 dark:text-blue-400',
        };
      default:
        return {
          bg: 'bg-gray-50 dark:bg-slate-700/60 hover:bg-gray-100 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-600/80 text-gray-700 dark:text-slate-200',
          dot: 'text-gray-500 dark:text-slate-400',
        };
    }
  };

  const currentStyle = getPriorityStyle(task.priority);

  // Xác định hướng mở của dropdown (mở lên trên hay xuống dưới)
  // giúp tránh bị che khuất bởi Column Header ở trên hoặc nút Create issue ở đáy
  const getDropdownDirection = () => {
    if (variant !== 'minimal') return 'down'; // Dropdown đầy đủ trong Table luôn mở xuống dưới
    if (index === undefined || totalTasks === undefined) return 'up'; // Mặc định mở lên nếu thiếu index
    
    // Nếu chỉ có 1 task: mở xuống dưới vì bên dưới có rất nhiều không gian trống của cột
    if (totalTasks <= 1) return 'down';
    
    // Nếu là task đầu tiên: bắt buộc mở xuống dưới để tránh bị che bởi header cột
    if (index === 0) return 'down';
    
    // Nếu là task cuối cùng: bắt buộc mở lên trên để tránh bị che bởi nút Create issue
    if (index === totalTasks - 1) return 'up';
    
    // Đối với các task ở giữa: mở lên trên nếu nằm ở nửa dưới danh sách, ngược lại mở xuống dưới
    return index >= Math.floor(totalTasks / 2) ? 'up' : 'down';
  };

  const direction = getDropdownDirection();

  return (
    <div 
      className={`relative inline-block ${variant === 'full' ? 'w-full max-w-[130px]' : ''}`} 
      ref={dropdownRef}
    >
      {/* Nút bấm kích hoạt Dropdown */}
      <button
        onClick={(e) => { 
          e.stopPropagation(); 
          setIsOpen(!isOpen); 
        }}
        className={`flex items-center gap-1.5 justify-between text-xs font-semibold rounded-md border focus:outline-none cursor-pointer transition-all duration-300 hover:scale-95 shadow-xs ${
          variant === 'full' 
            ? `w-full px-3 py-1.5 ${currentStyle.bg}` 
            : `px-2 py-1 ${currentStyle.bg} text-[10px]`
        }`}
      >
        <div className="flex items-center gap-1.5 overflow-hidden">
          <AlertCircle size={variant === 'full' ? 14 : 12} className={currentStyle.dot} />
          <span className="uppercase tracking-wider select-none truncate">
            {task.priority}
          </span>
        </div>
        <ChevronDown size={variant === 'full' ? 14 : 10} className="shrink-0 opacity-70" />
      </button>

      {/* Menu lựa chọn mức độ ưu tiên */}
      {isOpen && (
        <div className={`absolute z-50 w-36 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md shadow-lg overflow-hidden right-0 md:left-0 ${
          direction === 'up' ? 'bottom-full mb-1' : 'top-full mt-1'
        }`}>
          {priorities.map(priority => {
            const style = getPriorityStyle(priority);
            return (
              <button
                key={priority}
                onClick={(e) => {
                  e.stopPropagation();
                  onUpdate(task.id, priority);
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700/50 flex items-center gap-2 border-b border-gray-50/55 dark:border-slate-700/50 last:border-0 transition-colors duration-150 cursor-pointer"
              >
                <AlertCircle size={13} className={style.dot} />
                <span className={style.dot}>{priority}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PriorityDropdown;
