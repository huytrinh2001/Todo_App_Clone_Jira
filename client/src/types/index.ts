export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'To Do' | 'In Progress' | 'Done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  assignee?: string;
  createdAt: Date;
}

export interface ColumnData {
  id: Status;
  title: string;
  tasks: Task[];
}
