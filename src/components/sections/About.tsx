import { motion } from 'framer-motion';
import { GraduationCap, Brain, LineChart, Pen, School, TrendingUp, Code2, Database, Award } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';

const timeline = [
  { year: '2019-2021', label: 'Completed High School & Senior Secondary at APS Mathura Cantt', icon: <School className="w-5 h-5" style={{ color: '#C44534' }} /> },
  { year: '2022', label: 'Freelance Graphic Designer — Developed visual storytelling and brand identity skills', icon: <Pen className="w-5 h-5" style={{ color: '#1B7A6E' }} /> },
  { year: '2023', label: 'Started B.Tech CSE at Lovely Professional University', icon: <GraduationCap className="w-5 h-5" style={{ color: '#C44534' }} /> },
  { year: '2024', label: 'Mastered Python, SQL & Microsoft Power BI for data precision', icon: <Brain className="w-5 h-5" style={{ color: '#1B7A6E' }} /> },
  { year: '2025', label: 'Building impactful, data-focused projects with analytical perspective', icon: <LineChart className="w-5 h-5" style={{ color: '#C44534' }} /> },
  { year: '2026', label: 'Pursuing excellence in software development & data analysis', icon: <Bot className="w-5 h-5" style={{ color: '#1B7A6E' }} /> },
];

import { Bot } from 'lucide-react';

const skillGrowthData = [
  { year: '2022', Design: 40, Coding: 20, Data: 10 },
  { year: '2023', Design: 65, Coding: 45, Data: 25 },
  { year: '2024', Design: 75, Coding: 70, Data: 60 },
  { year: '2025', Design: 85, Coding: 85, Data: 90 },
  { year: '2026', Design: 90, Coding: 92, Data: 95 },
];

const tenthData = [
  { name: 'Scored', value: 90, color: '#C44534' },
  { name: 'Remaining', value: 10, color: 'rgba(26,23,20,0.05)' },
];

const twelfthData = [
  { name: 'Scored', value: 85, color: '#1B7A6E' },
  { name: 'Remaining', value: 15, color: 'rgba(26,23,20,0.05)' },
];

const interests = [
  { label: 'Data Analytics' }, { label: 'Machine Learning' },
  { label: 'Data Visualization' }, { label: 'Graphic Design' },
  { label: 'AI Automation' }, { label: 'Storytelling' },
];

