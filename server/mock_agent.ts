/**
 * Mock Agent for Route Suggestions
 * 
 * Returns deterministic suggestions to avoid using AI credits during development.
 * Replace with real Replit Agent 3 call for production.
 */

interface AgentSuggestion {
  id: string;
  route_name: string;
  expected_savings_liters: number;
  expected_co2_savings_kg: number;
  confidence: number;
  reasoning: string;
}

interface AgentResponse {
  suggestions: AgentSuggestion[];
  model: string;
  timestamp: number;
}

/**
 * Mock agent endpoint that returns 3 deterministic route suggestions
 * Based on bus_id and current forecast data
 */
export function runMockAgent(busId: string, forecast: any): AgentResponse {
  // Generate deterministic suggestions based on bus ID
  const hash = busId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const variant = hash % 3;
  
  const baseSuggestions: AgentSuggestion[] = [
    {
      id: 'AGENT-001',
      route_name: 'Express Route via Highway',
      expected_savings_liters: 2.4 + (variant * 0.3),
      expected_co2_savings_kg: 6.43 + (variant * 0.8),
      confidence: 0.89,
      reasoning: 'Highway route reduces stop-and-go traffic, improving fuel efficiency by 15%',
    },
    {
      id: 'AGENT-002',
      route_name: 'Downtown Bypass',
      expected_savings_liters: 1.8 + (variant * 0.2),
      expected_co2_savings_kg: 4.82 + (variant * 0.5),
      confidence: 0.76,
      reasoning: 'Avoiding congested downtown core during peak hours reduces idle time',
    },
    {
      id: 'AGENT-003',
      route_name: 'Optimized Waterfront Path',
      expected_savings_liters: 3.1 + (variant * 0.4),
      expected_co2_savings_kg: 8.31 + (variant * 1.0),
      confidence: 0.92,
      reasoning: 'Waterfront route has fewer elevation changes and better traffic flow patterns',
    },
  ];
  
  return {
    suggestions: baseSuggestions,
    model: 'mock-agent-v1',
    timestamp: Date.now(),
  };
}
