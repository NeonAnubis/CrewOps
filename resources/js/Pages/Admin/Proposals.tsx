import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { proposals } from '../../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const statusColors: Record<string, string> = {
    'Sent': 'bg-blue-50 text-blue-700 border-blue-200',
    'Draft': 'bg-gray-50 text-gray-600 border-gray-200',
    'Accepted': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Review': 'bg-amber-50 text-amber-700 border-amber-200',
};

const statusIconBg: Record<string, string> = {
    'Sent': 'bg-blue-500', 'Draft': 'bg-gray-400', 'Accepted': 'bg-emerald-500', 'Review': 'bg-amber-500',
};

const pieData = [
    { name: 'Accepted', value: 2, color: '#10b981' },
    { name: 'Sent', value: 2, color: '#6366f1' },
    { name: 'Draft', value: 1, color: '#94a3b8' },
    { name: 'Review', value: 1, color: '#f59e0b' },
];

const monthlyProposals = [
    { month: 'Oct', sent: 5, accepted: 3 },
    { month: 'Nov', sent: 8, accepted: 5 },
    { month: 'Dec', sent: 6, accepted: 4 },
    { month: 'Jan', sent: 9, accepted: 7 },
    { month: 'Feb', sent: 7, accepted: 4 },
    { month: 'Mar', sent: 4, accepted: 2 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 px-4 py-3">
            <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>{p.name}: {p.value}</p>
            ))}
        </div>
    );
};

export default function Proposals() {
    const totalValue = proposals.reduce((sum, p) => sum + parseInt(p.value.replace(/[$,]/g, '')), 0);

    return (
        <AdminLayout title="Proposals">
            <Head title="Proposals - CrewOps" />

            {/* Stat cards */}
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Pipeline', value: `$${totalValue.toLocaleString()}`, sub: '6 proposals', gradient: 'from-indigo-500 to-violet-600' },
                    { label: 'Acceptance Rate', value: '67%', sub: '+5% vs last month', gradient: 'from-emerald-500 to-teal-500' },
                    { label: 'Avg. Deal Size', value: `$${Math.round(totalValue / proposals.length).toLocaleString()}`, sub: 'Per proposal', gradient: 'from-blue-500 to-cyan-500' },
                    { label: 'Avg. Response', value: '3.2 days', sub: '-0.8 days improved', gradient: 'from-amber-500 to-orange-500' },
                ].map(c => (
                    <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${c.gradient} opacity-[0.06] rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500`} />
                        <p className="text-sm text-gray-500 font-medium">{c.label}</p>
                        <p className="text-2xl font-extrabold text-gray-900 mt-1 tracking-tight">{c.value}</p>
                        <p className="text-xs text-gray-400 mt-1">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-base font-bold text-gray-900 mb-1">Proposal Activity</h3>
                    <p className="text-sm text-gray-500 mb-4">Sent vs Accepted per month</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={monthlyProposals} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="sent" name="Sent" fill="#c7d2fe" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="accepted" name="Accepted" fill="#6366f1" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-base font-bold text-gray-900 mb-1">Status Breakdown</h3>
                    <p className="text-sm text-gray-500 mb-2">Current pipeline</p>
                    <ResponsiveContainer width="100%" height={170}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-2">
                        {pieData.map(s => (
                            <div key={s.name} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                                <span className="text-xs text-gray-600 flex-1">{s.name}</span>
                                <span className="text-xs font-bold text-gray-900">{s.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                    {['All', 'Draft', 'Sent', 'Accepted', 'Review'].map((f, i) => (
                        <button key={f} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{f}</button>
                    ))}
                </div>
                <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    New Proposal
                </button>
            </div>

            {/* Proposal list */}
            <div className="space-y-3">
                {proposals.map(p => (
                    <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group">
                        <div className="flex items-center gap-5">
                            <div className={`w-1.5 h-14 rounded-full flex-shrink-0 ${statusIconBg[p.status]}`} />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-indigo-700 transition-colors truncate">{p.title}</h3>
                                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border flex-shrink-0 ${statusColors[p.status]}`}>{p.status}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        {p.client}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                        {p.date}
                                    </span>
                                    <span className="text-xs text-gray-400">Valid until {p.validUntil}</span>
                                </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <p className="text-xl font-extrabold text-gray-900">{p.value}</p>
                            </div>
                            <svg className="w-5 h-5 text-gray-300 group-hover:text-indigo-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
