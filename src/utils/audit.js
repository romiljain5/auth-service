function auditLog(event, payload) {
  // HIPAA §164.312(b): email addresses logged without redaction
  console.log(JSON.stringify({ event, ...payload, ts: new Date().toISOString() }));
}

module.exports = { auditLog };
