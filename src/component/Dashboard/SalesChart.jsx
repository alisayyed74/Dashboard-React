import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Electronics', value: 37, color: '#3b82f6' },
  { name: 'Clothing', value: 25, color: '#f97316' },
  { name: 'Accessories', value: 20, color: '#14b8a6' },
  { name: 'Others', value: 10, color: '#facc15' },
];

function SalesChart() {
  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-xl transition-all duration-300'>
      <div className='mb-6'>
        <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Sales by Category</h3>
        <p className='text-sm text-slate-500 dark:text-slate-400'>
          Product Distribution Overview
        </p>
      </div>

      <div className='h-64'>
        <ResponsiveContainer width='100%' height='100%'>
          <PieChart>
            <Pie
              data={data}
              dataKey='value'
              cx='50%'
              cy='50%'
              outerRadius={90}
              innerRadius={50}
              paddingAngle={3}
              labelLine={false}
              isAnimationActive
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Legend verticalAlign='bottom' height={36} iconType='circle' />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className='space-y-3 mt-4'>
        {data.map((item, index) => (
          <div className='flex items-center justify-between' key={index}>
            <div className='flex items-center space-x-3'>
              <div className='w-3 h-3 rounded-full' style={{ backgroundColor: item.color }} />
              <span className='text-sm text-slate-600 dark:text-slate-400'>{item.name}</span>
            </div>
            <div className='text-sm font-semibold text-slate-800 dark:text-white'>{item.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SalesChart;
