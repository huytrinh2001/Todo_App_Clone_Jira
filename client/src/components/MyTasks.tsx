import React, { useState, useEffect, useRef } from 'react';
import { Trash2, Plus, X, ChevronDown, LayoutGrid } from 'lucide-react';
import type { Task, Status, Priority } from '../types';
import PriorityDropdown from './PriorityDropdown';

interface MyTasksProps {
  tasks: Task[];
  onAddTask: (title: string, status: Status) => void;
  onDeleteTask: (id: string) => void;
  onUpdateStatus: (id: string, status: Status) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
  onLocateTask: (id: string) => void;
}

/**
 * Component Dropdown chọn trạng thái (To Do, In Progress, Done)
 */
const StatusDropdown = ({
  task,
  onUpdate
}: {
  task: Task;
  onUpdate: (task: Task, status: Status) => void
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const statuses: Status[] = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="relative inline-block w-full max-w-[130px]" ref={dropdownRef}>
      <button
        onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
        className={`w-full text-xs font-semibold rounded-md px-3 py-2 pr-8 border focus:outline-none cursor-pointer transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-jira-blue dark:hover:border-blue-500 hover:text-jira-blue dark:hover:text-blue-400 hover:scale-95 shadow-sm text-left ${
          task.status === 'Done' 
            ? 'bg-white dark:bg-emerald-950/45 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/80' 
            : task.status === 'In Progress' 
            ? 'bg-white dark:bg-blue-950/45 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/80' 
            : 'bg-white dark:bg-slate-700/60 text-gray-700 dark:text-slate-200 border-gray-200 dark:border-slate-600/80'
        }`}
      >
        {task.status.toUpperCase()}
        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-slate-400 pointer-events-none transition-colors duration-300 group-hover:text-jira-blue" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md shadow-lg overflow-hidden left-0">
          {statuses.map(status => (
            <button
              key={status}
              onClick={(e) => {
                e.stopPropagation();
                onUpdate(task, status);
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 text-xs font-medium text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-jira-blue dark:hover:text-blue-400 border-b border-gray-50 dark:border-slate-700/50 last:border-0 transition-colors duration-200 cursor-pointer"
            >
              {status.toUpperCase()}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Component hiển thị danh sách tất cả các tác vụ
 * Hỗ trợ giao diện kép: Bảng (Table) trên Desktop và Thẻ (Card List) trên Mobile
 */
const MyTasks: React.FC<MyTasksProps> = ({
  tasks,
  onAddTask,
  onDeleteTask,
  onUpdateStatus,
  onUpdatePriority,
  onLocateTask,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const createRef = useRef<HTMLDivElement>(null);
  const createTableRef = useRef<HTMLTableCellElement>(null);

  // Nhấp ra ngoài vùng tạo mới để hủy tạo tác vụ (Dành cho Mobile & Desktop)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Chỉ hủy khi click ngoài CẢ HAI vùng nhập liệu (vì cả 2 đều tồn tại trong DOM đồng thời)
      const isOutsideTable = !createTableRef.current || !createTableRef.current.contains(event.target as Node);
      const isOutsideCard = !createRef.current || !createRef.current.contains(event.target as Node);

      if (isOutsideTable && isOutsideCard) {
        setIsCreating(false);
        setNewTaskTitle('');
      }
    };

    if (isCreating) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCreating]);

  // Xác nhận tạo mới tác vụ
  const handleCreateTask = () => {
    if (!newTaskTitle.trim()) {
      setIsCreating(false);
      return;
    }
    onAddTask(newTaskTitle.trim(), 'To Do');
    setNewTaskTitle('');
    setIsCreating(false);
  };

  return (
    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 overflow-hidden transition-all duration-300">
      {/* Header Panel */}
      <div className="p-4 border-b border-gray-200 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/60 transition-colors duration-300">
        <h3 className="font-bold text-lg text-jira-dark dark:text-slate-100 tracking-wide">My Tasks List</h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 bg-jira-blue text-white px-4 py-2 rounded-lg hover:brightness-110 hover:shadow-md transition-all duration-300 text-sm font-semibold shadow-sm cursor-pointer"
        >
          <Plus size={16} /> Create Task
        </button>
      </div>

      <div className="min-h-[400px]">

        {/* ==================== 1. DESKTOP VIEW: SLICK TABLE ==================== */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50/80 dark:bg-slate-900/50 border-b border-gray-200 dark:border-slate-800 text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider transition-colors duration-300">
                <th className="p-4 w-1/2">Task Name</th>
                <th className="p-4 w-40 text-center">Status</th>
                <th className="p-4 w-40 text-center">Priority</th>
                <th className="p-4 text-right w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Form tạo mới inline trên Table */}
              {isCreating && (
                <tr className="border-b border-gray-200 dark:border-slate-800 bg-blue-50/20 dark:bg-blue-950/10 transition-colors duration-300">
                  <td colSpan={4} className="p-3" ref={createTableRef}>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        autoFocus
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleCreateTask()}
                        placeholder="Nhập tên tác vụ mới và nhấn Enter..."
                        className="flex-1 p-2 border border-blue-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-jira-blue/50 text-sm shadow-xs bg-white dark:bg-slate-800 text-jira-dark dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500"
                      />
                      <button
                        onClick={handleCreateTask}
                        className="bg-jira-blue text-white px-4 py-2 rounded-md text-sm hover:brightness-110 hover:shadow-md transition-all duration-300 font-semibold shadow-xs cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => { setIsCreating(false); setNewTaskTitle(''); }}
                        className="text-gray-400 dark:text-slate-400 hover:text-gray-600 dark:hover:text-slate-200 p-2 rounded hover:bg-gray-150 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )}

              {tasks.length === 0 && !isCreating ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-500 dark:text-slate-400 bg-gray-50/20 dark:bg-slate-900/10">
                    <p className="font-medium text-sm">Chưa có tác vụ nào.</p>
                    <button
                      onClick={() => setIsCreating(true)}
                      className="text-jira-blue dark:text-blue-400 hover:underline mt-2 text-sm font-semibold transition-all duration-300 inline-block cursor-pointer"
                    >
                      Tạo mới ngay
                    </button>
                  </td>
                </tr>
              ) : (
                tasks.map(task => (
                  <tr key={task.id} className="border-b border-gray-200 dark:border-slate-800/80 transition-all duration-300 ease-out cursor-pointer group hover:bg-blue-50/40 dark:hover:bg-blue-950/10 relative z-0 hover:z-10">
                    <td className="p-4 font-semibold text-jira-dark dark:text-slate-200 text-sm transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {task.title}
                    </td>
                    <td className="p-4 text-center">
                      <StatusDropdown
                        task={task}
                        onUpdate={(t, status) => onUpdateStatus(t.id, status)}
                      />
                    </td>
                    <td className="p-4 text-center">
                      {/* PriorityDropdown đầy đủ cho Table Desktop */}
                      <PriorityDropdown
                        task={task}
                        onUpdate={onUpdatePriority}
                        variant="full"
                      />
                    </td>
                    <td className="p-4 text-right flex justify-end gap-1.5">
                      <button
                        onClick={() => onLocateTask(task.id)}
                        className="text-gray-400 dark:text-slate-400 hover:text-jira-blue dark:hover:text-blue-400 p-2 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center justify-center cursor-pointer"
                        title="Định vị tác vụ trên Board"
                      >
                        <LayoutGrid size={16} />
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="text-gray-400 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 p-2 hover:bg-red-50 dark:hover:bg-slate-800 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center justify-center cursor-pointer"
                        title="Xóa tác vụ"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ==================== 2. MOBILE VIEW: RESPONSIVE CARDS ==================== */}
        <div className="md:hidden p-4 space-y-3 bg-gray-50/30 dark:bg-slate-900/30 transition-colors duration-300">
          {/* Form tạo mới inline trên Mobile */}
          {isCreating && (
            <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-slate-800 shadow-sm" ref={createRef}>
              <div className="flex flex-col gap-3">
                <input
                  type="text"
                  autoFocus
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Tên tác vụ mới..."
                  className="w-full p-2.5 border border-blue-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-jira-blue/50 text-sm shadow-xs bg-white dark:bg-slate-800 text-jira-dark dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => { setIsCreating(false); setNewTaskTitle(''); }}
                    className="text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleCreateTask}
                    className="bg-jira-blue text-white px-5 py-2 rounded-lg text-xs font-bold hover:brightness-110 shadow-xs transition-colors cursor-pointer"
                  >
                    Lưu
                  </button>
                </div>
              </div>
            </div>
          )}

          {tasks.length === 0 && !isCreating ? (
            <div className="p-8 text-center text-gray-500 dark:text-slate-400">
              <p className="font-semibold text-sm">Chưa có tác vụ nào.</p>
              <button
                onClick={() => setIsCreating(true)}
                className="text-jira-blue dark:text-blue-400 mt-2 text-sm font-bold transition-all duration-300 inline-block cursor-pointer"
              >
                Tạo mới ngay
              </button>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div
                key={task.id}
                className="p-4 bg-white dark:bg-slate-850 rounded-xl border border-gray-150 dark:border-slate-800/80 shadow-xs transition-all duration-300 active:bg-gray-50 dark:active:bg-slate-800"
              >
                {/* Title & Priority Badge */}
                <div className="flex justify-between items-start gap-3 mb-3">
                  <span className="font-semibold text-jira-dark dark:text-slate-200 text-sm leading-snug">
                    {task.title}
                  </span>
                  {/* Nút bấm Priority nhỏ gọn tinh tế trên Mobile Card */}
                  <PriorityDropdown
                    task={task}
                    onUpdate={onUpdatePriority}
                    variant="minimal"
                    index={index}
                    totalTasks={tasks.length}
                  />
                </div>

                {/* Status Dropdown & Touch Actions */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
                  <StatusDropdown
                    task={task}
                    onUpdate={(t, status) => onUpdateStatus(t.id, status)}
                  />
                  <div className="flex items-center gap-1.5">
                    {/* Nút định vị sang Board */}
                    <button
                      onClick={() => onLocateTask(task.id)}
                      className="text-gray-500 dark:text-slate-400 active:text-jira-blue dark:active:text-blue-400 p-2.5 active:bg-blue-50 dark:active:bg-slate-800 rounded-xl transition-colors inline-flex items-center justify-center border border-gray-100 dark:border-slate-850 cursor-pointer"
                      title="Định vị tác vụ"
                    >
                      <LayoutGrid size={16} />
                    </button>
                    {/* Nút xóa */}
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="text-gray-500 dark:text-slate-400 active:text-red-500 dark:active:text-red-400 p-2.5 active:bg-red-50 dark:active:bg-slate-800 rounded-xl transition-colors inline-flex items-center justify-center border border-gray-100 dark:border-slate-850 cursor-pointer"
                      title="Xóa tác vụ"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default MyTasks;
