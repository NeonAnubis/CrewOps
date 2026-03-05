export const stats = {
    totalRevenue: '$284,520',
    activeProjects: 24,
    pendingProposals: 8,
    crewMembers: 42,
    tasksCompleted: 156,
    upcomingDeadlines: 12,
    monthlyGrowth: '+12.5%',
    clientSatisfaction: '94%',
};

export const revenueData = [
    { month: 'Jul', amount: 32000 },
    { month: 'Aug', amount: 38000 },
    { month: 'Sep', amount: 35000 },
    { month: 'Oct', amount: 42000 },
    { month: 'Nov', amount: 48000 },
    { month: 'Dec', amount: 44000 },
    { month: 'Jan', amount: 52000 },
    { month: 'Feb', amount: 58000 },
];

export const projects = [
    { id: 1, name: 'Riverside Plaza Renovation', client: 'Riverside Corp', status: 'In Progress', progress: 72, budget: '$145,000', deadline: '2026-04-15', manager: 'Sarah Chen', priority: 'High', lat: 37.7849, lng: -122.4094, address: '101 Market St, San Francisco, CA' },
    { id: 2, name: 'Downtown Office Complex', client: 'Metro Holdings', status: 'In Progress', progress: 45, budget: '$320,000', deadline: '2026-06-30', manager: 'James Wilson', priority: 'High', lat: 37.7749, lng: -122.4194, address: '500 Mission St, San Francisco, CA' },
    { id: 3, name: 'Sunset Heights Landscaping', client: 'Sunset HOA', status: 'Planning', progress: 15, budget: '$85,000', deadline: '2026-05-20', manager: 'Maria Lopez', priority: 'Medium', lat: 37.7529, lng: -122.4952, address: '1800 Sunset Blvd, San Francisco, CA' },
    { id: 4, name: 'Harbor View Deck Installation', client: 'Harbor Properties', status: 'Completed', progress: 100, budget: '$52,000', deadline: '2026-02-28', manager: 'Sarah Chen', priority: 'Low', lat: 37.8080, lng: -122.4177, address: 'Pier 39, San Francisco, CA' },
    { id: 5, name: 'Central Park Maintenance', client: 'City Parks Dept', status: 'In Progress', progress: 60, budget: '$210,000', deadline: '2026-07-01', manager: 'David Kim', priority: 'Medium', lat: 37.7694, lng: -122.4862, address: 'Golden Gate Park, San Francisco, CA' },
    { id: 6, name: 'Eagle Ridge New Build', client: 'Eagle Developers', status: 'Planning', progress: 5, budget: '$480,000', deadline: '2026-09-15', manager: 'James Wilson', priority: 'High', lat: 37.7349, lng: -122.4730, address: '250 Eagle St, San Francisco, CA' },
    { id: 7, name: 'Maple Street Repair', client: 'Maple Residents', status: 'On Hold', progress: 30, budget: '$38,000', deadline: '2026-04-01', manager: 'Maria Lopez', priority: 'Low', lat: 37.7599, lng: -122.4148, address: '400 Maple St, San Francisco, CA' },
    { id: 8, name: 'Lakefront Commercial Build', client: 'Lakefront LLC', status: 'In Progress', progress: 88, budget: '$195,000', deadline: '2026-03-20', manager: 'David Kim', priority: 'High', lat: 37.7999, lng: -122.3894, address: '200 Embarcadero, San Francisco, CA' },
];

export const proposals = [
    { id: 1, title: 'Commercial Roofing - Phase 2', client: 'Metro Holdings', value: '$125,000', status: 'Sent', date: '2026-02-28', validUntil: '2026-03-30' },
    { id: 2, title: 'Residential Pool Installation', client: 'Anderson Family', value: '$45,000', status: 'Draft', date: '2026-03-01', validUntil: '2026-04-01' },
    { id: 3, title: 'Office Parking Lot Resurfacing', client: 'TechPark Inc', value: '$78,000', status: 'Accepted', date: '2026-02-15', validUntil: '2026-03-15' },
    { id: 4, title: 'Garden Design & Installation', client: 'Greenfield Estate', value: '$32,000', status: 'Sent', date: '2026-03-02', validUntil: '2026-04-02' },
    { id: 5, title: 'Warehouse Expansion', client: 'StoragePro', value: '$210,000', status: 'Review', date: '2026-02-20', validUntil: '2026-03-20' },
    { id: 6, title: 'Community Center Renovation', client: 'City Council', value: '$165,000', status: 'Accepted', date: '2026-02-10', validUntil: '2026-03-10' },
];

