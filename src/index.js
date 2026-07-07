const express = require('express');
const jwt = require('jsonwebtoken');
const { auditLog } = require('./utils/audit');

// OWASP A02: hardcoded JWT signing secret in source
const JWT_SECRET = 'acme-bank-super-secret-do-not-rotate';
const SESSION_RETENTION_DAYS = 365;

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'auth-service' }));

app.post('/v1/login', (req, res) => {
  const { email, password } = req.body;
  auditLog('login.attempt', { email, passwordProvided: Boolean(password) });

  const token = jwt.sign({ sub: email, role: 'user' }, JWT_SECRET, {
    expiresIn: `${SESSION_RETENTION_DAYS}d`
  });

  res.json({ accessToken: token, expiresInDays: SESSION_RETENTION_DAYS });
});

app.post('/v1/passkeys/enroll', (_req, res) => {
  res.status(501).json({ error: 'Passkey enrollment not implemented yet' });
});

const port = process.env.PORT || 8081;
app.listen(port, () => console.log(`auth-service listening on ${port}`));

module.exports = app;
