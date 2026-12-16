require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const mongoose = require('mongoose');
const cors = require('@fastify/cors');
const Message = require('./models/Message');
const Certificate = require('./models/Certificate');

let connectionPromise = null;

/**
 * Connect to MongoDB using MONGO_URI from environment variables.
 * Caches the active connection promise for serverless warm restarts and
 * fails safely without hardcoded credentials or process.exit crashes.
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    fastify.log.warn('MONGO_URI is not configured; database operations are unavailable.');
    return false;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
      })
      .then(() => {
        fastify.log.info('MongoDB connected successfully');
        return true;
      })
      .catch((err) => {
        fastify.log.error({ err }, 'MongoDB connection error');
        connectionPromise = null;
        return false;
      });
  }

  return connectionPromise;
};

// Lightweight in-memory rate limiter for contact submissions (per-IP window)
const contactRateLimit = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const isRateLimited = (ip) => {
  const now = Date.now();
  const key = ip || 'unknown';
  const entries = (contactRateLimit.get(key) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (entries.length >= RATE_LIMIT_MAX_REQUESTS) {
    contactRateLimit.set(key, entries);
    return true;
  }

  entries.push(now);
  contactRateLimit.set(key, entries);
  return false;
};

const parseAllowedOrigins = () => {
  const raw = process.env.FRONTEND_URL;
  if (!raw || raw.trim() === '*') return true;
  const list = raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return list.length === 1 ? list[0] : list;
};

// App Setup (registers plugins and routes)
const setup = async () => {
  await fastify.register(cors, {
    origin: parseAllowedOrigins(),
    methods: ['GET', 'POST', 'OPTIONS'],
  });

  // Health check route (reports server and database state without exposing secrets)
  fastify.get('/health', async (request, reply) => {
    const dbStateMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    const dbStatus = process.env.MONGO_URI
      ? dbStateMap[mongoose.connection.readyState] || 'unknown'
      : 'unconfigured';

    return reply.code(200).send({
      status: 'Server is running normally.',
      database: dbStatus,
      timestamp: new Date().toISOString(),
    });
  });

  // API Route to handle contact form submissions
  fastify.post('/api/contact', async (request, reply) => {
    try {
      const { name, email, message, website } = request.body || {};

      // Honeypot check: silently ignore automated bot submissions
      if (typeof website === 'string' && website.trim().length > 0) {
        return reply.code(201).send({
          success: true,
          message: 'Message received.',
        });
      }

      if (isRateLimited(request.ip)) {
        return reply.code(429).send({
          error: 'Too many messages sent recently. Please wait a few minutes and try again.',
        });
      }

      const cleanName = typeof name === 'string' ? name.trim() : '';
      const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
      const cleanMessage = typeof message === 'string' ? message.trim() : '';

      if (!cleanName || !cleanEmail || !cleanMessage) {
        return reply.code(400).send({ error: 'Please submit all required fields.' });
      }

      if (cleanName.length < 2 || cleanName.length > 100) {
        return reply.code(400).send({ error: 'Name must be between 2 and 100 characters.' });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
        return reply.code(400).send({ error: 'Please provide a valid email address.' });
      }

      if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
        return reply.code(400).send({ error: 'Message must be between 10 and 3000 characters.' });
      }

      const connected = await connectDB();
      if (!connected) {
        return reply.code(503).send({
          error: 'Database service is currently unavailable. Please try again later or email directly.',
        });
      }

      const newMessage = new Message({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      });
      await newMessage.save();

      return reply.code(201).send({
        success: true,
        message: 'Message saved successfully!',
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        return reply.code(400).send({ error: error.message });
      }
      fastify.log.error({ err: error }, 'Error saving message');
      return reply.code(500).send({
        error: 'Internal server error while saving message. Please check logs.',
      });
    }
  });

  // API Route to fetch certificates
  fastify.get('/api/certificates', async (request, reply) => {
    try {
      const connected = await connectDB();
      if (!connected) {
        return reply.code(503).send({
          error: 'Database service is currently unavailable.',
        });
      }

      const certificates = await Certificate.find({}).sort({ featured: -1, createdAt: -1 });
      return reply.code(200).send(certificates);
    } catch (error) {
      fastify.log.error({ err: error }, 'Error fetching certificates');
      return reply.code(500).send({ error: 'Failed to fetch certificates.' });
    }
  });
};

// ── Vercel Serverless Export ──────────────────────────────────────────────────
let initPromise = null;
const initApp = async () => {
  if (!initPromise) {
    initPromise = (async () => {
      await setup();
      await connectDB();
      await fastify.ready();
    })();
  }
  return initPromise;
};

module.exports = async (req, res) => {
  await initApp();
  fastify.server.emit('request', req, res);
};

// ── Local Dev ─────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  const start = async () => {
    try {
      await setup();
      await connectDB();
      const port = Number(process.env.PORT) || 5000;
      fastify.listen({ port, host: '0.0.0.0' }, (err, address) => {
        if (err) {
          fastify.log.error(err);
          process.exit(1);
        }
        fastify.log.info(`Server listening on ${address}`);
      });
    } catch (err) {
      fastify.log.error(err);
      process.exit(1);
    }
  };
  start();
}
