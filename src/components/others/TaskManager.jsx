import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { updateTask, deleteTask, getLocalStorage } from '../../utils/LocalStorage'

const TaskManager = () => {
  const [userData, setUserData] = useContext(AuthContext)
  const [editingTask, setEditingTask] = useState(null)
  const [selectedEmployee, setSelectedEmployee] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load data from localStorage if context is not available
  useEffect(() => {
    try {
      console.log('TaskManager: userData from context:', userData)
      
      if (!userData || !Array.isArray(userData) || userData.length === 0) {
        console.log('TaskManager: Loading data from localStorage')
        const { employees } = getLocalStorage()
        console.log('TaskManager: employees from localStorage:', employees)
        
        if (employees && Array.isArray(employees) && employees.length > 0) {
          setUserData(employees)
        }
      }
    } catch (error) {
      console.error('Error loading task manager data:', error)
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }, [userData, setUserData])

  // Show error state
  if (error) {
    return (
      <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <div className='text-center text-red-400 py-8'>
          <p>Error loading task management: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className='mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white'
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <div className='text-center text-gray-400 py-8'>
          <p>Loading task management...</p>
        </div>
      </div>
    )
  }

  // Check if userData exists and is valid
  if (!userData || !Array.isArray(userData) || userData.length === 0) {
    return (
      <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <div className='text-center text-gray-400 py-8'>
          <p>No employee data available for task management.</p>
          <p className='text-sm mt-2'>Please ensure employees are added to the system.</p>
          <button 
            onClick={() => window.location.reload()} 
            className='mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white'
          >
            Refresh Data
          </button>
        </div>
      </div>
    )
  }

  const handleStatusChange = (employeeId, taskId, newStatus) => {
    try {
      const employee = userData.find(emp => emp.id === employeeId)
      if (!employee) {
        alert('Employee not found')
        return
      }

      const task = employee.tasks.find(t => t.id === taskId)
      if (!task) {
        alert('Task not found')
        return
      }

      // Reset all status flags
      const updatedTaskData = {
        active: false,
        completed: false,
        failed: false,
        newtask: false
      }

      // Set the new status
      updatedTaskData[newStatus] = true

      const updated = updateTask(employeeId, taskId, updatedTaskData)
      if (updated) {
        const { employees } = getLocalStorage()
        setUserData(employees)
        alert(`Task status updated to ${newStatus}!`)
      } else {
        alert('Failed to update task status')
      }
    } catch (error) {
      console.error('Error updating task status:', error)
      alert('Error updating task status. Please try again.')
    }
  }

  const handleDeleteTask = (employeeId, taskId) => {
    try {
      if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
        const success = deleteTask(employeeId, taskId)
        if (success) {
          const { employees } = getLocalStorage()
          setUserData(employees)
          alert('Task deleted successfully!')
        } else {
          alert('Failed to delete task')
        }
      }
    } catch (error) {
      console.error('Error deleting task:', error)
      alert('Error deleting task. Please try again.')
    }
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
  }

  const handleSaveEdit = (employeeId, taskId, updatedData) => {
    try {
      const updated = updateTask(employeeId, taskId, updatedData)
      if (updated) {
        const { employees } = getLocalStorage()
        setUserData(employees)
        setEditingTask(null)
        alert('Task updated successfully!')
      } else {
        alert('Failed to update task')
      }
    } catch (error) {
      console.error('Error updating task:', error)
      alert('Error updating task. Please try again.')
    }
  }

  const getFilteredTasks = () => {
    try {
      let tasks = []
      
      userData.forEach(employee => {
        if (employee.tasks && Array.isArray(employee.tasks)) {
          employee.tasks.forEach(task => {
            const taskWithEmployee = { ...task, employeeName: employee.firstname, employeeId: employee.id }
            
            if (selectedEmployee === 'all' || employee.firstname === selectedEmployee) {
              if (selectedCategory === 'all' || task.category === selectedCategory) {
                if (selectedStatus === 'all' || task[selectedStatus]) {
                  tasks.push(taskWithEmployee)
                }
              }
            }
          })
        }
      })
      
      return tasks
    } catch (error) {
      console.error('Error filtering tasks:', error)
      return []
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-blue-500'
      case 'completed': return 'bg-green-500'
      case 'failed': return 'bg-red-500'
      case 'newtask': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active'
      case 'completed': return 'Completed'
      case 'failed': return 'Failed'
      case 'newtask': return 'New'
      default: return 'Unknown'
    }
  }

  const filteredTasks = getFilteredTasks()

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-2xl font-bold text-gray-300'>Task Management</h2>
        <div className='text-sm text-gray-400'>
          Total Employees: {userData.length} | Total Tasks: {filteredTasks.length}
        </div>
        <div className='flex gap-4'>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            className='px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
          >
            <option value="all">All Employees</option>
            {userData && userData.map((emp) => (
              <option key={emp.id} value={emp.firstname}>{emp.firstname}</option>
            ))}
          </select>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className='px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
          >
            <option value="all">All Categories</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Operations">Operations</option>
            <option value="Research">Research</option>
            <option value="Customer Service">Customer Service</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Security">Security</option>
            <option value="Procurement">Procurement</option>
            <option value="Inventory">Inventory</option>
            <option value="Safety">Safety</option>
            <option value="Meetings">Meetings</option>
            <option value="Reporting">Reporting</option>
            <option value="Testing">Testing</option>
            <option value="Documentation">Documentation</option>
            <option value="Performance">Performance</option>
            <option value="Other">Other</option>
          </select>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className='px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="newtask">New</option>
          </select>
        </div>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full text-left'>
          <thead>
            <tr className='border-b border-gray-600'>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Employee</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Task</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Category</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Date</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Status</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={`${task.employeeId}-${task.id}`} className='border-b border-gray-700 hover:bg-gray-800'>
                <td className='py-3 px-4 text-gray-300'>{task.employeeName}</td>
                <td className='py-3 px-4 text-gray-300'>
                  <div>
                    <div className='font-medium'>{task.title}</div>
                    <div className='text-sm text-gray-400'>{task.description}</div>
                  </div>
                </td>
                <td className='py-3 px-4 text-gray-300'>{task.category}</td>
                <td className='py-3 px-4 text-gray-300'>{task.date}</td>
                <td className='py-3 px-4 text-gray-300'>
                  <select
                    value={Object.keys(task).find(key => task[key] === true && ['active', 'completed', 'failed', 'newtask'].includes(key)) || 'active'}
                    onChange={(e) => handleStatusChange(task.employeeId, task.id, e.target.value)}
                    className={`px-2 py-1 rounded text-white text-sm ${getStatusColor(Object.keys(task).find(key => task[key] === true && ['active', 'completed', 'failed', 'newtask'].includes(key)) || 'active')}`}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="newtask">New</option>
                  </select>
                </td>
                <td className='py-3 px-4'>
                  <div className='flex gap-2'>
                    <button
                      onClick={() => handleEditTask(task)}
                      className='bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-white text-sm'
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.employeeId, task.id)}
                      className='bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white text-sm'
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTasks.length === 0 && (
        <div className='text-center py-8 text-gray-400'>
          No tasks found with the selected filters.
        </div>
      )}

      {/* Edit Task Modal */}
      {editingTask && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-[#1c1c1c] p-6 rounded-lg w-full max-w-md'>
            <h3 className='text-lg font-semibold text-gray-300 mb-4'>Edit Task</h3>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)
              const updatedData = {
                title: formData.get('title'),
                description: formData.get('description'),
                category: formData.get('category'),
                date: formData.get('date')
              }
              handleSaveEdit(editingTask.employeeId, editingTask.id, updatedData)
            }}>
              <div className='space-y-4'>
                <div>
                  <label className='block text-sm text-gray-300 mb-1'>Title</label>
                  <input
                    type='text'
                    name='title'
                    defaultValue={editingTask.title}
                    required
                    className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  />
                </div>
                <div>
                  <label className='block text-sm text-gray-300 mb-1'>Description</label>
                  <textarea
                    name='description'
                    defaultValue={editingTask.description}
                    required
                    className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white h-20'
                  />
                </div>
                <div>
                  <label className='block text-sm text-gray-300 mb-1'>Category</label>
                  <select
                    name='category'
                    defaultValue={editingTask.category}
                    required
                    className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  >
                    <option value="Development">Development</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Operations">Operations</option>
                    <option value="Research">Research</option>
                    <option value="Customer Service">Customer Service</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Security">Security</option>
                    <option value="Procurement">Procurement</option>
                    <option value="Inventory">Inventory</option>
                    <option value="Safety">Safety</option>
                    <option value="Meetings">Meetings</option>
                    <option value="Reporting">Reporting</option>
                    <option value="Testing">Testing</option>
                    <option value="Documentation">Documentation</option>
                    <option value="Performance">Performance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className='block text-sm text-gray-300 mb-1'>Date</label>
                  <input
                    type='date'
                    name='date'
                    defaultValue={editingTask.date}
                    required
                    className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  />
                </div>
              </div>
              <div className='flex gap-2 mt-6'>
                <button
                  type='submit'
                  className='bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white'
                >
                  Save Changes
                </button>
                <button
                  type='button'
                  onClick={() => setEditingTask(null)}
                  className='bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded text-white'
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskManager 