# AegisCycle AI - Secure SDLC Platform

## Overview
AegisCycle AI is a fully interactive enterprise-level Secure SDLC platform that integrates AI-powered security analysis into the earliest phases of software development.

## Theme
- **Primary Colors**: Navy Blue (#0A1F44), Teal (#00B3B3)
- **Style**: Dark cybersecurity theme with glassmorphism effects
- **Design**: Modern, professional SaaS enterprise look

## Pages & Features

### 1. Landing Page (/)
- Hero section with compelling headline
- Features overview (3 SDLC phases)
- How It Works section
- Customer testimonials
- Call-to-action buttons

### 2. About Page (/about)
- Company vision & mission
- Problem statement (security in SDLC)
- AI-powered security explanation
- Core values
- Leadership team section

### 3. Features Page (/features) - **Fully Interactive**
Interactive demonstration of 3 SDLC phases:

**Phase 1: Requirement Analysis**
- Project creation form
- Security requirement toggles (Authentication, Sensitive Data, Encryption)
- Compliance checkboxes (ISO, OWASP, PCI-DSS, HIPAA)
- AI-powered analysis with 2-second simulation
- Risk score visualization (charts)
- Missing requirements detection
- Security checklist generation
- Downloadable PDF report preview
- "Complete Phase" button to unlock Phase 2

**Phase 2: Secure Design & Threat Modeling**
- Architecture diagram upload simulation
- Component classification (API, Database, Client, Server)
- STRIDE-based threat detection
- 5 threat categories with severity levels
- Mitigation recommendations
- Risk scoring (0-100)
- Threat model report preview
- "Complete Phase" button to unlock Phase 3

**Phase 3: Early Security Validation**
- Pre-development validation
- Design weakness detection
- Security control recommendations
- Risk dashboard with pie charts
- Overall readiness percentage
- Validation report generation

### 4. Dashboard Page (/dashboard) - **Role-Based**
**Role Selection Screen:**
- Admin role card
- Security Analyst role card

**Admin Dashboard:**
- Create Project dialog
- All projects list
- Phase progress tracker
- Risk score trends (line chart)
- Project distribution (pie chart)
- Quick actions panel
- Activity log

**Security Analyst Dashboard:**
- Assigned projects view
- Upload architecture
- Threat modeling tools
- Phase progress
- Risk analysis
- Activity feed

### 5. Contact Page (/contact)
- Contact form (Name, Email, Company, Message)
- Form submission with toast notifications
- Contact information cards
- Request demo button
- Office hours display
- Map placeholder

### 6. Pricing Page (/pricing)
- 3 pricing tiers: Starter ($299/mo), Business ($899/mo), Enterprise (Custom)
- Feature comparison grid
- Highlighted "Most Popular" plan
- Detailed feature comparison table
- Support level details
- CTA buttons

### 7. FAQ Page (/faq)
- 5 categories of questions:
  - General
  - AI & Security
  - Features & Functionality
  - Pricing & Plans
  - Integration & Support
- Expandable accordion interface
- "Still have questions" CTA section

## Technical Implementation

### Technologies Used
- **React** with TypeScript
- **React Router** for multi-page navigation
- **Tailwind CSS v4** for styling
- **Motion** (Framer Motion) for animations
- **Recharts** for data visualization
- **Lucide React** for icons
- **Radix UI** for accessible components
- **Sonner** for toast notifications

### State Management
- Global Context API (`AppContext`) for:
  - User role selection
  - Project management
  - Phase progression tracking
  - Project data storage

### Key Features
✅ Fully responsive design
✅ Phase-based gating (must complete Phase 1 to unlock Phase 2, etc.)
✅ Interactive forms with real-time validation
✅ AI analysis simulation with loading states
✅ Risk score calculations and visualizations
✅ Role-based dashboard content
✅ Project creation and management
✅ Mock data for realistic demonstration
✅ Smooth animations and transitions
✅ Toast notifications for user feedback
✅ Charts and data visualization
✅ Downloadable report previews

### Navigation
- Sticky header with responsive mobile menu
- Active route highlighting
- Footer with links and contact info
- 404 page for invalid routes

## User Flows

### Admin Flow
1. Select "Admin" role on dashboard
2. Create new project
3. Navigate to Features to configure Phase 1
4. Complete requirement analysis
5. Move to Phase 2 for threat modeling
6. Complete design phase
7. Proceed to Phase 3 for validation
8. Generate reports from dashboard

### Security Analyst Flow
1. Select "Security Analyst" role on dashboard
2. View assigned projects
3. Upload architecture diagrams
4. Perform threat modeling
5. Review risk scores and recommendations
6. Access validation reports

## Design Patterns
- **Glassmorphism**: Cards with backdrop blur and transparent backgrounds
- **Gradient Accents**: Teal gradients for CTAs and highlights
- **Dark Theme**: Consistent navy blue background throughout
- **Animation**: Smooth fade-in, slide animations on scroll
- **Progressive Disclosure**: Phased content unlocking
- **Visual Hierarchy**: Clear section separation with proper spacing

## Mock Data
- 2 sample projects with realistic data
- STRIDE threat examples
- Risk scores and trends
- Activity logs
- Customer testimonials
- Team member profiles

## Accessibility
- Semantic HTML
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- High contrast text
- Responsive touch targets

## Performance
- Code splitting with React Router
- Optimized animations
- Lazy loading components
- Efficient state management
- Minimal re-renders

---

**Built with Figma Make** - February 2026
