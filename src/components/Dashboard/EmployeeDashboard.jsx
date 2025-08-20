import React, { useContext, useEffect, useState } from 'react'
import Header from '../others/Header'
import TaskListNumbers from '../others/TaskListnumbers'
import TaskList from '../TaskList/TaskList'
import { AuthContext } from '../../context/AuthProvider'
import { getLocalStorage } from '../../utils/LocalStorage'

const EmployeeDashboard = (props) => {
    const [userData, setUserData, refreshUserData] = useContext(AuthContext)
    const [currentEmployeeData, setCurrentEmployeeData] = useState(props.data)

    // Update local state when props change or context updates
    useEffect(() => {
        if (props.data) {
            setCurrentEmployeeData(props.data)
        }
    }, [props.data])

    // Refresh employee data when context changes
    useEffect(() => {
        if (userData && props.data) {
            const updatedEmployee = userData.find(emp => emp.id === props.data.id)
            if (updatedEmployee) {
                setCurrentEmployeeData(updatedEmployee)
            }
        }
    }, [userData, props.data])

    // Function to refresh data
    const handleDataRefresh = () => {
        // Get fresh data from localStorage
        const { employees } = getLocalStorage()
        if (employees) {
            setUserData(employees)
            
            // Find and update current employee data
            const updatedEmployee = employees.find(emp => emp.id === props.data.id)
            if (updatedEmployee) {
                setCurrentEmployeeData(updatedEmployee)
            }
        }
    }

    return (
        <div className='p-10 bg-[#1C1C1C] h-screen'>
            <Header changeUser={props.changeUser} data={currentEmployeeData} />
            <TaskListNumbers data={currentEmployeeData} />
            <TaskList data={currentEmployeeData} onDataChange={handleDataRefresh} />
        </div>
    )
}

export default EmployeeDashboard