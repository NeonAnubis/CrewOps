import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { scheduleEvents } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const days = ['Mon 6', 'Tue 7', 'Wed 8', 'Thu 9', 'Fri 10'];
const hours = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

const workloadData = [
    { name: 'Sarah', hours: 12 },
    { name: 'James', hours: 24 },
    { name: 'Maria', hours: 8 },
    { name: 'David', hours: 18 },
    { name: 'Mike', hours: 26 },
    { name: 'Robert', hours: 14 },
];

const eventColors: Record<string, string> = {
    'bg-blue-500': 'bg-gradient-to-r from-blue-500 to-indigo-500',
    'bg-green-500': 'bg-gradient-to-r from-emerald-500 to-teal-500',
    'bg-purple-500': 'bg-gradient-to-r from-violet-500 to-purple-500',
    'bg-orange-500': 'bg-gradient-to-r from-amber-500 to-orange-500',
    'bg-teal-500': 'bg-gradient-to-r from-teal-500 to-cyan-500',
    'bg-red-500': 'bg-gradient-to-r from-rose-500 to-red-500',
    'bg-yellow-500': 'bg-gradient-to-r from-yellow-500 to-amber-500',
};

const crewAvailability = [
    { name: 'Sarah Chen', status: 'Available', color: 'bg-emerald-500' },
    { name: 'James Wilson', status: 'On Site', color: 'bg-indigo-500' },
    { name: 'Maria Lopez', status: 'Available', color: 'bg-emerald-500' },
    { name: 'David Kim', status: 'On Site', color: 'bg-indigo-500' },
    { name: 'Mike Johnson', status: 'On Site', color: 'bg-indigo-500' },
    { name: 'Robert Garcia', status: 'Available', color: 'bg-emerald-500' },
    { name: 'Emily Thompson', status: 'On Leave', color: 'bg-gray-400' },
];

export default function Schedule() {
    return (
        <AdminLayout title="Schedule">
            <Head title="Schedule - CrewOps" />

            {/* Header toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-100">
                        <button className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
                            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <h2 className="text-base font-bold text-gray-900 px-2">March 2026</h2>
                        <button className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
                            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                    <button className="px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold border border-indigo-100">Today</button>
                </div>
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                    {['Day', 'Week', 'Month'].map((v, i) => (
                        <button key={v} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i === 1 ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>{v}</button>
                    ))}
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="grid grid-cols-[80px_repeat(5,1fr)] border-b border-gray-100">
                    <div className="p-3" />
                    {days.map((d, i) => {
                        const isToday = d === 'Thu 9';
                        return (
                            <div key={d} className={`p-3 text-center border-l border-gray-100 ${isToday ? 'bg-indigo-50/50' : ''}`}>
                                <p className="text-xs font-semibold text-gray-500 uppercase">{d.split(' ')[0]}</p>
                                <p className={`text-2xl font-extrabold mt-0.5 ${isToday ? 'text-indigo-600' : 'text-gray-900'}`}>{d.split(' ')[1]}</p>
                                {isToday && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mx-auto mt-1" />}
                            </div>
                        );
                    })}
                </div>
                <div className="grid grid-cols-[80px_repeat(5,1fr)]">
                    {hours.map(h => (
                        <div key={h} className="contents">
                            <div className="p-2 text-[11px] text-gray-400 text-right pr-3 border-t border-gray-50 h-16 flex items-start justify-end pt-1 font-medium">{h}</div>
                            {days.map(d => {
                                const isToday = d === 'Thu 9';
                                return (
                                    <div key={`${h}-${d}`} className={`border-l border-t border-gray-50 h-16 relative p-0.5 ${isToday ? 'bg-indigo-50/20' : ''}`}>
                                        {scheduleEvents.filter(e => {
                                            const dayNum = parseInt(d.split(' ')[1]);
                                            const eventDay = parseInt(e.date.split('-')[2]);
                                            const eventStartHour = e.time.split(' - ')[0];
                                            return eventDay === dayNum && eventStartHour === h;
                                        }).map(e => (
                                            <div key={e.id} className={`${eventColors[e.color] || e.color} text-white text-xs rounded-lg px-2 py-1 cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all`}>
                                                <p className="font-semibold truncate">{e.title.split(' - ')[0]}</p>
                                                <p className="opacity-80 truncate text-[10px]">{e.crew.length} crew</p>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom section */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Upcoming events */}
                <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-base font-bold text-gray-900">Upcoming Events</h3>
                        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">{scheduleEvents.length}</span>
                    </div>
                    <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
                        {scheduleEvents.map(e => (
                            <div key={e.id} className="flex items-center gap-3 px-5 py-3 hover:bg-indigo-50/30 transition-colors cursor-pointer">
                                <div className={`w-1 h-10 rounded-full ${eventColors[e.color]?.replace('bg-gradient-to-r', 'bg-gradient-to-b') || e.color}`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900 truncate">{e.title}</p>
                                    <p className="text-[11px] text-gray-500">{e.date} | {e.time}</p>
                                </div>
                                <div className="flex -space-x-1.5">
                                    {e.crew.slice(0, 3).map((c, i) => (
                                        <div key={i} className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-md border-2 border-white flex items-center justify-center">
                                            <span className="text-[8px] font-bold text-white">{c.split(' ').map(n => n[0]).join('')}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly workload chart */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-base font-bold text-gray-900 mb-1">Weekly Workload</h3>
                    <p className="text-sm text-gray-500 mb-4">Hours scheduled per crew member</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={workloadData} margin={{ top: 0, right: 0, left: -15, bottom: 0 }}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${v}h`} />
                            <Tooltip cursor={{ fill: '#f8fafc' }} formatter={(value: number) => [`${value}h`, 'Hours']} />
                            <Bar dataKey="hours" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Crew availability */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-50">
                        <h3 className="text-base font-bold text-gray-900">Crew Availability</h3>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {crewAvailability.map((c, i) => (
                            <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/50 transition-colors">
                                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center text-white text-[10px] font-bold">
                                    {c.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <span className="text-sm text-gray-700 flex-1 font-medium">{c.name}</span>
                                <span className="flex items-center gap-1.5">
                                    <div className={`w-2 h-2 rounded-full ${c.color}`} />
                                    <span className="text-xs text-gray-500 font-medium">{c.status}</span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
