# Experience Travel Planner - Project Plan

## Project Overview

A travel planning application where users create "Experiences" centered around events (concerts, sports, festivals, etc.). AI agents autonomously source optimal accommodation and travel arrangements across all transport modes.

---

## 1. System Architecture

### 1.1 High-Level Architecture

```
┌─────────────────┐
│  Angular Client │
│   (NX Workspace)│
└────────┬────────┘
         │
    ┌────┴────┐
    │   API   │
    │ Gateway │
    └────┬────┘
         │
    ┌────┴──────────────────────────┐
    │                               │
┌───┴────────┐            ┌─────────┴────────┐
│  Backend   │            │   AI Agent       │
│  Services  │            │   Orchestrator   │
└────────────┘            └──────────────────┘
                                   │
                          ┌────────┴────────┐
                          │                 │
                    ┌─────┴──────┐  ┌──────┴─────┐
                    │ Travel     │  │Accommodation│
                    │ Agent      │  │   Agent     │
                    └────────────┘  └─────────────┘
```

### 1.2 Technology Stack Recommendations

**Frontend (Confirmed)**
- Angular (latest) with NX monorepo
- State Management: NgRx (with signals)
- UI Component Library: PrimeNG
- Styling: Tailwind CSS theming

**Backend (Options to Consider)**
- **API Layer**: NestJS (TypeScript, natural fit with Angular/NX)
- **AI Orchestration**: LangChain.js
- **Database**: Supabase
- **Message Queue**: BullMQ or RabbitMQ (for agent job processing)
- **Cache**: Redis (for API responses and agent state)

**AI & External APIs**
- **LLM Provider**: OpenAI, Anthropic Claude, or open-source alternatives
- **Travel APIs**: Skyscanner, Amadeus, Kiwi.com, Rome2Rio
- **Accommodation APIs**: Booking.com, Airbnb, Hotels.com
- **Event APIs**: Ticketmaster, SeatGeek, Eventbrite

---

## 2. Domain Model & Data Structure

### 2.1 Core Entities

```typescript
// Experience
interface Experience {
  id: string;
  userId: string;
  name: string;
  description?: string;
  event: Event;
  travelers: Traveler[];
  budget?: Budget;
  preferences: TravelPreferences;
  status: ExperienceStatus;
  createdAt: Date;
  updatedAt: Date;
}

// Event
interface Event {
  id: string;
  name: string;
  type: EventType; // 'concert' | 'sports' | 'festival' | 'conference' | 'other'
  venue: Venue;
  startDate: Date;
  endDate?: Date;
  externalEventId?: string; // From Ticketmaster, etc.
}

// Venue
interface Venue {
  name: string;
  address: Address;
  coordinates: Coordinates;
}

// Agent Results
interface ExperienceProposal {
  experienceId: string;
  accommodation: AccommodationOption[];
  travel: TravelOption[];
  totalCost: Money;
  agentReasoning: string;
  generatedAt: Date;
}

// Accommodation Option
interface AccommodationOption {
  id: string;
  provider: string; // 'booking.com', 'airbnb', etc.
  type: 'hotel' | 'apartment' | 'hostel' | 'other';
  name: string;
  address: Address;
  distanceFromVenue: Distance;
  checkIn: Date;
  checkOut: Date;
  price: Money;
  rating?: number;
  amenities: string[];
  bookingUrl: string;
  confidenceScore: number; // Agent's confidence in this option
}

// Travel Option
interface TravelOption {
  id: string;
  mode: TravelMode; // 'flight' | 'train' | 'bus' | 'ferry' | 'car_rental' | 'driving'
  segments: TravelSegment[];
  totalDuration: Duration;
  totalPrice: Money;
  provider: string;
  bookingUrl?: string;
  confidenceScore: number;
}

// Travel Segment
interface TravelSegment {
  mode: TravelMode;
  origin: Location;
  destination: Location;
  departure: Date;
  arrival: Date;
  carrier?: string;
  price?: Money;
}

// Preferences
interface TravelPreferences {
  budgetLevel: 'budget' | 'mid-range' | 'premium';
  accommodationType?: ('hotel' | 'apartment' | 'hostel')[];
  travelModes?: TravelMode[];
  maxTravelTime?: Duration;
  priorities: ('cost' | 'time' | 'comfort' | 'sustainability')[];
}

// Supporting Types
type ExperienceStatus = 
  | 'draft'           // User creating
  | 'searching'       // Agents working
  | 'options_ready'   // Agent proposals available
  | 'selected'        // User selected options
  | 'booked'          // Confirmed bookings
  | 'completed'       // Past event
  | 'cancelled';

type TravelMode = 'flight' | 'train' | 'bus' | 'ferry' | 'car_rental' | 'driving' | 'multi-modal';
```

