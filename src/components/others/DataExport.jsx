import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { getLocalStorage, saveToLocalStorage, clearAllData, setLocalStorage } from '../../utils/LocalStorage'

const DataExport = () => {
  const [userData, setUserData] = useContext(AuthContext)
  const [importFile, setImportFile] = useState(null)
  const [isImporting, setIsImporting] = useState(false)

  const exportData = () => {
    try {
      const { employees, admin } = getLocalStorage()
      const exportData = {
        employees,
        admin,
        exportDate: new Date().toISOString(),
        version: '1.0'
      }

      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      
      const link = document.createElement('a')
      link.href = URL.createObjectURL(dataBlob)
      link.download = `employee-data-${new Date().toISOString().split('T')[0]}.json`
      link.click()
    } catch (error) {
      console.error('Export error:', error)
      alert('Failed to export data. Please try again.')
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/json') {
      setImportFile(file)
    } else {
      alert('Please select a valid JSON file.')
      e.target.value = null
    }
  }

  const importData = async () => {
    if (!importFile) return

    setIsImporting(true)
    try {
      const text = await importFile.text()
      const importedData = JSON.parse(text)

      // Validate the imported data structure
      if (!importedData.employees || !Array.isArray(importedData.employees)) {
        throw new Error('Invalid data format: employees array not found')
      }

      if (!importedData.admin || !Array.isArray(importedData.admin)) {
        throw new Error('Invalid data format: admin array not found')
      }

      // Save to local storage
      saveToLocalStorage('employees', importedData.employees)
      saveToLocalStorage('admin', importedData.admin)

      // Update context
      setUserData(importedData.employees)
      
      alert('Data imported successfully!')
      setImportFile(null)
      // Reset file input
      const fileInput = document.getElementById('file-input')
      if (fileInput) fileInput.value = ''
      
    } catch (error) {
      alert(`Error importing data: ${error.message}`)
    } finally {
      setIsImporting(false)
    }
  }

  const resetData = () => {
    if (window.confirm('Are you sure you want to reset all data? This will restore the default data and cannot be undone.')) {
      try {
        clearAllData()
        // Reinitialize with default data
        setLocalStorage()
        const { employees } = getLocalStorage()
        setUserData(employees)
        alert('Data reset to default values!')
      } catch (error) {
        console.error('Reset error:', error)
        alert('Failed to reset data. Please try again.')
      }
    }
  }

  const getDataStats = () => {
    try {
      const { employees } = getLocalStorage()
      if (!employees || !Array.isArray(employees)) {
        return {
          totalEmployees: 0,
          totalTasks: 0,
          activeTasks: 0,
          completedTasks: 0,
          failedTasks: 0,
          newTasks: 0
        }
      }

      const totalEmployees = employees.length
      const totalTasks = employees.reduce((sum, emp) => sum + (emp.tasks?.length || 0), 0)
      const activeTasks = employees.reduce((sum, emp) => sum + (emp.taskCount?.active || 0), 0)
      const completedTasks = employees.reduce((sum, emp) => sum + (emp.taskCount?.completed || 0), 0)
      const failedTasks = employees.reduce((sum, emp) => sum + (emp.taskCount?.failed || 0), 0)
      const newTasks = employees.reduce((sum, emp) => sum + (emp.taskCount?.newtask || 0), 0)

      return {
        totalEmployees,
        totalTasks,
        activeTasks,
        completedTasks,
        failedTasks,
        newTasks
      }
    } catch (error) {
      console.error('Stats error:', error)
      return {
        totalEmployees: 0,
        totalTasks: 0,
        activeTasks: 0,
        completedTasks: 0,
        failedTasks: 0,
        newTasks: 0
      }
    }
  }

  const stats = getDataStats()

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <h2 className='text-2xl font-bold text-gray-300 mb-6'>Data Management</h2>
      
      {/* Data Statistics */}
      <div className='grid grid-cols-2 md:grid-cols-6 gap-4 mb-6'>
        <div className='bg-blue-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.totalEmployees}</div>
          <div className='text-sm text-blue-100'>Employees</div>
        </div>
        <div className='bg-green-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.totalTasks}</div>
          <div className='text-sm text-green-100'>Total Tasks</div>
        </div>
        <div className='bg-yellow-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.activeTasks}</div>
          <div className='text-sm text-yellow-100'>Active</div>
        </div>
        <div className='bg-emerald-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.completedTasks}</div>
          <div className='text-sm text-emerald-100'>Completed</div>
        </div>
        <div className='bg-red-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.failedTasks}</div>
          <div className='text-sm text-red-100'>Failed</div>
        </div>
        <div className='bg-purple-600 p-4 rounded text-center'>
          <div className='text-2xl font-bold text-white'>{stats.newTasks}</div>
          <div className='text-sm text-purple-100'>New</div>
        </div>
      </div>

      {/* Export Section */}
      <div className='bg-gray-800 p-4 rounded mb-6'>
        <h3 className='text-lg font-semibold text-gray-300 mb-3'>Export Data</h3>
        <p className='text-gray-400 mb-3'>Download all your data as a JSON file for backup purposes.</p>
        <button
          onClick={exportData}
          className='bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white'
        >
          Export Data
        </button>
      </div>

      {/* Import Section */}
      <div className='bg-gray-800 p-4 rounded mb-6'>
        <h3 className='text-lg font-semibold text-gray-300 mb-3'>Import Data</h3>
        <p className='text-gray-400 mb-3'>Import data from a previously exported JSON file. This will replace all current data.</p>
        <div className='flex gap-4 items-center'>
          <input
            id='file-input'
            type='file'
            accept='.json'
            onChange={handleFileChange}
            className='text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600'
          />
          <button
            onClick={importData}
            disabled={!importFile || isImporting}
            className='bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isImporting ? 'Importing...' : 'Import Data'}
          </button>
        </div>
      </div>

      {/* Reset Section */}
      <div className='bg-gray-800 p-4 rounded'>
        <h3 className='text-lg font-semibold text-gray-300 mb-3'>Reset Data</h3>
        <p className='text-gray-400 mb-3'>Reset all data to default values. This action cannot be undone.</p>
        <button
          onClick={resetData}
          className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white'
        >
          Reset to Default
        </button>
      </div>
    </div>
  )
}

export default DataExport 