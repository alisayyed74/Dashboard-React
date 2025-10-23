import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Eye,
  ShoppingCart,
  User,
} from "lucide-react";

const statsData = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "from-emerald-500 to-green-600",
    bgColor: "bg-emerald-100/50 dark:bg-emerald-900/20",
    textColor: "text-emerald-500 dark:text-emerald-400",
  },
  {
    title: "Active Users",
    value: "2.4K",
    change: "+8.1%",
    trend: "up",
    icon: User,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-100/50 dark:bg-blue-900/20",
    textColor: "text-blue-500 dark:text-blue-400",
  },
  {
    title: "Total Orders",
    value: "847",
    change: "-2.3%",
    trend: "down",
    icon: ShoppingCart,
    color: "from-orange-500 to-yellow-600",
    bgColor: "bg-orange-100/50 dark:bg-orange-900/20",
    textColor: "text-orange-500 dark:text-orange-400",
  },
  {
    title: "Page Views",
    value: "12.3K",
    change: "+4.7%",
    trend: "up",
    icon: Eye,
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-100/50 dark:bg-purple-900/20",
    textColor: "text-purple-500 dark:text-purple-400",
  },
];

function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/30 dark:hover:shadow-slate-900/20 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              {/* Text Section */}
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                  {stat.value}
                </p>

                <div className="flex items-center space-x-2">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      stat.trend === "up"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    vs last month
                  </span>
                </div>
              </div>

              {/* Icon Section */}
              <div
                className={`p-3 rounded-xl ${stat.bgColor} ${stat.textColor} group-hover:scale-110 transition-all duration-200`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-2 bg-gradient-to-r ${stat.color} rounded-full transition-all duration-700`}
                style={{
                  width:
                    stat.trend === "up"
                      ? "80%"
                      : stat.trend === "down"
                      ? "50%"
                      : "60%",
                }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsGrid;


