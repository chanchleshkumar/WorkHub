
import React,{ useContext,useEffect,useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import {AuthContext} from './context/AuthProvider'
import { addEmployee } from './utils/LocalStorage'

const App = () => {
  const [user,setUser]=useState(null)
  const [loggedInUserData,setLoggedInUserData]=useState(null)
  const [userData,setUserData,refreshUserData,isLoading] =useContext(AuthContext)
  
  useEffect(()=>{
    const loggedInUser=localStorage.getItem('loggedInUser')
    if(loggedInUser){
      const userData=JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  },[])

  // Refresh logged-in user data when context changes
  useEffect(() => {
    if (user === 'employees' && loggedInUserData && userData) {
      const updatedEmployee = userData.find(emp => emp.id === loggedInUserData.id)
      if (updatedEmployee) {
        setLoggedInUserData(updatedEmployee)
        // Update localStorage with updated user data
        localStorage.setItem('loggedInUser', JSON.stringify({role: 'employees', data: updatedEmployee}))
      }
    }
  }, [userData, user, loggedInUserData])

  const handleLogin=(email,password)=>{
    // Check admin first
    if(email==='admin@me.com' && password==='123'){
      setUser('admin')
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
      return
    }
    
    // Check employees - ensure userData is loaded
    if(userData && userData.length > 0){
      const employee=userData.find((e)=>email===e.email && e.password===password)
      if(employee){
        setUser('employees')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employees',data:employee}))
        return
      }
    }
    
    // If we get here, credentials are invalid
    alert("Invalid credentials. Please check your email and password.")
  }

  const handleSignup = (signupData) => {
    try {
      // Check if email already exists
      if(userData && userData.find(emp => emp.email === signupData.email)) {
        alert('An account with this email already exists. Please use a different email or log in.');
        return;
      }

      // Add new employee
      const newEmployee = addEmployee(signupData);
      
      // Update the context and refresh data
      refreshUserData();
      
      // Auto-login the new user
      setUser('employees');
      setLoggedInUserData(newEmployee);
      localStorage.setItem('loggedInUser', JSON.stringify({role: 'employees', data: newEmployee}));
      
      alert('Account created successfully! Welcome to the team.');
    } catch (error) {
      console.error('Signup error:', error);
      alert('Failed to create account. Please try again.');
    }
  }

  const handleLogout = () => {
    setUser(null);
    setLoggedInUserData(null);
    localStorage.removeItem('loggedInUser');
  }

  // Show loading state while context is initializing
  if (isLoading) {
    return (
      <div className='flex h-screen w-screen items-center justify-center'>
        <div className='text-emerald-600 text-xl'>Loading...</div>
      </div>
    );
  }
  
  return (
    <>
      {!user ? <Login handleLogin={handleLogin} handleSignup={handleSignup} /> : ''}
      {user === 'admin' ? <AdminDashboard changeUser={handleLogout} /> : (user === 'employees' ? <EmployeeDashboard changeUser={handleLogout} data={loggedInUserData} /> : null)}
    </>
  );
};

export default App;



