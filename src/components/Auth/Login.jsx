
import React, { useState } from "react";
import Signup from "./Signup";

const Login = ({ handleLogin, handleSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSignup, setShowSignup] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  if (showSignup) {
    return <Signup handleSignup={handleSignup} switchToLogin={() => setShowSignup(false)} />;
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form onSubmit={submitHandler} className='flex flex-col items-center justify-center'>
          <h2 className='text-2xl font-bold text-emerald-600 mb-6'>Welcome Back</h2>
          
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="email"
            placeholder='Enter your email'
          />
          
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400 mb-3'
            type="password"
            placeholder='Enter password'
          />
          
          <button className='mt-3 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full'>
            Log in
          </button>
          
          <button
            type="button"
            onClick={() => setShowSignup(true)}
            className='mt-4 text-emerald-600 hover:text-emerald-700 text-sm underline'
          >
            Don't have an account? Sign up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