---

## 3. Application Features & User Flows

### 3.1 Core Features (MVP)

1. **Experience Creation**
   - Event search/selection (integrate with event APIs)
   - Manual event entry
   - Date range specification
   - Traveler information (starting point, count, preferences)
   - Budget constraints

2. **AI Agent Processing**
   - Automated search across providers
   - Multi-modal travel optimization
   - Accommodation proximity scoring
   - Cost optimization within budget
   - Real-time status updates

3. **Results Presentation**
   - Ranked travel + accommodation packages
   - Alternative options
   - Visual comparison (cards, tables)
   - Map visualization
   - Price timeline

4. **Selection & Booking**
   - Package selection
   - Deep links to booking providers
   - Saved selections
   - Booking status tracking

5. **Experience Management**
   - Dashboard of experiences
   - Itinerary view
   - Edit/rerun search
   - Archive past experiences

### 3.2 User Flow - Create Experience

```
1. Dashboard → "Create Experience"
2. Event Selection
   ├─ Search events (API)
   └─ Manual entry
3. Event Details Confirmation
4. Traveler Information
   ├─ Starting location
   ├─ Number of travelers
   └─ Traveler details (optional)
5. Preferences & Budget
   ├─ Budget range
   ├─ Travel mode preferences
   ├─ Accommodation preferences
   └─ Priority ranking
6. Review & Submit
7. Agent Processing (with progress updates)
8. Results Dashboard
   ├─ View packages
   ├─ Compare options
   ├─ Select package
   └─ External booking
```

---

## 4. Frontend Structure (Angular/NX)

### 4.1 NX Workspace Structure

```
apps/
├── experience-planner/          # Main application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/           # Singleton services, guards
│   │   │   ├── shared/         # Shared components, pipes, directives
│   │   │   ├── features/       # Feature modules
│   │   │   │   ├── experience/
│   │   │   │   ├── event/
│   │   │   │   ├── results/
│   │   │   │   ├── dashboard/
│   │   │   │   └── auth/
│   │   │   └── layouts/        # Layout components
│   │   └── environments/
│   └── project.json

libs/
├── data-access/                # State management & API services
│   ├── experience/
│   ├── event/
│   ├── travel/
│   └── accommodation/
├── ui/                         # Reusable UI components
│   ├── forms/
│   ├── cards/
│   ├── maps/
│   └── charts/
├── utils/                      # Utility functions
│   ├── date/
│   ├── currency/
│   └── distance/
└── models/                     # TypeScript interfaces & types
    └── domain/
```

### 4.2 Key Angular Features to Implement

**State Management Patterns**
- Signal-based stores for reactive state
- API service layer with RxJS for data fetching
- Computed signals for derived state
- Effect() for side effects

**Key Services**
```typescript
// libs/data-access/experience/src/lib/experience.service.ts
- createExperience()
- getExperienceById()
- updateExperience()
- deleteExperience()
- submitForProcessing()

// libs/data-access/event/src/lib/event-search.service.ts
- searchEvents(query, location, dateRange)
- getEventDetails(eventId)

// libs/data-access/travel/src/lib/agent-results.service.ts
- getProposals(experienceId)
- subscribeToUpdates(experienceId) // WebSocket/SSE

// libs/data-access/travel/src/lib/booking.service.ts
- selectPackage()
- getBookingUrl()
```

**Key Components**
```
- ExperienceWizardComponent (multi-step form)
- EventSearchComponent
- TravelPreferencesFormComponent
- ResultsGridComponent
- PackageComparisonComponent
- MapViewComponent
- TravelTimelineComponent
- AccommodationCardComponent
- TravelOptionCardComponent
- AgentStatusComponent (real-time progress)
```

---

## 5. Backend Structure

### 5.1 API Endpoints

```
POST   /api/experiences                    # Create experience
GET    /api/experiences                    # List user's experiences
GET    /api/experiences/:id                # Get experience details
PATCH  /api/experiences/:id                # Update experience
DELETE /api/experiences/:id                # Delete experience

POST   /api/experiences/:id/search         # Trigger agent search
GET    /api/experiences/:id/proposals      # Get agent proposals
POST   /api/experiences/:id/select         # Select a proposal

GET    /api/events/search                  # Search events
GET    /api/events/:id                     # Event details

GET    /api/agent-status/:experienceId     # Agent job status
WebSocket /api/agent-updates               # Real-time agent updates
```

### 5.2 AI Agent Architecture

**Agent Orchestrator**
```
Purpose: Coordinates multiple specialized agents
Responsibilities:
- Receives experience creation requests
- Decomposes into subtasks
- Dispatches to specialized agents
- Aggregates results
- Ranks proposals based on preferences
```

