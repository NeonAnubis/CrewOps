import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { projects, crewLocations, scheduleEvents } from '../../data/mockData';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF } from '@react-google-maps/api';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const MAP_CENTER = { lat: 37.7749, lng: -122.4294 }; // San Francisco

const statusMarkerColors: Record<string, string> = {
    'In Progress': '#6366f1',
    'Completed': '#10b981',
    'Planning': '#f59e0b',
    'On Hold': '#94a3b8',
};

const crewStatusColors: Record<string, string> = {
    'On Site': '#10b981',
    'In Transit': '#f59e0b',
    'Off Duty': '#94a3b8',
};

type MapFilter = 'all' | 'projects' | 'crew';

// SVG marker as data URL for projects
function projectMarkerIcon(color: string) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 26 16 26s16-14 16-26C32 7.163 24.837 0 16 0z" fill="${color}"/>
        <circle cx="16" cy="16" r="8" fill="white" opacity="0.9"/>
        <path d="M12 13h8v2h-8zM12 17h8v2h-8z" fill="${color}"/>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// SVG marker for crew
function crewMarkerIcon(color: string) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
        <circle cx="14" cy="14" r="14" fill="${color}"/>
        <circle cx="14" cy="10" r="4" fill="white"/>
        <path d="M7 22c0-3.866 3.134-7 7-7s7 3.134 7 7" fill="white"/>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const mapStyles = [
    { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#f5f5f5' }] },
    { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#bdbdbd' }] },
    { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
    { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dadada' }] },
    { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
    { featureType: 'transit.line', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9d6ff' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
];

function GoogleMapView({ filter, selectedProject, setSelectedProject, selectedCrew, setSelectedCrew, onError }: {
    filter: MapFilter;
    selectedProject: number | null;
    setSelectedProject: (id: number | null) => void;
    selectedCrew: number | null;
    setSelectedCrew: (id: number | null) => void;
    onError?: () => void;
}) {
    const { isLoaded, loadError } = useJsApiLoader({ googleMapsApiKey: GOOGLE_MAPS_API_KEY });
    const [mapError, setMapError] = useState(false);

    useEffect(() => {
        if (loadError) {
            onError?.();
            return;
        }
        // Listen for Google Maps auth/billing errors
        const handler = () => { setMapError(true); onError?.(); };
        window.addEventListener('google-maps-error', handler);
        // Google Maps fires errors on gm_authFailure
        (window as any).gm_authFailure = handler;
        return () => {
            window.removeEventListener('google-maps-error', handler);
            delete (window as any).gm_authFailure;
        };
    }, [loadError, onError]);

    const mapOptions = useMemo(() => ({
        disableDefaultUI: true,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        styles: mapStyles,
    }), []);

    const onLoad = useCallback((map: google.maps.Map) => {
        map.setZoom(13);
        // Check for billing errors after a short delay
        setTimeout(() => {
            const container = map.getDiv();
            if (container?.querySelector('.gm-err-container')) {
                setMapError(true);
                onError?.();
            }
        }, 2000);
    }, [onError]);

    if (mapError || loadError) {
        return null; // Parent will show fallback
    }

    if (!isLoaded) {
        return <div className="w-full h-full bg-gray-100 rounded-2xl flex items-center justify-center"><p className="text-gray-400">Loading map...</p></div>;
    }

    return (
        <GoogleMap mapContainerClassName="w-full h-full rounded-2xl" center={MAP_CENTER} zoom={13} options={mapOptions} onLoad={onLoad}>
            {/* Project markers */}
            {(filter === 'all' || filter === 'projects') && projects.map(p => (
                <MarkerF
                    key={`proj-${p.id}`}
                    position={{ lat: p.lat, lng: p.lng }}
                    icon={{ url: projectMarkerIcon(statusMarkerColors[p.status] || '#6366f1'), scaledSize: new google.maps.Size(32, 42) }}
                    onClick={() => setSelectedProject(p.id)}
                >
                    {selectedProject === p.id && (
                        <InfoWindowF position={{ lat: p.lat, lng: p.lng }} onCloseClick={() => setSelectedProject(null)}>
                            <div className="p-1 min-w-[200px]">
                                <h3 className="font-bold text-gray-900 text-sm mb-1">{p.name}</h3>
                                <p className="text-xs text-gray-500 mb-2">{p.address}</p>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${statusMarkerColors[p.status]}20`, color: statusMarkerColors[p.status] }}>{p.status}</span>
                                    <span className="text-xs text-gray-500">{p.progress}%</span>
                                </div>
                                <div className="text-xs text-gray-600 space-y-0.5">
                                    <p>Client: {p.client}</p>
                                    <p>Manager: {p.manager}</p>
                                    <p>Budget: {p.budget}</p>
                                </div>
                            </div>
                        </InfoWindowF>
                    )}
                </MarkerF>
            ))}

            {/* Crew markers */}
            {(filter === 'all' || filter === 'crew') && crewLocations.map(c => (
                <MarkerF
                    key={`crew-${c.id}`}
                    position={{ lat: c.lat, lng: c.lng }}
                    icon={{ url: crewMarkerIcon(crewStatusColors[c.status] || '#6366f1'), scaledSize: new google.maps.Size(28, 28) }}
                    onClick={() => setSelectedCrew(c.id)}
                >
                    {selectedCrew === c.id && (
                        <InfoWindowF position={{ lat: c.lat, lng: c.lng }} onCloseClick={() => setSelectedCrew(null)}>
                            <div className="p-1 min-w-[180px]">
                                <h3 className="font-bold text-gray-900 text-sm mb-1">{c.name}</h3>
                                <p className="text-xs text-gray-500 mb-2">{c.role}</p>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: crewStatusColors[c.status] }} />
                                    <span className="text-xs font-medium text-gray-700">{c.status}</span>
                                </div>
                                <p className="text-xs text-gray-500">Project: {c.project}</p>
                                <p className="text-[10px] text-gray-400 mt-1">Updated {c.lastUpdate}</p>
                            </div>
                        </InfoWindowF>
                    )}
                </MarkerF>
            ))}
        </GoogleMap>
    );
}

// Fallback: a custom interactive map that works without Google Maps API key
function FallbackMapView({ filter, selectedProject, setSelectedProject, selectedCrew, setSelectedCrew }: {
    filter: MapFilter;
    selectedProject: number | null;
    setSelectedProject: (id: number | null) => void;
    selectedCrew: number | null;
    setSelectedCrew: (id: number | null) => void;
}) {
    const minLat = 37.73, maxLat = 37.81, minLng = -122.52, maxLng = -122.37;
    const toX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * 100;
    const toY = (lat: number) => ((maxLat - lat) / (maxLat - minLat)) * 100;

    return (
        <div className="w-full h-full bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-50 rounded-2xl relative overflow-hidden border border-gray-200">
            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {[20, 40, 60, 80].map(v => (
                    <g key={v}>
                        <line x1={v} y1={0} x2={v} y2={100} stroke="#e0e7ff" strokeWidth="0.3" />
                        <line x1={0} y1={v} x2={100} y2={v} stroke="#e0e7ff" strokeWidth="0.3" />
                    </g>
                ))}
                {/* Water areas */}
                <path d="M 75 0 Q 85 10 90 0 L 100 0 L 100 35 Q 85 30 80 45 Q 70 55 75 70 L 100 50 L 100 100 L 0 100 L 0 85 Q 15 80 10 100" fill="#c7d2fe" opacity="0.3" />
                {/* Roads */}
                <line x1={0} y1={50} x2={100} y2={50} stroke="#d1d5db" strokeWidth="0.5" />
                <line x1={50} y1={0} x2={50} y2={100} stroke="#d1d5db" strokeWidth="0.5" />
                <line x1={10} y1={30} x2={90} y2={30} stroke="#e5e7eb" strokeWidth="0.3" />
                <line x1={30} y1={10} x2={30} y2={90} stroke="#e5e7eb" strokeWidth="0.3" />
                <line x1={70} y1={10} x2={70} y2={90} stroke="#e5e7eb" strokeWidth="0.3" />
                <line x1={10} y1={70} x2={90} y2={70} stroke="#e5e7eb" strokeWidth="0.3" />
            </svg>

            {/* Map labels */}
            <div className="absolute top-2 left-3 text-[10px] font-semibold text-indigo-300 tracking-wider">SAN FRANCISCO</div>
            <div className="absolute text-[8px] text-gray-400" style={{ left: '42%', top: '25%' }}>Financial District</div>
            <div className="absolute text-[8px] text-gray-400" style={{ left: '15%', top: '55%' }}>Sunset</div>
            <div className="absolute text-[8px] text-gray-400" style={{ left: '30%', top: '72%' }}>Golden Gate Park</div>
            <div className="absolute text-[8px] text-gray-400" style={{ left: '60%', top: '10%' }}>Fisherman's Wharf</div>

            {/* Project markers */}
            {(filter === 'all' || filter === 'projects') && projects.map(p => {
                const x = toX(p.lng);
                const y = toY(p.lat);
                const color = statusMarkerColors[p.status];
                const isSelected = selectedProject === p.id;
                return (
                    <div key={`proj-${p.id}`} className="absolute group" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -100%)' }}>
                        <button onClick={() => setSelectedProject(isSelected ? null : p.id)} className="relative">
                            {/* Pulse ring for active */}
                            {p.status === 'In Progress' && (
                                <div className="absolute -inset-2 rounded-full animate-ping opacity-20" style={{ backgroundColor: color }} />
                            )}
                            <svg width="32" height="42" viewBox="0 0 32 42" className="drop-shadow-lg hover:scale-110 transition-transform cursor-pointer">
                                <path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 26 16 26s16-14 16-26C32 7.163 24.837 0 16 0z" fill={color} />
                                <circle cx="16" cy="16" r="7" fill="white" opacity="0.9" />
                                <text x="16" y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill={color}>{p.progress}%</text>
                            </svg>
                        </button>
                        {/* Info popup */}
                        {isSelected && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 w-64 z-50">
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45" />
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-gray-900 text-sm">{p.name}</h3>
                                    <button onClick={(e) => { e.stopPropagation(); setSelectedProject(null); }} className="text-gray-400 hover:text-gray-600">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{p.address}</p>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${color}15`, color }}>{p.status}</span>
                                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${p.progress}%`, backgroundColor: color }} />
                                    </div>
                                    <span className="text-xs font-bold text-gray-700">{p.progress}%</span>
                                </div>
                                <div className="text-xs text-gray-600 space-y-1 pt-2 border-t border-gray-50">
                                    <div className="flex justify-between"><span className="text-gray-400">Client</span><span className="font-medium">{p.client}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-400">Manager</span><span className="font-medium">{p.manager}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-400">Budget</span><span className="font-semibold">{p.budget}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-400">Deadline</span><span>{p.deadline}</span></div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Crew markers */}
            {(filter === 'all' || filter === 'crew') && crewLocations.map(c => {
                const x = toX(c.lng);
                const y = toY(c.lat);
                const color = crewStatusColors[c.status];
                const isSelected = selectedCrew === c.id;
                return (
                    <div key={`crew-${c.id}`} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}>
                        <button onClick={() => setSelectedCrew(isSelected ? null : c.id)} className="relative">
                            {c.status === 'In Transit' && (
                                <div className="absolute -inset-1.5 rounded-full animate-ping opacity-30" style={{ backgroundColor: color }} />
                            )}
                            <div className="w-7 h-7 rounded-full border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer" style={{ backgroundColor: color }}>
                                <span className="text-[8px] font-bold text-white">{c.name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                        </button>
                        {isSelected && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 w-56 z-50">
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45" />
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-gray-900 text-sm">{c.name}</h3>
                                    <button onClick={(e) => { e.stopPropagation(); setSelectedCrew(null); }} className="text-gray-400 hover:text-gray-600">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{c.role}</p>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                                    <span className="text-xs font-semibold" style={{ color }}>{c.status}</span>
                                </div>
                                <div className="text-xs text-gray-600 space-y-1 pt-2 border-t border-gray-50">
                                    <div className="flex justify-between"><span className="text-gray-400">Project</span><span className="font-medium">{c.project}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-400">Updated</span><span>{c.lastUpdate}</span></div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default function MapPage() {
    const [filter, setFilter] = useState<MapFilter>('all');
    const [selectedProject, setSelectedProject] = useState<number | null>(null);
    const [selectedCrew, setSelectedCrew] = useState<number | null>(null);
    const [useGoogleFallback, setUseGoogleFallback] = useState(false);

    const activeProjects = projects.filter(p => p.status === 'In Progress');
    const onSiteCrew = crewLocations.filter(c => c.status === 'On Site');

    const mapProps = { filter, selectedProject, setSelectedProject, selectedCrew, setSelectedCrew };

    return (
        <AdminLayout title="Map">
            <Head title="Map - CrewOps" />

            {/* Top stats */}
            <div className="grid sm:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Active Sites', value: activeProjects.length, gradient: 'from-indigo-500 to-violet-600', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg> },
                    { label: 'Crew On Site', value: onSiteCrew.length, gradient: 'from-emerald-500 to-teal-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
                    { label: 'In Transit', value: crewLocations.filter(c => c.status === 'In Transit').length, gradient: 'from-amber-500 to-orange-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
                    { label: 'Today\'s Events', value: scheduleEvents.filter(e => e.date === '2026-03-06').length, gradient: 'from-blue-500 to-cyan-500', icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
                ].map(c => (
                    <div key={c.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white shadow-lg`}>{c.icon}</div>
                        <div>
                            <p className="text-2xl font-extrabold text-gray-900">{c.value}</p>
                            <p className="text-xs text-gray-500">{c.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
                {/* Map area */}
                <div className="lg:col-span-3">
                    {/* Filter bar */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-gray-100">
                            {([['all', 'All'], ['projects', 'Project Sites'], ['crew', 'Crew']] as const).map(([val, label]) => (
                                <button key={val} onClick={() => setFilter(val)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === val ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>{label}</button>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                            <div className="flex items-center gap-1.5">
                                <svg width="14" height="18" viewBox="0 0 32 42"><path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 26 16 26s16-14 16-26C32 7.163 24.837 0 16 0z" fill="#6366f1" /></svg>
                                <span className="text-gray-500">Projects</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                                <span className="text-gray-500">Crew</span>
                            </div>
                        </div>
                    </div>
                    {/* Map container */}
                    <div className="h-[600px] rounded-2xl overflow-hidden shadow-sm">
                        {GOOGLE_MAPS_API_KEY && !useGoogleFallback ? (
                            <GoogleMapView {...mapProps} onError={() => setUseGoogleFallback(true)} />
                        ) : (
                            <FallbackMapView {...mapProps} />
                        )}
                    </div>
                </div>

                {/* Side panel */}
                <div className="space-y-5">
                    {/* Project sites list */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-50">
                            <h3 className="text-sm font-bold text-gray-900">Project Sites</h3>
                        </div>
                        <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                            {projects.map(p => (
                                <button
                                    key={p.id}
                                    onClick={() => { setSelectedProject(selectedProject === p.id ? null : p.id); setSelectedCrew(null); }}
                                    className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${selectedProject === p.id ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}
                                >
                                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: statusMarkerColors[p.status] }} />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                                        <p className="text-[10px] text-gray-500 truncate">{p.address}</p>
                                    </div>
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${statusMarkerColors[p.status]}15`, color: statusMarkerColors[p.status] }}>{p.progress}%</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Crew locations list */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-50">
                            <h3 className="text-sm font-bold text-gray-900">Crew Locations</h3>
                        </div>
                        <div className="divide-y divide-gray-50">
                            {crewLocations.map(c => (
                                <button
                                    key={c.id}
                                    onClick={() => { setSelectedCrew(selectedCrew === c.id ? null : c.id); setSelectedProject(null); }}
                                    className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${selectedCrew === c.id ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}
                                >
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0" style={{ backgroundColor: crewStatusColors[c.status] }}>
                                        {c.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                                        <p className="text-[10px] text-gray-500 truncate">{c.project}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-0.5">
                                        <span className="text-[10px] font-medium" style={{ color: crewStatusColors[c.status] }}>{c.status}</span>
                                        <span className="text-[9px] text-gray-400">{c.lastUpdate}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
