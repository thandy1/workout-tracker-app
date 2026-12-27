// TODO: install the dotenv production dependency and import it here so environment variables load before any module reads `process.env`.
import express from 'express';

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

// Sends status ok json response to confirm the API is running.
app.get('/health', (_req, res) => {
  return res.json({ status: 'ok' });
});

app.listen(PORT, () => console.log(`API is listening on http://localhost:${PORT}`));
