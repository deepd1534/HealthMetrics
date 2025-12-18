import React from 'react';
import { MOCK_CUSTOMERS } from '../constants';
import { ArrowUpRight, UserPlus, AlertCircle, TrendingDown } from 'lucide-react';
import { Customer } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface OverallViewProps {
  onSelectCustomer: (id: string) => void;
}

const OverallView: React.FC<OverallViewProps> = ({ onSelectCustomer }) => {
  // Logic & Data Prep
  const activeCustomers = MOCK_CUSTOMERS.filter(c => c.status === 'Active');
  const inactiveCustomers = MOCK_CUSTOMERS.filter(c => c.status === 'Inactive');
  const newCustomersYTD = MOCK_CUSTOMERS.filter(c => c.joinDate.startsWith('2024'));

  // Sort for Top/Bottom 5
  const sortedByHealth = [...activeCustomers].sort((a, b) => b.healthScore - a.healthScore);
  const top5 = sortedByHealth.slice(0, 5);
  const bottom5 = [...activeCustomers].sort((a, b) => a.healthScore - b.healthScore).slice(0, 5);

  // Health Distribution for "Logic" Circle
  const healthDistribution = [
    { name: 'Grade A', value: activeCustomers.filter(c => c.healthScore >= 75).length, color: '#10b981' }, // Emerald-500
    { name: 'Grade B', value: activeCustomers.filter(c => c.healthScore >= 50 && c.healthScore < 75).length, color: '#a3e635' }, // Lime-400
    { name: 'Grade C', value: activeCustomers.filter(c => c.healthScore >= 25 && c.healthScore < 50).length, color: '#fbbf24' }, // Amber-400
    { name: 'Grade D', value: activeCustomers.filter(c => c.healthScore < 25).length, color: '#f43f5e' }, // Rose-500
  ].filter(d => d.value > 0);

  // Inactive Ratio for Churn Chart
  const statusData = [
    { name: 'Active', value: activeCustomers.length, color: '#f1f5f9' }, // Slate-100
    { name: 'Inactive', value: inactiveCustomers.length, color: '#f43f5e' }, // Rose-500
  ];

  const churnRate = ((inactiveCustomers.length / MOCK_CUSTOMERS.length) * 100).toFixed(1);

  const CustomerRow = ({ customer, rank, isRisk = false }: { customer: Customer, rank: number, isRisk?: boolean }) => (
    <div 
      onClick={() => onSelectCustomer(customer.id)}
      className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all cursor-pointer group border border-transparent hover:border-slate-100"
    >
      <div className="flex items-center gap-3">
        <span className="w-6 text-sm font-semibold text-slate-300">#{rank}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isRisk ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
          {customer.name.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <h4 className="font-semibold text-sm text-slate-700 group-hover:text-slate-900">{customer.name}</h4>
          <p className="text-[10px] text-slate-400 uppercase tracking-wide">{customer.industry}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-right">
            <span className={`font-bold text-sm ${
              customer.healthScore >= 75 ? 'text-emerald-500' : 
              customer.healthScore >= 50 ? 'text-amber-500' : 
              'text-rose-500'
            }`}>
              {customer.healthScore}
            </span>
        </div>
        <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Metrics */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* New Customers YTD */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
           <div className="flex justify-between items-start z-10 relative">
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">New Customers YTD</p>
                <div className="flex items-baseline gap-2">
                   <span className="text-4xl font-bold text-slate-900 tracking-tighter">{newCustomersYTD.length}</span>
                   <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full">+12%</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl group-hover:bg-blue-100 transition-colors">
                 <UserPlus className="w-5 h-5" />
              </div>
           </div>
           <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[65%] rounded-full"></div>
           </div>
        </div>

        {/* Inactive & Churn Grid */}
        <div className="grid grid-cols-2 gap-4">
           {/* Inactive Customers Card */}
           <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-rose-100 hover:shadow-md transition-all min-h-[140px]">
              <div className="flex justify-between items-start mb-2">
                 <div className="p-2 bg-rose-50 text-rose-500 rounded-xl group-hover:bg-rose-100 transition-colors">
                    <AlertCircle className="w-5 h-5" />
                 </div>
              </div>
              <div>
                 <p className="text-3xl font-bold text-slate-900 tracking-tighter">{inactiveCustomers.length}</p>
                 <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Inactive</p>
              </div>
           </div>

           {/* Churn Rate Card */}
           <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-slate-200 hover:shadow-md transition-all min-h-[140px]">
              <div className="flex justify-between items-start mb-2">
                 <div className="h-8 w-8 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          innerRadius={10}
                          outerRadius={16}
                          paddingAngle={0}
                          dataKey="value"
                          stroke="none"
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                 </div>
              </div>
              <div>
                 <div className="flex items-baseline gap-1">
                    <p className="text-3xl font-bold text-slate-900 tracking-tighter">{churnRate}%</p>
                 </div>
                 <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Churn Rate</p>
              </div>
           </div>
        </div>

        {/* Logic Circle (Portfolio Health) */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 min-h-[320px] hover:shadow-lg transition-all">
             
             <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6 z-10">Portfolio Health Distribution</p>
             
             <div className="h-52 w-full z-10 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={healthDistribution}
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={6}
                    >
                      {healthDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                       contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: '#1e293b', fontSize: '12px' }}
                       itemStyle={{ color: '#1e293b' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                   <span className="text-5xl font-bold text-slate-900 tracking-tighter">{activeCustomers.length}</span>
                   <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide mt-1">Active Cust.</span>
                </div>
             </div>

             {/* Legend */}
             <div className="flex flex-wrap gap-3 justify-center mt-6 z-10 w-full px-4">
                {healthDistribution.map((d) => (
                  <div key={d.name} className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></div>
                    <span className="text-[10px] font-bold text-slate-600 uppercase">{d.name.split(' ')[1]}</span>
                    <span className="text-[10px] text-slate-400 border-l border-slate-200 pl-1.5 ml-0.5">{d.value}</span>
                  </div>
                ))}
             </div>
        </div>
      </div>

      {/* Right Column: Lists */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Top 5 */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] p-8 flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
               <h3 className="text-lg font-bold text-slate-800">Top 5 Performers</h3>
               <p className="text-sm text-slate-500">Leading metrics across portfolio</p>
            </div>
            <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full transition-colors border border-emerald-100">
              View All
            </button>
          </div>
          <div className="space-y-2">
            {top5.map((c, i) => <CustomerRow key={c.id} customer={c} rank={i + 1} />)}
          </div>
        </div>

        {/* Bottom 5 */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] p-8 flex-1">
           <div className="flex items-center justify-between mb-6">
            <div>
               <h3 className="text-lg font-bold text-slate-800">Bottom 5 At Risk</h3>
               <p className="text-sm text-slate-500">Requires immediate attention</p>
            </div>
            <button className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full transition-colors border border-rose-100">
              View All
            </button>
          </div>
          <div className="space-y-2">
            {bottom5.map((c, i) => <CustomerRow key={c.id} customer={c} rank={i + 1} isRisk />)}
          </div>
        </div>

      </div>

    </div>
  );
};

export default OverallView;
