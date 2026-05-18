import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import KanbanBoard from './components/KanbanBoard';
import MyTasks from './components/MyTasks';
import type { Task, Status, Priority } from './types';

const API_URL = 'http://localhost:5000/api/tasks';

/**
 * Component App chính - Quản lý State tập trung và Điều phối Workflow
 */
function App() {
  const [activeTab, setActiveTab] = useState('Board');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [highlightedTaskId, setHighlightedTaskId] = useState<string | null>(null);

  // Fetch danh sách tác vụ từ API
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data: Task[] = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Lỗi khi fetch tasks:', error);
    }
  };

  // Tải dữ liệu ban đầu
  useEffect(() => {
    fetchTasks();
  }, []);

  // Thêm tác vụ mới
  const handleAddTask = async (title: string, status: Status) => {
    try {
      const newTask = { title, status, priority: 'Medium' };
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      fetchTasks();
    } catch (error) {
      console.error('Lỗi khi thêm task:', error);
    }
  };

  // Sửa tác vụ (Tiêu đề)
  const handleEditTask = async (task: Task) => {
    const newTitle = window.prompt('Sửa tiêu đề task:', task.title);
    if (!newTitle || newTitle === task.title) return;

    try {
      await fetch(`${API_URL}/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      });
      fetchTasks();
    } catch (error) {
      console.error('Lỗi khi sửa task:', error);
    }
  };

  // Xóa tác vụ
  const handleDeleteTask = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tác vụ này?')) return;
    
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      // Nếu xóa task đang highlight, tắt highlight
      if (highlightedTaskId === id) {
        setHighlightedTaskId(null);
      }
      fetchTasks();
    } catch (error) {
      console.error('Lỗi khi xóa task:', error);
    }
  };

  // Cập nhật trạng thái tác vụ (dùng chung cho cả Board và My Tasks)
  const handleUpdateStatus = async (id: string, newStatus: Status) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchTasks();
    } catch (error) {
      console.error('Lỗi khi cập nhật trạng thái:', error);
    }
  };

  // Cập nhật mức độ ưu tiên tác vụ (Priority)
  const handleUpdatePriority = async (id: string, newPriority: Priority) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priority: newPriority }),
      });
      fetchTasks();
    } catch (error) {
      console.error('Lỗi khi cập nhật độ ưu tiên:', error);
    }
  };

  // Xử lý định vị nhanh task từ My Tasks sang Board
  const handleLocateTask = (id: string) => {
    setActiveTab('Board');
    setHighlightedTaskId(id);
    
    // Tự động tắt hiệu ứng highlight sau 2.5 giây
    setTimeout(() => {
      setHighlightedTaskId(null);
    }, 2500);
  };

  // Tính toán chỉ số tiến độ toàn cục
  const doneTasksCount = tasks.filter(t => t.status === 'Done').length;
  const totalTasksCount = tasks.length;
  const progressPercent = totalTasksCount > 0 ? Math.round((doneTasksCount / totalTasksCount) * 100) : 0;

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {/* Header Panel với Global Progress Bar */}
      <div className="mb-6 bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-jira-dark">
            {activeTab === 'Board' ? 'Development Sprint' : 'My Tasks'}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {activeTab === 'Board' ? 'Bảng Kanban quản lý tiến độ Sprint.' : 'Danh sách chi tiết tất cả các công việc của bạn.'}
          </p>
        </div>

        {/* Global Progress Bar Widget */}
        <div className="flex flex-col w-full md:w-64">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 mb-1.5">
            <span>Sprint Progress</span>
            <span className="text-jira-blue font-bold">{progressPercent}% ({doneTasksCount}/{totalTasksCount})</span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              style={{ width: `${progressPercent}%` }} 
              className="bg-jira-blue h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(0,82,204,0.3)]"
            />
          </div>
        </div>
      </div>
      
      {/* Render Component với Shared State */}
      {activeTab === 'Board' && (
        <KanbanBoard 
          tasks={tasks}
          onAddTask={handleAddTask}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
          onUpdatePriority={handleUpdatePriority}
          highlightedTaskId={highlightedTaskId}
        />
      )}
      {activeTab === 'My Tasks' && (
        <MyTasks 
          tasks={tasks}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onUpdateStatus={handleUpdateStatus}
          onUpdatePriority={handleUpdatePriority}
          onLocateTask={handleLocateTask}
        />
      )}
      {activeTab === 'Settings' && <div className="p-4 text-gray-500">Settings coming soon...</div>}
    </Layout>
  );
}

export default App;
