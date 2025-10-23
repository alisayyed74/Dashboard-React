import React, { useState } from "react"; 
import {
  Zap,
  LayoutDashboard,
  Settings,
  Users,
  Calendar,
  ShoppingCart,
  Box,
  CreditCard,
  MessageCircle,
  BarChart3,
  ChevronDown,
} from "lucide-react";

const menuItems = [
  { id: 1, name: "Dashboard", icon: LayoutDashboard, badge: "New+", badgeColor: "red" },
  { 
    id: 2, 
    name: "Analytics", 
    icon: BarChart3, 
    submenu: [
      { id: 21, name: "Overview" },
      { id: 22, name: "Report" }
    ] 
  },
  { id: 3, name: "Users", icon: Users, badge: "2.4k", badgeColor: "white",  submenu: [
      { id: 21, name: "johanson" },
      { id: 22, name: "smith" }
    ]  },
  { id: 4, name: "E-commerce", icon: ShoppingCart, submenu: [
      { id: 21, name: "Products" },
      { id: 22, name: "Orders" }
    ]  },
  { id: 5, name: "Inventory", icon: Box, badge: "847", badgeColor: "white", submenu: true },
  { id: 6, name: "Transactions", icon: CreditCard },
  { id: 7, name: "Messages", icon: MessageCircle, badge: "15", badgeColor: "red" },
  { id: 8, name: "Calendar", icon: Calendar },
  { id: 9, name: "Reports", icon: BarChart3 },
  { id: 10, name: "Settings", icon: Settings, badge: "!", badgeColor: "red" },
];

function Sidebar({ sidebarCollapsed, currentPage, onPageChange }) {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpanded = (itemId) => {
    const newExpandedItems = new Set(expandedItems);
    if (newExpandedItems.has(itemId)) {
      newExpandedItems.delete(itemId);
    } else {
      newExpandedItems.add(itemId);
    }
    setExpandedItems(newExpandedItems);
  };

  return (
    <div className={`${sidebarCollapsed ? "w-20" : "w-72"} transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80  dark:border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}>
      
      {/* Logo */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-xl font-bold text-slate-800">CETPA</h1>
              <p className="text-xs text-slate-500">Admin Panel</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = item.id === currentPage;
          const isExpanded = expandedItems.has(item.id);

          return (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (item.submenu) {
                    toggleExpanded(item.id);
                  } else {
                    onPageChange(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200
                  ${isActive ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25" : "text-slate-600 hover:bg-slate-100"}`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-600"}`} />
                  {!sidebarCollapsed && <span className={`font-medium ${isActive ? "text-white" : "text-slate-700"}`}>{item.name}</span>}
                </div>

                <div className="flex items-center space-x-2">
                  {!sidebarCollapsed && item.badge && (
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full min-w-[30px] text-center font-medium
                        ${item.badgeColor === "white" ? "bg-slate-100 text-slate-700 border border-slate-200" : "bg-red-500 text-white"}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {!sidebarCollapsed && item.submenu && (
                    <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""} ${isActive ? "text-white" : "text-slate-600"}`} />
                  )}
                </div>
              </button>

              {/* Submenu */}
              {isExpanded && !sidebarCollapsed && item.submenu && (
                <div className="ml-8 mt-1 space-y-1">
                  {item.submenu.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => onPageChange(subItem.id)}
                      className="w-full text-left px-3 py-1 rounded hover:bg-slate-100 text-slate-700 text-sm"
                    >
                      {subItem.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <div className="flex items-center space-x-3 p-3 rounded-xl bg-white shadow-sm">
          <img
            src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2"
            alt="user"
            className="w-10 h-10 rounded-full ring-2 ring-blue-500"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">
              Alex Johnson
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
