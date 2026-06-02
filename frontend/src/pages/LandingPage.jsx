import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { TrendingUp, Target, Award, Zap, ChevronRight, Activity, Brain, Shield } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const LandingPage = () => {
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

  const features = [
    {
      icon: <Activity className="text-emerald-400" size={32} />,
      title: "Habit Tracking",
      description: "Build lasting routines with our visual streak tracking and daily reminders. Watch your consistency grow over time."
    },
    {
      icon: <Brain className="text-purple-400" size={32} />,
      title: "Skill Trees",
      description: "Level up your real-life abilities just like in a video game. Gain XP, unlock achievements, and visualize your mastery."
    },
    {
      icon: <Target className="text-blue-400" size={32} />,
      title: "Goal Setting",
      description: "Break down ambitious life goals into actionable steps. Track your progress and stay motivated with deadlines."
    },
    {
      icon: <Award className="text-yellow-400" size={32} />,
      title: "Gamification",
      description: "Earn badges, level up your character profile, and get rewarded for consistency. Turn self-improvement into a game you can't stop playing."
    }
  ];

  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-primary" size={28} />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            CompoundingLife
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-gray-300 hover:text-white font-medium transition-colors">
            Log In
          </Link>
          <Link to="/register" className="bg-primary hover:bg-primary-dark text-dark px-5 py-2 rounded-lg font-bold transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(74,222,128,0.3)] hover:shadow-[0_0_25px_rgba(74,222,128,0.5)]">
            Start Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-6 pt-20 pb-32 relative">
        {/* Background Effects */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-lighter border border-gray-800 mb-8">
            <Zap className="text-yellow-400" size={16} />
            <span className="text-sm font-medium text-gray-300">Level up your reality</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Turn self-improvement into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">multiplayer game.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Track habits, master skills, and achieve goals. Gain XP for every positive action and watch your character—you—level up.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-dark rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(74,222,128,0.4)]">
              Create Your Character
              <ChevronRight size={20} />
            </Link>
            <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-dark-lighter border border-gray-700 hover:border-gray-500 rounded-xl font-bold text-lg transition-all text-gray-300 hover:text-white">
              Explore Features
            </a>
          </div>
        </div>

        {/* Dashboard Preview (Abstract) */}
        <div className="mt-24 relative max-w-5xl mx-auto z-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-30 blur rounded-2xl"></div>
          <div className="relative rounded-2xl bg-dark border border-gray-800 p-2 overflow-hidden shadow-2xl">
            <div className="rounded-xl border border-gray-800 bg-dark-lighter p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-2xl border-2 border-dark">
                    🧙‍♂️
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Lvl 12 Wanderer</h3>
                    <div className="w-48 h-2 bg-dark rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-primary w-3/4"></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">2,450 / 3,000 XP to next level</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Morning Run', color: 'bg-emerald-500', w: 'w-full' },
                    { name: 'Read 20 Pages', color: 'bg-purple-500', w: 'w-4/5' },
                    { name: 'Meditate', color: 'bg-blue-500', w: 'w-1/2' },
                  ].map((h, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded border border-gray-600 flex items-center justify-center bg-dark">
                        {i === 0 && <CheckCircle className="text-primary" size={14} />}
                      </div>
                      <span className="text-sm text-gray-300 w-28">{h.name}</span>
                      <div className="flex-1 h-2 bg-dark rounded-full overflow-hidden">
                        <div className={`h-full ${h.color} opacity-80 ${h.w}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
                <div className="bg-dark rounded-lg p-4 border border-gray-800 text-center">
                  <Flame className="text-orange-500 mx-auto mb-2" size={24} />
                  <div className="text-2xl font-bold">14</div>
                  <div className="text-xs text-gray-400">Day Streak</div>
                </div>
                <div className="bg-dark rounded-lg p-4 border border-gray-800 text-center">
                  <Award className="text-yellow-400 mx-auto mb-2" size={24} />
                  <div className="text-2xl font-bold">8</div>
                  <div className="text-xs text-gray-400">Badges</div>
                </div>
                <div className="col-span-2 bg-dark rounded-lg p-4 border border-gray-800">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Coding Skill</span>
                    <span className="text-xs text-primary">Lvl 5</span>
                  </div>
                  <div className="w-full h-1.5 bg-dark-lighter rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="bg-dark-lighter py-24 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Master your life, <span className="text-primary">one quest at a time.</span></h2>
            <p className="text-gray-400 text-lg">CompoundingLife uses proven game mechanics to make personal growth addictive and rewarding.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-dark p-8 rounded-2xl border border-gray-800 hover:border-gray-600 transition-colors">
                <div className="mb-6 bg-dark-lighter inline-block p-4 rounded-xl border border-gray-800">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-lighter to-dark z-0" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to start your adventure?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of others who are turning their daily routines into epic quests. Your future self is waiting.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-dark rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(74,222,128,0.4)]">
            <Shield size={20} />
            Join CompoundingLife
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 bg-dark relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-gray-500" size={20} />
            <span className="text-gray-400 font-medium">CompoundingLife</span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CompoundingLife. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Mini icons for the preview
const CheckCircle = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const Flame = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>
);

export default LandingPage;
