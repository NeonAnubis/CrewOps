import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { stats, revenueData, projects, activityLog, tasks, crewMembers, proposals, crewLocations } from '../../data/mockData';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

// Extended mock data for charts
const weeklyTasks = [
    { day: 'Mon', completed: 12, assigned: 18 },
    { day: 'Tue', completed: 15, assigned: 20 },
    { day: 'Wed', completed: 10, assigned: 16 },
    { day: 'Thu', completed: 18, assigned: 22 },
    { day: 'Fri', completed: 14, assigned: 19 },
    { day: 'Sat', completed: 6, assigned: 8 },
    { day: 'Sun', completed: 2, assigned: 3 },
];

const projectStatusData = [
    { name: 'In Progress', value: 4, color: '#6366f1' },
    { name: 'Planning', value: 2, color: '#f59e0b' },
    { name: 'Completed', value: 1, color: '#10b981' },
    { name: 'On Hold', value: 1, color: '#94a3b8' },
];

const budgetData = [
    { name: 'Riverside', budget: 145, spent: 104 },
    { name: 'Downtown', budget: 320, spent: 144 },
    { name: 'Sunset', budget: 85, spent: 13 },
    { name: 'Harbor', budget: 52, spent: 52 },
    { name: 'Central Park', budget: 210, spent: 126 },
    { name: 'Lakefront', budget: 195, spent: 172 },
];

function StatCard({ label, value, change, trend, icon, gradient }: {
    label: string; value: string | number; change?: string; trend?: 'up' | 'down'; icon: React.ReactNode; gradient: string;
}) {
    return (
        <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300">
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full ${gradient} opacity-[0.07] -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500`} />
            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-sm text-gray-500 font-medium">{label}</p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2 tracking-tight">{value}</p>
                    {change && (
                        <div className="flex items-center gap-1 mt-2">
                            <svg className={`w-4 h-4 ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={trend === 'up' ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V3'} />
                            </svg>
                            <span className={`text-sm font-semibold ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>{change}</span>
                            <span className="text-xs text-gray-400 ml-1">vs last month</span>
                        </div>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${gradient} text-white shadow-lg`}>{icon}</div>
            </div>
        </div>
    );
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 px-4 py-3">
            <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
                    {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `$${(p.value / 1000).toFixed(0)}K` : p.value}
                </p>
            ))}
        </div>
    );
};

