import React, { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';

const recentOrders = [
  { id: '#OD1711', customer: 'John Doe', product: 'iPhone 12', amount: '$799', status: 'completed', date: '2023-10-01' },
  { id: '#OD1712', customer: 'Jane Smith', product: 'Samsung Galaxy S21', amount: '$699', status: 'pending', date: '2023-10-02' },
  { id: '#OD1713', customer: 'Mike Johnson', product: 'Google Pixel 5', amount: '$599', status: 'canceled', date: '2023-10-03' },
  { id: '#OD1714', customer: 'Emily Davis', product: 'Clothes', amount: '$729', status: 'completed', date: '2023-10-04' },
];

const topProducts = [
  { name: 'iPhone 12', sold: 150, revenue: '$119,850' },
  { name: 'Samsung Galaxy S21', sold: 120, revenue: '$83,880' },
  { name: 'Google Pixel 5', sold: 90, revenue: '$53,910' },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'completed': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400';
    case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'canceled': return 'bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-400';
    default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800/30 dark:text-slate-400';
  }
};

function TableSection() {
  const [showTopProducts, setShowTopProducts] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  return (
    <div className="space-y-6">
      {/* Top Products */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Top Products</h3>
          <button
            onClick={() => setShowTopProducts(!showTopProducts)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
          >
            {showTopProducts ? 'Hide' : 'View All'}
            <MoreHorizontal size={16} />
          </button>
        </div>
        {showTopProducts && (
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={i} className="flex justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="text-sm text-slate-700 dark:text-slate-300 font-medium">{p.name}</div>
                <div className="flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                  <span>Sold: {p.sold}</span>
                  <span>Revenue: {p.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Orders</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Latest orders & status</p>
          </div>
          <button
            onClick={() => setShowOrders(!showOrders)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
          >
            {showOrders ? 'Hide' : 'View All'}
            <MoreHorizontal size={16} />
          </button>
        </div>

        {showOrders && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="p-4 text-sm font-semibold text-slate-600">Order ID</th>
                  <th className="p-4 text-sm font-semibold text-slate-600">Customer</th>
                  <th className="p-4 text-sm font-semibold text-slate-600">Product</th>
                  <th className="p-4 text-sm font-semibold text-slate-600">Amount</th>
                  <th className="p-4 text-sm font-semibold text-slate-600">Status</th>
                  <th className="p-4 text-sm font-semibold text-slate-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id} className="border-t hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.id}</td>
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.customer}</td>
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.product}</td>
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.amount}</td>
                    <td className="p-4 text-sm">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-700 dark:text-slate-300">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default TableSection;
