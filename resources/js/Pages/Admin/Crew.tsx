import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { crewMembers } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const deptData = [
    { dept: 'Management', count: 2, color: '#6366f1' },
    { dept: 'Operations', count: 2, color: '#3b82f6' },
    { dept: 'Trades', count: 2, color: '#10b981' },
    { dept: 'Engineering', count: 1, color: '#f59e0b' },
    { dept: 'Finance', count: 1, color: '#8b5cf6' },
];

const avatarGradients = [
    'from-indigo-500 to-violet-500', 'from-blue-500 to-cyan-500', 'from-emerald-500 to-teal-500',
    'from-amber-500 to-orange-500', 'from-rose-500 to-pink-500', 'from-purple-500 to-indigo-500',
    'from-sky-500 to-blue-500', 'from-fuchsia-500 to-purple-500',
];

export default function Crew() {
    const active = crewMembers.filter(m => m.status === 'Active').length;
    const avgRating = (crewMembers.reduce((s, m) => s + m.rating, 0) / crewMembers.length).toFixed(1);

    return (
        <AdminLayout title="Crew">
            <Head title="Crew - CrewOps" />

            {/* Summary row */}
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Members', value: crewMembers.length, gradient: 'from-indigo-500 to-violet-600' },
                    { label: 'Active', value: active, gradient: 'from-emerald-500 to-teal-500' },
                    { label: 'On Leave', value: crewMembers.length - active, gradient: 'from-amber-500 to-orange-500' },
                    { label: 'Avg. Rating', value: avgRating, gradient: 'from-blue-500 to-cyan-500' },
                ].map(c => (
                    <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white font-extrabold text-lg shadow-lg`}>{c.value}</div>
                        <p className="text-sm font-medium text-gray-600">{c.label}</p>
                    </div>
                ))}
            </div>

            {/* Department chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                <h3 className="text-base font-bold text-gray-900 mb-4">Members by Department</h3>
                <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={deptData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <Tooltip cursor={{ fill: '#f8fafc' }} />
                        <Bar dataKey="count" name="Members" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                    {['All', 'Active', 'On Leave'].map((f, i) => (
                        <button key={f} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{f}</button>
                    ))}
                </div>
                <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Add Member
                </button>
            </div>

            {/* Crew cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {crewMembers.map((m, idx) => (
                    <div key={m.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`w-14 h-14 bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>{m.avatar}</div>
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${m.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>{m.status}</span>
                        </div>
                        <h3 className="text-base font-bold text-gray-900 group-hover:text-indigo-700 transition-colors">{m.name}</h3>
                        <p className="text-sm text-gray-500 mb-4">{m.role} - {m.department}</p>
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                {m.email}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                {m.phone}
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-1">
                                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                <span className="text-sm font-bold text-gray-900">{m.rating}</span>
                            </div>
                            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">{m.projects} projects</span>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
