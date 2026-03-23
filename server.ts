import express from 'express'
import { createServer } from 'http'
import { config } from 'dotenv'

// Load .env for local dev
config()

const app = express()

// Lazy-import the handler to avoid top-level import issues with tsx
app.get('/api/search', async (req, res) => {
  const { default: handler } = await import('./api/search.js')
  // Express req/res are compatible with Vercel's VercelRequest/VercelResponse
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await handler(req as any, res as any)
})

const port = 3001
createServer(app).listen(port, () => {
  console.log(`API server running at http://localhost:${port}`)
})
