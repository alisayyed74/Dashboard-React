import React, { useState } from 'react'

// Sample transaction data
const transactions = [
  { id: '#TX1001', customer: 'John Doe', method: 'Credit Card', amount: 799, status: 'completed', date: '2025-10-20' },
  { id: '#TX1002', customer: 'Jane Smith', method: 'PayPal', amount: 599, status: 'pending', date: '2025-10-21' },
  { id: '#TX1003', customer: 'Mike Johnson', method: 'Credit Card', amount: 1200, status: 'completed', date: '2025-10-22' },
  { id: '#TX1004', customer: 'Emily Davis', method: 'Bank Transfer', amount: 450, status: 'failed', date: '2025-10-22' },
  { id: '#TX1005', customer: 'David Wilson', method: 'Credit Card', amount: 950, status: 'completed', date: '2025-10-23' },
]

// Status badge styles
const getStatusClass = (status) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'failed':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-800/30 dark:text-gray-400'
  }
}

function RecentTransactions() {
  const [showTransactions, setShowTransactions] = useState(false)

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Transactions</h3>
        <button
          onClick={() => setShowTransactions(!showTransactions)}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 text-sm font-medium"
        >
          {showTransactions ? 'Hide' : 'View All'}
        </button>
      </div>

      {/* Table */}
      {showTransactions && (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/50">
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Transaction ID</th>
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Customer</th>
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Method</th>
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Amount</th>
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="border-t border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="p-3 text-sm text-slate-700 dark:text-slate-300 font-medium">{tx.id}</td>
                  <td className="p-3 text-sm text-slate-700 dark:text-slate-300">{tx.customer}</td>
                  <td className="p-3 text-sm text-slate-700 dark:text-slate-300">{tx.method}</td>
                  <td className="p-3 text-sm text-slate-700 dark:text-slate-300">${tx.amount.toLocaleString()}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center justify-center px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(tx.status)}`}>
                      {tx.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-slate-500 dark:text-slate-400">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default RecentTransactions
