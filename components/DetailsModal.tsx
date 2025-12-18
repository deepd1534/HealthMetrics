import React, { useState } from 'react';
import { X, Table as TableIcon, BarChart2 } from 'lucide-react';
import { MetricCategory, Customer, ViewMode } from '../types';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

interface DetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: MetricCategory;
  data: Customer;
}

const DetailsModal: React.FC<DetailsModalProps> = ({ isOpen, onClose, category, data }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('Chart');

  if (!isOpen) return null;

  // Select data source based on category
  const historyData = category === 'RELATIONSHIP' ? data.relationship.history :
                      category === 'FINANCIAL' ? data.financial.history :
                      data.support.history;

  const title = category === 'RELATIONSHIP' ? 'Relationship Metrics' :
                category === 'FINANCIAL' ? 'Financial Performance' :
                'Support Ticket Trends';

  const primaryMetricName = category === 'RELATIONSHIP' ? 'CSAT' :
                            category === 'FINANCIAL' ? 'MRR' :
                            'Tickets';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">{title}</h2>
            <p className="text-sm text-slate-500">{data.name} • Year to Date</p>
          </div>
          <div className="flex items-center gap-4">
             {/* Toggle */}
             <div className="flex bg-slate-100 p-1 rounded-lg">
                <button 
                  onClick={() => setViewMode('Table')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'Table' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <TableIcon className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('Chart')}
                  className={`p-1.5 rounded-md transition-all ${viewMode === 'Chart' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <BarChart2 className="w-4 h-4" />
                </button>
             </div>
             
             <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
             >
               <X className="w-5 h-5" />
             </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-white">
          {viewMode === 'Chart' ? (
            <div className="h-80 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 {category === 'FINANCIAL' ? (
                   <BarChart data={historyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f1f5f9' }}
                      />
                      <Bar dataKey="value" name={primaryMetricName} fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                   </BarChart>
                 ) : (
                   <LineChart data={historyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                      <Tooltip 
                         contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        name={primaryMetricName}
                        stroke="#10b981" 
                        strokeWidth={3} 
                        dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                        activeDot={{ r: 6 }} 
                      />
                   </LineChart>
                 )}
               </ResponsiveContainer>
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Period</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">{primaryMetricName}</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Change</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {historyData.map((row, idx) => {
                    const prev = historyData[idx - 1]?.value || row.value;
                    const change = ((row.value - prev) / (prev || 1)) * 100;
                    return (
                      <tr key={row.date} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">{row.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-slate-600">
                          {category === 'FINANCIAL' ? `$${row.value.toLocaleString()}` : row.value}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${change >= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                             {change >= 0 ? '+' : ''}{change.toFixed(1)}%
                           </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Contextual Insights */}
          <div className="mt-8 bg-slate-50 rounded-xl p-5 border border-slate-100">
             <h3 className="text-sm font-semibold text-slate-900 mb-2">Analysis</h3>
             <p className="text-sm text-slate-600 leading-relaxed">
               {category === 'RELATIONSHIP' && `Customer engagement has been trending ${data.relationship.csatTrend.direction} over the last quarter. Sentiment analysis indicates a ${data.relationship.sentiment.toLowerCase()} outlook.`}
               {category === 'FINANCIAL' && `Revenue stability is currently ${data.financial.revenueChange >= 0 ? 'strong' : 'at risk'}. Invoicing consistency remains at ${(data.financial.invoicesPaid/data.financial.invoicesTotal * 100).toFixed(0)}%.`}
               {category === 'SUPPORT' && `Ticket volume is ${data.support.openTicketsTrend.direction} compared to the previous period. Average resolution time is ${data.support.avgResolutionTime}.`}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
