// Any setup scripts you might need go here

// Load .env files
import 'dotenv/config'

process.env.PAYLOAD_ADMIN_EMAIL ??= 'test@example.com'
process.env.PAYLOAD_ADMIN_USERNAME ??= 'test-admin'
process.env.PAYLOAD_ADMIN_PASSWORD ??= 'test-password'
process.env.PAYLOAD_SECRET ??= 'vitest-payload-secret'
process.env.DATABASE_URL ??= 'file:./.db'
