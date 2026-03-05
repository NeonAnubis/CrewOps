import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Register() {
    const [form, setForm] = useState({ name: '', company: '', email: '', password: '' });

    return (
        <>
            <Head title="Register - CrewOps" />
            <div className="min-h-screen flex">
                <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent-600 via-primary-700 to-primary-800 relative overflow-hidden">
                    <div className="absolute inset-0">
                        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80" alt="Modern building" className="w-full h-full object-cover opacity-20" />
                    </div>
                    <div className="relative z-10 flex flex-col justify-center px-16">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <span className="text-2xl font-bold text-white">CrewOps</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white leading-tight mb-4">Start your free trial<br />today</h2>
                        <p className="text-white/70 text-lg max-w-md">No credit card required. Get full access for 14 days.</p>
                        <div className="mt-12 space-y-4">
                            {['Full access to all features', 'Unlimited projects during trial', '24/7 support'].map(f => (
                                <div key={f} className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    <span className="text-white/80">{f}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                    <div className="w-full max-w-md">
                        <div className="lg:hidden flex items-center gap-2 mb-8">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-600 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <span className="text-xl font-bold text-gray-900">CrewOps</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h1>
                        <p className="text-gray-500 mb-8">Start your 14-day free trial</p>
                        <form onSubmit={e => { e.preventDefault(); window.location.href = '/admin/dashboard'; }} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                                    <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                                    <input type="text" value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="Your company" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@company.com" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                                <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Min. 8 characters" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all text-sm" />
                            </div>
                            <div className="flex items-start gap-2">
                                <input type="checkbox" id="terms" className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                                <label htmlFor="terms" className="text-sm text-gray-600">I agree to the <a href="#" className="text-primary-600 font-medium">Terms of Service</a> and <a href="#" className="text-primary-600 font-medium">Privacy Policy</a></label>
                            </div>
                            <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/25">Create Account</button>
                        </form>
                        <p className="mt-8 text-center text-sm text-gray-500">
                            Already have an account? <Link href="/login" className="text-primary-600 font-semibold hover:text-primary-700">Sign in</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
