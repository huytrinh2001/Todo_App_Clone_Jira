import React from 'react';
import { Plus } from 'lucide-react';
import type { ColumnData, Task, Status, Priority } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  column: ColumnData;
  onAddTask?: (title: string, status: Status) => void;
  onDeleteTask?: (id: string) => void;
  onEditTask?: (task: Task) => void;
  onUpdatePriority?: (id: string, priority: Priority) => void;
  highlightedTaskId?: string | null;
}

/**
 * Component hiển thị một cột trong bảng Kanban
 * @param column - Dữ liệu cột
 * @param onAddTask - Hàm gọi khi thêm task mới
 */
const Column: React.FC<ColumnProps> = ({ 
  column, 
  onAddTask, 
  onDeleteTask, 
  onEditTask,
  onUpdatePriority,
  highlightedTaskId 
}) => {
  const [isAdding, setIsAdding] = React.useState(false);
  const [newTaskTitle, setNewTaskTitle] = React.useState('');

  const handleAddTask = () => {
    if (newTaskTitle.trim() && onAddTask) {
      onAddTask(newTaskTitle.trim(), column.id);
      setNewTaskTitle('');
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddTask();
    if (e.key === 'Escape') setIsAdding(false);
  };

  return (
    <div className="flex flex-col w-72 min-w-[280px] bg-[#f4f5f7] dark:bg-slate-900/50 rounded-lg p-3 max-h-full border border-transparent dark:border-slate-800/40 transition-colors duration-300">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest">
            {column.title}
          </h2>
          <span className="bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            {column.tasks.length}
          </span>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto min-h-[50px] scrollbar-hide p-2 -m-2">
        {column.tasks.map((task, index) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onDelete={onDeleteTask}
            onEdit={onEditTask}
            onUpdatePriority={onUpdatePriority}
            isHighlighted={highlightedTaskId === task.id}
            index={index}
            totalTasks={column.tasks.length}
          />
        ))}
        
        {/* Inline Add Task Input */}
        {isAdding && (
          <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-jira-blue dark:border-blue-500">
            <input
              autoFocus
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleAddTask}
              placeholder="What needs to be done?"
              className="w-full text-sm outline-none bg-transparent text-jira-dark dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500"
            />
          </div>
        )}
      </div>

      {/* Add Task Button */}
      {!isAdding && (
        <button 
          onClick={() => setIsAdding(true)}
          className="mt-3 flex items-center gap-2 w-full p-2 text-sm text-gray-600 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-800/60 rounded transition-colors group cursor-pointer"
        >
          <Plus size={16} className="text-gray-500" />
          <span className="font-medium">Create issue</span>
        </button>
      )}
    </div>
  );
};

export default Column;
