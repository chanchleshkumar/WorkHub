import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { addEmployee, updateEmployee, deleteEmployee, getLocalStorage } from '../../utils/LocalStorage'

const EmployeeManager = () => {
  const [userData, setUserData] = useContext(AuthContext)
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [formData, setFormData] = useState({
    firstname: '',
    email: '',
    password: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (editingEmployee) {
      // Update existing employee
      const updated = updateEmployee(editingEmployee.id, formData)
      if (updated) {
        const { employees } = getLocalStorage()
        setUserData(employees)
        setEditingEmployee(null)
        setFormData({ firstname: '', email: '', password: '' })
        setShowForm(false)
        alert('Employee updated successfully!')
      } else {
        alert('Failed to update employee. Please try again.')
      }
    } else {
      // Add new employee
      const newEmployee = addEmployee(formData)
      if (newEmployee) {
        const { employees } = getLocalStorage()
        setUserData(employees)
        setFormData({ firstname: '', email: '', password: '' })
        setShowForm(false)
        alert('Employee added successfully!')
      } else {
        alert('Failed to add employee. Please try again.')
      }
    }

    setIsSubmitting(false)
  }

  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setFormData({
      firstname: employee.firstname,
      email: employee.email,
      password: employee.password
    })
    setShowForm(true)
  }

  const handleDelete = (employeeId) => {
    if (window.confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
      const updatedEmployees = deleteEmployee(employeeId)
      setUserData(updatedEmployees)
      alert('Employee deleted successfully!')
    }
  }

  const handleCancel = () => {
    setEditingEmployee(null)
    setFormData({ firstname: '', email: '', password: '' })
    setShowForm(false)
  }

  // Check if userData exists and is valid
  if (!userData || !Array.isArray(userData)) {
    return (
      <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <div className='text-center text-gray-400 py-8'>
          <p>No employee data available.</p>
        </div>
      </div>
    )
  }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-2xl font-bold text-gray-300'>Employee Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className='bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white'
        >
          Add New Employee
        </button>
      </div>

      {showForm && (
        <div className='mb-6 p-4 border border-gray-600 rounded'>
          <h3 className='text-lg font-semibold text-gray-300 mb-4'>
            {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          </h3>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              <div>
                <label className='block text-sm text-gray-300 mb-1'>First Name</label>
                <input
                  type='text'
                  name='firstname'
                  value={formData.firstname}
                  onChange={handleInputChange}
                  required
                  className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  placeholder='Enter first name'
                />
              </div>
              <div>
                <label className='block text-sm text-gray-300 mb-1'>Email</label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  placeholder='Enter email'
                />
              </div>
              <div>
                <label className='block text-sm text-gray-300 mb-1'>Password</label>
                <input
                  type='password'
                  name='password'
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className='w-full px-3 py-2 bg-transparent border border-gray-400 rounded text-white'
                  placeholder='Enter password'
                />
              </div>
            </div>
            <div className='flex gap-2'>
              <button
                type='submit'
                disabled={isSubmitting}
                className='bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white disabled:opacity-50'
              >
                {isSubmitting ? 'Saving...' : (editingEmployee ? 'Update Employee' : 'Add Employee')}
              </button>
              <button
                type='button'
                onClick={handleCancel}
                className='bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded text-white'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className='overflow-x-auto'>
        <table className='w-full text-left'>
          <thead>
            <tr className='border-b border-gray-600'>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Name</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Email</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Tasks</th>
              <th className='py-3 px-4 text-gray-300 font-semibold'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((employee) => (
              <tr key={employee.id} className='border-b border-gray-700 hover:bg-gray-800'>
                <td className='py-3 px-4 text-gray-300'>{employee.firstname}</td>
                <td className='py-3 px-4 text-gray-300'>{employee.email}</td>
                <td className='py-3 px-4 text-gray-300'>
                  <div className='flex gap-2'>
                    <span className='px-2 py-1 bg-blue-500 text-white text-xs rounded'>{employee.taskCount?.active || 0}</span>
                    <span className='px-2 py-1 bg-green-500 text-white text-xs rounded'>{employee.taskCount?.completed || 0}</span>
                    <span className='px-2 py-1 bg-red-500 text-white text-xs rounded'>{employee.taskCount?.failed || 0}</span>
                    <span className='px-2 py-1 bg-yellow-500 text-white text-xs rounded'>{employee.taskCount?.newtask || 0}</span>
                  </div>
                </td>
                <td className='py-3 px-4'>
                  <div className='flex gap-2'>
                    <button
                      onClick={() => handleEdit(employee)}
                      className='bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-white text-sm'
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(employee.id)}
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
    </div>
  )
}

export default EmployeeManager 