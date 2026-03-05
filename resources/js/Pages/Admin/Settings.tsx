import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { useState } from 'react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General' },
        { id: 'team', label: 'Team' },
        { id: 'billing', label: 'Billing' },
        { id: 'integrations', label: 'Integrations' },
        { id: 'notifications', label: 'Notifications' },
    ];

    return (
        <AdminLayout title="Settings">
            <Head title="Settings - CrewOps" />

            <div className="flex gap-8">
                {/* Sidebar tabs */}
                <div className="hidden md:block w-56 flex-shrink-0">
                    <nav className="space-y-1">
                        {tabs.map(tab => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-50'}`}>{tab.label}</button>
                        ))}
                    </nav>
                </div>

                {/* Content */}
                <div className="flex-1 max-w-2xl">
                    {activeTab === 'general' && (
                        <div className="space-y-8">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-6">Organization Details</h3>
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name</label>
                                        <input type="text" defaultValue="CrewOps Demo Corp" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry</label>
                                            <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm">
                                                <option>Construction</option>
                                                <option>Landscaping</option>
                                                <option>Electrical</option>
                                                <option>Plumbing</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Size</label>
                                            <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm">
                                                <option>10-50 employees</option>
                                                <option>50-100 employees</option>
                                                <option>100+ employees</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
                                        <input type="text" defaultValue="123 Business Ave, Suite 100, San Francisco, CA 94105" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm" />
                                    </div>
                                </div>
                                <div className="mt-6 flex justify-end">
                                    <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20 px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors">Save Changes</button>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-6">Tenant Configuration</h3>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Multi-tenant Isolation', desc: 'Strict data isolation between tenants', enabled: true },
                                        { label: 'Subdomain Routing', desc: 'Enable custom subdomain per tenant', enabled: true },
                                        { label: 'White Label', desc: 'Allow tenants to customize branding', enabled: false },
                                    ].map(s => (
                                        <div key={s.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{s.label}</p>
                                                <p className="text-xs text-gray-500">{s.desc}</p>
                                            </div>
                                            <button className={`relative w-11 h-6 rounded-full transition-colors ${s.enabled ? 'bg-primary-600' : 'bg-gray-300'}`}>
                                                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${s.enabled ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'integrations' && (
                        <div className="space-y-4">
                            {[
                                { name: 'QuickBooks', desc: 'Accounting & invoicing sync', connected: true, icon: 'QB' },
                                { name: 'Google Calendar', desc: 'Schedule synchronization', connected: true, icon: 'GC' },
                                { name: 'Slack', desc: 'Team notifications', connected: false, icon: 'SL' },
                                { name: 'Stripe', desc: 'Payment processing', connected: false, icon: 'ST' },
                                { name: 'Google Maps', desc: 'Location & routing', connected: true, icon: 'GM' },
                            ].map(i => (
                                <div key={i.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm ${i.connected ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-500'}`}>{i.icon}</div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{i.name}</p>
                                            <p className="text-xs text-gray-500">{i.desc}</p>
                                        </div>
                                    </div>
                                    <button className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${i.connected ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
                                        {i.connected ? 'Connected' : 'Connect'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'billing' && (
                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-6 text-white">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-white/70 text-sm">Current Plan</p>
                                        <p className="text-2xl font-bold">Professional</p>
                                    </div>
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">$79/mo</span>
                                </div>
                                <div className="flex gap-4">
                                    <button className="bg-white text-primary-600 px-4 py-2 rounded-xl text-sm font-semibold">Upgrade Plan</button>
                                    <button className="bg-white/20 text-white px-4 py-2 rounded-xl text-sm font-semibold">Manage Billing</button>
                                </div>
                            </div>
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage This Month</h3>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Crew Members', used: 42, max: 50 },
                                        { label: 'Active Projects', used: 24, max: 999 },
                                        { label: 'Storage', used: 8.2, max: 25, unit: 'GB' },
                                    ].map(u => (
                                        <div key={u.label}>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-600">{u.label}</span>
                                                <span className="font-medium text-gray-900">{u.used}{u.unit ? u.unit : ''} / {u.max === 999 ? 'Unlimited' : u.max + (u.unit || '')}</span>
                                            </div>
                                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary-500 rounded-full" style={{ width: `${u.max === 999 ? 10 : (u.used / u.max) * 100}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'team' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
                                <button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20 px-4 py-2 rounded-xl text-sm font-semibold">Invite Member</button>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { name: 'Admin User', email: 'admin@crewops.com', role: 'Owner' },
                                    { name: 'Sarah Chen', email: 'sarah@crewops.com', role: 'Admin' },
                                    { name: 'James Wilson', email: 'james@crewops.com', role: 'Manager' },
                                    { name: 'Lisa Wang', email: 'lisa@crewops.com', role: 'Accountant' },
                                ].map((m, i) => (
                                    <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50">
                                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xs">{m.name.split(' ').map(n => n[0]).join('')}</div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-gray-900">{m.name}</p>
                                            <p className="text-xs text-gray-500">{m.email}</p>
                                        </div>
                                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{m.role}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
                            <div className="space-y-4">
                                {[
                                    { label: 'Project updates', desc: 'Get notified when projects are updated', email: true, push: true },
                                    { label: 'Proposal status changes', desc: 'When proposals are accepted or rejected', email: true, push: true },
                                    { label: 'Task assignments', desc: 'When tasks are assigned to you', email: true, push: false },
                                    { label: 'Schedule changes', desc: 'When crew schedules are modified', email: false, push: true },
                                    { label: 'Invoice payments', desc: 'When invoices are paid', email: true, push: false },
                                ].map(n => (
                                    <div key={n.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{n.label}</p>
                                            <p className="text-xs text-gray-500">{n.desc}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <label className="flex items-center gap-1.5 text-xs text-gray-500">
                                                <input type="checkbox" defaultChecked={n.email} className="w-4 h-4 rounded border-gray-300 text-primary-600" /> Email
                                            </label>
                                            <label className="flex items-center gap-1.5 text-xs text-gray-500">
                                                <input type="checkbox" defaultChecked={n.push} className="w-4 h-4 rounded border-gray-300 text-primary-600" /> Push
                                            </label>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
