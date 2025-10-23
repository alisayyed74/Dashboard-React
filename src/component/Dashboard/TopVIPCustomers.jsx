import React, { useState } from 'react'
import { Star } from 'lucide-react'

// Sample data
const topCustomers = [
  { name: 'John Doe', orders: 24, revenue: 12000 },
  { name: 'Jane Smith', orders: 18, revenue: 9500 },
  { name: 'Mike Johnson', orders: 15, revenue: 7800 },
  { name: 'Emily Davis', orders: 12, revenue: 6200 },
]

const vipCustomers = [
  { name: 'Sarah Brown', orders: 35, revenue: 18000 },
  { name: 'David Wilson', orders: 28, revenue: 14500 },
  { name: 'Anna Lee', orders: 22, revenue: 12000 },
]

function TopVIPCustomers() {
  const [showTop, setShowTop] = useState(false)
  const [showVIP, setShowVIP] = useState(false)

  return (
    <div className="space-y-6">
      {/* Top Customers */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Top Customers</h3>
          <button
            onClick={() => setShowTop(!showTop)}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 text-sm font-medium"
          >
            {showTop ? 'Hide' : 'View All'}
          </button>
        </div>

        {showTop && (
          <ul className="space-y-3">
            {topCustomers.map((customer, index) => (
              <li
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{customer.name}</span>
                </div>
                <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                  <span>Orders: {customer.orders}</span>
                  <span>Revenue: ${customer.revenue.toLocaleString()}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* VIP Customers */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            VIP Customers <Star size={18} className="text-yellow-500" />
          </h3>
          <button
            onClick={() => setShowVIP(!showVIP)}
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 text-sm font-medium"
          >
            {showVIP ? 'Hide' : 'View All'}
          </button>
        </div>

        {showVIP && (
          <ul className="space-y-3">
            {vipCustomers.map((customer, index) => (
              <li
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{customer.name}</span>
                </div>
                <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                  <span>Orders: {customer.orders}</span>
                  <span>Revenue: ${customer.revenue.toLocaleString()}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default TopVIPCustomers
