import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Play, CircleAlert, CircleCheck, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function PPCSimulator() {
  const [demand, setDemand] = useState<number>(5000);
  const [capacity, setCapacity] = useState<number>(100);
  const [shifts, setShifts] = useState<number>(2);
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = () => {
    setIsSimulating(true);
    setResult(null);

    // Simulate API call / complex calculation
    setTimeout(() => {
      const dailyCapacity = capacity * 8 * shifts;
      const daysRequired = Math.ceil(demand / dailyCapacity);
      const efficiency = Math.min(100, Math.round((demand / (dailyCapacity * daysRequired)) * 100));
      
      const chartData = Array.from({ length: Math.min(daysRequired, 7) }).map((_, i) => ({
        day: `Day ${i + 1}`,
        planned: dailyCapacity,
        actual: Math.min(dailyCapacity, demand - (i * dailyCapacity)),
      }));

      setResult({
        daysRequired,
        dailyCapacity,
        efficiency,
        chartData,
        bottleneck: efficiency > 95 ? 'High resource utilization. Risk of delays if machine breakdown occurs.' : 'Optimal capacity utilization.',
        status: daysRequired > 5 ? 'warning' : 'success'
      });
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <section id="simulator" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Calculator className="w-4 h-4 text-[#ff003c]" />
            <span className="text-sm font-mono text-gray-300 uppercase tracking-wider">Interactive Tool</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Live PPC Simulator</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Test my planning logic. Input your production constraints and see how the system generates an optimized schedule.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 glass-panel p-6 rounded-3xl"
          >
            <h3 className="text-xl font-bold text-white mb-6">Production Parameters</h3>
            
            <div className="space-y-6">
              <div>
                <label className="flex justify-between text-sm font-medium text-gray-400 mb-2">
                  <span>Total Demand (Units)</span>
                  <span className="text-[#00f0ff] font-mono">{demand.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={demand}
                  onChange={(e) => setDemand(Number(e.target.value))}
                  className="w-full accent-[#00f0ff]"
                />
              </div>

              <div>
                <label className="flex justify-between text-sm font-medium text-gray-400 mb-2">
                  <span>Machine Capacity (Units/Hr)</span>
                  <span className="text-[#7000ff] font-mono">{capacity}</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="w-full accent-[#7000ff]"
                />
              </div>

              <div>
                <label className="flex justify-between text-sm font-medium text-gray-400 mb-2">
                  <span>Shifts per Day (8 hrs each)</span>
                  <span className="text-[#ff003c] font-mono">{shifts}</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((s) => (
                    <button
                      key={s}
                      onClick={() => setShifts(s)}
                      className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                        shifts === s 
                          ? 'bg-[#ff003c] text-white' 
                          : 'bg-white/5 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {s} Shift{s > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSimulate}
                disabled={isSimulating}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#7000ff] text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isSimulating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Generate Plan
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Output Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 glass-panel p-6 rounded-3xl relative overflow-hidden min-h-[400px] flex flex-col"
          >
            {!result && !isSimulating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                <Calculator className="w-16 h-16 mb-4 opacity-20" />
                <p>Adjust parameters and click "Generate Plan" to see the simulation.</p>
              </div>
            )}

            {isSimulating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505]/80 backdrop-blur-sm z-10">
                <div className="w-16 h-16 relative">
                  <div className="absolute inset-0 border-4 border-[#00f0ff]/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-[#00f0ff] rounded-full border-t-transparent animate-spin" />
                </div>
                <p className="mt-4 text-[#00f0ff] font-mono animate-pulse">Running AI Scheduling Algorithm...</p>
              </div>
            )}

            {result && !isSimulating && (
              <div className="flex-1 flex flex-col h-full animate-in fade-in duration-500">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-white">Generated Production Plan</h3>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono ${
                    result.status === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {result.status === 'success' ? <CircleCheck className="w-4 h-4" /> : <CircleAlert className="w-4 h-4" />}
                    {result.status === 'success' ? 'OPTIMAL PLAN' : 'CAPACITY WARNING'}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs font-mono text-gray-500 mb-1">DAYS REQUIRED</div>
                    <div className="text-2xl font-bold text-white flex items-baseline gap-1">
                      {result.daysRequired} <span className="text-sm text-gray-400 font-normal">days</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs font-mono text-gray-500 mb-1">DAILY OUTPUT</div>
                    <div className="text-2xl font-bold text-[#00f0ff] flex items-baseline gap-1">
                      {result.dailyCapacity.toLocaleString()} <span className="text-sm text-gray-400 font-normal">units</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-xs font-mono text-gray-500 mb-1">EFFICIENCY</div>
                    <div className="text-2xl font-bold text-[#7000ff] flex items-baseline gap-1">
                      {result.efficiency}%
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={result.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="day" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        cursor={{ fill: '#ffffff10' }}
                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      />
                      <Bar dataKey="actual" name="Planned Output" radius={[4, 4, 0, 0]}>
                        {result.chartData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={index === result.chartData.length - 1 && entry.actual < result.dailyCapacity ? '#7000ff' : '#00f0ff'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-white">AI Analysis</h4>
                    <p className="text-sm text-gray-400 mt-1">{result.bottleneck}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