export default function Dashboard() {
    const upcomingDeadlines = projects.filter(p => p.status !== 'Completed').sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 4);
    const topPerformers = crewMembers.filter(m => m.status === 'Active').sort((a, b) => b.rating - a.rating).slice(0, 5);

    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard - CrewOps" />

            {/* Welcome banner */}
            <div className="relative bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 rounded-3xl p-8 mb-8 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
                        <path d="M0,100 C200,150 400,50 600,100 C700,130 800,80 800,80 L800,200 L0,200 Z" fill="white" />
                        <circle cx="700" cy="50" r="80" fill="white" opacity="0.3" />
                        <circle cx="650" cy="120" r="40" fill="white" opacity="0.2" />
                    </svg>
                </div>
                <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-indigo-200 text-sm font-medium">All systems operational</span>
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight">Good morning, Admin!</h1>
                        <p className="text-indigo-200 mt-1 text-base">You have <span className="text-white font-semibold">5 tasks</span> due today and <span className="text-white font-semibold">3 meetings</span> scheduled.</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10">
                            <p className="text-2xl font-extrabold">$58K</p>
                            <p className="text-indigo-200 text-xs">This month</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10">
                            <p className="text-2xl font-extrabold">94%</p>
                            <p className="text-indigo-200 text-xs">On schedule</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10">
                            <p className="text-2xl font-extrabold">24</p>
                            <p className="text-indigo-200 text-xs">Active projects</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard label="Total Revenue" value={stats.totalRevenue} change="+12.5%" trend="up" gradient="bg-gradient-to-br from-indigo-500 to-violet-600" icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
                <StatCard label="Active Projects" value={stats.activeProjects} change="+3" trend="up" gradient="bg-gradient-to-br from-blue-500 to-cyan-500" icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} />
                <StatCard label="Crew Members" value={stats.crewMembers} change="+2" trend="up" gradient="bg-gradient-to-br from-emerald-500 to-teal-500" icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
                <StatCard label="Tasks Completed" value={stats.tasksCompleted} change="+18%" trend="up" gradient="bg-gradient-to-br from-amber-500 to-orange-500" icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} />
            </div>

            {/* Main charts row */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {/* Revenue Area Chart - spans 2 cols */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
                            <p className="text-sm text-gray-500">Monthly revenue trend</p>
                        </div>
                        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                            {['Monthly', 'Quarterly', 'Yearly'].map((t, i) => (
                                <button key={t} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${i === 0 ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{t}</button>
                            ))}
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `$${v / 1000}K`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="amount" name="Revenue" stroke="#6366f1" strokeWidth={3} fill="url(#revenueGradient)" dot={{ r: 4, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 3 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Project Status Pie */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Project Status</h3>
                    <p className="text-sm text-gray-500 mb-4">Distribution overview</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={projectStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                {projectStatusData.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {projectStatusData.map(s => (
                            <div key={s.name} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                                <span className="text-xs text-gray-600">{s.name}</span>
                                <span className="text-xs font-bold text-gray-900 ml-auto">{s.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Second charts row */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* Budget vs Spent Bar Chart */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Budget vs Spent</h3>
                            <p className="text-sm text-gray-500">Per project (in thousands)</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={budgetData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `$${v}K`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                            <Bar dataKey="budget" name="Budget" fill="#c7d2fe" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="spent" name="Spent" fill="#6366f1" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Weekly Task Completion */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Task Completion</h3>
                            <p className="text-sm text-gray-500">Weekly overview</p>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-extrabold text-gray-900">77</p>
                            <p className="text-xs text-emerald-600 font-medium">+12% this week</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={weeklyTasks} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                            <Bar dataKey="assigned" name="Assigned" fill="#e0e7ff" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Project Locations Mini Map */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="flex items-center justify-between p-6 pb-0">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Project Locations</h3>
                        <p className="text-sm text-gray-500">Active sites & crew positions</p>
                    </div>
                    <a href="/admin/map" className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                        Open Map
                    </a>
                </div>
                <div className="p-6 pt-4">
                    <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100 rounded-xl overflow-hidden" style={{ height: 280 }}>
                        {/* SVG Mini Map */}
                        <svg viewBox="0 0 600 280" className="w-full h-full">
                            {/* Grid lines */}
                            {[0, 1, 2, 3, 4, 5, 6].map(i => (
                                <line key={`h${i}`} x1={0} y1={i * 46.7} x2={600} y2={i * 46.7} stroke="#c7d2fe" strokeWidth={0.5} opacity={0.4} />
                            ))}
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <line key={`v${i}`} x1={i * 75} y1={0} x2={i * 75} y2={280} stroke="#c7d2fe" strokeWidth={0.5} opacity={0.4} />
                            ))}
                            {/* Road-like paths */}
                            <path d="M0 140 Q150 120 300 140 T600 130" stroke="#a5b4fc" strokeWidth={1.5} fill="none" opacity={0.5} />
                            <path d="M300 0 Q280 70 300 140 T320 280" stroke="#a5b4fc" strokeWidth={1.5} fill="none" opacity={0.5} />

                            {/* Project site markers */}
                            {projects.filter(p => p.lat && p.lng).map((p) => {
                                const x = ((p.lng - (-122.52)) / ((-122.38) - (-122.52))) * 560 + 20;
                                const y = ((37.82 - p.lat) / (37.82 - 37.72)) * 240 + 20;
                                const statusColor = p.status === 'Completed' ? '#10b981' : p.status === 'In Progress' ? '#6366f1' : p.status === 'On Hold' ? '#f59e0b' : '#8b5cf6';
                                return (
                                    <g key={`p-${p.id}`}>
                                        <circle cx={x} cy={y} r={8} fill={statusColor} opacity={0.2}>
                                            {p.status === 'In Progress' && <animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite" />}
                                        </circle>
                                        <circle cx={x} cy={y} r={5} fill={statusColor} stroke="white" strokeWidth={2} />
                                        <text x={x} y={y - 10} textAnchor="middle" fill="#1e293b" fontSize={8} fontWeight="600">{p.name.split(' ')[0]}</text>
                                    </g>
                                );
                            })}

                            {/* Crew markers */}
                            {crewLocations.map((c) => {
                                const x = ((c.lng - (-122.52)) / ((-122.38) - (-122.52))) * 560 + 20;
                                const y = ((37.82 - c.lat) / (37.82 - 37.72)) * 240 + 20;
                                const initials = c.name.split(' ').map(n => n[0]).join('');
                                return (
                                    <g key={`c-${c.id}`}>
                                        {c.status === 'In Transit' && (
                                            <circle cx={x} cy={y} r={10} fill="#f59e0b" opacity={0.15}>
                                                <animate attributeName="r" values="10;16;10" dur="1.5s" repeatCount="indefinite" />
                                            </circle>
                                        )}
                                        <circle cx={x} cy={y} r={10} fill={c.status === 'In Transit' ? '#f59e0b' : '#10b981'} stroke="white" strokeWidth={2} />
                                        <text x={x} y={y + 3} textAnchor="middle" fill="white" fontSize={7} fontWeight="700">{initials}</text>
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Legend overlay */}
                        <div className="absolute bottom-3 left-3 flex gap-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm">
                            <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-600">
                                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> In Progress
                            </span>
                            <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-600">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Completed
                            </span>
                            <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-600">
                                <span className="w-2.5 h-2.5 rounded-full bg-violet-500" /> Planning
                            </span>
                            <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-600">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Crew Transit
                            </span>
                        </div>

                        {/* Stats overlay */}
                        <div className="absolute top-3 right-3 flex gap-2">
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm text-center">
                                <p className="text-xs font-bold text-indigo-600">{projects.filter(p => p.status === 'In Progress').length}</p>
                                <p className="text-[9px] text-gray-500">Active</p>
                            </div>
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm text-center">
                                <p className="text-xs font-bold text-emerald-600">{crewLocations.filter(c => c.status === 'On Site').length}</p>
                                <p className="text-[9px] text-gray-500">On Site</p>
                            </div>
                            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm text-center">
                                <p className="text-xs font-bold text-amber-600">{crewLocations.filter(c => c.status === 'In Transit').length}</p>
                                <p className="text-[9px] text-gray-500">Transit</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom section: Projects + Activity + Top Performers */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Upcoming deadlines */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-base font-bold text-gray-900">Upcoming Deadlines</h3>
                        <a href="/admin/projects" className="text-xs text-indigo-600 font-semibold hover:text-indigo-700">View all</a>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {upcomingDeadlines.map(p => {
                            const daysLeft = Math.ceil((new Date(p.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                            const urgent = daysLeft < 30;
                            return (
                                <div key={p.id} className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50/50 transition-colors cursor-pointer">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${urgent ? 'bg-red-50 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                        {daysLeft}d
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                                        <p className="text-xs text-gray-500">{p.client} - {p.deadline}</p>
                                    </div>
                                    <div className="w-12">
                                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${p.progress > 70 ? 'bg-emerald-500' : p.progress > 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${p.progress}%` }} />
                                        </div>
                                        <p className="text-[10px] text-gray-400 text-center mt-1">{p.progress}%</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Activity feed */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-base font-bold text-gray-900">Recent Activity</h3>
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    </div>
                    <div className="p-5 space-y-4">
                        {activityLog.map((a, i) => {
                            const colors = ['from-indigo-500 to-violet-500', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500', 'from-blue-500 to-cyan-500', 'from-rose-500 to-pink-500', 'from-purple-500 to-indigo-500'];
                            return (
                                <div key={a.id} className="flex gap-3 group">
                                    <div className="relative flex-shrink-0">
                                        <div className={`w-9 h-9 bg-gradient-to-br ${colors[i % colors.length]} rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
                                            {a.user.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        {i < activityLog.length - 1 && <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-5 bg-gray-100" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-700"><span className="font-semibold text-gray-900">{a.user}</span> {a.action}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{a.target} - {a.time}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Top performers */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-base font-bold text-gray-900">Top Performers</h3>
                        <a href="/admin/crew" className="text-xs text-indigo-600 font-semibold hover:text-indigo-700">View all</a>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {topPerformers.map((m, i) => (
                            <div key={m.id} className="px-6 py-3.5 flex items-center gap-3 hover:bg-gray-50/50 transition-colors">
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-gray-100 text-gray-600' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-400'}`}>
                                    {i + 1}
                                </span>
                                <div className={`w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                                    {m.avatar}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900 truncate">{m.name}</p>
                                    <p className="text-xs text-gray-500">{m.role}</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    <span className="text-sm font-bold text-gray-900">{m.rating}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
