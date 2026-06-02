import React, { useState } from 'react';
import { registerUser } from '../../api/authApi';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setAuth } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const data = await registerUser({ username, email, password });
      setAuth(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500 bg-red-500/10 p-3 rounded-lg text-sm">{error}</div>}
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1">Username</label>
        <input 
          type="text" 
          required 
          className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
          value={username} 
          onChange={e => setUsername(e.target.value)} 
        />
      </div>
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1">Email</label>
        <input 
          type="email" 
          required 
          className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
          value={email} 
          onChange={e => setEmail(e.target.value)} 
        />
      </div>
      <div>
        <label className="block text-gray-300 text-sm font-medium mb-1">Password</label>
        <input 
          type="password" 
          required 
          className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
          value={password} 
          onChange={e => setPassword(e.target.value)} 
        />
      </div>
      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary-dark text-dark font-bold py-2 rounded-lg transition-colors disabled:opacity-50"
      >
        {isLoading ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  );
};

export default RegisterForm;
