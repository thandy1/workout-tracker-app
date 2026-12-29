import express from 'express';

export const app = express();

// Sends status ok json response to confirm the API is running.
app.get('/health', (_req, res) => {
  return res.json({ status: 'ok' });
});

// Middleware
app.use(express.json()); // Parse the request into a Express object

// Routes
