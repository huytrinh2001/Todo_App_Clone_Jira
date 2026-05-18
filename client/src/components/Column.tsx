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
    <div className="flex flex-col w-72 min-w-[280px] bg-[#f4f5f7] rounded-lg p-3 max-h-full">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
            {column.title}
          </h2>
          <span className="bg-gray-200 text-gray-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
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
          <div className="bg-white p-2 rounded-lg shadow-sm border border-jira-blue">
            <input
              autoFocus
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleAddTask}
              placeholder="What needs to be done?"
              className="w-full text-sm outline-none bg-transparent"
            />
          </div>
        )}
      </div>

      {/* Add Task Button */}
      {!isAdding && (
        <button 
          onClick={() => setIsAdding(true)}
          className="mt-3 flex items-center gap-2 w-full p-2 text-sm text-gray-600 hover:bg-gray-200 rounded transition-colors group"
        >
          <Plus size={16} className="text-gray-500" />
          <span className="font-medium">Create issue</span>
        </button>
      )}
    </div>
  );
};

export default Column;
