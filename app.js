const express = require('express')
const os = require('os')
const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send(`
    <html><body style="font-family:monospace;background:#0f0f0f;color:#00ff88;padding:40px">
    <h1>NodePulse</h1>
    <p>Hostname: ${os.hostname()}</p>
    <p>Platform: ${os.platform()}</p>
    <p>Uptime: ${Math.floor(os.uptime() / 60)} minutes</p>
    <p>Free Memory: ${Math.round(os.freemem() / 1024 / 1024)} MB</p>
    <p>CPUs: ${os.cpus().length}</p>
    </body></html>
  `)
})

# Health check endpoint — used by Docker HEALTHCHECK
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

app.listen(PORT, () => {
  console.log(`NodePulse running on port ${PORT}`)
})
