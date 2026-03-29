import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const flightNumber = searchParams.get('flightNumber');
  const airline = searchParams.get('airline');

  if (!flightNumber || !airline) {
    return NextResponse.json({ error: 'Missing flightNumber or airline' }, { status: 400 });
  }

  // Simulate network delay to show the skeleton/spinner state
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Cities mock data pool for varied responses
  const cities = ['Madrid', 'London', 'New York', 'Tokyo', 'Dubai', 'Paris', 'Berlin'];
  const airports = ['MAD', 'LHR', 'JFK', 'HND', 'DXB', 'CDG', 'BER'];
  
  const depIndex = Math.floor(Math.random() * cities.length);
  let arrIndex = Math.floor(Math.random() * cities.length);
  while (arrIndex === depIndex) arrIndex = Math.floor(Math.random() * cities.length);

  // Generate deterministic mock data based on input
  const mockFlight = {
    flightNumber: flightNumber.toUpperCase(),
    airline: airline.toUpperCase(),
    status: Math.random() > 0.3 ? 'On Time' : 'Delayed',
    departure: {
      airport: airports[depIndex],
      city: cities[depIndex],
      time: '10:00 AM',
      terminal: 'T' + (Math.floor(Math.random() * 4) + 1),
      gate: String.fromCharCode(65 + Math.floor(Math.random() * 4)) + Math.floor(Math.random() * 20 + 1),
    },
    arrival: {
      airport: airports[arrIndex],
      city: cities[arrIndex],
      time: '14:30 PM (Local)',
      terminal: 'T' + (Math.floor(Math.random() * 4) + 1),
      gate: String.fromCharCode(65 + Math.floor(Math.random() * 4)) + Math.floor(Math.random() * 20 + 1),
    },
    progress: Math.floor(Math.random() * 60) + 20, // 20-80% progress
  };

  return NextResponse.json(mockFlight);
}
