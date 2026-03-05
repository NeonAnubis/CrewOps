import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { invoices, expenses } from '../../data/mockData';
import { useState } from 'react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const invoiceStatusColors: Record<string, string> = {
    'Paid': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
    'Overdue': 'bg-red-50 text-red-700 border-red-200',
};

const cashFlowData = [
    { month: 'Sep', income: 45000, expenses: 32000 },
    { month: 'Oct', income: 52000, expenses: 38000 },
    { month: 'Nov', income: 48000, expenses: 35000 },
    { month: 'Dec', income: 61000, expenses: 42000 },
    { month: 'Jan', income: 58000, expenses: 39000 },
    { month: 'Feb', income: 67000, expenses: 45000 },
];

const expenseCategoryData = [
    { name: 'Materials', value: 34700, color: '#6366f1' },
    { name: 'Labor', value: 6200, color: '#10b981' },
    { name: 'Equipment', value: 4200, color: '#f59e0b' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 px-4 py-3">
            <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
                    {p.name}: ${(p.value / 1000).toFixed(1)}K
                </p>
            ))}
        </div>
    );
};

export default function Accounting() {
    const [tab, setTab] = useState<'invoices' | 'expenses'>('invoices');
    const totalInvoiced = invoices.reduce((s, i) => s + parseInt(i.amount.replace(/[$,]/g, '')), 0);
    const totalPaid = invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + parseInt(i.amount.replace(/[$,]/g, '')), 0);
    const totalExpenses = expenses.reduce((s, e) => s + parseInt(e.amount.replace(/[$,]/g, '')), 0);
    const netProfit = totalPaid - totalExpenses;

    return (
        <AdminLayout title="Accounting">
            <Head title="Accounting - CrewOps" />

            {/* Stats with creative design */}
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Invoiced', value: `$${totalInvoiced.toLocaleString()}`, gradient: 'from-indigo-500 to-violet-600', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
                    { label: 'Collected', value: `$${totalPaid.toLocaleString()}`, gradient: 'from-emerald-500 to-teal-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" /></svg> },
                    { label: 'Outstanding', value: `$${(totalInvoiced - totalPaid).toLocaleString()}`, gradient: 'from-amber-500 to-orange-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
                    { label: 'Net Profit', value: `$${netProfit.toLocaleString()}`, gradient: netProfit >= 0 ? 'from-blue-500 to-cyan-500' : 'from-red-500 to-pink-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
                ].map(c => (
                    <div key={c.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
                        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${c.gradient} opacity-[0.06] rounded-full -translate-y-6 translate-x-6 group-hover:scale-150 transition-transform duration-500`} />
                        <div className="flex items-center gap-3 mb-2">
                            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white shadow-lg`}>{c.icon}</div>
                            <p className="text-sm text-gray-500 font-medium">{c.label}</p>
                        </div>
                        <p className="text-2xl font-extrabold text-gray-900 tracking-tight">{c.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {/* Cash flow area chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Cash Flow</h3>
                            <p className="text-sm text-gray-500">Income vs Expenses over 6 months</p>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={cashFlowData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(v) => `$${v / 1000}K`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                            <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2.5} fill="url(#incomeGrad)" dot={{ r: 4, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }} />
                            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2.5} fill="url(#expenseGrad)" dot={{ r: 4, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Expense categories pie */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-base font-bold text-gray-900 mb-1">Expense Breakdown</h3>
                    <p className="text-sm text-gray-500 mb-2">By category</p>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie data={expenseCategoryData} cx="50%" cy="50%" innerRadius={48} outerRadius={75} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                {expenseCategoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-3 mt-2">
                        {expenseCategoryData.map(c => (
                            <div key={c.name} className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                                <span className="text-sm text-gray-600 flex-1">{c.name}</span>
                                <span className="text-sm font-bold text-gray-900">${c.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* QuickBooks banner */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 800 100" preserveAspectRatio="none">
                        <circle cx="700" cy="30" r="60" fill="white" />
                        <circle cx="100" cy="80" r="40" fill="white" />
                    </svg>
                </div>
                <div className="flex items-center gap-4 relative">
                    <div className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                    </div>
                    <div>
                        <p className="font-bold text-base">QuickBooks Online Connected</p>
                        <p className="text-emerald-100 text-sm">Last synced 5 minutes ago. All transactions up to date.</p>
                    </div>
                </div>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border border-white/20 relative">Sync Now</button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
                <button onClick={() => setTab('invoices')} className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'invoices' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Invoices</button>
                <button onClick={() => setTab('expenses')} className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'expenses' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Expenses</button>
            </div>

            {tab === 'invoices' ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Invoice</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Client</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Project</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Due Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {invoices.map(inv => (
                                <tr key={inv.id} className="hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                                    <td className="px-6 py-4 text-sm font-bold text-indigo-600">{inv.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.client}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{inv.project}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{inv.amount}</td>
                                    <td className="px-6 py-4"><span className={`text-xs font-medium px-3 py-1 rounded-full border ${invoiceStatusColors[inv.status]}`}>{inv.status}</span></td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{inv.dueDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Description</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Category</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Project</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Vendor</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {expenses.map(exp => (
                                <tr key={exp.id} className="hover:bg-indigo-50/30 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{exp.description}</td>
                                    <td className="px-6 py-4"><span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-medium">{exp.category}</span></td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{exp.project}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{exp.vendor}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-red-600">{exp.amount}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{exp.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </AdminLayout>
    );
}
