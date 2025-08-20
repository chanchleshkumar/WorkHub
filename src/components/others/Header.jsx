import React from 'react'

const Header = (props) => {
    const logOutUser = () => {
        localStorage.removeItem('loggedInUser')
        props.changeUser()
    }

    // Get username - admin has no data, employees have data.firstname
    const getUsername = () => {
        if (props.data && props.data.firstname) {
            return props.data.firstname
        }
        return 'Admin'
    }

    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium'>Hello <br /> 
                <span className='text-3xl font-semibold'>{getUsername()}👋</span>
            </h1>

            <button 
                onClick={logOutUser} 
                className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-lg hover:bg-red-700 transition-colors'
            >
                Log Out
            </button>
        </div>
    )
}

export default Header