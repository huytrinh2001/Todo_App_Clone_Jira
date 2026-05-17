import React, { useState, useEffect, useRef } from 'react';
import { Trash2, Plus, X, ChevronDown } from 'lucide-react';
import type { Task, Status } from '../types';

const API_URL = 'http://localhost:5000/api/tasks';

const StatusDropdown = ({ task, onUpdate }: { task: Task; onUpdate: (task: Task, status: Status) => void }) => {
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
        className={`w-full text-xs font-semibold rounded-md px-3 py-1.5 pr-8 border bg-white focus:outline-none cursor-pointer transition-all duration-300 hover:bg-blue-50 hover:border-jira-blue hover:text-jira-blue hover:scale-95 shadow-sm text-left ${
          task.status === 'Done' ? 'text-green-700 border-green-200' :
          task.status === 'In Progress' ? 'text-blue-700 border-blue-200' :
          'text-gray-700 border-gray-200'
        }`}
      >
        {task.status.toUpperCase()}
        <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none transition-colors duration-300 group-hover:text-jira-blue" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden left-0">
          {statuses.map(status => (
            <button
              key={status}
              onClick={(e) => {
                e.stopPropagation();
                onUpdate(task, status);
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-jira-blue transition-colors duration-200"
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
 * Component hiển thị danh sách tất cả các tác vụ dưới dạng bảng
 * Hỗ trợ các thao tác CRUD và đổi trạng thái nhanh
 */
const MyTasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const createRef = useRef<HTMLTableCellElement>(null);

  // Fetch tasks từ API
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data: Task[] = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Xử lý khi click ra ngoài vùng tạo mới tác vụ
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (createRef.current && !createRef.current.contains(event.target as Node)) {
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

  // Tạo mới tác vụ
  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) {
      setIsCreating(false);
      return;
    }

    try {
      const newTask = { title: newTaskTitle, status: 'To Do', priority: 'Medium' };
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      setNewTaskTitle('');
      setIsCreating(false);
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  // Cập nhật trạng thái tác vụ qua dropdown
  const handleUpdateStatus = async (task: Task, newStatus: Status) => {
    try {
      await fetch(`${API_URL}/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  // Xóa tác vụ
  const handleDeleteTask = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tác vụ này?')) return;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-semibold text-lg text-jira-dark">My Tasks List</h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 bg-jira-blue text-white px-3 py-1.5 rounded-md hover:brightness-110 hover:shadow-md transition-all duration-300 text-sm font-medium"
        >
          <Plus size={16} /> Create Task
        </button>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider text-left">
              <th className="p-4 font-medium w-1/2">Task Name</th>
              <th className="p-4 font-medium w-40 text-center">Status</th>
              <th className="p-4 font-medium w-32 text-center">Priority</th>
              <th className="p-4 font-medium text-right w-20">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isCreating && (
              <tr className="border-b border-gray-200 bg-blue-50/30">
                <td colSpan={4} className="p-3" ref={createRef}>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      autoFocus
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCreateTask()}
                      placeholder="Nhập tên tác vụ mới và nhấn Enter..."
                      className="flex-1 p-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-jira-blue/50 text-sm shadow-sm "
                    />
                    <button
                      onClick={handleCreateTask}
                      className="bg-jira-blue text-white px-4 py-2 rounded-md text-sm hover:brightness-110 hover:shadow-md transition-all duration-300 font-medium shadow-sm"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => { setIsCreating(false); setNewTaskTitle(''); }}
                      className="text-gray-400 hover:text-gray-600 p-2 rounded hover:bg-gray-100 hover:brightness-90 transition-all duration-300"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {tasks.length === 0 && !isCreating ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-500 bg-gray-50/50">
                  <div className="flex flex-col items-center gap-2">
                    <p>Chưa có tác vụ nào.</p>
                    <button
                      onClick={() => setIsCreating(true)}
                      className="text-jira-blue hover:underline hover:brightness-110 transition-all duration-300 text-sm font-medium"
                    >
                      Tạo mới ngay
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              tasks.map(task => (
                <tr key={task.id} className="border-b border-gray-200 transition-all duration-300 ease-out cursor-pointer group hover:bg-blue-50 hover:shadow-md hover:-translate-y-[2px] relative z-0 hover:z-10">
                  <td className="p-4 font-medium text-jira-dark text-sm transition-colors duration-300 group-hover:text-blue-600">{task.title}</td>
                  <td className="p-4 text-center">
                    <StatusDropdown task={task} onUpdate={handleUpdateStatus} />
                  </td>
                  <td className="p-4 text-xs font-semibold uppercase text-gray-500 tracking-wider text-center">
                    {task.priority}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 hover:brightness-110 rounded transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center justify-center"
                      title="Delete task"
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
    </div>
  );
};

export default MyTasks;
