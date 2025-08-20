import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { updateTask, getLocalStorage } from '../../utils/LocalStorage'

const NewTask = ({ data, employeeId, onDataChange }) => {
  const [userData, setUserData] = useContext(AuthContext)

  const handleAcceptTask = () => {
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
      
      alert('Task accepted and marked as active!')
    }
  }

  return (
    <div className='flex-shrink-0 h-full w-[454px] p-5 bg-blue-500 rounded-xl'>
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
          onClick={handleAcceptTask}
          className='bg-green-600 hover:bg-green-700 py-2 px-4 text-sm font-medium rounded transition-colors'
        >
          Accept Task
        </button>
      </div>
    </div>
  )
}

export default NewTask