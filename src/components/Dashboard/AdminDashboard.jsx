import React, { useState, useEffect } from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'
import EmployeeManager from '../others/EmployeeManager'
import TaskManager from '../others/TaskManager'
import DataExport from '../others/DataExport'

const AdminDashboard = (props) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [isLoading, setIsLoading] = useState(false)
    
  const tabs = [
    { id: 'overview', label: 'Overview', component: <AllTask /> },
    { id: 'create-task', label: 'Create Task', component: <CreateTask /> },
    { id: 'employees', label: 'Employee Management', component: <EmployeeManager /> },
    { id: 'tasks', label: 'Task Management', component: <TaskManager /> },
    { id: 'data-export', label: 'Data Management', component: <DataExport /> }
  ]

  // Handle tab change with loading state
  const handleTabChange = (tabId) => {
    setIsLoading(true)
    setActiveTab(tabId)
    // Small delay to show loading state
    setTimeout(() => setIsLoading(false), 100)
  }

  return (
    <div className='h-screen w-full p-10 bg-[#1C1C1C] text-white'>
      <Header changeUser={props.changeUser} data={null} />
      
      {/* Tab Navigation */}
      <div className='flex space-x-1 mb-6 bg-gray-800 p-1 rounded-lg overflow-x-auto'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className='tab-content'>
        {isLoading ? (
          <div className='text-center text-gray-400 py-8'>
            <p>Loading {tabs.find(tab => tab.id === activeTab)?.label}...</p>
          </div>
        ) : (
          tabs.find(tab => tab.id === activeTab)?.component
        )}
      </div>
    </div>
  )
}

export default AdminDashboard