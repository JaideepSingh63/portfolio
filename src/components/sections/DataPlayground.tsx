import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { Instagram, Activity, Share2, Eye } from 'lucide-react';
import { instagramActivity, personalityTraits } from '../../data/instagramData';
import { GlassCard } from '../ui/GlassCard';

export function DataPlayground() {
  const [contentTypeFilter, setContentTypeFilter] = useState<'All' | 'Reel' | 'Post'>('All');
  const [actionTypeFilter, setActionTypeFilter] = useState<'All' | 'View' | 'Like'>('All');

  const contentTypes = ['All', 'Reel', 'Post'];
  const actionTypes = ['All', 'View', 'Like'];

  const filteredActivity = useMemo(() => {
    return instagramActivity.filter(d => {
      const matchContent = contentTypeFilter === 'All' || d.contentType === contentTypeFilter;
      const matchAction = actionTypeFilter === 'All' || d.actionType === actionTypeFilter;
      return matchContent && matchAction;
    });
  }, [contentTypeFilter, actionTypeFilter]);

  const activityChartData = useMemo(() => {
    return filteredActivity.map(d => ({
      name: `${d.contentType} ${d.actionType}`,
      value: d.count,
      trait: d.traitCorrelation
    }));
  }, [filteredActivity]);

  const traitChartData = useMemo(() => personalityTraits, []);

  const totalInteractions = useMemo(() => filteredActivity.reduce((sum, d) => sum + d.count, 0), [filteredActivity]);

  const COLORS = ['#C44534', '#1B7A6E', '#2A4A7F', '#8A7E76', '#E4613A'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-xl shadow-xl text-sm" style={{ background: '#FAF5E4', border: '1px solid rgba(196,69,52,0.2)' }}>
          <p className="font-bold mb-1" style={{ color: '#1A1714', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}>{label || payload[0].name}</p>
          <p style={{ color: '#C44534' }}>{payload[0].name.includes('Activity') ? 'Count' : 'Score'}: {payload[0].value}</p>
          {payload[0].payload.trait && <p className="text-xs italic" style={{ color: '#8A7E76' }}>Correlates with: {payload[0].payload.trait}</p>}
        </div>
      );
    }
    return null;
  };

  const selectStyle = {
    background: '#F0E8D0',
    border: '1px solid rgba(26,23,20,0.12)',
    borderRadius: '0.5rem',
    padding: '0.5rem 1rem',
    color: '#1A1714',
    outline: 'none',
    fontFamily: "'Space Mono', monospace",
    fontSize: '0.875rem',
    minWidth: '150px',
    appearance: 'none' as const,
    cursor: 'pointer',
  };

  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
            style={{ background: '#F0E8D0', border: '1px solid rgba(27,122,110,0.2)', color: '#1B7A6E', fontFamily: "'Space Mono', monospace" }}>
            <Activity className="w-4 h-4" /> AI Insight Playground
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
            InstaPer AI Analytics
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
            Visualizing how your Instagram behavior—like the reels you watch and posts you like—maps to the Big Five personality traits.
          </p>
        </motion.div>

        <GlassCard className="mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-2" style={{ color: '#C44534' }}>
              <Instagram className="w-5 h-5" />
              <span className="font-bold tracking-widest uppercase" style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}>Behaviors</span>
            </div>
            <div className="flex flex-wrap gap-4 flex-1 justify-end w-full md:w-auto">
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase flex items-center gap-1" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                  <Share2 className="w-3 h-3" /> Content Type
                </label>
                <select style={selectStyle} value={contentTypeFilter} onChange={e => setContentTypeFilter(e.target.value as any)}>
                  {contentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase flex items-center gap-1" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                  <Eye className="w-3 h-3" /> Action
                </label>
                <select style={selectStyle} value={actionTypeFilter} onChange={e => setActionTypeFilter(e.target.value as any)}>
                  {actionTypes.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="mb-6 px-2">
          <p className="text-sm font-mono" style={{ color: '#8A7E76', borderLeft: '2px solid #C44534', paddingLeft: '0.75rem' }}>
            Analyzing <strong style={{ color: '#1A1714', fontSize: '1.1rem' }}>{totalInteractions.toLocaleString()}</strong> mock interactions from user engagement logs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard className="h-72 flex flex-col pt-6">
            <h3 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>Interaction Distribution</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#3D3530', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#3D3530', fontSize: 12 }} />
                  <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(196,69,52,0.05)' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {activityChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="h-72 flex flex-col pt-6">
            <h3 className="text-xl font-bold mb-2 text-center" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>Predicted Personality Map</h3>
            <div className="flex-1 flex flex-row items-center justify-between w-full min-h-0 px-4">
              <div className="w-1/2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={traitChartData} cx="50%" cy="50%" innerRadius="35%" outerRadius="75%" paddingAngle={5} dataKey="score" nameKey="trait" stroke="none">
                      {traitChartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[(index + 1) % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="w-1/2 flex flex-col gap-2 pl-4">
                {traitChartData.map((trait, index) => (
                  <div key={trait.trait} className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[(index + 1) % COLORS.length] }} />
                      <span className="text-sm font-bold" style={{ color: '#1A1714', fontFamily: "'Space Mono', monospace" }}>{trait.trait}</span>
                      <span className="text-xs font-mono ml-auto" style={{ color: '#C44534' }}>{trait.score}%</span>
                    </div>
                    <p className="text-[10px] leading-tight mt-0.5" style={{ color: '#8A7E76' }}>{trait.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </section>
  );
}
