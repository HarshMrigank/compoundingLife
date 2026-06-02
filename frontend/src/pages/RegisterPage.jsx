import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { TrendingUp, ArrowLeft } from 'lucide-react';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../hooks/useAuth';

const RegisterPage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to dashboard if already logged in
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-dark flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[100px]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex items-center text-gray-400 hover:text-white transition-colors mb-6 mx-auto w-fit">
          <ArrowLeft size={16} className="mr-2" />
          Back to Home
        </Link>
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-dark-lighter border border-gray-800 rounded-2xl shadow-xl">
            <TrendingUp className="text-primary" size={36} />
          </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-white">
          Create Your Character
        </h2>
        <p className="mt-2 text-center text-sm text-gray-400">
          Join CompoundingLife and start leveling up today.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <RegisterForm />
        
        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-primary-light transition-colors">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
