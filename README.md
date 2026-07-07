# auth-service

JWT authentication, session management, and passkey enrollment for acme-bank.

## Frameworks

- SOC 2
- ISO 27001:2022
- OWASP Top 10 (2021)

## Known demo findings

| Severity | Issue |
|----------|-------|
| High | Hardcoded JWT signing secret |
| Medium | Email addresses logged without redaction |
| Medium | Session tokens exceed retention window |
| Low | Privileged access review overdue |
