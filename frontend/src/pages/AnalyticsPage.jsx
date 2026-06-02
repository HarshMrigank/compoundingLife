import React from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Activity, TrendingUp, Calendar, Target } from 'lucide-react';
import Card from '../components/ui/Card';

const AnalyticsPage = () => {
  // Mock Data
  const weeklyData = [
    { name: 'Mon', xp: 120, tasks: 4 },
    { name: 'Tue', xp: 250, tasks: 7 },
    { name: 'Wed', xp: 180, tasks: 5 },
    { name: 'Thu', xp: 300, tasks: 8 },
    { name: 'Fri', xp: 150, tasks: 3 },
    { name: 'Sat', xp: 420, tasks: 12 },
    { name: 'Sun', xp: 380, tasks: 9 },
  ];

  const skillDistribution = [
    { name: 'Coding', value: 400, color: '#3b82f6' },
    { name: 'Fitness', value: 300, color: '#10b981' },
    { name: 'Reading', value: 300, color: '#8b5cf6' },
    { name: 'Music', value: 200, color: '#f59e0b' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark border border-gray-700 p-3 rounded-lg shadow-xl">
          <p className="text-white font-bold mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Analytics</h1>
          <p className="text-gray-400">Track your compounding growth over time.</p>
        </div>
        <select className="bg-dark-lighter border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>This Year</option>
          <option>All Time</option>
        </select>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4 p-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-gray-400 text-sm font-medium">Total XP Gained</div>
            <div className="text-2xl font-bold text-white">1,800</div>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Activity size={24} />
          </div>
          <div>
            <div className="text-gray-400 text-sm font-medium">Actions Completed</div>
            <div className="text-2xl font-bold text-white">48</div>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <Calendar size={24} />
          </div>
          <div>
            <div className="text-gray-400 text-sm font-medium">Most Active Day</div>
            <div className="text-2xl font-bold text-white">Saturday</div>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
            <Target size={24} />
          </div>
          <div>
            <div className="text-gray-400 text-sm font-medium">Goal Completion</div>
            <div className="text-2xl font-bold text-white">65%</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* XP Progress Chart */}
        <Card className="flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">XP Growth (Past Week)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="xp" 
                  name="XP Earned"
                  stroke="#4ade80" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#dark', stroke: '#4ade80', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#4ade80' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Tasks Completed Bar Chart */}
        <Card className="flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">Daily Actions</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="tasks" 
                  name="Tasks Completed" 
                  fill="#3b82f6" 
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Skill Distribution */}
        <Card className="flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">XP by Skill Category</h3>
          <div className="flex-1 flex items-center justify-center min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {skillDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {skillDistribution.map((skill, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: skill.color }}></div>
                <span className="text-sm text-gray-400">{skill.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Consistency Calendar (Placeholder) */}
        <Card className="flex flex-col h-[400px]">
          <h3 className="text-lg font-bold text-white mb-6">Activity Heatmap</h3>
          <div className="flex-1 flex flex-col justify-center items-center opacity-50">
            <Calendar size={48} className="text-gray-600 mb-4" />
            <p className="text-gray-400 text-center max-w-xs">
              Detailed heatmap visualization will be unlocked as you log more data.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
