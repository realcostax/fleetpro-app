
import React, { useState } from 'react';
import { History, ArrowUpRight, ArrowDownLeft, Calendar, User as UserIcon, Download } from 'lucide-react';
import { TransactionLog, TransactionType } from '../types';

interface HistoryLogsProps {
  logs: TransactionLog[];
}

const HistoryLogs: React.FC<HistoryLogsProps> = ({ logs }) => {
  const [filter, setFilter] = useState<'ALL' | TransactionType>('ALL');

  const filteredLogs = logs.filter(log => filter === 'ALL' || log.type === filter);

  const exportCSV = () => {
    const headers = ['Timestamp', 'Type', 'Item', 'Quantity', 'Affected Vehicle/Source', 'Performed By'];
    const rows = filteredLogs.map(log => [
      new Date(log.timestamp).toLocaleString(),
      log.type,
      log.itemName,
      log.quantity,
      log.vehiclePlate,
      log.performedBy || 'Unknown'
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `fleet_audit_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['ALL', TransactionType.RECEPTION, TransactionType.CONSUMPTION].map((f) => (
            <button 
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter === f ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              {f === 'ALL' ? 'All Activity' : f === TransactionType.RECEPTION ? 'Receptions' : 'Consumptions'}
            </button>
          ))}
        </div>
        <button onClick={exportCSV} className="flex items-center justify-center gap-2 px-6 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Transaction</th>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4 text-right">Qty</th>
                <th className="px-6 py-4">Vehicle/Target</th>
                <th className="px-6 py-4">Performed By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-xs font-medium text-slate-600">
                    {new Date(log.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${log.type === TransactionType.RECEPTION ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                      {log.type === TransactionType.RECEPTION ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 text-sm">{log.itemName}</td>
                  <td className="px-6 py-4 text-right font-bold text-slate-700 text-sm">{log.quantity}</td>
                  <td className="px-6 py-4 font-medium text-slate-600 text-sm">{log.vehiclePlate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 uppercase">
                        {log.performedBy?.[0] || '?'}
                      </div>
                      {log.performedBy || 'System'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryLogs;
