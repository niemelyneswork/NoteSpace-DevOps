const client = require('prom-client');

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2, 5]
});

module.exports = { register, httpRequestDuration };
