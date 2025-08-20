import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import Failedtask from './Failedtask'

const TaskList = ({ data, onDataChange }) => {
    console.log('TaskList data:', data);
    
    // Check if data exists and has tasks
    if (!data || !data.tasks || !Array.isArray(data.tasks)) {
        return (
            <div className='h-[55%] overflow-x-auto flex items-center justify-center gap-5 flex-nowrap w-full py-5 mt-10'>
                <div className='text-gray-400 text-center'>
                    <p>No tasks available</p>
                </div>
            </div>
        )
    }

    return (
        <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} employeeId={data.id} onDataChange={onDataChange} />
                }
                if (elem.newtask) {
                    return <NewTask key={idx} data={elem} employeeId={data.id} onDataChange={onDataChange} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} employeeId={data.id} onDataChange={onDataChange} />
                }
                if (elem.failed) {
                    return <Failedtask key={idx} data={elem} employeeId={data.id} onDataChange={onDataChange} />
                }
                return null; // Handle cases where task doesn't match any status
            })}
        </div>
    )
}

export default TaskList