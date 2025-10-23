import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function RevenueChart() {
  const data = [
    { month: 'Jan', revenue: 7000, expenses: 2400 },
    { month: 'Feb', revenue: 6000, expenses: 1398 },
    { month: 'Mar', revenue: 8000, expenses: 3800 },
    { month: 'Apr', revenue: 7500, expenses: 4200 },
    { month: 'May', revenue: 6800, expenses: 3500 },
    { month: 'Jun', revenue: 7200, expenses: 4000 },
    { month: 'Jul', revenue: 8000, expenses: 4300 },
    { month: 'Aug', revenue: 9000, expenses: 4800 },
    { month: 'Sep', revenue: 8500, expenses: 4200 },
    { month: 'Oct', revenue: 9500, expenses: 5000 },
    { month: 'Nov', revenue: 8800, expenses: 4700 },
    { month: 'Dec', revenue: 9200, expenses: 4900 },
  ]

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-bl-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">Revenue Chart</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly revenue and expenses
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
            <span className="text-sm text-slate-600 dark:text-slate-400">Revenue</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-slate-400 to-slate-600 rounded-full"></div>
            <span className="text-sm text-slate-600 dark:text-slate-400">Expenses</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.7} />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#475569" stopOpacity={0.7} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, '']}
            />

            {/* Revenue (Blue - Higher) */}
            <Bar dataKey="revenue" fill="url(#colorRevenue)" barSize={18} radius={[6, 6, 0, 0]} />

            {/* Expenses (Slate - Shorter) */}
            <Bar dataKey="expenses" fill="url(#colorExpenses)" barSize={18} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart
