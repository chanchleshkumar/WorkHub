import React, { useState } from "react";

const Signup = ({ handleSignup, switchToLogin }) => {
  const [formData, setFormData] = useState({
    firstname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 3) {
      setError('Password must be at least 3 characters');
      return;
    }

    handleSignup(formData);
  };

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form onSubmit={handleSubmit} className='flex flex-col items-center justify-center'>
          <h2 className='text-2xl font-bold text-emerald-600 mb-6'>Create Account</h2>
          
          <input
            value={formData.firstname}
            onChange={(e) => setFormData({...formData, firstname: e.target.value})}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="text"
            placeholder='Enter your first name'
          />
          
          <input
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="email"
            placeholder='Enter your email'
          />
          
          <input
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="password"
            placeholder='Enter password'
          />
          
          <input
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="password"
            placeholder='Confirm password'
          />
          
          {error && <p className='text-red-500 text-sm mb-3'>{error}</p>}
          
          <button className='mt-3 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full'>
            Sign Up
          </button>
          
          <button
            type="button"
            onClick={switchToLogin}
            className='mt-4 text-emerald-600 hover:text-emerald-700 text-sm underline'
          >
            Already have an account? Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup; 