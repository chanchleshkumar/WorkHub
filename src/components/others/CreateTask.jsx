import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { createTask, getEmployees } from '../../utils/apiService'

const CreateTask = () => {
    const [userData, setUserData] = useContext(AuthContext)

    const [title, setTaskTitle] = useState('')
    const [description, setTaskDescription] = useState('')
    const [date, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Check if userData exists and is valid
    if (!userData || !Array.isArray(userData) || userData.length === 0) {
        return (
            <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
                <div className='text-center text-gray-400 py-8'>
                    <p>No employee data available. Please add employees first.</p>
                </div>
            </div>
        )
    }

    const submitHandler = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Find the employee by name
        const targetEmployee = userData.find(emp => emp.firstname === asignTo)

        if (!targetEmployee) {
            alert("Employee not found. Please enter a valid employee name.")
            setIsSubmitting(false)
            return
        }

        // Create new task data
        const newTaskData = {
            title,
            description,
            date,
            category
        }

        try {
            // Add task using API
            const newTask = await createTask(targetEmployee._id, newTaskData)

            if (newTask) {
                // Update the context with fresh data from API
                const employees = await getEmployees()
                setUserData(employees)

                // Reset form
                setTaskTitle('')
                setCategory('')
                setAsignTo('')
                setTaskDate('')
                setTaskDescription('')

                alert("Task created successfully!")
            } else {
                alert("Failed to create task. Please try again.")
            }
        } catch (error) {
            alert("Error creating task: " + error.message)
        }

        setIsSubmitting(false)
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-base text-gray-300 mb-0.5'>Task Title</h3>
                        <input
                            value={title}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            required
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type="text"
                            placeholder='Make a UI design'
                        />
                    </div>
                    <div>
                        <h3 className='text-base text-gray-300 mb-0.5'>Date</h3>
                        <input
                            value={date}
                            onChange={(e) => setTaskDate(e.target.value)}
                            required
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type="date"
                        />
                    </div>
                    <div>
                        <h3 className='text-base text-gray-300 mb-0.5'>Assign to</h3>
                        <select
                            value={asignTo}
                            onChange={(e) => setAsignTo(e.target.value)}
                            required
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-gray-800 border border-gray-400 mb-4 text-white'
                        >
                            <option value="" className="text-gray-400">Select Employee</option>
                            {userData && userData.map((emp) => (
                                <option key={emp._id} value={emp.firstname} className="text-black">
                                    {emp.firstname}
                                </option>
                            ))}
                        </select>

                    </div>
                    <div>
                        <h3 className='text-base text-gray-300 mb-0.5'>Category</h3>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-gray-800 border border-gray-400 mb-4 text-white'
                        >
                            <option value="">Select Category</option>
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
                </div>
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-base text-gray-300 mb-0.5'>Description</h3>
                    <textarea
                        value={description}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        required
                        className="w-full h-44 text-semibold py-2 px-4 rounded outline-none bg-transparent border border-gray-400 text-white"
                        placeholder="Enter task description..."
                    />
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className='w-2/5 ml-auto bg-emerald-500 py-3 hover:bg-emerald-600 px-5 py-2 px-4 rounded text-base mt-4 disabled:opacity-50 disabled:cursor-not-allowed text-white'
                >
                    {isSubmitting ? 'Creating...' : 'Create Task'}
                </button>
            </form>
        </div>
    )
}

export default CreateTask