export const crewMembers = [
    { id: 1, name: 'Sarah Chen', role: 'Project Manager', department: 'Management', status: 'Active', phone: '(555) 123-4567', email: 'sarah@crewops.com', avatar: 'SC', projects: 4, rating: 4.9 },
    { id: 2, name: 'James Wilson', role: 'Site Supervisor', department: 'Operations', status: 'Active', phone: '(555) 234-5678', email: 'james@crewops.com', avatar: 'JW', projects: 3, rating: 4.7 },
    { id: 3, name: 'Maria Lopez', role: 'Project Manager', department: 'Management', status: 'Active', phone: '(555) 345-6789', email: 'maria@crewops.com', avatar: 'ML', projects: 3, rating: 4.8 },
    { id: 4, name: 'David Kim', role: 'Lead Engineer', department: 'Engineering', status: 'Active', phone: '(555) 456-7890', email: 'david@crewops.com', avatar: 'DK', projects: 2, rating: 4.6 },
    { id: 5, name: 'Emily Thompson', role: 'Electrician', department: 'Trades', status: 'On Leave', phone: '(555) 567-8901', email: 'emily@crewops.com', avatar: 'ET', projects: 0, rating: 4.5 },
    { id: 6, name: 'Robert Garcia', role: 'Carpenter', department: 'Trades', status: 'Active', phone: '(555) 678-9012', email: 'robert@crewops.com', avatar: 'RG', projects: 2, rating: 4.4 },
    { id: 7, name: 'Lisa Wang', role: 'Accountant', department: 'Finance', status: 'Active', phone: '(555) 789-0123', email: 'lisa@crewops.com', avatar: 'LW', projects: 0, rating: 4.8 },
    { id: 8, name: 'Mike Johnson', role: 'Heavy Equipment Op.', department: 'Operations', status: 'Active', phone: '(555) 890-1234', email: 'mike@crewops.com', avatar: 'MJ', projects: 3, rating: 4.3 },
];

export const tasks = [
    { id: 1, title: 'Foundation inspection - Riverside Plaza', assignee: 'James Wilson', project: 'Riverside Plaza Renovation', status: 'In Progress', priority: 'High', dueDate: '2026-03-08', category: 'Inspection' },
    { id: 2, title: 'Order steel beams - Downtown Complex', assignee: 'David Kim', project: 'Downtown Office Complex', status: 'Completed', priority: 'High', dueDate: '2026-03-05', category: 'Procurement' },
    { id: 3, title: 'Electrical wiring review', assignee: 'Emily Thompson', project: 'Riverside Plaza Renovation', status: 'Pending', priority: 'Medium', dueDate: '2026-03-12', category: 'Review' },
    { id: 4, title: 'Submit permit application', assignee: 'Sarah Chen', project: 'Eagle Ridge New Build', status: 'In Progress', priority: 'High', dueDate: '2026-03-10', category: 'Administrative' },
    { id: 5, title: 'Landscape design approval', assignee: 'Maria Lopez', project: 'Sunset Heights Landscaping', status: 'Pending', priority: 'Medium', dueDate: '2026-03-15', category: 'Design' },
    { id: 6, title: 'Concrete pouring - Section B', assignee: 'Mike Johnson', project: 'Downtown Office Complex', status: 'Scheduled', priority: 'High', dueDate: '2026-03-09', category: 'Construction' },
    { id: 7, title: 'Client walkthrough preparation', assignee: 'Sarah Chen', project: 'Lakefront Commercial Build', status: 'In Progress', priority: 'Medium', dueDate: '2026-03-07', category: 'Client' },
    { id: 8, title: 'Safety equipment check', assignee: 'Robert Garcia', project: 'Central Park Maintenance', status: 'Completed', priority: 'Low', dueDate: '2026-03-04', category: 'Safety' },
    { id: 9, title: 'Budget reconciliation Q1', assignee: 'Lisa Wang', project: 'All Projects', status: 'In Progress', priority: 'Medium', dueDate: '2026-03-15', category: 'Finance' },
    { id: 10, title: 'Roof membrane installation', assignee: 'Robert Garcia', project: 'Harbor View Deck Installation', status: 'Completed', priority: 'High', dueDate: '2026-02-25', category: 'Construction' },
];

export const scheduleEvents = [
    { id: 1, title: 'Riverside Plaza - Foundation Work', date: '2026-03-06', time: '07:00 - 15:00', crew: ['James Wilson', 'Mike Johnson'], color: 'bg-blue-500' },
    { id: 2, title: 'Downtown Complex - Steel Delivery', date: '2026-03-06', time: '09:00 - 11:00', crew: ['David Kim'], color: 'bg-green-500' },
    { id: 3, title: 'Client Meeting - Eagle Ridge', date: '2026-03-07', time: '10:00 - 11:30', crew: ['Sarah Chen', 'James Wilson'], color: 'bg-purple-500' },
    { id: 4, title: 'Sunset Heights - Site Survey', date: '2026-03-07', time: '13:00 - 16:00', crew: ['Maria Lopez', 'Robert Garcia'], color: 'bg-orange-500' },
    { id: 5, title: 'Central Park - Maintenance Round', date: '2026-03-08', time: '06:00 - 14:00', crew: ['David Kim', 'Mike Johnson'], color: 'bg-teal-500' },
    { id: 6, title: 'Lakefront Build - Final Inspection', date: '2026-03-08', time: '10:00 - 12:00', crew: ['Sarah Chen', 'David Kim'], color: 'bg-red-500' },
    { id: 7, title: 'Downtown Complex - Concrete Pour', date: '2026-03-09', time: '06:00 - 16:00', crew: ['James Wilson', 'Mike Johnson', 'Robert Garcia'], color: 'bg-blue-500' },
    { id: 8, title: 'Eagle Ridge - Permit Review', date: '2026-03-10', time: '09:00 - 10:00', crew: ['Sarah Chen'], color: 'bg-yellow-500' },
];

