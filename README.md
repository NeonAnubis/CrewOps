# CrewOps - Crew & Project Management Platform

**CrewOps** is a modern SaaS platform built to streamline operations for construction, landscaping, and field service businesses. It centralizes project tracking, crew management, scheduling, and financial oversight into one unified command center, empowering teams to work smarter, not harder.

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Backend     | Laravel 12 (PHP 8.3)               |
| Frontend    | React 18 + TypeScript               |
| Bridge      | Inertia.js v2                       |
| Styling     | Tailwind CSS v4                     |
| Charts      | Recharts (SVG-based)                |
| Maps        | Google Maps API + SVG fallback      |
| Build       | Vite                                |

## Admin Panel Features

**Dashboard** provides a real-time overview with revenue trends, project status breakdown, budget vs. spend charts, task completion rates, and an interactive mini-map showing all project sites and crew positions.

**Projects** lets you track all projects with progress bars, status filters, budget tracking, and per-project analytics displayed through horizontal bar charts.

**Proposals** manages client proposals through their lifecycle (Draft, Sent, Review, Accepted) with pipeline analytics and monthly comparison charts.

**Schedule** features a weekly calendar grid with drag-ready event cards, crew workload bar charts, and real-time crew availability status indicators.

**Crew** is a full crew directory with department distribution charts, role assignments, performance ratings, and project allocation tracking.

**Tasks** uses a kanban-style task board organized by status columns with priority indicators, assignee badges, and a task distribution pie chart.

**Map** integrates Google Maps to display project sites as color-coded markers (by status) and crew members as live position indicators. It includes info popups with project details (client, budget, progress) and crew details (role, status, last update). It also features filter controls, a side panel with clickable lists, and automatic fallback to an interactive SVG map when the API key is unavailable.

**Accounting** shows cash flow area charts (income vs. expenses), expense category breakdowns via pie chart, invoice management with status tracking, and an integration-ready QuickBooks banner.

**Settings** handles company profile configuration, notification preferences, and platform settings.

## Getting Started

### Prerequisites

- PHP 8.3+
- Node.js 18+
- Composer

### Installation

```bash
# Install PHP dependencies
composer install

# Install JS dependencies
npm install

# Copy environment file
cp .env.example .env
php artisan key:generate

# (Optional) Add your Google Maps API key to .env
# VITE_GOOGLE_MAPS_API_KEY=your_key_here

# Build frontend assets
npm run build

# Start the development server
php artisan serve
```

Visit `http://localhost:8000` to see the landing page, or `http://localhost:8000/admin/dashboard` for the admin panel.

## Project Structure

```
resources/js/
  Pages/
    Landing.tsx          # Public landing page
    Auth/                # Login & Register
    Admin/
      Dashboard.tsx      # Main overview
      Projects.tsx       # Project management
      Proposals.tsx      # Proposal pipeline
      Schedule.tsx       # Calendar & scheduling
      Crew.tsx           # Team management
      Tasks.tsx          # Task board
      Map.tsx            # Google Maps integration
      Accounting.tsx     # Financial overview
      Settings.tsx       # Platform settings
  Layouts/
    AdminLayout.tsx      # Sidebar + header layout
  data/
    mockData.ts          # All demo data
```

## License

This project is proprietary software. All rights reserved.
