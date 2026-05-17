import React, { useState } from 'react';
import Layout from './components/Layout';
import KanbanBoard from './components/KanbanBoard';
import MyTasks from './components/MyTasks';

/**
 * Component App chính, điểm bắt đầu của ứng dụng React
 */
function App() {
  const [activeTab, setActiveTab] = useState('Board');

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-jira-dark">
          {activeTab === 'Board' ? 'Development Sprint' : 'My Tasks'}
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          {activeTab === 'Board' ? 'Quản lý các tác vụ phát triển ứng dụng Todo Jira.' : 'Danh sách tất cả các tác vụ của bạn.'}
        </p>
      </div>
      
      {activeTab === 'Board' && <KanbanBoard />}
      {activeTab === 'My Tasks' && <MyTasks />}
      {activeTab === 'Settings' && <div className="p-4 text-gray-500">Settings coming soon...</div>}
    </Layout>
  );
}

export default App;
