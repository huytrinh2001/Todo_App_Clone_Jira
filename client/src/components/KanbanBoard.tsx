import React, { useState, useEffect } from 'react';
import type { ColumnData, Task, Status } from '../types';
import Column from './Column';

const API_URL = 'http://localhost:5000/api/tasks';

const INITIAL_COLUMNS: ColumnData[] = [
  { id: 'To Do', title: 'To Do', tasks: [] },
  { id: 'In Progress', title: 'In Progress', tasks: [] },
  { id: 'Done', title: 'Done', tasks: [] },
];

/**
 * Component chính hiển thị bảng Kanban với các cột
 */
const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<ColumnData[]>(INITIAL_COLUMNS);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data: Task[] = await response.json();
      
      const newColumns = INITIAL_COLUMNS.map(col => ({
        ...col,
        tasks: data.filter(task => task.status === col.id)
      }));
      setColumns(newColumns);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Thêm task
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
      console.error('Error adding task:', error);
    }
  };

  // Sửa task (Tạm thời chỉ sửa title cho nhanh, có thể prompt)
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
      console.error('Error updating task:', error);
    }
  };

  // Xóa task
  const handleDeleteTask = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa task này?')) return;
    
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
    <div className="flex gap-4 h-full items-start overflow-x-auto pb-4">
      {columns.map((column) => (
        <Column 
          key={column.id} 
          column={column} 
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
