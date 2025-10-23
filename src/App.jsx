import React, { useState } from 'react';
import Sidebar from './component/Layout/Sidebar';  
import Header from './component/Layout/Header';
import Dashboard from './component/Dashboard/Dashboard'; // make sure this import exists
// import other pages if needed, e.g., Users, Settings, etc.

function App() {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');  

  // Function to render current page component
  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      // case 'Users':
      //   return <Users />;
      // case 'Settings':
      //   return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          collapsed={sideBarCollapsed} 
          onToggle={() => setSideBarCollapsed(!sideBarCollapsed)} 
          currentPage={currentPage} 
          onPageChange={setCurrentPage} 
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header 
            sidebarcollapsed={sideBarCollapsed} 
            onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)}  
          />

          <main className="flex-1 overflow-y-auto bg-transparent">
            <div className="p-6 space-y-6">
              {renderPage()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
