import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Zap, TriangleAlert } from 'lucide-react';

const data = [
  { name: '08:00', planned: 400, actual: 400 },
  { name: '10:00', planned: 800, actual: 750 },
  { name: '12:00', planned: 1200, actual: 1100 },
  { name: '14:00', planned: 1600, actual: 1550 },
  { name: '16:00', planned: 2000, actual: 1980 },
  { name: '18:00', planned: 2400, actual: 2350 },
  { name: '20:00', planned: 2800, actual: 2800 },
];

const pieData = [
  { name: 'Running', value: 75, color: '#00f0ff' },
  { name: 'Setup', value: 15, color: '#7000ff' },
  { name: 'Downtime', value: 10, color: '#ff003c' },
];

export default function DashboardDemo() {
  return (
    <section id="dashboard" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Real-Time Manufacturing Dashboard</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A live view of production metrics, designed to provide instant visibility into shop floor performance.
          </p>
        </motion.div>

        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Activity className="w-6 h-6 text-[#00f0ff]" />
                Plant Overview
              </h3>
              <p className="text-sm text-gray-400 font-mono mt-1">Last updated: Just now</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-xs font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                OEE: 85%
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 text-xs font-mono">
                Shift A
              </span>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Output', value: '2,800', unit: 'units', trend: '+5.2%', up: true, icon: Zap, color: 'text-[#00f0ff]' },
              { label: 'Efficiency', value: '92.4', unit: '%', trend: '+1.1%', up: true, icon: Activity, color: 'text-[#7000ff]' },
              { label: 'Scrap Rate', value: '1.2', unit: '%', trend: '-0.3%', up: true, icon: TrendingDown, color: 'text-green-400' },
              { label: 'Downtime', value: '45', unit: 'mins', trend: '+15m', up: false, icon: TriangleAlert, color: 'text-[#ff003c]' },
            ].map((kpi, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-black/40 p-5 rounded-2xl border border-white/5 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <kpi.icon className={`w-16 h-16 ${kpi.color}`} />
                </div>
                <div className="text-sm font-mono text-gray-500 mb-2">{kpi.label}</div>
                <div className="text-3xl font-bold text-white flex items-baseline gap-1">
                  {kpi.value} <span className="text-sm text-gray-400 font-normal">{kpi.unit}</span>
                </div>
                <div className={`text-xs font-mono mt-2 flex items-center gap-1 ${kpi.up ? 'text-green-400' : 'text-[#ff003c]'}`}>
                  {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.trend} vs yesterday
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-black/40 p-6 rounded-2xl border border-white/5">
              <h4 className="text-sm font-mono text-gray-400 mb-6">PLAN VS ACTUAL PRODUCTION</h4>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7000ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#7000ff" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="planned" stroke="#7000ff" fillOpacity={1} fill="url(#colorPlanned)" strokeWidth={2} />
                    <Area type="monotone" dataKey="actual" stroke="#00f0ff" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Side Chart */}
            <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex flex-col">
              <h4 className="text-sm font-mono text-gray-400 mb-6">MACHINE STATUS</h4>
              <div className="flex-1 min-h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                  <span className="text-2xl font-bold text-white">75%</span>
                  <span className="text-[10px] font-mono text-gray-500">UPTIME</span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {pieData.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-gray-400">{item.name}</span>
                    </div>
                    <span className="text-white font-mono">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
