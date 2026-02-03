
import React from 'react';
import { Truck, Package, Activity, AlertTriangle } from 'lucide-react';
import { Vehicle, InventoryItem, TransactionLog, TransactionType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  vehicles: Vehicle[];
  inventory: InventoryItem[];
  logs: TransactionLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ vehicles, inventory, logs }) => {
  const recentLogs = [...logs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);
  
  const lowStock = inventory.filter(item => item.quantity < 5);

  const stats = [
    { label: 'Active Fleet', value: vehicles.length, icon: Truck, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Inventory Items', value: inventory.length, icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Logs Total', value: logs.length, icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Low Stock Alerts', value: lowStock.length, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className={`${stat.bg} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inventory Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Inventory Levels</h3>
          <div className="h-64">
            {inventory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={inventory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="quantity" radius={[4, 4, 0, 0]}>
                    {inventory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.quantity < 5 ? '#f59e0b' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Package className="w-12 h-12 mb-2 opacity-20" />
                <p>No inventory data to display</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentLogs.length > 0 ? (
              recentLogs.map((log) => (
                <div key={log.id} className="flex gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className={`mt-1 p-2 rounded-lg shrink-0 ${log.type === TransactionType.RECEPTION ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                    {log.type === TransactionType.RECEPTION ? <Activity className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {log.type === TransactionType.RECEPTION ? 'Restocked' : 'Consumed'}: {log.itemName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {log.quantity} units {log.type === TransactionType.CONSUMPTION ? `for ${log.vehiclePlate}` : 'received'}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase">
                      {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 italic">No activity logs yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