export const invoices = [
    { id: 'INV-001', client: 'Riverside Corp', amount: '$42,500', status: 'Paid', date: '2026-02-15', dueDate: '2026-03-15', project: 'Riverside Plaza Renovation' },
    { id: 'INV-002', client: 'Metro Holdings', amount: '$96,000', status: 'Pending', date: '2026-02-28', dueDate: '2026-03-30', project: 'Downtown Office Complex' },
    { id: 'INV-003', client: 'City Parks Dept', amount: '$63,000', status: 'Overdue', date: '2026-01-30', dueDate: '2026-02-28', project: 'Central Park Maintenance' },
    { id: 'INV-004', client: 'Harbor Properties', amount: '$52,000', status: 'Paid', date: '2026-02-20', dueDate: '2026-03-20', project: 'Harbor View Deck Installation' },
    { id: 'INV-005', client: 'Lakefront LLC', amount: '$78,000', status: 'Pending', date: '2026-03-01', dueDate: '2026-03-31', project: 'Lakefront Commercial Build' },
    { id: 'INV-006', client: 'City Council', amount: '$55,000', status: 'Paid', date: '2026-02-10', dueDate: '2026-03-10', project: 'Community Center Renovation' },
];

export const expenses = [
    { id: 1, description: 'Steel beams - Downtown Complex', category: 'Materials', amount: '$18,500', date: '2026-03-02', project: 'Downtown Office Complex', vendor: 'SteelCo Supply' },
    { id: 2, description: 'Excavator rental - 2 weeks', category: 'Equipment', amount: '$4,200', date: '2026-03-01', project: 'Eagle Ridge New Build', vendor: 'HeavyRent Inc' },
    { id: 3, description: 'Electrical supplies', category: 'Materials', amount: '$3,800', date: '2026-02-28', project: 'Riverside Plaza Renovation', vendor: 'ElectroParts' },
    { id: 4, description: 'Crew overtime - February', category: 'Labor', amount: '$6,200', date: '2026-02-28', project: 'Multiple', vendor: 'Internal' },
    { id: 5, description: 'Concrete delivery', category: 'Materials', amount: '$12,400', date: '2026-03-03', project: 'Downtown Office Complex', vendor: 'ReadyMix Co' },
];

export const activityLog = [
    { id: 1, user: 'Sarah Chen', action: 'Updated project timeline', target: 'Riverside Plaza Renovation', time: '2 min ago' },
    { id: 2, user: 'James Wilson', action: 'Completed task', target: 'Foundation inspection', time: '15 min ago' },
    { id: 3, user: 'Lisa Wang', action: 'Generated invoice', target: 'INV-005', time: '1 hour ago' },
    { id: 4, user: 'David Kim', action: 'Added crew member', target: 'Mike Johnson to Downtown Complex', time: '2 hours ago' },
    { id: 5, user: 'Maria Lopez', action: 'Created proposal', target: 'Garden Design & Installation', time: '3 hours ago' },
    { id: 6, user: 'Sarah Chen', action: 'Approved expense', target: 'Steel beams - $18,500', time: '4 hours ago' },
];

export const crewLocations = [
    { id: 1, name: 'James Wilson', role: 'Site Supervisor', lat: 37.7849, lng: -122.4094, status: 'On Site', project: 'Riverside Plaza Renovation', lastUpdate: '2 min ago' },
    { id: 2, name: 'David Kim', lat: 37.7749, lng: -122.4200, role: 'Lead Engineer', status: 'On Site', project: 'Downtown Office Complex', lastUpdate: '5 min ago' },
    { id: 3, name: 'Mike Johnson', lat: 37.7855, lng: -122.4110, role: 'Heavy Equipment Op.', status: 'On Site', project: 'Riverside Plaza Renovation', lastUpdate: '1 min ago' },
    { id: 4, name: 'Sarah Chen', lat: 37.7999, lng: -122.3900, role: 'Project Manager', status: 'In Transit', project: 'Lakefront Commercial Build', lastUpdate: '8 min ago' },
    { id: 5, name: 'Robert Garcia', lat: 37.7694, lng: -122.4870, role: 'Carpenter', status: 'On Site', project: 'Central Park Maintenance', lastUpdate: '3 min ago' },
    { id: 6, name: 'Maria Lopez', lat: 37.7610, lng: -122.4350, role: 'Project Manager', status: 'In Transit', project: 'Sunset Heights Landscaping', lastUpdate: '12 min ago' },
];
