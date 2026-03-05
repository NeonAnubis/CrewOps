import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { tasks } from '../../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const statusConfig: Record<string, { color: string; dot: string; bg: string }> = {
    'In Progress': { color: '#6366f1', dot: 'bg-indigo-500', bg: 'bg-indigo-50 border-indigo-100' },
    'Pending': { color: '#f59e0b', dot: 'bg-amber-500', bg: 'bg-amber-50 border-amber-100' },
    'Scheduled': { color: '#8b5cf6', dot: 'bg-violet-500', bg: 'bg-violet-50 border-violet-100' },
    'Completed': { color: '#10b981', dot: 'bg-emerald-500', bg: 'bg-emerald-50 border-emerald-100' },
};

const priorityColors: Record<string, string> = {
    'High': 'bg-red-50 text-red-600 border-red-200',
    'Medium': 'bg-amber-50 text-amber-600 border-amber-200',
    'Low': 'bg-gray-50 text-gray-500 border-gray-200',
};

const avatarGradients = [
    'from-indigo-500 to-violet-500', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500',
    'from-blue-500 to-cyan-500', 'from-rose-500 to-pink-500', 'from-purple-500 to-fuchsia-500',
];

export default function Tasks() {
    const groupedTasks = {
        'In Progress': tasks.filter(t => t.status === 'In Progress'),
        'Pending': tasks.filter(t => t.status === 'Pending'),
        'Scheduled': tasks.filter(t => t.status === 'Scheduled'),
        'Completed': tasks.filter(t => t.status === 'Completed'),
    };

    const pieData = Object.entries(groupedTasks).map(([name, items]) => ({
        name, value: items.length, color: statusConfig[name].color,
    }));

    return (
        <AdminLayout title="Tasks">
            <Head title="Tasks - CrewOps" />

            {/* Stats + mini pie */}
            <div className="grid sm:grid-cols-5 gap-4 mb-8">
                <div className="sm:col-span-3 grid grid-cols-3 gap-4">
                    {[
                        { label: 'Total Tasks', value: tasks.length, gradient: 'from-indigo-500 to-violet-600' },
                        { label: 'In Progress', value: groupedTasks['In Progress'].length, gradient: 'from-blue-500 to-cyan-500' },
                        { label: 'Completed', value: groupedTasks['Completed'].length, gradient: 'from-emerald-500 to-teal-500' },
                    ].map(c => (
                        <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white font-extrabold text-lg shadow-lg mb-3`}>{c.value}</div>
                            <p className="text-sm font-medium text-gray-500">{c.label}</p>
                        </div>
                    ))}
                </div>
                <div className="sm:col-span-2 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                    <ResponsiveContainer width={100} height={100}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={28} outerRadius={45} paddingAngle={3} dataKey="value" strokeWidth={0}>
                                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-1.5">
                        {pieData.map(s => (
                            <div key={s.name} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                <span className="text-xs text-gray-600">{s.name}</span>
                                <span className="text-xs font-bold text-gray-900">{s.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input type="text" placeholder="Search tasks..." className="outline-none text-sm text-gray-600 w-48" />
                </div>
                <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Task
                </button>
            </div>

            {/* Kanban Board */}
            <div className="grid lg:grid-cols-4 gap-5">
                {Object.entries(groupedTasks).map(([status, items]) => (
                    <div key={status}>
                        <div className={`flex items-center gap-2.5 mb-4 px-3 py-2.5 rounded-xl border ${statusConfig[status].bg}`}>
                            <div className={`w-2.5 h-2.5 rounded-full ${statusConfig[status].dot}`} />
                            <h3 className="text-sm font-bold text-gray-800">{status}</h3>
                            <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full border border-gray-100 ml-auto font-semibold">{items.length}</span>
                        </div>
                        <div className="space-y-3">
                            {items.map((t, idx) => (
                                <div key={t.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group">
                                    <div className="flex items-start justify-between mb-2.5">
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${priorityColors[t.priority]}`}>{t.priority}</span>
                                        <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md font-medium">{t.category}</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-gray-900 mb-1.5 group-hover:text-indigo-700 transition-colors leading-snug">{t.title}</h4>
                                    <p className="text-xs text-gray-500 mb-3 truncate">{t.project}</p>
                                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-6 h-6 bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} rounded-md flex items-center justify-center`}>
                                                <span className="text-[8px] font-bold text-white">{t.assignee.split(' ').map(n => n[0]).join('')}</span>
                                            </div>
                                            <span className="text-xs text-gray-500 font-medium">{t.assignee.split(' ')[0]}</span>
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-medium">{t.dueDate.slice(5)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
