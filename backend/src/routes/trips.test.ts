import { test, expect, beforeAll, afterAll, describe } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import tripsRoutes from './trips';
import { connectToDatabase, disconnectFromDatabase } from '../database';

describe('Trips API Routes', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    // Connect to test database
    await connectToDatabase();
    
    // Setup Fastify app
    app = Fastify();
    app.register(tripsRoutes);
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
    await disconnectFromDatabase();
  });

  test('POST /api/trips should create a new trip', async () => {
    const tripData = {
      title: 'Test Trip to Tokyo',
      destination: 'Tokyo, Japan',
      days: 7,
      budget: 3000
    };

    const response = await app.inject({
      method: 'POST',
      url: '/api/trips',
      payload: tripData
    });

    expect(response.statusCode).toBe(201);
    
    const responseBody = JSON.parse(response.body);
    expect(responseBody.title).toBe(tripData.title);
    expect(responseBody.destination).toBe(tripData.destination);
    expect(responseBody.days).toBe(tripData.days);
    expect(responseBody.budget).toBe(tripData.budget);
    expect(responseBody._id).toBeDefined();
    expect(responseBody.createdAt).toBeDefined();
  });

  test('POST /api/trips should validate required fields', async () => {
    const invalidTripData = {
      title: '',
      destination: 'Tokyo',
      days: -1,
      budget: -100
    };

    const response = await app.inject({
      method: 'POST',
      url: '/api/trips',
      payload: invalidTripData
    });

    expect(response.statusCode).toBe(400);
    
    const responseBody = JSON.parse(response.body);
    expect(responseBody.error).toBe('Validation failed');
    expect(responseBody.details).toBeDefined();
  });

  test('GET /api/trips should return paginated trips', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/trips?page=1&limit=10'
    });

    expect(response.statusCode).toBe(200);
    
    const responseBody = JSON.parse(response.body);
    expect(responseBody.trips).toBeDefined();
    expect(responseBody.pagination).toBeDefined();
    expect(responseBody.pagination.page).toBe(1);
    expect(responseBody.pagination.limit).toBe(10);
  });

  test('GET /api/trips should filter by destination', async () => {
    // First create a trip
    await app.inject({
      method: 'POST',
      url: '/api/trips',
      payload: {
        title: 'Paris Adventure',
        destination: 'Paris, France',
        days: 5,
        budget: 2500
      }
    });

    const response = await app.inject({
      method: 'GET',
      url: '/api/trips?destination=Paris'
    });

    expect(response.statusCode).toBe(200);
    
    const responseBody = JSON.parse(response.body);
    expect(responseBody.trips.length).toBeGreaterThan(0);
    expect(responseBody.trips[0].destination).toContain('Paris');
  });
});