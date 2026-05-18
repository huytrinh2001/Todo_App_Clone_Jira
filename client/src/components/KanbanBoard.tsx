import React, { useMemo } from 'react';
import type { ColumnData, Task, Status, Priority } from '../types';
import Column from './Column';

interface KanbanBoardProps {
  tasks: Task[];
  onAddTask: (title: string, status: Status) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
  highlightedTaskId: string | null;
}

const INITIAL_COLUMNS: { id: Status; title: string }[] = [
  { id: 'To Do', title: 'To Do' },
  { id: 'In Progress', title: 'In Progress' },
  { id: 'Done', title: 'Done' },
];

/**
 * Component hiển thị bảng Kanban với các cột được đồng bộ từ State chung của App
 */
const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onUpdatePriority,
  highlightedTaskId,
}) => {
  
  // Tự động phân chia danh sách tasks vào từng cột tương ứng dựa trên status
  const columns: ColumnData[] = useMemo(() => {
    return INITIAL_COLUMNS.map(col => ({
      id: col.id,
      title: col.title,
      tasks: tasks.filter(task => task.status === col.id)
    }));
  }, [tasks]);

  return (
    <div className="flex gap-4 h-full items-start overflow-x-auto pb-4">
      {columns.map((column) => (
        <Column 
          key={column.id} 
          column={column} 
          onAddTask={onAddTask}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
          onUpdatePriority={onUpdatePriority}
          highlightedTaskId={highlightedTaskId}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
