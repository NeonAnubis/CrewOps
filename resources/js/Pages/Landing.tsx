import { Head, Link } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';

function useScrollAnimation() {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.15 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
}

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-600 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <span className={`text-xl font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>CrewOps</span>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    {['Features', 'Solutions', 'Pricing', 'About'].map(item => (
                        <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium transition-colors hover:text-primary-500 ${scrolled ? 'text-gray-600' : 'text-white/80'}`}>{item}</a>
                    ))}
                </div>
                <div className="hidden md:flex items-center gap-4">
                    <Link href="/login" className={`text-sm font-medium transition-colors ${scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white/90 hover:text-white'}`}>Log in</Link>
                    <Link href="/register" className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/25">Start Free Trial</Link>
                </div>
                <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden">
                    <svg className={`w-6 h-6 ${scrolled ? 'text-gray-900' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
            </div>
            {mobileOpen && (
                <div className="md:hidden bg-white shadow-xl border-t px-6 py-4 space-y-3">
                    {['Features', 'Solutions', 'Pricing', 'About'].map(item => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="block text-gray-700 font-medium">{item}</a>
                    ))}
                    <Link href="/login" className="block text-gray-700 font-medium">Log in</Link>
                    <Link href="/register" className="block bg-primary-600 text-white text-center py-2.5 rounded-xl font-semibold">Start Free Trial</Link>
                </div>
            )}
        </nav>
    );
}

function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" alt="Construction site" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-900/70 to-primary-900/60" />
            </div>
            {/* Floating elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="relative max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-8 border border-white/20">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-white/90 text-sm font-medium">Trusted by 2,500+ businesses</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight tracking-tight">
                        Build Smarter.<br />
                        <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Manage Better.</span>
                    </h1>
                    <p className="mt-6 text-xl text-white/70 leading-relaxed max-w-lg">
                        The all-in-one platform for project-based businesses. Proposals, scheduling, crew management, and accounting — unified.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4">
                        <Link href="/register" className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:shadow-2xl hover:shadow-primary-500/30 text-center">
                            Get Started Free
                        </Link>
                        <a href="#features" className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all backdrop-blur-sm text-center">
                            See How It Works
                        </a>
                    </div>
                    <div className="mt-12 flex items-center gap-8">
                        <div><p className="text-3xl font-bold text-white">98%</p><p className="text-white/50 text-sm">Client Retention</p></div>
                        <div className="w-px h-10 bg-white/20" />
                        <div><p className="text-3xl font-bold text-white">3.2x</p><p className="text-white/50 text-sm">Faster Scheduling</p></div>
                        <div className="w-px h-10 bg-white/20" />
                        <div><p className="text-3xl font-bold text-white">$2M+</p><p className="text-white/50 text-sm">Revenue Managed</p></div>
                    </div>
                </div>
                <div className="hidden lg:block relative">
                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-3xl blur-2xl" />
                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" alt="Dashboard preview" className="relative rounded-2xl shadow-2xl border border-white/10" />
                    </div>
                    {/* Floating card */}
                    <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-4 animate-bounce" style={{ animationDuration: '3s' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900">Proposal Accepted</p>
                                <p className="text-xs text-gray-500">$125,000 - Metro Holdings</p>
                            </div>
                        </div>
                    </div>
                    {/* Floating card 2 */}
                    <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-2xl p-4 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-900">Crew Scheduled</p>
                                <p className="text-xs text-gray-500">8 members assigned</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
        </section>
    );
}

function FeatureSection() {
    const anim1 = useScrollAnimation();
    const anim2 = useScrollAnimation();
    const anim3 = useScrollAnimation();
    const anim4 = useScrollAnimation();

    const features = [
        {
            ref: anim1, icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            ),
            title: 'Smart Proposals', desc: 'Generate professional proposals in minutes with dynamic templates, auto-pricing, and e-signature integration.',
            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80', color: 'from-blue-500 to-cyan-500'
        },
        {
            ref: anim2, icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            ),
            title: 'Crew Scheduling', desc: 'Drag-and-drop calendar with real-time availability, conflict detection, and automated crew notifications.',
            image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80', color: 'from-violet-500 to-purple-500'
        },
        {
            ref: anim3, icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            ),
            title: 'Task Management', desc: 'Kanban boards, Gantt charts, and priority tracking. Keep every project on schedule with automated reminders.',
            image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80', color: 'from-emerald-500 to-teal-500'
        },
        {
            ref: anim4, icon: (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ),
            title: 'QuickBooks Integration', desc: 'Seamless accounting sync with QuickBooks. Invoices, expenses, and payroll — automatically reconciled.',
            image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80', color: 'from-orange-500 to-red-500'
        },
    ];

    return (
        <section id="features" className="py-32 bg-gray-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-primary-600 font-semibold text-sm tracking-wider uppercase">Features</span>
                    <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-gray-900">Everything you need to <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">run your business</span></h2>
                    <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">One platform to replace your scattered tools. Built for project-based operations.</p>
                </div>

                <div className="space-y-32">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            ref={f.ref.ref}
                            className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${f.ref.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} text-white mb-6`}>{f.icon}</div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">{f.title}</h3>
                                <p className="text-lg text-gray-600 leading-relaxed mb-6">{f.desc}</p>
                                <ul className="space-y-3">
                                    {['Real-time collaboration', 'Multi-tenant isolation', 'Mobile responsive'].map(item => (
                                        <li key={item} className="flex items-center gap-3 text-gray-600">
                                            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={`relative ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                                <div className={`absolute -inset-4 bg-gradient-to-r ${f.color} rounded-3xl opacity-10 blur-2xl`} />
                                <img src={f.image} alt={f.title} className="relative rounded-2xl shadow-2xl w-full h-80 object-cover" />
                                {/* Overlapping card */}
                                <div className={`absolute ${i % 2 === 0 ? '-bottom-6 -right-6' : '-bottom-6 -left-6'} bg-white rounded-2xl shadow-xl p-5 max-w-xs`}>
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${f.color}`} />
                                        <span className="text-sm font-semibold text-gray-800">Live Status</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div className={`h-full bg-gradient-to-r ${f.color} rounded-full`} style={{ width: `${65 + i * 10}%` }} />
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">{65 + i * 10}% efficiency improvement</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function SolutionsSection() {
    const anim = useScrollAnimation();
    const solutions = [
        { title: 'Construction', desc: 'Manage crews, permits, and timelines across multiple job sites.', icon: (<svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>), img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80' },
        { title: 'Landscaping', desc: 'Schedule seasonal work, manage equipment, and track maintenance contracts.', icon: (<svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>), img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80' },
        { title: 'Electrical', desc: 'Coordinate inspections, track certifications, and manage service calls.', icon: (<svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>), img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80' },
        { title: 'Plumbing', desc: 'Dispatch crews, manage inventory, and handle emergency requests.', icon: (<svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>), img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80' },
    ];

    return (
        <section id="solutions" className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <div ref={anim.ref} className={`text-center mb-20 transition-all duration-1000 ${anim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <span className="text-primary-600 font-semibold text-sm tracking-wider uppercase">Solutions</span>
                    <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-gray-900">Built for <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">your industry</span></h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {solutions.map((s, i) => {
                        const a = useScrollAnimation();
                        return (
                            <div key={i} ref={a.ref} className={`group relative rounded-3xl overflow-hidden h-96 transition-all duration-700 ${a.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                                <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <span className="mb-3 block">{s.icon}</span>
                                    <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function TestimonialSection() {
    const anim = useScrollAnimation();
    const testimonials = [
        { quote: "CrewOps transformed how we manage our 50+ crew members. Scheduling conflicts dropped by 90%.", name: 'Michael Torres', role: 'CEO, Torres Construction', avatar: 'MT' },
        { quote: "The proposal builder alone saved us 15 hours a week. Clients love the professional look.", name: 'Jennifer Adams', role: 'Owner, Adams Landscaping', avatar: 'JA' },
        { quote: "QuickBooks integration is flawless. No more manual data entry. Our accountant is thrilled.", name: 'Robert Chen', role: 'CFO, Pacific Builders', avatar: 'RC' },
    ];

    return (
        <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900 relative overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
            </div>
            <div className="relative max-w-7xl mx-auto px-6">
                <div ref={anim.ref} className={`text-center mb-16 transition-all duration-1000 ${anim.isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="text-primary-400 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
                    <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-white">Loved by <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">thousands</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, j) => (
                                    <svg key={j} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                ))}
                            </div>
                            <p className="text-white/80 leading-relaxed mb-6">"{t.quote}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                                <div>
                                    <p className="text-white font-semibold">{t.name}</p>
                                    <p className="text-white/50 text-sm">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function PricingSection() {
    const anim = useScrollAnimation();
    const plans = [
        { name: 'Starter', price: '$29', period: '/mo', desc: 'Perfect for small crews', features: ['Up to 10 crew members', '5 active projects', 'Basic scheduling', 'Email support', 'Mobile app access'], popular: false },
        { name: 'Professional', price: '$79', period: '/mo', desc: 'For growing businesses', features: ['Up to 50 crew members', 'Unlimited projects', 'Advanced scheduling', 'QuickBooks integration', 'Priority support', 'Custom proposals', 'API access'], popular: true },
        { name: 'Enterprise', price: '$199', period: '/mo', desc: 'For large operations', features: ['Unlimited crew members', 'Unlimited projects', 'White-label options', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee', 'On-site training'], popular: false },
    ];

    return (
        <section id="pricing" className="py-32 bg-gray-50 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div ref={anim.ref} className={`text-center mb-16 transition-all duration-1000 ${anim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <span className="text-primary-600 font-semibold text-sm tracking-wider uppercase">Pricing</span>
                    <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-gray-900">Simple, transparent <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">pricing</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((p, i) => (
                        <div key={i} className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${p.popular ? 'bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-2xl shadow-primary-500/25 scale-105' : 'bg-white shadow-xl hover:shadow-2xl'}`}>
                            {p.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-1 rounded-full">MOST POPULAR</div>}
                            <h3 className={`text-xl font-bold ${p.popular ? 'text-white' : 'text-gray-900'}`}>{p.name}</h3>
                            <p className={`text-sm mt-1 ${p.popular ? 'text-white/70' : 'text-gray-500'}`}>{p.desc}</p>
                            <div className="mt-6 mb-8">
                                <span className="text-5xl font-black">{p.price}</span>
                                <span className={p.popular ? 'text-white/70' : 'text-gray-500'}>{p.period}</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {p.features.map(f => (
                                    <li key={f} className="flex items-center gap-2 text-sm">
                                        <svg className={`w-5 h-5 flex-shrink-0 ${p.popular ? 'text-white' : 'text-green-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        <span className={p.popular ? 'text-white/90' : 'text-gray-600'}>{f}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href="/register" className={`block text-center py-3 rounded-xl font-semibold transition-all ${p.popular ? 'bg-white text-primary-600 hover:bg-gray-100' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>
                                Get Started
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CTASection() {
    const anim = useScrollAnimation();
    return (
        <section className="py-32 bg-white relative overflow-hidden">
            <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" alt="Modern building" className="w-full h-full object-cover opacity-10" />
            </div>
            <div ref={anim.ref} className={`relative max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${anim.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">
                    Ready to transform your<br /><span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">business operations?</span>
                </h2>
                <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto">Join 2,500+ businesses already using CrewOps to streamline their operations.</p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/register" className="bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 rounded-2xl text-lg font-bold transition-all hover:shadow-2xl hover:shadow-primary-500/30">Start Your Free Trial</Link>
                    <Link href="/admin/dashboard" className="border-2 border-gray-300 hover:border-primary-500 text-gray-700 hover:text-primary-600 px-10 py-4 rounded-2xl text-lg font-semibold transition-all">View Demo Dashboard</Link>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-900 pt-20 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-600 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <span className="text-xl font-bold text-white">CrewOps</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">The all-in-one business management platform for project-based operations.</p>
                    </div>
                    {[
                        { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'API Docs'] },
                        { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
                        { title: 'Support', links: ['Help Center', 'Documentation', 'Status', 'Security'] },
                    ].map(col => (
                        <div key={col.title}>
                            <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                            <ul className="space-y-2">
                                {col.links.map(l => <li key={l}><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{l}</a></li>)}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">2026 CrewOps. All rights reserved.</p>
                    <div className="flex gap-6">
                        {['Privacy', 'Terms', 'Cookies'].map(l => <a key={l} href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{l}</a>)}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default function Landing() {
    return (
        <>
            <Head title="CrewOps - Business Management Platform" />
            <Navbar />
            <HeroSection />
            <FeatureSection />
            <SolutionsSection />
            <TestimonialSection />
            <PricingSection />
            <CTASection />
            <Footer />
        </>
    );
}
