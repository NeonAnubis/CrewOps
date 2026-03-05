import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { projects } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState } from 'react';

const statusColors: Record<string, string> = {
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Planning': 'bg-amber-50 text-amber-700 border-amber-200',
    'On Hold': 'bg-gray-100 text-gray-600 border-gray-200',
};
const statusDots: Record<string, string> = {
    'In Progress': 'bg-indigo-500', 'Completed': 'bg-emerald-500', 'Planning': 'bg-amber-500', 'On Hold': 'bg-gray-400',
};

const progressData = projects.map(p => ({
    name: p.name.split(' ').slice(0, 2).join(' '),
    progress: p.progress,
    color: p.progress === 100 ? '#10b981' : p.progress > 60 ? '#6366f1' : p.progress > 30 ? '#f59e0b' : '#ef4444',
}));

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 px-4 py-3">
            <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} className="text-sm font-semibold" style={{ color: p.payload.color }}>{p.value}% complete</p>
            ))}
        </div>
    );
};

export default function Projects() {
    const [view, setView] = useState<'table' | 'cards'>('table');
    const counts = {
        all: projects.length,
        active: projects.filter(p => p.status === 'In Progress').length,
        planning: projects.filter(p => p.status === 'Planning').length,
        completed: projects.filter(p => p.status === 'Completed').length,
    };

    return (
        <AdminLayout title="Projects">
            <Head title="Projects - CrewOps" />

            {/* Summary cards */}
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Projects', value: counts.all, color: 'from-indigo-500 to-violet-600' },
                    { label: 'In Progress', value: counts.active, color: 'from-blue-500 to-cyan-500' },
                    { label: 'Planning', value: counts.planning, color: 'from-amber-500 to-orange-500' },
                    { label: 'Completed', value: counts.completed, color: 'from-emerald-500 to-teal-500' },
                ].map(c => (
                    <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white font-extrabold text-lg shadow-lg`}>{c.value}</div>
                        <p className="text-sm font-medium text-gray-600">{c.label}</p>
                    </div>
                ))}
            </div>

            {/* Progress chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                <h3 className="text-base font-bold text-gray-900 mb-4">Project Progress Overview</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={progressData} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${v}%`} />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} width={100} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                        <Bar dataKey="progress" radius={[0, 8, 8, 0]} barSize={18}>
                            {progressData.map((entry, i) => (
                                <Cell key={i} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input type="text" placeholder="Search projects..." className="outline-none text-sm text-gray-600 w-48" />
                </div>
                <div className="flex gap-2">
                    <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                        <button onClick={() => setView('table')} className={`p-2 rounded-md transition-colors ${view === 'table' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                        </button>
                        <button onClick={() => setView('cards')} className={`p-2 rounded-md transition-colors ${view === 'cards' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" /></svg>
                        </button>
                    </div>
                    <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        New Project
                    </button>
                </div>
            </div>

            {view === 'table' ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50/50">
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Budget</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Manager</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Deadline</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {projects.map(p => (
                                    <tr key={p.id} className="hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDots[p.status]}`} />
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">{p.name}</p>
                                                    <p className="text-xs text-gray-500">{p.client}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex text-xs font-medium px-3 py-1 rounded-full border ${statusColors[p.status]}`}>{p.status}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3 w-32">
                                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                    <div className={`h-full rounded-full transition-all ${p.progress === 100 ? 'bg-emerald-500' : p.progress > 60 ? 'bg-indigo-500' : p.progress > 30 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${p.progress}%` }} />
                                                </div>
                                                <span className="text-xs font-bold text-gray-700 w-8">{p.progress}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{p.budget}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-md flex items-center justify-center text-white text-[9px] font-bold">{p.manager.split(' ').map(n => n[0]).join('')}</div>
                                                <span className="text-sm text-gray-600">{p.manager}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{p.deadline}</td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.priority === 'High' ? 'bg-red-50 text-red-600' : p.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-500'}`}>{p.priority}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map(p => (
                        <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group">
                            <div className="flex items-center justify-between mb-3">
                                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusColors[p.status]}`}>{p.status}</span>
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded ${p.priority === 'High' ? 'bg-red-50 text-red-600' : p.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-gray-50 text-gray-500'}`}>{p.priority}</span>
                            </div>
                            <h3 className="text-base font-bold text-gray-900 group-hover:text-indigo-700 transition-colors mb-1">{p.name}</h3>
                            <p className="text-xs text-gray-500 mb-4">{p.client}</p>
                            <div className="mb-3">
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-500">Progress</span>
                                    <span className="font-bold text-gray-700">{p.progress}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${p.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${p.progress}%` }} />
                                </div>
                            </div>
                            <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-md flex items-center justify-center text-white text-[9px] font-bold">{p.manager.split(' ').map(n => n[0]).join('')}</div>
                                    <span className="text-xs text-gray-500">{p.manager}</span>
                                </div>
                                <span className="text-xs text-gray-400">{p.budget}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
