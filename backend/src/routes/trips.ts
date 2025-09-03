import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { Trip } from '../models/Trip';
import { CreateTripRequest, UpdateTripRequest, TripsQuery } from '../types/trip';

const createTripSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  destination: z.string().min(1, 'Destination is required').max(100, 'Destination too long'),
  days: z.number().int().min(1, 'Days must be at least 1').max(365, 'Days cannot exceed 365'),
  budget: z.number().min(0, 'Budget cannot be negative')
});

const updateTripSchema = createTripSchema.partial();

const querySchema = z.object({
  page: z.string().transform(val => parseInt(val) || 1).optional(),
  limit: z.string().transform(val => Math.min(parseInt(val) || 10, 50)).optional(),
  destination: z.string().optional(),
  minBudget: z.string().transform(val => val ? parseFloat(val) : undefined).optional(),
  maxBudget: z.string().transform(val => val ? parseFloat(val) : undefined).optional()
});

async function tripsRoutes(fastify: FastifyInstance) {
  // GET /api/trips - Get all trips with optional filtering and pagination
  fastify.get<{
    Querystring: TripsQuery;
  }>('/api/trips', async (request, reply) => {
    try {
      const query = querySchema.parse(request.query);
      const page = query.page || 1;
      const limit = query.limit || 10;
      const skip = (page - 1) * limit;

      // Build filter object
      const filter: any = {};
      
      if (query.destination) {
        filter.destination = new RegExp(query.destination, 'i');
      }
      
      if (query.minBudget !== undefined || query.maxBudget !== undefined) {
        filter.budget = {};
        if (query.minBudget !== undefined) {
          filter.budget.$gte = query.minBudget;
        }
        if (query.maxBudget !== undefined) {
          filter.budget.$lte = query.maxBudget;
        }
      }

      const trips = await Trip.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Trip.countDocuments(filter);
      const totalPages = Math.ceil(total / limit);

      reply.send({
        trips,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.code(400).send({ 
          error: 'Invalid query parameters', 
          details: error.errors 
        });
      }
      fastify.log.error(error);
      reply.code(500).send({ error: 'Internal server error' });
    }
  });

  // POST /api/trips - Create new trip
  fastify.post<{
    Body: CreateTripRequest;
  }>('/api/trips', async (request, reply) => {
    try {
      const validatedData = createTripSchema.parse(request.body);
      
      const trip = new Trip(validatedData);
      await trip.save();
      
      reply.code(201).send(trip);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.code(400).send({ 
          error: 'Validation failed', 
          details: error.errors 
        });
      }
      fastify.log.error(error);
      reply.code(500).send({ error: 'Internal server error' });
    }
  });

  // PUT /api/trips/:id - Update trip
  fastify.put<{
    Params: { id: string };
    Body: UpdateTripRequest;
  }>('/api/trips/:id', async (request, reply) => {
    try {
      const { id } = request.params;
      const validatedData = updateTripSchema.parse(request.body);
      
      const trip = await Trip.findByIdAndUpdate(
        id,
        validatedData,
        { new: true, runValidators: true }
      );
      
      if (!trip) {
        return reply.code(404).send({ error: 'Trip not found' });
      }
      
      reply.send(trip);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.code(400).send({ 
          error: 'Validation failed', 
          details: error.errors 
        });
      }
      fastify.log.error(error);
      reply.code(500).send({ error: 'Internal server error' });
    }
  });

  // GET /api/trips/:id - Get single trip
  fastify.get<{
    Params: { id: string };
  }>('/api/trips/:id', async (request, reply) => {
    try {
      const { id } = request.params;
      const trip = await Trip.findById(id);
      
      if (!trip) {
        return reply.code(404).send({ error: 'Trip not found' });
      }
      
      reply.send(trip);
    } catch (error) {
      fastify.log.error(error);
      reply.code(500).send({ error: 'Internal server error' });
    }
  });
}

export default tripsRoutes;