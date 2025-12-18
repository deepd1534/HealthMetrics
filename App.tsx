import React, { useState } from 'react';
import { 
  BarChart3, 
  ChevronDown, 
  Search, 
  User,
  Settings,
  Bell,
  ArrowUpRight,
  CreditCard,
  Users,
  LifeBuoy,
  LayoutGrid,
  FileText,
  AlertCircle
} from 'lucide-react';
import { MOCK_CUSTOMERS, TIME_RANGES } from './constants';
import { Customer, TimeRange, MetricCategory } from './types';

// Components
import HealthScore from './components/HealthScore';
import MetricCard from './components/MetricCard';
import DetailsModal from './components/DetailsModal';
import OverallView from './components/OverallView';

type TabView = 'OVERVIEW' | 'DETAILS';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabView>('OVERVIEW');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(MOCK_CUSTOMERS[0].id);
  const [timeRange, setTimeRange] = useState<TimeRange>('MTD');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MetricCategory | null>(null);
  
  const currentCustomer = MOCK_CUSTOMERS.find(c => c.id === selectedCustomerId) || MOCK_CUSTOMERS[0];

  const openDrillDown = (category: MetricCategory) => {
    setActiveCategory(category);
    setModalOpen(true);
  };

  const handleCustomerSelect = (id: string) => {
    setSelectedCustomerId(id);
    setCurrentTab('DETAILS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 pb-12">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentTab('OVERVIEW')}>
              <div className="bg-slate-900 p-1.5 rounded-lg">
                <BarChart3 className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">Lumina</span>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
               <button 
                onClick={() => setCurrentTab('OVERVIEW')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${currentTab === 'OVERVIEW' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
               >
                 <LayoutGrid className="w-4 h-4" />
                 Overview
               </button>
               <button 
                onClick={() => setCurrentTab('DETAILS')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${currentTab === 'DETAILS' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
               >
                 <FileText className="w-4 h-4" />
                 Customer Details
               </button>
            </nav>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-6">
            {/* Customer Selector - Only show in details view or as a quick switcher */}
            {currentTab === 'DETAILS' && (
              <div className="relative group animate-in fade-in slide-in-from-right-4 duration-300">
                <button className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full">
                  <User className="w-4 h-4" />
                  <span>{currentCustomer.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                
                {/* Dropdown */}
                <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 hidden group-focus-within:block focus-within:block opacity-0 group-focus-within:opacity-100 transition-all transform origin-top-right scale-95 group-focus-within:scale-100 z-50">
                   <div className="relative mb-2 px-2 pt-2">
                      <Search className="w-3 h-3 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Find customer..." 
                        className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                   </div>
                   <div className="max-h-60 overflow-y-auto custom-scrollbar">
                     {MOCK_CUSTOMERS.map(c => (
                       <button
                        key={c.id}
                        onClick={() => setSelectedCustomerId(c.id)}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-50 transition-colors flex justify-between items-center ${selectedCustomerId === c.id ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-slate-600'}`}
                       >
                         <span>{c.name}</span>
                         {c.healthScore < 50 && <span className="w-2 h-2 rounded-full bg-rose-400"></span>}
                       </button>
                     ))}
                   </div>
                </div>
              </div>
            )}

            {/* Time Range */}
            <div className="hidden md:flex bg-slate-100 rounded-full p-1 border border-slate-200">
              {TIME_RANGES.map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-1 text-xs font-semibold rounded-full transition-all ${timeRange === range ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {range}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
        
        {currentTab === 'OVERVIEW' ? (
          <OverallView onSelectCustomer={handleCustomerSelect} />
        ) : (
          <>
            {/* Customer Details Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{currentCustomer.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                 <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wide">
                   {currentCustomer.industry}
                 </span>
                 <span className="text-slate-400 text-sm">•</span>
                 <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${currentCustomer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                    {currentCustomer.status}
                 </span>
                 <span className="text-slate-400 text-sm">•</span>
                 <span className="text-slate-500 text-sm">Joined {new Date(currentCustomer.joinDate).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
              
              {/* Item 1: Overall Health (Tall, Left) */}
              <div className="md:row-span-2 h-full">
                <HealthScore 
                  score={currentCustomer.healthScore} 
                  trend={currentCustomer.healthScoreTrend} 
                />
              </div>

              {/* Item 2: Financial (Wide, Top Right) */}
              <div className="md:col-span-2 h-full">
                <MetricCard 
                  title="Financial Overview" 
                  icon={<CreditCard className="w-5 h-5 text-slate-400" />}
                  category="FINANCIAL"
                  onViewDetails={() => openDrillDown('FINANCIAL')}
                  className="bg-white"
                >
                  <div className="flex flex-col h-full justify-between">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                           <p className="text-sm font-medium text-slate-500 mb-2">Monthly Recurring Revenue</p>
                           <div className="flex items-baseline gap-3">
                             <span className="text-5xl font-bold text-slate-900 tracking-tight">
                               ${(currentCustomer.financial.mrr / 1000).toFixed(1)}k
                             </span>
                             <span className={`px-2 py-1 rounded-md text-xs font-bold ${currentCustomer.financial.revenueChange >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                {currentCustomer.financial.revenueChange > 0 ? '+' : ''}{currentCustomer.financial.revenueChange}%
                             </span>
                           </div>
                        </div>
                        
                        <div className="flex flex-col justify-center space-y-4 border-l border-slate-100 pl-8">
                           <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Annual Run Rate</p>
                              <p className="text-2xl font-semibold text-slate-800">${(currentCustomer.financial.arr / 1000).toFixed(0)}k</p>
                           </div>
                           <div>
                              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Invoices</p>
                              <div className="flex items-center gap-2">
                                 <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                                   <div 
                                    style={{ width: `${(currentCustomer.financial.invoicesPaid / currentCustomer.financial.invoicesTotal) * 100}%` }}
                                    className="h-full bg-slate-800 rounded-full"
                                   ></div>
                                 </div>
                                 <span className="text-sm font-medium text-slate-600">
                                   {currentCustomer.financial.invoicesPaid}/{currentCustomer.financial.invoicesTotal}
                                 </span>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Mini Chart Area / Sparkline Visual */}
                     <div className="mt-8 pt-6 border-t border-slate-50 flex items-end justify-between">
                         <div className="flex gap-1 h-16 items-end">
                           {currentCustomer.financial.history.slice(-8).map((h, i) => (
                             <div 
                              key={i} 
                              className="w-8 bg-emerald-50 hover:bg-emerald-100 transition-colors rounded-t-sm"
                              style={{ height: `${(h.value / 15000) * 100}%` }}
                             ></div>
                           ))}
                         </div>
                         <button 
                            onClick={() => openDrillDown('FINANCIAL')}
                            className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                         >
                           Full Report <ArrowUpRight className="w-4 h-4" />
                         </button>
                     </div>
                  </div>
                </MetricCard>
              </div>

              {/* Item 3: Relationship (Bottom Middle) */}
              <div className="h-full">
                <MetricCard 
                  title="Relationship" 
                  icon={<Users className="w-5 h-5 text-slate-400" />}
                  category="RELATIONSHIP"
                  onViewDetails={() => openDrillDown('RELATIONSHIP')}
                >
                  <div className="flex flex-col justify-between h-full">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-slate-50 rounded-xl">
                          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">CSAT</p>
                          <p className="text-2xl font-bold text-slate-800">{currentCustomer.relationship.csat}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl">
                          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">NPS</p>
                          <p className="text-2xl font-bold text-slate-800">{currentCustomer.relationship.nps}</p>
                        </div>
                     </div>
                     
                     <div className="mt-4">
                        <div className="flex justify-between items-center mb-1">
                           <p className="text-sm font-medium text-slate-500">Sentiment</p>
                           <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                             currentCustomer.relationship.sentiment === 'Positive' ? 'bg-emerald-50 text-emerald-700' :
                             currentCustomer.relationship.sentiment === 'Neutral' ? 'bg-amber-50 text-amber-700' :
                             'bg-rose-50 text-rose-700'
                           }`}>
                              {currentCustomer.relationship.sentiment}
                           </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                           <div className={`h-full rounded-full ${
                             currentCustomer.relationship.sentiment === 'Positive' ? 'bg-emerald-500 w-3/4' :
                             currentCustomer.relationship.sentiment === 'Neutral' ? 'bg-amber-400 w-1/2' :
                             'bg-rose-500 w-1/4'
                           }`}></div>
                        </div>
                     </div>
                  </div>
                </MetricCard>
              </div>

              {/* Item 4: Support (Bottom Right) */}
              <div className="h-full">
                 <MetricCard 
                  title="Support" 
                  icon={<LifeBuoy className="w-5 h-5 text-slate-400" />}
                  category="SUPPORT"
                  onViewDetails={() => openDrillDown('SUPPORT')}
                >
                   <div className="flex flex-col justify-between h-full">
                      <div className="flex justify-between items-start">
                         <div>
                            <p className="text-3xl font-bold text-slate-900">{currentCustomer.support.openTickets}</p>
                            <p className="text-xs text-slate-500 font-medium mt-1">Open Tickets</p>
                         </div>
                         <div className="text-right">
                            <p className="text-xl font-bold text-slate-800">{currentCustomer.support.avgResolutionTime}</p>
                            <p className="text-[10px] text-slate-400 uppercase font-bold">Resolution</p>
                         </div>
                      </div>
                      
                      {currentCustomer.support.escalations > 0 ? (
                         <div className="mt-4 flex items-center gap-3 p-3 bg-rose-50 rounded-xl border border-rose-100">
                            <AlertCircle className="w-5 h-5 text-rose-500" />
                            <div>
                               <p className="text-xs font-bold text-rose-700 uppercase">Escalation</p>
                               <p className="text-xs text-rose-600 font-medium">{currentCustomer.support.escalations} active</p>
                            </div>
                         </div>
                      ) : (
                         <div className="mt-4 flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100 opacity-80">
                            <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center">
                               <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            </div>
                            <p className="text-xs text-emerald-700 font-medium">No escalations</p>
                         </div>
                      )}
                   </div>
                </MetricCard>
              </div>

            </div>
          </>
        )}
      </main>

      {/* Details Modal */}
      {activeCategory && (
        <DetailsModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          category={activeCategory} 
          data={currentCustomer} 
        />
      )}
    </div>
  );
};

export default App;