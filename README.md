# EcoTransit

**AI-Powered Transit Optimization Platform**

Real-time bus tracking, intelligent route optimization, and eco-friendly operations to reduce CO₂ emissions through smart routing.

## Features

- 🚌 **Live Bus Tracking** - Real-time GPS positions via WebSocket streaming
- 🤖 **AI-Powered ETA** - Accurate arrival predictions using fallback algorithms
- 🌱 **Eco-Route Optimization** - Suggest fuel-efficient alternative routes
- 📊 **Admin Dashboard** - Monitor fleet, view metrics, approve experiments
- 🎮 **Driver Simulator** - Test GPS streaming with adjustable playback speed
- 📈 **CO₂ Tracking** - Monitor emissions savings from approved route optimizations

## Quick Start

### One-Line Setup

```bash
npm install && npm run migrate && npm run seed && npm run dev
```

### Detailed Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **(Optional) Set DATABASE_URL** 
   Add to Replit Secrets if using PostgreSQL:
   ```
   DATABASE_URL=postgresql://...
   ```
   Without this, the app runs in-memory mode.

3. **Run Migrations**
   ```bash
   npm run migrate
   ```

4. **Seed Sample Data**
   ```bash
   npm run seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5000`

## Project Structure

```
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (Home, Map, Admin, Driver)
│   │   └── hooks/          # Custom React hooks (WebSocket, etc.)
├── server/                  # Express backend
│   ├── routes.ts           # API routes and WebSocket handler
│   ├── storage.ts          # In-memory storage interface
│   ├── ai_fallback.ts      # ETA prediction and route optimization
│   ├── mock_agent.ts       # Mock agent for route suggestions
│   └── __tests__/          # Jest tests
├── shared/                  # Shared types and schemas
│   └── schema.ts           # Drizzle ORM schemas and TypeScript types
├── data/                    # Sample CSV data
│   ├── bus_routes.csv      # GPS route points
│   └── stops.csv           # Bus stop locations
├── scripts/                 # Utility scripts
│   ├── migrate.js          # Database migration
│   ├── seed.js             # Data seeding
│   └── start_all.sh        # Start all services
└── agent-prompts/          # Agent configuration
    └── main_prompt.txt     # Original scaffold prompt
```

## API Endpoints

### REST API

- `GET /api/health` - Health check
- `GET /api/buses` - Get all active buses
- `GET /api/eta?bus_id=X&stop_id=Y` - Get ETA prediction
- `POST /api/suggest-route` - Get route suggestions
- `POST /api/simulate` - Run route simulation
- `POST /api/approve` - Approve an experiment
- `POST /api/experiments` - Create new experiment
- `GET /api/experiments` - Get all experiments
- `POST /api/seed-dataset` - Seed database with sample data
- `POST /api/run-agent` - Mock agent endpoint

### WebSocket

- `ws://localhost:5000/ws/driver` - GPS streaming endpoint

Send GPS events in this format:
```json
{
  "bus_id": "BUS-001",
  "lat": 37.7749,
  "lon": -122.4194,
  "speed": 25,
  "ts": 1699000000000
}
```

## Simulation Constants

All fuel and CO₂ calculations use these documented constants:

- **Fuel Rate**: 0.3 L/km (default diesel bus consumption)
- **CO₂ per Liter**: 2.68 kg CO₂/L diesel
- **Route Efficiency Factors**:
  - Express: 0.85 (15% more efficient)
  - Standard: 1.0 (baseline)
  - Scenic: 1.15 (15% less efficient)

**Formula**: 
```
fuel_saved = distance_delta_km × fuel_rate × efficiency_factor
co2_saved = fuel_saved × CO2_PER_LITER_DIESEL
```

## Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- API endpoint responses
- Simulation math accuracy
- ETA prediction output shape
- WebSocket message handling

## Demo Checklist

1. ✅ Start the server: `npm run dev`
2. ✅ Seed data: `npm run seed` (or POST to `/api/seed-dataset`)
3. ✅ Open driver simulator: Navigate to `/driver`
4. ✅ Start GPS streaming: Click "Start" button
5. ✅ View live map: Navigate to `/map`
6. ✅ Click a bus marker to see ETA
7. ✅ Open admin dashboard: Navigate to `/admin`
8. ✅ Select a bus and click "Simulate Route"
9. ✅ Approve the experiment in the table

## Publishing to Production

### Using Replit Deploy

1. Click the "Publish" button in the Replit header
2. The app will be built and deployed automatically
3. Your app will be available at `https://your-repl.replit.app`

### Environment Variables (Production)

Set these in Replit Secrets:
- `DATABASE_URL` (optional) - PostgreSQL connection string
- `SESSION_SECRET` - Session encryption key (auto-generated)

## Fallback Mode

The system gracefully handles failures:

- **No Python AI Service**: Uses JavaScript fallback for ETA predictions
- **No Database**: Runs in-memory mode with full functionality
- **WebSocket Disconnection**: Shows status and auto-reconnects

A banner displays when running in fallback mode.

## Upgrading to Production AI

Currently using mock agent for development. To use real Replit Agent 3:

### Replace Mock Endpoint

In `server/routes.ts`, replace the `/api/run-agent` endpoint:

```typescript
// Current mock implementation
app.post("/api/run-agent", async (req, res) => {
  const agentResponse = runMockAgent(bus_id, forecast);
  res.json(agentResponse);
});

// Production Agent 3 implementation
import { Agent } from '@replit/agent-sdk'; // Install package first

app.post("/api/run-agent", async (req, res) => {
  const agent = new Agent({
    apiKey: process.env.REPL_AGENT_API_KEY,
  });
  
  const result = await agent.run({
    prompt: `Suggest optimal bus routes for ${bus_id} given forecast: ${JSON.stringify(forecast)}`,
    context: {
      current_routes: await storage.getAllBuses(),
      historical_data: await storage.getAllExperiments(),
    }
  });
  
  res.json({
    suggestions: result.suggestions,
    model: 'agent-3',
    timestamp: Date.now(),
  });
});
```

See `agent-prompts/main_prompt.txt` for the original scaffold prompt.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run migrate` - Run database migrations
- `npm run seed` - Seed sample data
- `npm test` - Run test suite
- `npm run check` - Type check

## Tech Stack

**Frontend**:
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI + Tailwind CSS
- WebSocket client for real-time updates

**Backend**:
- Node.js + Express
- WebSocket (ws) for GPS streaming
- Drizzle ORM with PostgreSQL/in-memory fallback
- TypeScript

**Testing**:
- Jest for unit and integration tests

## License

MIT
