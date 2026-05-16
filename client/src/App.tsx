import Layout from './components/Layout';
import KanbanBoard from './components/KanbanBoard';

/**
 * Component App chính, điểm bắt đầu của ứng dụng React
 */
function App() {
  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-jira-dark">Development Sprint</h2>
        <p className="text-gray-500 text-sm mt-1">Quản lý các tác vụ phát triển ứng dụng Todo Jira.</p>
      </div>
      
      <KanbanBoard />
    </Layout>
  );
}

export default App;
