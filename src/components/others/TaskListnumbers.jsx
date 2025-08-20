import React from 'react'

const TaskListNumbers = ({ data }) => {
    // Check if data exists and has taskCount
    if (!data || !data.taskCount) {
        return (
            <div className='flex mt-10 justify-between gap-5 screen'>
                <div className='rounded-xl w-[45%] py-6 px-9 bg-green-500'>
                    <h2 className='text-3xl font-semibold'>0</h2>
                    <h3 className='text-2xl font-medium'>New Task</h3>
                </div>
                <div className='rounded-xl w-[45%] py-6 px-9 bg-blue-500'>
                    <h2 className='text-3xl font-semibold'>0</h2>
                    <h3 className='text-2xl font-medium'>Completed Task</h3>
                </div>
                <div className='rounded-xl w-[45%] py-6 px-9 bg-yellow-400'>
                    <h2 className='text-3xl font-semibold'>0</h2>
                    <h3 className='text-2xl font-medium'>Accepted Task</h3>
                </div>
                <div className='rounded-xl w-[45%] py-6 px-9 bg-violet-500'>
                    <h2 className='text-3xl font-semibold'>0</h2>
                    <h3 className='text-2xl font-medium'>Failed Task</h3>
                </div>
            </div>
        )
    }

    return (
        <div className='flex mt-10 justify-between gap-5 screen' key={`${data.id}-${data.taskCount.active}-${data.taskCount.completed}-${data.taskCount.failed}-${data.taskCount.newtask}`}>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-green-500'>
                <h2 className='text-3xl font-semibold'>{data.taskCount.newtask || 0}</h2>
                <h3 className='text-2xl font-medium'>New Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-blue-500'>
                <h2 className='text-3xl font-semibold'>{data.taskCount.completed || 0}</h2>
                <h3 className='text-2xl font-medium'>Completed Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-yellow-400'>
                <h2 className='text-3xl font-semibold'>{data.taskCount.active || 0}</h2>
                <h3 className='text-2xl font-medium'>Accepted Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-violet-500'>
                <h2 className='text-3xl font-semibold'>{data.taskCount.failed || 0}</h2>
                <h3 className='text-2xl font-medium'>Failed Task</h3>
            </div>
        </div>
    )
}

export default TaskListNumbers