export function About() {
  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div 
          id="about"
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }} 
          className="mb-20 pt-16 -mt-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
              style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
              <GraduationCap className="w-4 h-4" /> About Me
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
              My Journey
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg leading-relaxed text-left md:text-center mt-8" style={{ color: '#3D3530' }}>
              <p>
                I am a B.Tech Computer Science and Engineering student at Lovely Professional University with a strong focus on programming, data analysis, and software development. Throughout my academic journey, I’ve built solid expertise in Python, SQL, and Microsoft Power BI, enabling me to approach data-driven challenges with clarity and precision.
              </p>
              <p>
                Alongside my technical skill set, I have worked as a freelance graphic designer, where I developed a keen eye for visual storytelling and brand identity. This creative background adds a unique dimension to my problem-solving approach, helping me blend analytical thinking with design-driven perspectives.
              </p>
              <p>
                I’m driven to bring this combination of creativity and technical proficiency into impactful, data-focused projects—delivering solutions that are both insightful and intuitively presented.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="flex flex-col gap-6">
              <GlassCard>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                  <LineChart className="w-5 h-5" style={{ color: '#C44534' }} /> Learning Timeline
                </h3>
                <div className="relative pl-6 space-y-6" style={{ borderLeft: '1px solid rgba(196,69,52,0.2)' }}>
                  {timeline.map((item, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }} className="relative">
                      <div className="absolute -left-[1.85rem] top-0 flex items-center justify-center w-8 h-8 rounded-full" style={{ background: '#FAF5E4', border: '1px solid rgba(196,69,52,0.2)' }}>
                        {item.icon}
                      </div>
                      <div className="ml-2">
                        <span className="text-xs font-mono block mb-1" style={{ color: '#C44534' }}>{item.year}</span>
                        <p className="text-sm font-medium" style={{ color: '#3D3530' }}>{item.label}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                    <TrendingUp className="w-5 h-5" style={{ color: '#1B7A6E' }} /> Skill Evolution
                  </h3>
                  <div className="flex gap-4 text-[10px] font-mono font-bold uppercase">
                    <span className="flex items-center gap-1" style={{ color: '#1B7A6E' }}><Pen className="w-3 h-3" /> Design</span>
                    <span className="flex items-center gap-1" style={{ color: '#1B7A6E' }}><Code2 className="w-3 h-3" /> Code</span>
                    <span className="flex items-center gap-1" style={{ color: '#F59E0B' }}><Database className="w-3 h-3" /> Data</span>
                  </div>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={skillGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorDesign" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1B7A6E" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#1B7A6E" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorCode" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1B7A6E" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#1B7A6E" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorData" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(26,23,20,0.05)" />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#8A7E76', fontWeight: 600 }} />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{ background: '#FAF5E4', border: '1px solid rgba(26,23,20,0.1)', borderRadius: '8px', fontFamily: "'Space Mono', monospace", fontSize: '11px' }}
                      />
                      <Area type="monotone" dataKey="Design" stroke="#1B7A6E" fillOpacity={1} fill="url(#colorDesign)" strokeWidth={3} />
                      <Area type="monotone" dataKey="Coding" stroke="#1B7A6E" fillOpacity={1} fill="url(#colorCode)" strokeWidth={3} />
                      <Area type="monotone" dataKey="Data" stroke="#F59E0B" fillOpacity={1} fill="url(#colorData)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </div>

            <div className="flex flex-col gap-6">
              <GlassCard>
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                      <GraduationCap className="w-5 h-5" style={{ color: '#1B7A6E' }} /> University Education
                    </h3>
                    <div className="p-4 rounded-xl" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                      <p className="font-bold text-lg mb-1" style={{ color: '#C44534', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}>B.Tech Computer Science</p>
                      <p className="mb-1" style={{ color: '#3D3530' }}>Lovely Professional University</p>
                      <p className="text-sm" style={{ color: '#8A7E76' }}>2023 – 2026 (Ongoing)</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                      <Award className="w-5 h-5" style={{ color: '#C44534' }} /> Schooling (APS Mathura)
                    </h3>
                    <div className="p-4 rounded-xl space-y-4" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                      <div className="flex justify-around items-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="h-24 w-24 relative group">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={tenthData}
                                  innerRadius={30}
                                  outerRadius={40}
                                  paddingAngle={0}
                                  dataKey="value"
                                  stroke="none"
                                >
                                  {tenthData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Pie>
                                <Tooltip 
                                  content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                      return (
                                        <div className="bg-[#1A1714] text-[#FAF5E4] text-[10px] font-mono px-2 py-1 rounded shadow-lg border border-[rgba(250,245,228,0.1)]">
                                          {payload[0].name === 'Scored' ? '90%' : '10%'}
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                              <span className="text-[10px] font-mono font-bold" style={{ color: '#C44534' }}>10TH</span>
                            </div>
                          </div>
                          <p className="font-bold text-xs uppercase tracking-wider" style={{ color: '#1B7A6E' }}>90%</p>
                        </div>

                        <div className="w-px h-16 bg-[#1A1714]/10"></div>

                        <div className="flex flex-col items-center gap-2">
                          <div className="h-24 w-24 relative group">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={twelfthData}
                                  innerRadius={30}
                                  outerRadius={40}
                                  paddingAngle={0}
                                  dataKey="value"
                                  stroke="none"
                                >
                                  {twelfthData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Pie>
                                <Tooltip 
                                  content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                      return (
                                        <div className="bg-[#1A1714] text-[#FAF5E4] text-[10px] font-mono px-2 py-1 rounded shadow-lg border border-[rgba(250,245,228,0.1)]">
                                          {payload[0].name === 'Scored' ? '85%' : '15%'}
                                        </div>
                                      );
                                    }
                                    return null;
                                  }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                              <span className="text-[10px] font-mono font-bold" style={{ color: '#1B7A6E' }}>12TH</span>
                            </div>
                          </div>
                          <p className="font-bold text-xs uppercase tracking-wider" style={{ color: '#1B7A6E' }}>85%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                  <Brain className="w-5 h-5" style={{ color: '#C44534' }} /> Strategic Interests
                </h3>
                <div className="flex flex-wrap gap-3">
                  {interests.map(({ label }) => (
                    <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium cursor-default transition-colors uppercase tracking-wider"
                      style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.1)', color: '#3D3530', fontFamily: "'Space Mono', monospace" }}>
                      {label}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
