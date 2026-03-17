import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { coreSkills, toolSkills, learningProgress } from '../../data/skills';
import { GlassCard } from '../ui/GlassCard';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-4 rounded-xl shadow-xl text-left" style={{ background: '#FAF5E4', border: '1px solid rgba(196,69,52,0.3)' }}>
        <p className="font-bold mb-1" style={{ color: '#1A1714', fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.1rem', letterSpacing: '0.03em' }}>{data.name || data.skill}</p>
        <p className="text-sm mb-2 font-mono" style={{ color: '#C44534' }}>
          {data.level ? `Proficiency: ${data.level}%` : `Growth: ${data.growth}% • ${data.time}`}
        </p>
        <p className="text-sm" style={{ color: '#3D3530' }}>{data.description}</p>
      </div>
    );
  }
  return null;
};

export function SkillsVisualization() {
  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
            Technical Expertise & Evolution
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
            A comprehensive look at my core disciplines, technical toolkit, and professional growth trajectory through data-driven visualization.
          </p>
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Radar Chart */}
          <GlassCard className="h-[450px] flex flex-col pt-8 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
              Skill Mapping
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={coreSkills}>
                  <PolarGrid stroke="rgba(26,23,20,0.1)" />
                  <PolarAngleAxis
                    dataKey="name"
                    tick={{ fill: '#3D3530', fontSize: 10, fontFamily: 'Inter' }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Radar
                    name="Skills"
                    dataKey="level"
                    stroke="#C44534"
                    strokeWidth={2}
                    fill="#C44534"
                    fillOpacity={0.15}
                    dot={{ r: 4, fill: '#C44534', strokeWidth: 0 }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Bar Chart */}
          <GlassCard className="h-[450px] flex flex-col p-8 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
              Proficiency Levels
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={coreSkills}
                  margin={{ top: 5, right: 30, left: 30, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#C44534" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#1A1714" stopOpacity={0.9} />
                    </linearGradient>
                  </defs>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    tick={{ fill: '#1A1714', fontSize: 10, fontWeight: 700, fontFamily: 'Inter' }}
                    width={80}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(26,23,20,0.03)' }} />
                  <Bar 
                    dataKey="level" 
                    radius={[0, 4, 4, 0]} 
                    barSize={16}
                  >
                    {coreSkills.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Line Chart / Progress */}
          <GlassCard className="h-[450px] flex flex-col p-8 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
              Growth Timeline
            </h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={learningProgress}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,23,20,0.05)" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fill: '#8A7E76', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip content={<CustomTooltip />} />
                  <defs>
                    <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C44534" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#C44534" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="growth"
                    stroke="#C44534"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorGrowth)"
                    dot={{ r: 5, fill: '#FAF5E4', stroke: '#C44534', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#1A1714', stroke: '#C44534', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Software & Tools Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <GlassCard className="p-10">
            <h3 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.04em' }}>
              Technical Arsenal
            </h3>
            
            <div className="space-y-12">
              {toolSkills.map((group, groupIndex) => (
                <div key={group.level}>
                  <div className="flex items-center gap-6 mb-8">
                    <span 
                      className="text-sm font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-lg"
                      style={{ 
                        background: groupIndex === 0 ? '#F0E8D0' : 'rgba(26,23,20,0.04)',
                        color: groupIndex === 0 ? '#C44534' : '#8A7E76',
                        fontFamily: "'Space Mono', monospace",
                        border: groupIndex === 0 ? '1px solid rgba(196,69,52,0.1)' : 'none'
                      }}
                    >
                      {group.level}
                    </span>
                    <div className="h-[1px] flex-1 opacity-10" style={{ background: '#1A1714' }} />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {group.skills.map((tool, index) => (
                      <motion.div
                        key={tool.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -8, scale: 1.05 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                        className="group"
                      >
                        <div 
                          className="p-6 rounded-2xl flex flex-col items-center gap-4 transition-all duration-300 group-hover:shadow-lg"
                          style={{ 
                            background: '#FAF5E4', 
                            border: '1px solid rgba(26,23,20,0.08)',
                          }}
                        >
                          <div className="w-16 h-16 flex items-center justify-center relative flex-shrink-0">
                            <img 
                              src={tool.icon?.startsWith('/') || tool.icon?.includes('.') ? tool.icon : `https://cdn.simpleicons.org/${tool.icon}`}
                              alt={tool.name}
                              className="w-12 h-12 object-contain group-hover:scale-110 transition-all duration-300"
                            />
                          </div>
                          <div className="flex flex-col items-center w-full min-w-0">
                            <span 
                              className="text-xs font-bold uppercase tracking-widest truncate text-center"
                              style={{ color: '#1A1714', fontFamily: "'Space Mono', monospace" }}
                            >
                              {tool.name}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

      </div>
    </section>
  );
}
