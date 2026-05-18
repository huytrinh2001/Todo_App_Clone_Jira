import React from 'react';
import { MoreHorizontal, AlertCircle, Trash2 } from 'lucide-react';
import type { Task, Priority } from '../types';
import PriorityDropdown from './PriorityDropdown';

interface TaskCardProps {
  task: Task;
  onDelete?: (id: string) => void;
  onEdit?: (task: Task) => void;
  onUpdatePriority?: (id: string, priority: Priority) => void;
  isHighlighted?: boolean;
  index?: number;
  totalTasks?: number;
}

/**
 * Component hiển thị thẻ Task đơn lẻ trên Board
 * @param task - Thông tin task cần hiển thị
 * @param onDelete - Hàm xử lý xóa task
 * @param onEdit - Hàm xử lý sửa task
 * @param onUpdatePriority - Hàm xử lý cập nhật độ ưu tiên tác vụ
 * @param isHighlighted - Đánh dấu làm nổi bật task (dùng cho workflow định vị)
 * @param index - Vị trí của task trong cột
 * @param totalTasks - Tổng số task trong cột
 */
const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onDelete, 
  onEdit, 
  onUpdatePriority,
  isHighlighted,
  index,
  totalTasks
}) => {
  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-orange-500';
      case 'Low': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className={`bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm border hover:border-jira-blue/50 hover:shadow-md hover:-translate-y-1 hover:z-10 cursor-pointer group transition-all duration-300 relative ${
      isHighlighted 
        ? 'border-jira-blue dark:border-blue-500 shadow-[0_0_15px_rgba(0,82,204,0.6)] dark:shadow-[0_0_15px_rgba(37,99,235,0.4)] scale-[1.03] ring-2 ring-jira-blue/20 dark:ring-blue-500/20 animate-pulse z-20' 
        : 'border-gray-200 dark:border-slate-700/80'
    }`}>
      <div className="flex justify-between items-start mb-2 pr-6">
        <h3 className="text-sm font-medium text-jira-dark dark:text-slate-100 leading-snug">
          {task.title}
        </h3>
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onEdit && (
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(task); }}
              className="text-gray-400 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 p-1 hover:bg-blue-50 dark:hover:bg-slate-700 rounded transition-colors"
              title="Edit task"
            >
              <MoreHorizontal size={14} />
            </button>
          )}
          {onDelete && (
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
              className="text-gray-400 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 p-1 hover:bg-red-50 dark:hover:bg-slate-700 rounded transition-colors"
              title="Delete task"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4">
        {/* Dropdown chỉnh sửa độ ưu tiên trực quan (nút badge thu nhỏ cho Board) */}
        {onUpdatePriority ? (
          <PriorityDropdown 
            task={task} 
            onUpdate={onUpdatePriority} 
            variant="minimal" 
            index={index}
            totalTasks={totalTasks}
          />
        ) : (
          <div className="flex items-center gap-1">
            <AlertCircle size={14} className={getPriorityColor(task.priority)} />
            <span className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">
              {task.priority}
            </span>
          </div>
        )}
        
        {task.assignee && (
          <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center text-[10px] font-bold text-blue-600 dark:text-blue-400 border border-white dark:border-slate-800 shrink-0">
            {task.assignee.substring(0, 2).toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