**Specialized Agents**

1. **Travel Research Agent**
   - Search flights (Amadeus, Skyscanner APIs)
   - Search trains (Rail APIs)
   - Search buses/coaches
   - Search ferries
   - Calculate driving options (Google Maps, Mapbox)
   - Multi-modal route optimization

2. **Accommodation Research Agent**
   - Search hotels (Booking.com, Hotels.com APIs)
   - Search vacation rentals (Airbnb API)
   - Calculate distance from venue
   - Score based on reviews, amenities
   - Filter by budget constraints

3. **Optimization Agent**
   - Combines travel + accommodation
   - Optimizes for user priorities
   - Calculates total costs
   - Generates reasoning/explanations
   - Ranks proposals

**Agent Tools & Capabilities**
```python
# Pseudocode example
class TravelAgent:
    tools = [
        SearchFlightsTool(),
        SearchTrainsTool(),
        SearchBusesTool(),
        CalculateRouteTool(),
        CompareOptionsTool()
    ]
    
    def search(origin, destination, dates, constraints):
        # LLM-powered tool selection and execution
        # Return structured TravelOption[]
        
class AccommodationAgent:
    tools = [
        SearchHotelsTool(),
        SearchAirbnbTool(),
        CalculateDistanceTool(),
        FilterByBudgetTool()
    ]
    
    def search(location, dates, preferences, constraints):
        # Return structured AccommodationOption[]
```

### 5.3 Database Schema (Simplified)

```sql
-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    created_at TIMESTAMP
);

-- Experiences
CREATE TABLE experiences (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    name VARCHAR NOT NULL,
    status VARCHAR NOT NULL,
    event_data JSONB NOT NULL,
    preferences JSONB,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

-- Agent Proposals
CREATE TABLE proposals (
    id UUID PRIMARY KEY,
    experience_id UUID REFERENCES experiences(id),
    accommodation_options JSONB,
    travel_options JSONB,
    total_cost DECIMAL,
    agent_reasoning TEXT,
    confidence_score DECIMAL,
    created_at TIMESTAMP
);

-- Agent Jobs (for status tracking)
CREATE TABLE agent_jobs (
    id UUID PRIMARY KEY,
    experience_id UUID REFERENCES experiences(id),
    status VARCHAR, -- 'queued', 'processing', 'completed', 'failed'
    progress INTEGER, -- 0-100
    current_task VARCHAR,
    started_at TIMESTAMP,
    completed_at TIMESTAMP
);
```

---

## 6. Implementation Phases

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up NX monorepo with Angular app
- [ ] Design system & UI component library setup
- [ ] Core domain models (TypeScript interfaces)
- [ ] Backend API skeleton (NestJS/FastAPI)
- [ ] Database setup & migrations
- [ ] Authentication (simple JWT or OAuth)

### Phase 2: Experience Creation (Weeks 3-4)
- [ ] Event search integration (1 provider)
- [ ] Multi-step experience creation form
- [ ] Traveler preferences UI
- [ ] Form validation & state management
- [ ] API endpoints for CRUD operations
- [ ] Experience list/dashboard

### Phase 3: AI Agent Development (Weeks 5-7)
- [ ] Agent orchestration framework
- [ ] Travel agent with 1-2 APIs
- [ ] Accommodation agent with 1-2 APIs
- [ ] Job queue setup
- [ ] Mock agent responses for testing
- [ ] Real agent integration
- [ ] Agent status tracking & updates

### Phase 4: Results & Selection (Weeks 8-9)
- [ ] Results display components
- [ ] Package comparison UI
- [ ] Map integration (Google Maps/Mapbox)
- [ ] Timeline visualization
- [ ] Selection & booking flow
- [ ] Deep links to providers

### Phase 5: Polish & Enhancement (Weeks 10-12)
- [ ] Real-time updates (WebSocket/SSE)
- [ ] Enhanced agent reasoning display
- [ ] Cost breakdown visualizations
- [ ] Mobile responsiveness
- [ ] Error handling & edge cases
- [ ] Performance optimization
- [ ] Testing (unit, integration, e2e)

### Phase 6: Advanced Features (Future)
- [ ] Shared experiences (group planning)
- [ ] Price alerts
- [ ] Calendar integration
- [ ] Past experience insights
- [ ] ML-based preference learning
- [ ] Multi-city experiences

---

## 7. Technical Considerations

### 7.1 Real-time Updates
- **WebSocket** or **Server-Sent Events (SSE)** for agent progress
- Signal-based state updates in Angular
- Optimistic UI updates

### 7.2 API Rate Limiting & Caching
- Cache travel/accommodation API responses (Redis)
- Implement rate limiting on agent requests
- Queue-based processing to avoid overwhelming APIs

