import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { updateTask, getLocalStorage } from '../../utils/LocalStorage'

const Failedtask = ({ data, employeeId, onDataChange }) => {
  const [userData, setUserData] = useContext(AuthContext)

  const handleRetryTask = () => {
    // Reset all status flags and set as active
    const updatedTaskData = {
      active: true,
      completed: false,
      failed: false,
      newtask: false
    }

    const updated = updateTask(employeeId, data.id, updatedTaskData)
    if (updated) {
      const { employees } = getLocalStorage()
      setUserData(employees)
      
      // Trigger UI update in parent component
      if (onDataChange) {
        onDataChange()
      }
      
      alert('Task retry initiated!')
    }
  }

  return (
    <div className='flex-shrink-0 h-full w-[454px] p-5 bg-red-500 rounded-xl'>
      <div className='flex justify-between items-centre'>
        <h3 className='bg-purple-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
        <h4 className='text-sm'>{data.date}</h4>
      </div>
      <h2 className='mt-5 text-3xl font-semibold'>{data.title}</h2>
      <p className='text-medium mt-2'>
        {data.description}
      </p>
      <div className='flex justify-center mt-4'>
        <button 
          onClick={handleRetryTask}
          className='bg-yellow-600 hover:bg-yellow-700 py-2 px-4 text-sm font-medium rounded transition-colors'
        >
          Retry Task
        </button>
      </div>
    </div>
  )
}

export default Failedtask