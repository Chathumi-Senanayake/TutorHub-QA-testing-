import express from 'express';
import { fileURLToPath } from 'url';

export function buildHealthOnlyApp() {
  const app = express();
  app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
  return app;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const app = buildHealthOnlyApp();
  const port = 5099;
  app.listen(port, () => console.log(`health-only harness listening on ${port}`));
}
