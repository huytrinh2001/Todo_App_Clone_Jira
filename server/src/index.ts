import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Dữ liệu mẫu tạm thời
let tasks = [
  { id: '1', title: 'Thiết lập môi trường dự án', priority: 'High', status: 'To Do', createdAt: new Date() },
  { id: '2', title: 'Xây dựng giao diện Sidebar', priority: 'Medium', status: 'To Do', createdAt: new Date() },
  { id: '3', title: 'Tích hợp Tailwind CSS', priority: 'High', status: 'In Progress', assignee: 'Trinh Huy', createdAt: new Date() },
  { id: '4', title: 'Phác thảo bản thiết kế Jira', priority: 'Low', status: 'Done', createdAt: new Date() },
];

/**
 * Lấy danh sách tất cả các task
 */
app.get('/api/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});

/**
 * Cập nhật một task
 */
app.patch('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  
  tasks = tasks.map(task => task.id === id ? { ...task, ...updates } : task);
  res.json({ message: 'Task updated successfully', task: tasks.find(t => t.id === id) });
});

/**
 * Thêm một task mới
 */
app.post('/api/tasks', (req: Request, res: Response) => {
  const newTask = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

/**
 * Xóa một task
 */
app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  tasks = tasks.filter(task => task.id !== id);
  res.json({ message: 'Task deleted successfully' });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
