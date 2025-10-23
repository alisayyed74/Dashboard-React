import React, { useState } from 'react'

// Sample activity data
const activities = [
  { id: 1, type: 'order', message: 'New order #OD1717 placed', time: '5 mins ago', status: 'success' },
  { id: 2, type: 'login', message: 'John Doe logged in', time: '10 mins ago', status: 'info' },
  { id: 3, type: 'stock', message: 'Low stock alert: iPhone 12', time: '30 mins ago', status: 'warning' },
  { id: 4, type: 'order', message: 'Order #OD1713 canceled', time: '1 hour ago', status: 'danger' },
  { id: 5, type: 'login', message: 'Jane Smith logged in', time: '2 hours ago', status: 'info' },
]

// Status badge colors
const getStatusColor = (status) => {
  switch (status) {
    case 'success':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
    case 'info':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    case 'warning':
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 'danger':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800/30 dark:text-slate-400'
  }
}

function ActivityFeed() {
  const [showActivities, setShowActivities] = useState(false)

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Activity Feed</h3>
        <button
          onClick={() => setShowActivities(!showActivities)}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          {showActivities ? 'Hide' : 'View All'}
        </button>
      </div>

      {/* Activity List */}
      {showActivities && (
        <ul className="space-y-3">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex flex-col">
                <span className="text-sm text-slate-700 dark:text-slate-300">{activity.message}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</span>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(activity.status)}`}>
                {activity.status.toUpperCase()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ActivityFeed