### 7.3 Cost Management
- Each agent search has API costs
- Implement daily/monthly limits per user
- Consider premium tiers for unlimited searches

### 7.4 Error Handling
- Graceful degradation if APIs fail
- Partial results display
- Retry mechanisms for agent failures
- User-friendly error messages

### 7.5 Testing Strategy
- **Unit Tests**: Services, utilities, pure functions
- **Component Tests**: Angular Testing Library
- **Integration Tests**: API endpoints
- **E2E Tests**: Critical user flows (Playwright/Cypress)
- **Agent Tests**: Mock LLM responses, tool execution

### 7.6 Performance
- Lazy loading for Angular routes
- Virtual scrolling for large result sets
- Image optimization
- API response pagination
- Database indexing on frequently queried fields

---

## 8. External Dependencies & APIs

### 8.1 Essential Integrations
1. **Event Discovery**
   - Ticketmaster API
   - SeatGeek
   - Eventbrite

2. **Flight Search**
   - Amadeus (self-service API)
   - Skyscanner (partner API)
   - Kiwi.com

3. **Train/Bus/Ferry**
   - Rome2Rio (multi-modal)
   - Trainline (UK/Europe)
   - Omio
   - Busbud

4. **Accommodation**
   - Booking.com Affiliate API
   - Airbnb (limited availability)
   - Hotels.com

5. **Maps & Geolocation**
   - Google Maps (or Mapbox)
   - Distance calculation
   - Venue geocoding

6. **LLM Provider**
   - OpenAI API
   - Anthropic Claude
   - (Self-hosted option with Ollama for cost savings)

### 8.2 API Key Management
- Environment variables for all keys
- Secrets management (HashiCorp Vault, AWS Secrets Manager, or NX secrets)
- Rate limit monitoring dashboards

---

## 9. Deployment & DevOps

### 9.1 Hosting Options
- **Frontend**: Vercel, Netlify, or AWS Amplify
- **Backend**: Railway, Render, AWS ECS, or DigitalOcean
- **Database**: Supabase, PlanetScale, or AWS RDS
- **Queue/Cache**: Upstash (Redis), AWS ElastiCache

### 9.2 CI/CD
- GitHub Actions or GitLab CI
- NX affected commands for incremental builds
- Automated testing pipeline
- Preview deployments for PRs

### 9.3 Monitoring
- Application monitoring (Sentry, DataDog)
- LLM call tracking (LangSmith, Helicone)
- API usage/costs dashboard
- User analytics (PostHog, Mixpanel)

---

## 10. Future Considerations

- **Mobile App**: Capacitor or native iOS/Android
- **Collaborative Planning**: Multi-user experiences
- **Smart Suggestions**: ML model learns from user selections
- **Itinerary Export**: PDF, calendar integration
- **Price Tracking**: Alert when prices drop
- **Loyalty Integration**: Frequent flyer miles, hotel points
- **Carbon Footprint**: Sustainability scoring
- **Group Bookings**: Coordination for multiple travelers

---

## 11. Getting Started Checklist

### Before Coding
- [ ] Review and refine this plan
- [ ] Research and select external APIs
- [ ] Sign up for API keys (sandbox environments)
- [ ] Decide on backend framework (NestJS vs FastAPI)
- [ ] Choose LLM provider and set up account
- [ ] Design database schema in detail
- [ ] Create wireframes/mockups for key screens

### First Sprint
- [ ] Initialize NX workspace
- [ ] Set up Angular app with routing
- [ ] Configure environment variables
- [ ] Create domain model TypeScript interfaces
- [ ] Set up basic backend project
- [ ] Hello World API endpoint
- [ ] Connect frontend to backend

---

## 12. Open Questions to Resolve

1. **Authentication**: Build custom or use Auth0/Supabase Auth/Firebase?
2. **Payment**: Will users pay for the service? Freemium model?
3. **Agent Framework**: LangChain, LangGraph, Autogen, or custom?
4. **LLM Choice**: OpenAI (fast, expensive) vs Claude (smart) vs open-source (cheap)?
5. **Multi-tenancy**: Single instance or per-user isolation?
6. **Data Retention**: How long to keep search results and proposals?
7. **Booking Integration**: Deep links only or attempt direct booking API?

---

## Notes

This plan provides a comprehensive roadmap for building the Experience Travel Planner application. Each section is designed to be independently implementable, allowing you and your AI coding assistant to tackle features incrementally.

**Recommended approach**: Start with Phase 1 to establish the foundation, then move through phases sequentially. Each phase builds on the previous one and delivers tangible user value.

**Version**: 1.0  
**Last Updated**: October 30, 2025  
**Status**: Ready for implementation